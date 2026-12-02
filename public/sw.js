// Keep API calls, QR confirmations, and account pages out of offline storage.
self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.mode !== "navigate" || request.destination !== "document" || url.origin !== self.location.origin ||
      url.pathname.includes("/api/") || request.method !== "GET") return;
  event.respondWith(fetch(request).catch(() => new Response(
    '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Zaylist offline</title><main><h1>You’re offline</h1><p>Reconnect to open Zaylist.</p><button onclick="location.reload()">Try again</button></main></html>',
    {status:503, headers:{"Content-Type":"text/html; charset=utf-8","Cache-Control":"no-store"}}
  )));
});

self.addEventListener("push", event => {
  let alert;
  try {alert=event.data?.json();} catch {return;}
  if(alert?.kind!=="inbox") return;
  const scope=self.registration.scope;
  const thread=Number.isSafeInteger(alert.thread) && alert.thread>0 ? alert.thread : null;
  event.waitUntil(self.registration.showNotification("Zaylist",{
    body:"Open your inbox for an update.",
    icon:new URL("icons/icon-192.png",scope).href,
    badge:new URL("icons/icon-mono-512.png",scope).href,
    tag:thread ? "zaylist-thread-"+thread : "zaylist-inbox",
    data:{thread}
  }));
});
self.addEventListener("notificationclick", event => {
  event.notification.close();
  const landing=new URL("./",self.registration.scope);
  landing.searchParams.set("open","inbox");
  const thread=event.notification.data?.thread;
  if(Number.isSafeInteger(thread) && thread>0) landing.searchParams.set("thread",String(thread));
  event.waitUntil(self.clients.openWindow(landing.href));
});
