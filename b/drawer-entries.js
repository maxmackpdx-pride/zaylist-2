/* Contextual routes from the installed drawer shell. Public cards keep their original faces. */
(() => {
  "use strict";
  const api = window.DemoFlows;
  const $ = (s, root = document) => root.querySelector(s);
  const world = (name) => $('.world[data-world="' + name + '"]');
  const CHEV_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="m9 18 6-6-6-6"/></svg>';
  function entries(parent, items, before = null) {
    if (!parent) return;
    const nav = document.createElement("nav");
    nav.className = "flow-entries";
    nav.setAttribute("aria-label", "Related actions");
    /* Dec 10 (Tucker): the board/list flows open inline under this row in
       their own section — no bottom sheet. One board at a time per row;
       tapping the active pill again closes it. Entries outside a world
       section (You pane, About) keep opening the sheet. */
    let inlineHost = null,
      inlineBtn = null;
    const clearInlineUi = () => {
      if (inlineBtn) {
        inlineBtn.classList.remove("on");
        inlineBtn.setAttribute("aria-expanded", "false");
        inlineBtn = null;
      }
    };
    const inWorld = !!parent.closest(".world");
    const inYouPane = !!parent.closest('[data-ib-pane="you"]');
    for (const [title, id, params = {}, roles] of items) {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = title;
      if (params && params.chev) b.insertAdjacentHTML("beforeend", CHEV_SVG);
      b.dataset.flowEntry = id;
      if (roles) b.dataset.flowRoles = roles;
      b.hidden =
        !api.allowed(id) || (!!roles && !roles.split(" ").includes(api.role()));
      /* Inline homes: a world section, plus one exception — G31's
         settings section lives in the You pane, where its trigger
         already sits (Dec 10, Tucker). Entries whose params are a form
         (compose/edit, G13's Add-a-place) keep the sheet: FORM LAW. */
      const canInline =
        typeof api.openInline === "function" &&
        api.inlineOk?.(id) &&
        (inWorld || (id === "G31" && inYouPane)) &&
        !api.inlineFormParams?.(id, params);
      if (canInline) {
        b.setAttribute("aria-expanded", "false");
        b.onclick = () => {
          if (inlineBtn === b && inlineHost && !inlineHost.hidden) {
            api.closeInline(inlineHost);
            return;
          }
          if (!inlineHost) {
            inlineHost = document.createElement("div");
            inlineHost.className = "flow-inline";
            inlineHost.hidden = true;
            nav.after(inlineHost);
          }
          clearInlineUi();
          inlineBtn = b;
          b.classList.add("on");
          b.setAttribute("aria-expanded", "true");
          api.openInline(id, params, inlineHost, clearInlineUi);
        };
      } else {
        b.onclick = () => api.open(id, params);
      }
      nav.append(b);
    }
    parent.insertBefore(nav, before);
  }
  const roomLinks = {
    hub: [
      ["Activity", "G04"],
      ["People", "G04", { tab: "People" }],
      ["Pass wallet", "G12"],
    ],
    placez: [
      ["Directory filters", "G14"],
      ["Add a place", "G13", { view: "add" }],
      ["Map layers", "G26"],
    ],
    outzide: [
      ["Explore destinations", "G23"],
      ["Plan a visit", "G24"],
      ["At the beach", "G25"],
      ["Map layers", "G26"],
    ],
    scenez: [["Membership and boards", "G15"]],
    gigz: [
      ["Jobs and talent", "G20"],
      ["My assignments", "G20", { view: "assignments" }],
    ],
    /* glitz: no pill row (Dec 11, Tucker — "please again remove this
       area"). The three boards live inside their own sections now;
       glitz-market.js mounts them inline (Sellz board in Sellz, Giftz
       board in Giftz, Glitz Board at the foot of Artitz). */
    mizzed: [
      ["Connections and replies", "G17"],
      ["By event", "G17", { eventsOnly: "1" }],
      ["Mizzed Board", "G16", { chev: 1 }],
    ],
    ridez: [["My rides and matches", "G27"]],
    eventz: [["Discover Eventz", "G06"]],
    houz: [
      ["Housing listings", "G21"],
      ["Household requests", "G22"],
    ],
    afterz: [["Invitations and guest lists", "G28"]],
  };
  // Reuse the same route guards and inline panels as the rest of the drawer.
  const grid = $('[data-hb-pane="work"] .hb-grid',world("hub"));
  const firstPersonal = $(".hb-hearts",grid);
  function workspace(title, caption, color, actions, roles) {
    const tile = document.createElement("section");
    tile.className = "hb-work";
    tile.dataset.workspace = title;
    tile.style.setProperty("--work",color);
    if (roles) tile.dataset.hubRoles = roles;
    const heading = document.createElement("h3");
    heading.textContent = title;
    const detail = document.createElement("p");
    detail.textContent = caption;
    tile.append(heading,detail);
    if(title==="Admin tools"||title==="Owner desk")document.getElementById("staffTools").append(tile);
    else grid.insertBefore(tile,firstPersonal);
    entries(tile,actions);
    tile.querySelector("nav").setAttribute("aria-label",title);
  }
  workspace("Event team","Assignments, crews and guest lists","var(--tok-houz)",[
    ["Manage event","G11",{assigned:"manage"}],
    ["Team & talent","G11",{assigned:"team",tab:"Team"}],
    ["List an event","G10"],
    ["Guest lists","G12",{assigned:"door",view:"lists"}],
    ["Send update","G11",{assigned:"team",tab:"Updates"}],
    ["Event Mode","G12",{assigned:"door",view:"door"}],
  ]);
  function eventAccess(){
    const roles = api.assignmentRoles();
    const has = (...kinds)=>roles.some(r=>kinds.includes(r));
    const lead=has("Event owner","Event admin","Cohost");
    const door=has("Event owner","Cohost","Door staff","Bar staff");
    const title=api.role()==="promoter"?"Promoter kit":has("Door staff","Bar staff")&&!lead?"Door & bar":"Event team";
    const tile=grid.querySelector('[data-workspace="Event team"]');
    tile.querySelector("h3").textContent=title;
    tile.querySelector('[data-flow-entry="G12"]').textContent=has("Bar staff")&&!lead?"Drink list":"Guest lists";
    const access=[lead||has("Editor"),lead,api.role()==="promoter",door,lead,door];
    tile.querySelectorAll("[data-flow-entry]").forEach((button,i)=>button.hidden=!access[i]);
    tile.hidden=!access.some(Boolean);
    const work=$('[data-hb-tab="work"]');
    work.hidden=!grid.querySelector(".hb-work:not([hidden])");
    $("#youWork").hidden=work.hidden && !api.allowed("G32");
    if(work.hidden && work.classList.contains("on")) window.hubShowTab?.("hub");
  }
  document.addEventListener("demo:work-saved",eventAccess);
  workspace("Venue desk","Eagle Portland · Door and bar redemptions","#ff64b7",[
    ["Venue team","G13",{id:"5"},"placezowner venueowner"],
    ["Venue details","G14",{id:"5"},"placezowner venueowner"],
  ],"placezowner venueowner");
  workspace("Owner desk","Site access and operations","#ffce47",[
    ["Members","G34",{tab:"Members"}],
    ["Promoters","G34",{tab:"Promoters"}],
    ["Site team","G34",{tab:"Team"}],
    ["Audit log","G33"],
    ["Review permissions","G33",{tab:"Team"}],
    ["Place & scene links","G33",{tab:"Place/Scene links"}],
    ["Push & Inbox","G33",{tab:"Broadcast"}],
    ["Operations","G39"],
  ],"owner");
  workspace("Admin tools","Submissions and moderation","#bf9bff",[
    ["Review queue","G32"],
    ["Eventz & Gigz","G34",{tab:"Eventz"},"owner admin fullaccess"],
    ["Promoters","G34",{tab:"Promoters"},"admin fullaccess"],
    ["Activity stats","G34",{tab:"Activity"},"owner fullaccess"],
    ["Sponsors","G34",{tab:"Sponsors"},"owner"],
  ]);
  workspace("Workspace","Your assignments and listings","#a5fb52",[
    ["Scene team","G15",{},"scenezadmin"],
    ["Research workspace","G35"],
    ["Talent assignments","G20",{view:"assignments"},"talent"],
    ["Managed listings","G21",{view:"manage"},"propmanager"],
  ]);
  function refreshWorkspaces(){
    for(const tile of world("hub").querySelectorAll(".hb-work")){
      const roles=tile.dataset.hubRoles;
      tile.hidden=roles ? !roles.split(" ").includes(api.role()) : !tile.querySelector("[data-flow-entry]:not([hidden])");
      const inline=tile.querySelector(".flow-inline");
      if(inline && !inline.hidden) api.closeInline(inline);
    }
    eventAccess();
    $("#youWork .dt").textContent = api.allowed("G32") ? "Hub admin" : "Work";
    for (const tab of ["owner","admin"]) {
      const t = $('[data-ib-tab="' + tab + '"]');
      const available = api.allowed(tab==="owner"?"G33":"G32");
      t.style.display = available ? "" : "none";
      if(!available && t.classList.contains("on")) window.ibShowTab("msg");
    }
  }
  entries($('[data-ib-pane="admin"]'),[
    ["Open cases","G32"], ["Assigned to me","G32",{tab:"Mine"}],
    ["Event submissions & claims","G10",{mode:"queue"},"owner admin fullaccess"],
    ["Decision history","G32",{tab:"History"}],
  ]);
  entries($('[data-ib-pane="owner"]'),[
    ["Contact & support","G33",{tab:"Owner inbox"}],
    ["Escalations","G32",{tab:"Escalated"}],
    ["Access requests","G10",{mode:"queue"}],
  ]);
  refreshWorkspaces();
  for (const [room, items] of Object.entries(roomLinks)) {
    let node = world(room);
    if (room === "hub") node = node.querySelector('[data-hb-pane="hub"]') || node;
    let anchor = null;
    if (room === "eventz") node = node.querySelector("#ezr") || node;
    else if (room !== "hub") anchor = node.children[room === "scenez" ? 1 : 2] || null;
    entries(node, items, anchor);
  }
  const you = $('[data-ib-pane="you"] .dm-items');
  entries(
    you,
    [
      ["Account and recovery", "G01"],
      ["View my profile", "G03"],
      ["Settings & notifications", "G31"],
      ["App and offline access", "G38"],
    ],
    null,
  );
  const rows = Array.from(you.querySelectorAll(":scope > .dm-item"));
  rows.find(row=>row.textContent.trim()==="Settings")?.remove();
  you.prepend($("#youPasses"), $("#youInbox"), $("#youWork"), $("#youSchedule"));
  you.append($("#youAbout"));
  /* Dec 9: these sit in the same list as Edit Profile, My Schedule and the rest,
     so they take the same row format instead of pills. */
  you?.querySelectorAll(":scope > .flow-entries > button").forEach((b) => {
    b.classList.add("dm-item");
    const t = document.createElement("span");
    t.className = "dt";
    t.textContent = b.textContent;
    b.textContent = "";
    b.append(t);
  });
  // Profile and settings expand in place. Keep notification controls inside Settings.
  function branch(label,children){
    const group=document.createElement("details"), summary=document.createElement("summary");
    group.className="you-branch";summary.textContent=label;
    group.append(summary,...children);you.insertBefore(group,$("#youAbout"));
    group.addEventListener("toggle",()=>{
      if(group.open)you.querySelectorAll(".you-branch").forEach(other=>{if(other!==group)other.open=false;});
    });
  }
  branch("Profile & posts",[$('[data-flow-entry="G03"]',you),...rows.filter(r=>["Edit Profile","My Posts"].includes(r.textContent.trim()))]);
  branch("Settings & access",[$(".flow-entries",you)]);
  entries(
    $("#about .dm-panel"),
    [["Help and information", "G36"]],
    $("#about .dm-items"),
  );
  entries($("#hubGuest"), [
    ["Pass wallet", "G12"],
    ["Activity", "G04"],
  ]);
  entries($("#hubOwner"), [
    ["Owner Desk", "G33"],
    ["Operations", "G39"],
  ]);
  const join=document.createElement("button");
  join.type="button";join.className="mini-btn2";join.textContent="Create account";
  join.onclick=()=>api.open("G01",{mode:"create"});
  $("#homeLogin").after(join);
  function updateHome() {
    const guest = api.role() === "visitor";
    join.hidden=!guest;join.style.display=guest?"":"none";
    $("#homeLogin").textContent = guest ? "Sign in" : "Open my Hub";
    $("#home .home-note").textContent = guest
      ? "Browse the public demo or sign in to save your schedule."
      : "Your passes, activity and workspaces are in the Hub.";
    $("#home").setAttribute("aria-label", "Zaylist home");
    var __hb = $("#homeBtn"); if (__hb) __hb.setAttribute("aria-label", "Home");
  }
  updateHome();
  document.addEventListener("demo:afterz-pov", () => {
    updateHome();
    document.querySelectorAll("[data-flow-roles]").forEach((b) => {
      b.hidden =
        !b.dataset.flowRoles.split(" ").includes(api.role()) ||
        !api.allowed(b.dataset.flowEntry);
    });
    refreshWorkspaces();
  });
  // Retain the selected native record so the next action opens that same object.
  const chosen = {
    event: "locker",
    place: "eagle",
    spot: "rooster",
    board: "",
    scene: "pdx-pah",
  };
  const spotKey = (k) =>
    ({
      rooster: "rooster-rock",
      sauvie: "sauvie-island",
      silverfalls: "silver-falls-state-park",
      trillium: "trillium-lake",
      timberline: "timberline-trail",
    })[k] || k;
  const placeKey = (k) =>
    ({ cc: "ccs", sportsbra: "the-sports-bra", mistacones: "mis-tacones" })[
      k
    ] || k;
  const forms = {
    posthousing: ["G21", { view: "compose" }],
    postmizzed: ["G17", { view: "compose" }],
    postgig: ["G20", { view: "compose", kind: "Hiring" }],
    offertalent: ["G20", { view: "compose", kind: "Available" }],
    riderequest: ["G27", { mode: "Get a ride" }],
    rideoffer: ["G27", { mode: "Give a ride" }],
    ridehome: ["G27", { mode: "Ride Home" }],
  };
  function capture(e) {
    const target = e.target;
    if (
      !target.closest ||
      target.closest(".flow-sheet,.flow-entries,.home-discover")
    )
      return;
    const launch = (id, params = {}) => {
      e.preventDefault();
      e.stopImmediatePropagation();
      api.open(id, params);
    };
    const inboxTrigger=target.closest("#mailBtn,[data-open-inbox]");
    if(inboxTrigger&&api.role()==="visitor")
      return launch("G01",{mode:"signin",fromInbox:inboxTrigger.dataset.ib||"msg"});
    if (target.closest("#avatarBtn") && api.role() === "visitor")
      return launch("G01", { mode: "signin" });
    /* Map layers live in the map's own chrome now (Dec 10, Tucker): the
       chrome button toggles an inline layers panel hanging off the map
       controls — the G26 sheet no longer rises. The click is fully
       owned here so the button's old pins-off toggle does not also
       fire underneath the panel. */
    const layersBtn = target.closest("#mapLayers");
    if (layersBtn) {
      e.preventDefault();
      e.stopImmediatePropagation();
      e.stopPropagation();
      const panel = document.getElementById("mapLayersPanel");
      if (panel && typeof api.openInline === "function") {
        if (panel.hidden) api.openInline("G26", {}, panel);
        else api.closeInline(panel);
        layersBtn.setAttribute("aria-pressed", String(!panel.hidden));
      } else {
        api.open("G26");
      }
      return;
    }
    if (target.closest("#homeLogin") && api.role() === "visitor")
      return launch("G01", { mode: "signin" });
    if (target.closest("#youSchedule"))
      return launch("G08", { view: "schedule" });
    if (target.closest("#youInbox,#youPasses,#youWork")) {
      e.preventDefault();
      e.stopImmediatePropagation();
      if(target.closest("#youInbox")) return window.ibShowTab("msg");
      const work = !!target.closest("#youWork");
      if(work && $("#youWork").hidden) return;
      $('#inbox [data-dm-close]').click();
      window.__setWorld("hub",true);
      window.__snapTo("full");
      window.hubShowTab(work ? (api.allowed("G32") ? "admin" : "work") : "night");
      return;
    }
    if (target.closest("#scanBtn")) return launch("G12", { view: "door" });
    if (target.closest("#flyerwall .fx-blank")) return launch("G10");
    const youItem = target.closest('[data-ib-pane="you"] [data-dm-dismiss]');
    if (youItem) {
      const label = youItem.textContent.trim();
      const id = {
        "Edit Profile": "G02",
        "My Posts": "G16",
        Settings: "G31",
      }[label];
      if (id)
        return launch(id, {
          view: label === "My Posts" ? "My posts" : "Saved",
        });
    }
    const formButton = target.closest("[data-form]");
    const key = formButton?.dataset.form;
    if (typeof window.openForm === "function" && (key === "hostafterz" || key === "hostouting")) {
      e.preventDefault();
      e.stopImmediatePropagation();
      const detail = target.closest("#openLayerBody");
      if (key === "hostouting") {
        window.openForm("hostOuting", detail ? { spot: chosen.spot } : {});
      } else {
        const event = formButton.dataset.hostEvent ||
          formButton.closest(".ev-card")?.querySelector("[data-open-event]")?.dataset.openEvent ||
          (detail ? chosen.event : "");
        window.openForm(event ? "afterzEvent" : "afterzStandalone", {
          event,
          hostTiming: formButton.dataset.hostTiming,
        });
      }
      return;
    }
    if (forms[key]) return launch(...forms[key]);
    const ev = target.closest("[data-open-event],[data-ev],[data-expand-cd]");
    if (ev && !ev.closest("#evcBody"))
      chosen.event = ev.dataset.openEvent || ev.dataset.ev || "locker";
    const place = target.closest("[data-open-place],[data-place]");
    if (place)
      chosen.place = placeKey(place.dataset.openPlace || place.dataset.place);
    const spot = target.closest("[data-open-spot],[data-spot]");
    if (spot) chosen.spot = spot.dataset.openSpot || spot.dataset.spot;
    const scene = target.closest("[data-sz-open-scene]");
    if (scene) chosen.scene = scene.dataset.szOpenScene;
    const board = target.closest("[data-open-board]");
    if (board) chosen.board = board.dataset.openBoard;
    const eventCard = target.closest(".ev-card");
    if (eventCard) {
      const node = eventCard.querySelector("[data-open-event],[data-ev]");
      const event = node?.dataset.openEvent || node?.dataset.ev;
      if (event && target.closest("[data-rsvp],[data-heart]"))
        return launch("G08", { event });
      if (event && target.closest('[data-goto-world="ridez"]'))
        return launch("G27", { event });
    }
    // The event card's own buttons are NOT flow doors: [data-evc-going],
    // [data-evc-save2] and #evcSched are the card's one RSVP state (the
    // RSVP form owns the going button), [data-ol-sched] has its own
    // handler, and the footer tickets/share buttons carry the card's
    // own stub actions. Launching G08/G09 from them opened the modal
    // flow sheet ON TOP of the native action and nothing ever closed
    // it — the sheet stayed open over the dock and swallowed later
    // taps (the nightproof2 step-5b stall). The flows stay reachable
    // from the card the intended way: the flow-entries nav augment()
    // adds ("Attendance and chat" G08, "Share or export" G09).
    if (target.closest('[data-sp-act="checkin"],[data-sp-act="chat"]'))
      return launch("G24", { id: spotKey(chosen.spot) });
  }
  document.addEventListener("click", capture, true);
  // Detail renderers rebuild their own panels. Attach actions only when a fresh record is drawn.
  function augment(id, items) {
    const host = document.getElementById(id);
    if (!host) return;
    function update() {
      if (
        !host.childElementCount ||
        host.querySelector(":scope > .flow-entries")
      )
        return;
      const list = items(host);
      if (list.length)
        entries(host, list, host.querySelector(":scope > .lk-area") || null);
    }
    new MutationObserver(update).observe(host, { childList: true });
    update();
  }
  const eventLinks = () => [
    ["Event details", "G07", { event: chosen.event }],
    ["Attendance and chat", "G08", { event: chosen.event }],
    ["Share or export", "G09", { event: chosen.event }],
    ["Claim this event", "G10", { event: chosen.event, mode: "claim" }],
  ];
  const placeLinks = () => [
    ["Directory details", "G14", { id: chosen.place }],
    ["Follow or claim", "G13", { id: chosen.place }],
  ];
  const spotLinks = () => [
    ["Destination details", "G23", { id: chosen.spot }],
    ["Plan a visit", "G24", { id: chosen.spot }],
    ...(["rooster-rock", "sauvie-island"].includes(chosen.spot)
      ? [["At the beach", "G25", { id: chosen.spot }]]
      : []),
  ];
  augment("openLayerBody", (host) =>
    host.querySelector("[data-ol-sched]")
      ? eventLinks()
      : host.querySelector("[data-ol-checkin]")
        ? placeLinks()
        : host.querySelector('[data-ol-tab="cond"]')
          ? spotLinks()
          : [["My Boardz", "G16"]],
  );
  augment("evcBody", (host) =>
    host.querySelector(".outing-card") ? [] : eventLinks(),
  );
  augment("plcBody", placeLinks);
  augment("spBody", spotLinks);
  augment("szViewScene", () => [
    ["Membership and moderation", "G15", { id: chosen.scene }],
  ]);
  api.start();
})();
