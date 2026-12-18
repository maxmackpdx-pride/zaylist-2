/* Public discovery and this device's installed/offline experience. */
(() => {
  "use strict";
  const api = window.DemoFlows;
  const nativeHome = document.querySelector("#home .home-body");
  const globe = nativeHome.querySelector("svg");
  const worlds = [
    ["Eventz", "G06"],
    ["Placez", "G14"],
    ["Scenez", "G15"],
    ["Outzide", "G23"],
    ["NEEDZ", "G29"],
  ];
  const events = [
    ["locker", "The Locker Room", "9 PM · Eagle Portland"],
    ["ruff", "RUFF · late set", "11 PM · CC Slaughters"],
  ];
  let prompt,
    registration,
    status = "Checking this device…";
  const button = (label, onClick) => {
    const el = document.createElement("button");
    el.type = "button";
    el.textContent = label;
    el.onclick = onClick;
    return el;
  };
  function discovery() {
    const box = document.createElement("section");
    box.className = "home-discover";
    box.innerHTML =
      '<h3>What’s next</h3><p>Demo edition · Wed, Dec 2 · Portland time</p><nav aria-label="Upcoming demo events"></nav><h3>Explore a world</h3><nav aria-label="Explore a world"></nav>';
    const [rail, rooms] = box.querySelectorAll("nav");
    for (const [id, name, when] of events)
      rail.append(
        button(name + " · " + when, () => api.open("G07", { event: id })),
      );
    for (const [label, id] of worlds)
      rooms.append(button(label, () => api.open(id)));
    return box;
  }
  nativeHome.insertBefore(discovery(), nativeHome.querySelector("#homeLogin"));
  api.register("G37", {
    title: "Home",
    render(c) {
      const image = globe.cloneNode(true);
      image.querySelectorAll("[id]").forEach((n) => n.removeAttribute("id"));
      image.setAttribute("width", "110");
      image.setAttribute("height", "110");
      c.root.append(
        image,
        discovery(),
        button("Browse Eventz", () => c.go("G06")),
        button("Account", () => c.go("G01")),
      );
    },
  });
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    prompt = e;
  });
  window.addEventListener("appinstalled", () => {
    prompt = null;
    status = "Installed on this device.";
  });
  const stampKey = "demo-b.offline-edition";
  async function rememberEdition() {
    try {
      const response = await caches.match(new URL("./", location.href));
      const savedAt = response?.headers.get("date");
      if (savedAt)
        localStorage.setItem(stampKey, new Date(savedAt).toISOString());
    } catch {}
  }
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker
      .register("./demo-worker.js?v=swipe-mapfix1" /* DRAFT: keep in step with the edition in demo-worker.js */, { scope: "./" })
      .then(async (reg) => {
        registration = reg;
        const ready = await navigator.serviceWorker.ready;
        if (ready.scope === reg.scope) {
          status = "Saved for offline browsing.";
          await rememberEdition();
          if (api.current === "G38") api.refresh();
        }
      })
      .catch(() => {
        status = "Offline storage is unavailable in this browser.";
      });
  } else status = "This browser does not support offline installation.";
  function shareDevice(c) {
    const snapshot = (() => {
      try {
        return localStorage.getItem(stampKey);
      } catch {
        return null;
      }
    })();
    const offline = !navigator.onLine;
    c.root.innerHTML =
      "<p>" +
      c.h(offline ? "Offline · Browse the saved edition." : "Online · Demo B") +
      "</p><p>" +
      c.h(status) +
      "</p>" +
      (snapshot
        ? "<p>Public edition saved " +
          c.h(
          new Date(snapshot).toLocaleDateString("en-US", {
            weekday: "short",
            month: "short",
            day: "numeric",
          }) +
            " · " +
            new Date(snapshot).toLocaleTimeString("en-US", {
              hour: "numeric",
              minute: "2-digit",
            }),
        ) +
          "</p>"
        : "");
    c.root.append(
      button("Browse public events", () => c.go("G06")),
      button("Browse places", () => c.go("G14")),
      button("Find resources", () => c.go("G29")),
    );
    const info = document.createElement("p");
    if (
      matchMedia("(display-mode: standalone)").matches ||
      navigator.standalone
    )
      info.textContent = "Installed on this device.";
    else if (prompt)
      c.root.append(
        button("Install Demo B", async () => {
          await prompt.prompt();
          await prompt.userChoice;
          prompt = null;
          c.refresh();
        }),
      );
    else
      info.textContent = /iP(hone|ad|od)/.test(navigator.userAgent)
        ? "In Safari, open Share and choose Add to Home Screen."
        : "To install, use Install app or Add to Home Screen in your browser menu when available.";
    c.root.append(info);
    api.offlineDrafts?.(c.root);
    if (registration && navigator.onLine)
      c.root.append(
        button("Check for an update", async () => {
          try {
            await registration.update();
            if (registration.waiting) {
              info.textContent = "An updated edition is ready.";
              c.root.append(
                button("Load new edition", () => {
                  navigator.serviceWorker.addEventListener(
                    "controllerchange",
                    () => location.reload(),
                    { once: true },
                  );
                  registration.waiting?.postMessage("activate");
                }),
              );
            } else
              info.textContent = registration.installing
                ? "Downloading an update. Check again when the download finishes."
                : "You have the current published edition.";
          } catch {
            info.textContent =
              "Could not check for an update. Try again when connected.";
          }
        }),
      );
  }
  api.register("G38", {
    title: "App and offline access",
    render(c) {
      if (c.params.missing)
        c.root.append(
          "This link is unavailable. ",
          button("Back to discovery", () => c.go("G37")),
        );
      else shareDevice(c);
    },
  });
})();
