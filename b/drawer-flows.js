/* Governed toast (§12.16): one at a time, a new toast replaces the last.
   The viewport rides inside an open modal <dialog> when one exists so the
   confirmation stays visible above the top layer; otherwise on <body>. */
(() => {
  "use strict";
  if (window.GovToast) return;
  let current = null,
    timer = null;
  function dismiss() {
    if (!current) return;
    const vp = current;
    current = null;
    clearTimeout(timer);
    const el = vp.firstElementChild;
    if (el) el.classList.add("out");
    setTimeout(() => vp.remove(), 240);
  }
  function show(opts) {
    opts = opts || {};
    if (current) {
      current.remove();
      current = null;
      clearTimeout(timer);
    }
    const host = document.querySelector("dialog[open]") || document.body;
    const vp = document.createElement("div");
    vp.className = "gov-toast-viewport";
    const el = document.createElement("div");
    el.className = "gov-toast" + (opts.destructive ? " destructive" : "");
    el.setAttribute("role", "status");
    const title = document.createElement("div");
    title.className = "gt-title";
    title.textContent = opts.title || "";
    const desc = document.createElement("div");
    desc.className = "gt-desc";
    desc.textContent = opts.desc || "";
    el.append(title, desc);
    if (opts.actionLabel && typeof opts.onAction === "function") {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "gt-action";
      b.textContent = opts.actionLabel;
      b.addEventListener("click", () => {
        dismiss();
        opts.onAction();
      });
      el.append(b);
    }
    const x = document.createElement("button");
    x.type = "button";
    x.className = "gt-x";
    x.setAttribute("aria-label", "Dismiss");
    x.textContent = "\u00d7";
    x.addEventListener("click", dismiss);
    el.append(x);
    let swipeX = null;
    el.addEventListener("pointerdown", (e) => { swipeX = e.clientX; });
    el.addEventListener("pointerup", (e) => {
      if (swipeX !== null && Math.abs(e.clientX - swipeX) > 60) dismiss();
      swipeX = null;
    });
    vp.append(el);
    host.append(vp);
    current = vp;
    timer = setTimeout(dismiss, opts.timeout || 5000);
  }
  window.GovToast = { show, dismiss };
})();

/* Navigation for the browser-local Demo B drawers. Keep the originating drawer mounted. */
(() => {
  "use strict";
  const storeKey = "zaylist.demo-b.flows.v1";
  const routes = new Map(),
    frames = new Map();
  const flowWorlds = [
    "hub",
    "hub",
    "hub",
    "hub",
    "hub",
    "eventz",
    "eventz",
    "eventz",
    "eventz",
    "eventz",
    "hub",
    "hub",
    "placez",
    "placez",
    "scenez",
    "hub",
    "mizzed",
    "glitz",
    "glitz",
    "gigz",
    "houz",
    "houz",
    "outzide",
    "outzide",
    "outzide",
    "placez",
    "ridez",
    "afterz",
    "needz",
    "placez",
    "hub",
    "hub",
    "hub",
    "hub",
    "hub",
    "hub",
    "placez",
    "hub",
    "hub",
  ];
  const names = {
    houz: "Our Haüz",
    hub: "Hub",
    glitz: "Glitz",
    eventz: "Eventz",
    placez: "Placez",
    outzide: "Outzide",
    mizzed: "Mizzed",
    gigz: "Gigz",
    scenez: "Scenez",
    ridez: "Ridez",
    afterz: "Afterz",
    needz: "NEEDZ",
  };
  const colors = {
    hub: "#ffffff",
    placez: "#ffffff",
    eventz: "#ffffff",
    outzide: "#ff7b00",
    houz: "#00ffff",
    mizzed: "#ff1fa0",
    scenez: "#79a8ff",
    glitz: "#d4af37",
    gigz: "#b591ff",
    ridez: "#ff993f",
    afterz: "#ffdd00",
    needz: "#9af07d",
  };
  const grant = {
    G32: ["owner", "admin", "fullaccess", "keyholder"],
    G33: ["owner"],
    G34: ["owner", "admin", "fullaccess", "keyholder"],
    G35: ["qsearch"],
    G39: ["owner"],
  };
  const pov = () => document.body.dataset.pov || "user";
  const read = () => {
    try {
      return JSON.parse(localStorage.getItem(storeKey)) || {};
    } catch {
      return {};
    }
  };
  const data = read();
  const actor = () => data.sessionUserByPov?.[pov()] || pov();
  const role = () => {
    const base = actor() === pov() ? pov() : "user";
    const grant = data.mobilityOps?.team?.[actor()];
    return ["user","guest","talent","promoter","admin"].includes(base) &&
      ["user","promoter","admin"].includes(grant) ? grant : base;
  };
  const allowed = (id) => !grant[id] || grant[id].includes(role());
  function save() {
    try {
      localStorage.setItem(storeKey, JSON.stringify(data));
      document.dispatchEvent(new Event("demo:work-saved"));
      return true;
    } catch {
      notify(
        "Browser storage is full or unavailable. Changes last for this visit.",
      );
      return false;
    }
  }
  const h = (s) =>
    String(s ?? "").replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );
  const dialog = document.createElement("dialog");
  dialog.className = "flow-sheet";
  dialog.setAttribute("aria-labelledby", "flowTitle");
  dialog.innerHTML =
    '<header class="flow-head"><button type="button" data-flow-back aria-label="Back">‹ Back</button><span data-flow-world></span><button type="button" data-flow-close aria-label="Close drawer">Close</button></header><div class="flow-scroll"><h1 id="flowTitle" tabindex="-1"></h1><section class="flow-content"></section></div><div class="flow-discard" hidden><strong>Discard your changes?</strong><div><button type="button" data-flow-keep>Keep editing</button><button type="button" data-flow-discard>Discard draft</button></div></div>';
  document.body.append(dialog);
  let content = dialog.querySelector(".flow-content");
  const scroller = dialog.querySelector(".flow-scroll"),
    heading = dialog.querySelector("h1");
  let current = null,
    origin = null,
    pending = null,
    historyMove = false;
  function notify(text) {
    if (window.GovToast) GovToast.show({ title: text });
  }
  const shared = {
    G01: ["textInvite", "inviteAction", "mode", "shared"],
    G28: ["textInvite", "inviteAction"],
    G03: ["member"],
    G06: ["scope", "date", "type", "age", "admission", "q"],
    G07: ["event", "occurrence"],
    G09: ["event", "occurrence"],
    G13: ["id"],
    G14: ["id"],
    G15: ["id"],
    G16: ["id"],
    G17: ["id", "eventsOnly", "eventId"],
    G18: ["id"],
    G19: ["id"],
    G20: ["id"],
    G21: ["id"],
    G23: ["id"],
    G24: ["id"],
    G25: ["id", "day"],
    G29: ["resource"],
    G30: ["record", "q", "scope", "age"],
    G36: ["topic"],
  };
  function link(id, params = {}) {
    const u = new URL(location.pathname, location.origin);
    u.searchParams.set("flow", id);
    for (const k of Object.hasOwn(shared, id) ? shared[id] : [])
      if (typeof params[k] === "string" || typeof params[k] === "number")
        u.searchParams.set(k, String(params[k]).slice(0, 200));
    return u;
  }
  function registration(id, route) {
    if (routes.has(id)) throw Error("Duplicate drawer " + id);
    routes.set(id, route);
  }
  function render(focus = false) {
    if (!current) return;
    const frame = current;
    const searchField =
      !focus &&
      frame.id === "G30" &&
      content.contains(document.activeElement) &&
      document.activeElement.matches('input[name="q"]')
        ? document.activeElement
        : null;
    const selection = searchField && [
      searchField.selectionStart,
      searchField.selectionEnd,
    ];
    const route = routes.get(frame.id);
    const world = flowWorlds[Number(frame.id.slice(1)) - 1] || "hub";
    dialog.style.setProperty("--flow-accent", colors[world]);
    dialog.querySelector("[data-flow-world]").textContent =
      names[world] + " · Demo B";
    heading.textContent =
      route && allowed(frame.id) ? route.title : "Unavailable";
    const staff = ["G32","G33","G34","G35","G39"].includes(frame.id) ||
      (frame.id==="G10" && frame.params?.mode==="queue");
    const worldLabel = dialog.querySelector("[data-flow-world]");
    dialog.classList.toggle("flow-staff",staff);
    worldLabel.hidden = staff;
    // The header carries the tool name once, with the original Back history.
    if(staff) worldLabel.after(heading);
    else scroller.prepend(heading);
    const nextRoot = document.createElement("section");
    nextRoot.className = "flow-content";
    content.replaceWith(nextRoot);
    content = nextRoot;
    frame.dirty = false;
    if (!route || !allowed(frame.id))
      content.textContent =
        "This view is unavailable for the selected demo member.";
    else
      route.render({
        root: content,
        setTitle: title => { if (current === frame) heading.textContent=title; },
        data,
        save,
        go: open,
        back,
        close,
        refresh: () => {
          if (current === frame) render();
        },
        role: role(),
        user: actor(),
        params: frame.params,
        notify,
        h,
        openThread: (thread, title, options = {}) =>
          open("G05", { ...options, thread, title }),
        shareUrl: (id, params) => link(id, params).href,
      });
    if (selection) {
      const field = content.querySelector('input[name="q"]');
      if (field) {
        field.focus({ preventScroll: true });
        field.setSelectionRange(...selection);
      }
    }
    if (focus) {
      scroller.scrollTop = frame.scroll || 0;
      heading.focus({ preventScroll: true });
    }
  }
  function focusKey(el) {
    return el instanceof Element
      ? [
          el.tagName,
          el.getAttribute("name"),
          el.getAttribute("aria-label"),
          el.textContent.trim(),
        ].join("|")
      : "";
  }
  function open(id, params = {}) {
    if (!routes.has(id)) {
      notify("This view is unavailable.");
      return;
    }
    if (!current) {
      frames.clear();
      origin = document.activeElement;
      dialog.showModal();
    } else {
      current.scroll = scroller.scrollTop;
      current.focus = document.activeElement;
      current.focusKey = focusKey(current.focus);
      current.identity = actor();
    }
    const frame = {
      key: crypto.randomUUID(),
      id,
      params,
      depth: (current?.depth || 0) + 1,
      scroll: 0,
    };
    current = frame;
    frames.set(frame.key, frame);
    history.pushState({ demoFlow: frame.key }, "", link(id, params));
    render(true);
  }
  function end() {
    current = null;
    if (dialog.open) dialog.close();
    origin?.focus?.({ preventScroll: true });
    pending = null;
    dialog.querySelector(".flow-discard").hidden = true;
    content.replaceChildren();
    /* Inline boards share the same data the sheet flows just changed
       (a ride planned in the form sheet, a place followed): repaint
       them as the sheet closes, the way a POV change repaints them,
       so an inline list never sits stale behind a finished flow. */
    for (const frame of [...inlineFrames.values()]) renderInline(frame);
  }
  function confirm(action) {
    if (!current?.dirty) {
      action();
      return;
    }
    pending = action;
    dialog.querySelector(".flow-discard").hidden = false;
    dialog.querySelector("[data-flow-keep]").focus();
  }
  function move(delta) {
    if (historyMove) return;
    historyMove = true;
    history.go(delta);
  }
  function back() {
    if (current) confirm(() => move(-1));
  }
  function close() {
    if (current) confirm(() => move(-current.depth));
  }
  function restored(event) {
    historyMove = false;
    const next = frames.get(event.state?.demoFlow);
    if (next) {
      if (!dialog.open) dialog.showModal();
      current = next;
      render(true);
      if (next.identity === actor() && next.focusKey) {
        const match = [
          ...content.querySelectorAll("button,a,input,select,textarea"),
        ].find((el) => focusKey(el) === next.focusKey);
        match?.focus({ preventScroll: true });
      }
    } else end();
  }
  window.addEventListener("popstate", (event) => {
    if (current?.dirty && !historyMove) {
      const leaving = current;
      history.pushState(
        { demoFlow: leaving.key },
        "",
        link(leaving.id, leaving.params),
      );
      confirm(() => move(-1));
      return;
    }
    restored(event);
  });
  function dismissPrompt() {
    dialog.querySelector(".flow-discard").hidden = true;
    pending = null;
  }
  dialog.querySelector("[data-flow-keep]").onclick = () => {
    dismissPrompt();
    content.querySelector("input,textarea,select,button")?.focus();
  };
  dialog.querySelector("[data-flow-discard]").onclick = () => {
    const action = pending;
    dismissPrompt();
    if (current) current.dirty = false;
    action?.();
  };
  dialog.querySelector("[data-flow-back]").onclick = back;
  dialog.querySelector("[data-flow-close]").onclick = close;
  dialog.addEventListener("cancel", (e) => {
    e.preventDefault();
    if (pending) dismissPrompt();
    else back();
  });
  dialog.addEventListener("keydown", (e) => {
    e.stopPropagation();
    if (e.key === "Escape") {
      e.preventDefault();
      if (pending) dismissPrompt();
      else back();
    }
  });
  function markDirty(e) {
    if (
      current &&
      e.target.closest("form") &&
      !["G06","G14","G26","G29","G30"].includes(current.id) &&
      !e.target.matches("[type=search]")
    )
      current.dirty = true;
  }
  scroller.addEventListener("input", markDirty);
  scroller.addEventListener("change", markDirty);
  // A submit attempt can fail validation or an async upload. Successful
  // handlers render their next state, which clears the frame's dirty flag.
  window.addEventListener("beforeunload", (event) => {
    if (!current?.dirty) return;
    event.preventDefault();
    event.returnValue = "";
  });
  document.addEventListener("demo:afterz-pov", () => {
    if (current) {
      current.dirty = false;
      dismissPrompt();
      render(true);
    }
    document
      .querySelectorAll("[data-flow-entry]")
      .forEach((el) => (el.hidden = !allowed(el.dataset.flowEntry)));
  });
  window.addEventListener("storage", (event) => {
    if (event.key !== storeKey || !event.newValue) return;
    const latest = read();
    Object.keys(data).forEach((key) => delete data[key]);
    Object.assign(data, latest);
    document.dispatchEvent(new Event("demo:afterz-pov"));
    if (current && !current.dirty) render();
  });
  function start() {
    const u = new URL(location.href),
      id = u.searchParams.get("flow");
    if (!id) return;
    const params = {};
    for (const key of Object.hasOwn(shared, id) ? shared[id] : [])
      if (u.searchParams.has(key))
        params[key] = u.searchParams.get(key).slice(0, 200);
    u.searchParams.delete("flow");
    for (const k of Object.hasOwn(shared, id) ? shared[id] : [])
      u.searchParams.delete(k);
    history.replaceState(null, "", u);
    const world = flowWorlds[Number(id.slice(1)) - 1];
    if (world) window.__setWorld?.(world, true);
    if (routes.has(id)) open(id, params);
    else open("G38", { missing: true });
  }
  /* Inline boards (Dec 10, Tucker): the filter-and-list screens no longer
     rise as a bottom sheet over their section. They render inline in the
     world section that links to them — same route, same data, same
     plumbing; only the container changes. Forms (compose/edit) and the
     Placez/Outzide detail views still open in the sheet, as before. */
  const INLINE_IDS = new Set([
    "G06",
    "G13",
    "G14",
    "G16",
    "G17",
    "G18",
    "G19",
    "G20",
    "G21",
    "G23",
    "G26",
    "G27",
    "G29",
    "G31",
  ]);
  const inlineFrames = new Map();
  function inlineFormParams(id, p) {
    if (!p) return false;
    if (p.view === "compose" || p.view === "edit") return true;
    if ((id === "G14" || id === "G23") && p.id) return true;
    /* G27's plan views are forms (FORM LAW): the mode form cards keep
       opening from the left; the home and ride-detail views are inline. */
    if (id === "G27" && p.mode) return true;
    /* G13's Add-a-place form and its receipt stay in the sheet (FORM
       LAW); the stewardship controls themselves are inline. */
    if (id === "G13" && (p.view === "add" || p.view === "receipt"))
      return true;
    return false;
  }
  function renderInline(frame) {
    const route = routes.get(frame.id);
    const world = flowWorlds[Number(frame.id.slice(1)) - 1] || "hub";
    frame.host.style.setProperty("--flow-accent", colors[world]);
    if (!route || !allowed(frame.id)) {
      frame.host.textContent =
        "This view is unavailable for the selected demo member.";
      return;
    }
    route.render({
      root: frame.host,
      data,
      save,
      go: (id, params = {}) => {
        if (id === frame.id && !inlineFormParams(id, params)) {
          frame.params = params;
          renderInline(frame);
        } else open(id, params);
      },
      back: () => inlineBack(frame),
      close: () => closeInline(frame.host),
      refresh: () => {
        if (inlineFrames.get(frame.host) === frame) renderInline(frame);
      },
      role: role(),
      user: actor(),
      params: frame.params,
      notify,
      h,
      openThread: (thread, title, options = {}) =>
        open("G05", { ...options, thread, title }),
      shareUrl: (id, params) => link(id, params).href,
    });
  }
  function inlineBack(frame) {
    const p = { ...frame.params };
    if (p.view) {
      delete p.view;
      frame.params = p;
      renderInline(frame);
      return;
    }
    if (p.id) {
      delete p.id;
      frame.params = p;
      renderInline(frame);
      return;
    }
    if (p.eventsOnly || p.eventId) {
      delete p.eventsOnly;
      delete p.eventId;
      frame.params = p;
      renderInline(frame);
      return;
    }
    closeInline(frame.host);
  }
  function openInline(id, params, host, onClose) {
    if (!routes.has(id)) {
      notify("This view is unavailable.");
      return;
    }
    let frame = inlineFrames.get(host);
    if (!frame || frame.id !== id) {
      frame = { id, params: { ...params }, host, onClose };
      inlineFrames.set(host, frame);
    } else {
      frame.params = { ...params };
      frame.onClose = onClose;
    }
    host.hidden = false;
    renderInline(frame);
  }
  function closeInline(host) {
    const frame = inlineFrames.get(host);
    if (!frame) return;
    inlineFrames.delete(host);
    host.hidden = true;
    host.replaceChildren();
    frame.onClose?.();
  }
  document.addEventListener("demo:afterz-pov", () => {
    for (const frame of [...inlineFrames.values()]) {
      if (!allowed(frame.id)) closeInline(frame.host);
      else renderInline(frame);
    }
  });
  window.DemoFlows = {
    register: registration,
    refresh: () => {
      if (current && !current.dirty) render();
    },
    open,
    back,
    close,
    allowed,
    inlineOk: (id) => INLINE_IDS.has(id),
    inlineFormParams,
    openInline,
    closeInline,
    start,
    user: actor,
    assignmentRoles: () => {
      const me=actor(), s=data.memberEvents;
      const roles=Object.values(s?.team||{}).map(t=>t.owner===me?"Event owner":t.members?.[me]);
      if (s?.published?.some(e=>e.host===me && !s.team[e.id])) roles.push("Event owner");
      if (!s?.team?.locker && me==="promoter") roles.push("Event owner");
      if (!s?.team?.locker && me==="doorstaff") roles.push("Door staff");
      return roles.filter(Boolean);
    },
    role,
    link,
    hasDraft: () => !!current?.dirty,
    openRoomInbox: (tab = "msg") => {
      document.getElementById("mailBtn").click();
      window.ibShowTab?.(tab);
    },
    get params() {
      return current?.params;
    },
    get current() {
      return current?.id;
    },
    get ids() {
      return [...routes.keys()];
    },
  };
  /* G30 Search lives in the lip search now (Dec 10, Tucker): the drop-in
     search panel carries G30's scope chips and its grouped results
     inline — the sheet route is retired. The panel's own input drives
     the route in embed mode (no second search box), so focus never
     leaves the field while results repaint underneath it. The worlds
     browse list stays for the empty query. */
  const svPanel = document.getElementById("searchview");
  const svInput = document.getElementById("menuSearch");
  const svHost = document.getElementById("searchG30");
  const svWorlds = document.getElementById("searchWorlds");
  if (svPanel && svInput && svHost) {
    let svScope = "All",
      svTimer = null;
    const svDrive = () => {
      const q = svInput.value.trim();
      if (svWorlds) svWorlds.style.display = q ? "none" : "";
      openInline("G30", { embed: true, q, scope: svScope }, svHost);
    };
    svInput.addEventListener("input", () => {
      clearTimeout(svTimer);
      if (!svInput.value.trim()) {
        svDrive();
        return;
      }
      svTimer = setTimeout(svDrive, 250);
    });
    svPanel.querySelectorAll("[data-search-scope]").forEach((chip) => {
      chip.addEventListener("click", () => {
        svScope = chip.getAttribute("data-search-scope") || "All";
        svPanel.querySelectorAll("[data-search-scope]").forEach((x) => {
          const on = x === chip;
          x.classList.toggle("on", on);
          x.setAttribute("aria-pressed", String(on));
        });
        svDrive();
      });
    });
    new MutationObserver(() => {
      if (svPanel.classList.contains("open")) svDrive();
      else closeInline(svHost);
    }).observe(svPanel, { attributes: true, attributeFilter: ["class"] });
  }
  const railInput = document.getElementById("railSearchInput");
  const railHost = document.getElementById("railResults");
  if (railInput && railHost) {
    let timer;
    const drive = () => {
      clearTimeout(timer);
      const q = railInput.value.trim();
      const visible = document.body.classList.contains("rail-searching") && !!q;
      railHost.classList.toggle("show", visible);
      if (visible) openInline("G30", { rail: true, q }, railHost);
      else closeInline(railHost);
    };
    railInput.addEventListener("input", () => {
      clearTimeout(timer);
      if (!railInput.value.trim()) drive();
      else timer = setTimeout(drive, 200);
    });
    new MutationObserver(drive).observe(document.body, {
      attributes: true,
      attributeFilter: ["class"],
    });
  }
})();
