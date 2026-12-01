// Local-app proxy relay for the verification probe.
// The sandboxed Chromium reaches its proxy only through a unix socket and has
// no direct network. This relay chains everything to the VM egress proxy
// EXCEPT traffic for the app under test (127.0.0.1 / localhost), which it
// connects to directly. Modeled on ~/workspace/webcheck/relay2.mjs.
import { createServer, request as httpRequest } from "node:http";
import { request as httpsRequest } from "node:https";
import { connect as netConnect, isIP } from "node:net";
import { connect as tlsConnect } from "node:tls";
import { join } from "node:path";

export function parseProxyConfig() {
  const rawProxyUrl = process.env.HTTPS_PROXY || process.env.https_proxy;
  if (typeof rawProxyUrl !== "string" || rawProxyUrl.trim().length === 0) return null;
  const raw = rawProxyUrl.trim();
  let username, token;
  const credsMatch = raw.match(/^https?:\/\/([^@/]+)@/);
  if (credsMatch) {
    const [rawUser, ...rest] = credsMatch[1].split(":");
    username = decodeURIComponent(rawUser);
    token = rest.length > 0 ? decodeURIComponent(rest.join(":")) : undefined;
  }
  const server = raw.replace(/^(https?:\/\/)[^@]*@/, "$1");
  return { server, username, token };
}

const isLocalHost = (h) => {
  const host = String(h || "").replace(/^\[/, "").replace(/\]$/, "").toLowerCase();
  return host === "127.0.0.1" || host === "localhost" || host === "::1";
};

export function startLocalRelay(upstreamProxyUrl, username, token, listenDir) {
  const upstream = new URL(upstreamProxyUrl);
  const upstreamIsHttps = upstream.protocol === "https:";
  const upstreamHost = upstream.hostname.replace(/^\[/, "").replace(/\]$/, "");
  const upstreamPort = upstream.port.length > 0 ? Number(upstream.port) : upstreamIsHttps ? 443 : 80;
  const upstreamRequest = upstreamIsHttps ? httpsRequest : httpRequest;
  const credential = username !== undefined && token !== undefined
    ? "Basic " + Buffer.from(`${username}:${token}`).toString("base64") : null;

  const server = createServer((clientReq, clientRes) => {
    let target = null;
    try { target = new URL(clientReq.url); } catch { /* origin-form: use Host */ }
    const host = target ? target.hostname : (clientReq.headers.host || "").split(":")[0];
    if (target && isLocalHost(host) && target.protocol === "http:") {
      const headers = { ...clientReq.headers };
      delete headers["proxy-authorization"];
      delete headers["proxy-connection"];
      headers.host = target.host;
      const direct = httpRequest(
        { host: target.hostname, port: Number(target.port || 80), method: clientReq.method, path: target.pathname + target.search, headers },
        (upRes) => { clientRes.writeHead(upRes.statusCode ?? 502, upRes.headers); upRes.pipe(clientRes); }
      );
      direct.on("error", () => { try { clientRes.writeHead(502); clientRes.end(); } catch {} });
      clientReq.pipe(direct);
      return;
    }
    const headers = { ...clientReq.headers };
    if (credential !== null) headers["proxy-authorization"] = credential;
    if (target) { try { headers.host = target.host; } catch { /* keep */ } }
    let upstreamReq;
    try {
      upstreamReq = upstreamRequest(
        { host: upstreamHost, port: upstreamPort, method: clientReq.method, path: clientReq.url, headers },
        (upRes) => { clientRes.writeHead(upRes.statusCode ?? 502, upRes.headers); upRes.pipe(clientRes); }
      );
    } catch { try { clientRes.writeHead(502); clientRes.end(); } catch {} return; }
    upstreamReq.on("error", () => { try { clientRes.writeHead(502); clientRes.end(); } catch {} });
    clientReq.pipe(upstreamReq);
  });

  const sockets = new Set();
  server.on("connect", (req, clientSocket, head) => {
    const target = req.url ?? "";
    const [rawHost, rawPort] = target.split(":");
    const port = Number(rawPort || 443);
    sockets.add(clientSocket);
    const teardown = () => { sockets.delete(clientSocket); clientSocket.destroy(); };
    clientSocket.on("error", teardown);
    clientSocket.on("close", teardown);

    if (isLocalHost(rawHost)) {
      const direct = netConnect(port, rawHost.replace(/^\[/, "").replace(/\]$/, ""));
      sockets.add(direct);
      direct.on("error", () => { try { clientSocket.end("HTTP/1.1 502 Bad Gateway\r\n\r\n"); } catch {} });
      direct.on("connect", () => {
        clientSocket.write("HTTP/1.1 200 Connection Established\r\n\r\n");
        if (head.length > 0) direct.write(head);
        clientSocket.pipe(direct);
        direct.pipe(clientSocket);
      });
      direct.on("close", () => { sockets.delete(direct); clientSocket.destroy(); });
      return;
    }

    const connectRequest =
      `CONNECT ${target} HTTP/1.1\r\nHost: ${target}\r\n` +
      (credential === null ? "" : `Proxy-Authorization: ${credential}\r\n`) + `\r\n`;
    const upstreamSocket = upstreamIsHttps
      ? tlsConnect({ host: upstreamHost, port: upstreamPort, servername: isIP(upstreamHost) ? undefined : upstreamHost })
      : netConnect(upstreamPort, upstreamHost);
    sockets.add(upstreamSocket);
    upstreamSocket.once(upstreamIsHttps ? "secureConnect" : "connect", () => upstreamSocket.write(connectRequest));
    upstreamSocket.on("close", () => { sockets.delete(upstreamSocket); clientSocket.destroy(); });
    clientSocket.pause();
    let established = false;
    let buffer = Buffer.alloc(0);
    const onData = (chunk) => {
      if (established) return;
      buffer = Buffer.concat([buffer, chunk]);
      if (buffer.indexOf("\r\n\r\n") === -1) return;
      established = true;
      upstreamSocket.removeListener("data", onData);
      const statusLine = buffer.subarray(0, buffer.indexOf("\r\n")).toString("latin1");
      clientSocket.write(buffer);
      if (statusLine.split(/\s+/)[1] === "200") {
        if (head.length > 0) upstreamSocket.write(head);
        clientSocket.pipe(upstreamSocket);
        upstreamSocket.pipe(clientSocket);
      } else { clientSocket.end(); upstreamSocket.end(); }
    };
    upstreamSocket.on("data", onData);
    upstreamSocket.on("error", () => {
      if (!established) { try { clientSocket.end("HTTP/1.1 502 Bad Gateway\r\n\r\n"); } catch {} }
      clientSocket.destroy();
    });
  });

  const socketPath = join(listenDir, "relay.sock");
  return new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(socketPath, () => {
      server.removeListener("error", reject);
      resolve({
        server: `http:${socketPath}`,
        close: () => new Promise((res) => {
          for (const s of [...sockets]) s.destroy();
          sockets.clear();
          server.close(() => res());
        }),
      });
    });
  });
}
