// Keep API calls, QR confirmations, and account pages out of offline storage.
self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.mode !== "navigate" || url.origin !== self.location.origin ||
      url.pathname.includes("/api/") || request.method !== "GET") return;
  event.respondWith(fetch(request).catch(() => new Response(
    '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Zaylist offline</title><main><h1>You’re offline</h1><p>Reconnect to open Zaylist.</p><button onclick="location.reload()">Try again</button></main></html>',
    {status:503, headers:{"Content-Type":"text/html; charset=utf-8","Cache-Control":"no-store"}}
  )));
});
