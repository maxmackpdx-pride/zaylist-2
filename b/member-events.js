/* Demo B member and event workspaces. All writes belong to this browser's fixture. */
(() => {
  "use strict";
  const api = window.DemoFlows;
  const h = (value) =>
    String(value ?? "").replace(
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
  const option = (values, current) =>
    values
      .map(
        (v) =>
          "<option" +
          (v === current ? " selected" : "") +
          ">" +
          h(v) +
          "</option>",
      )
      .join("");
  const field = (title, control) =>
    '<label class="me-field"><span>' +
    h(title) +
    "</span>" +
    control +
    "</label>";
  const input = (name, value = "", type = "text", extra = "") =>
    '<input name="' +
    name +
    '" type="' +
    type +
    '" value="' +
    h(value) +
    '" ' +
    extra +
    ">";
  const ME_CHEV =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="m6 9 6 6 6-6"/></svg>';
  /* Item 21 choice control: 7 options or fewer render as chips, more than
     7 as a browse list (a field button showing the current choice, opening
     a scrollable list of full-size rows). A proxy input carries the value
     under the field's name, so FormData readers work unchanged. */
  const select = (name, values, current) => {
    const cur = values.includes(current) ? current : values[0];
    const proxy =
      '<input type="text" class="me-choice-proxy" name="' +
      name +
      '" value="' +
      h(cur) +
      '" tabindex="-1" aria-hidden="true">';
    if (values.length <= 7)
      return (
        '<span class="me-choice" data-me-choice>' +
        proxy +
        values
          .map(
            (v) =>
              '<button type="button" class="me-button' +
              (v === cur ? " selected" : "") +
              '" data-me-val="' +
              h(v) +
              '" aria-pressed="' +
              (v === cur) +
              '">' +
              h(v) +
              "</button>",
          )
          .join("") +
        "</span>"
      );
    return (
      '<span class="me-choice me-choice-wide" data-me-choice>' +
      '<button type="button" class="me-button me-choice-btn" data-me-open aria-haspopup="listbox" aria-expanded="false"><span data-me-cur>' +
      h(cur) +
      "</span>" +
      ME_CHEV +
      "</button>" +
      proxy +
      '<span class="me-choice-rows" role="listbox" hidden>' +
      values
        .map(
          (v) =>
            '<button type="button" class="me-choice-row' +
            (v === cur ? " selected" : "") +
            '" role="option" aria-selected="' +
            (v === cur) +
            '" data-me-val="' +
            h(v) +
            '">' +
            h(v) +
            "</button>",
        )
        .join("") +
      "</span></span>"
    );
  };
  const textarea = (name, value = "", extra = "") =>
    '<textarea name="' + name + '" ' + extra + ">" + h(value) + "</textarea>";
  const btn = (cmd, label, key = "", style = "") =>
    '<button type="button" class="me-button ' +
    style +
    '" data-mcmd="' +
    h(cmd) +
    '" data-key="' +
    h(key) +
    '">' +
    h(label) +
    "</button>";
  const HEART_PATH =
    "M19.8 5.1a5 5 0 0 0-7.1 0l-.7.7-.7-.7a5 5 0 1 0-7.1 7.1l7.8 7.8 7.8-7.8a5 5 0 0 0 0-7.1Z";
  const heartBtn = (cmd, on, word, key = "") =>
    '<button type="button" class="me-button' +
    (on ? " selected" : "") +
    '" data-mcmd="' +
    h(cmd) +
    '" data-key="' +
    h(key) +
    '" aria-label="' +
    h(word) +
    '" aria-pressed="' +
    (on ? "true" : "false") +
    '"><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="' +
    HEART_PATH +
    '" fill="' +
    (on ? "currentColor" : "none") +
    '" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg> ' +
    h(word) +
    "</button>";
  const submit = (label) =>
    '<button type="submit" class="me-button primary">' + h(label) + "</button>";
  const buttons = (...items) =>
    '<div class="me-actions">' + items.join("") + "</div>";
  const note = (message) => '<p class="me-note">' + h(message) + "</p>";
  const row = (title, sub, action = "") =>
    '<article class="me-row"><div><strong>' +
    h(title) +
    "</strong><p>" +
    h(sub) +
    "</p></div>" +
    action +
    "</article>";
  const form = (cmd, content) =>
    '<form class="me-form" data-mform="' + cmd + '">' + content + "</form>";
  const unique = () =>
    crypto.randomUUID
      ? crypto.randomUUID()
      : Date.now().toString(36) + Math.random().toString(36).slice(2);
  const now = () => new Date().toISOString();
  const dateLabel = (value) => {
    const d = new Date(value);
    return (
      d.toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
      }) +
      " · " +
      d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })
    );
  };
  const RING_LABELS = [
    "Progress", "Rainbow", "Lesbian", "Gay Men", "Bisexual", "Transgender",
    "Nonbinary", "Pansexual", "Genderfluid", "Genderqueer", "Intersex",
    "Asexual", "Aromantic", "Agender", "Leather", "Bear", "Chain", "None",
  ];
  const normRing = (v) => (RING_LABELS.includes(v) ? v : "Progress");
  const safeUrl = (value) => {
    try {
      const u = new URL(value);
      return /^https?:$/.test(u.protocol) ? u.href : "";
    } catch {
      return "";
    }
  };
  const allowedImage = (value) =>
    /^data:image\/(?:jpeg|png|webp);base64,[a-z\d+/=]+$/i.test(value || "")
      ? value
      : "";
  const demoNames = ["Robin", "Jules", "Mika"];
  const profileMembers = () => [...new Set([...(window.DemoLandingActivity?.vipList() || []).map(m=>m.id), ...demoNames])];
  const eventMoment = "2026-12-02T12:00";
  /* Event categories are Tucker's 26 (Dec 11, 2026) — the only types an
     event can carry in this world, in this order. Age is a filter driven
     by the record's age field, never a type. */
  const EVENT_TYPES_26 = [
    "Dance Party", "Karaoke", "Drag", "Live Stage", "Social",
    "Trivia & Games", "Munches", "Support Groups", "Health & Services",
    "Classes & Workshops", "Wellness & Fitness", "Kink & Play",
    "Leather & Gear", "Arts & Culture", "Markets & Fundraisers",
    "Dance Classes", "Watch Parties", "Dating & Singles",
    "Crafts & Making", "Food & Meals", "Networking & Practical",
    "Book Clubs", "Vigils & Memorials", "Outdoors", "Bar Social",
    "Volunteering & Mutual Aid",
  ];
  /* The catalogue snapshot's recurring titles, placed once each. */
  const EVENT_TYPE_BY_TITLE = {
    "Midweek Hump": "Social",
    "Bi Sundays & Nude Yoga": "Wellness & Fitness",
    "Bear Mondays": "Social",
    "EveryBody Tuesdays": "Social",
    "Tuesday Community Health Clinic": "Health & Services",
    "Sexy Senior Social": "Social",
    "OMEN Wednesdays! (M4M)": "Social",
    "Thursdays Men4Men / Karaoke": "Karaoke",
    "GENDER GLOW Fridays!": "Social",
    "Saturday Bears and Cubs": "Social",
    "TranSocial": "Social",
    "TransMasc Social": "Social",
    "PDX Rated": "Kink & Play",
    "CumUnion Portland": "Kink & Play",
    "5th Saturday Puppy Pileup": "Kink & Play",
  };
  const EVENT_TYPE_LEGACY = {
    Dance: "Dance Party",
    "Club nights": "Dance Party",
    "Club Nights": "Dance Party",
    Arts: "Arts & Culture",
  };
  const EVENT_TYPE_KEYS = [
    ["karaoke", "Karaoke"],
    ["trivia", "Trivia & Games"],
    ["bingo", "Trivia & Games"],
    ["game night", "Trivia & Games"],
    ["drag", "Drag"],
    ["munch", "Munches"],
    ["support group", "Support Groups"],
    ["clinic", "Health & Services"],
    ["testing", "Health & Services"],
    ["workshop", "Classes & Workshops"],
    ["yoga", "Wellness & Fitness"],
    ["meditation", "Wellness & Fitness"],
    ["wellness", "Wellness & Fitness"],
    ["bdsm", "Kink & Play"],
    ["puppy", "Kink & Play"],
    ["kink", "Kink & Play"],
    ["leather", "Leather & Gear"],
    ["fundraiser", "Markets & Fundraisers"],
    ["market", "Markets & Fundraisers"],
    ["book club", "Book Clubs"],
    ["vigil", "Vigils & Memorials"],
    ["memorial", "Vigils & Memorials"],
    ["volunteer", "Volunteering & Mutual Aid"],
    ["mutual aid", "Volunteering & Mutual Aid"],
    ["hike", "Outdoors"],
    ["beach", "Outdoors"],
    ["outdoor", "Outdoors"],
    ["dance party", "Dance Party"],
  ];
  function eventType26(item, types) {
    for (const t of types || [])
      if (EVENT_TYPES_26.includes(t)) return t;
    for (const t of types || [])
      if (EVENT_TYPE_LEGACY[t]) return EVENT_TYPE_LEGACY[t];
    const title = (item && item.title) || "";
    if (EVENT_TYPE_BY_TITLE[title]) return EVENT_TYPE_BY_TITLE[title];
    const text = (
      title +
      " " +
      ((item && item.description) || "")
    ).toLowerCase();
    for (const [k, v] of EVENT_TYPE_KEYS) if (text.includes(k)) return v;
    return "Social";
  }
  const fixtureEvents = [
    [
      "locker",
      "The Locker Room",
      "Eagle Portland",
      "2026-12-02T21:00",
      "21+",
      "Door fee",
      "Dance Party",
      "835 N Lombard St",
      "Yes Coach",
      "eagle",
    ],
    [
      "ruff",
      "RUFF · late set",
      "CC Slaughters",
      "2026-12-02T23:00",
      "21+",
      "Door fee",
      "Dance Party",
      "219 NW Davis St",
      "PDX Collar Guard",
      "cc",
    ],
    [
      "omen",
      "OMEN at Hawks PDX",
      "Hawks PDX",
      "2026-12-05T21:00",
      "18+",
      "Ticketed",
      "Social",
      "335 SE 99th Ave",
      "",
      "",
    ],
    [
      "baddies",
      "Baddies Night",
      "CC Slaughters",
      "2026-12-12T22:00",
      "21+",
      "Door fee",
      "Dance Party",
      "219 NW Davis St",
      "QT PDX Events",
      "cc",
    ],
    [
      "sauvie",
      "Sauvie Island River Day",
      "Collins Beach",
      "2026-12-05T10:00",
      "Unknown",
      "Free",
      "Outdoors",
      "Collins Beach, Sauvie Island",
      "",
      "",
    ],
  ].map(
    ([
      id,
      title,
      venue,
      start,
      age,
      admission,
      type,
      address,
      scene,
      place,
    ]) => ({
      id,
      title,
      venue,
      start,
      age,
      admission,
      type,
      address,
      scene,
      place,
      source: "Demo B fixture",
      updated: "Wed, Dec 2",
      desc: "",
      host: id === "locker" ? "promoter" : "",
      ticket: "",
      website: "",
      flyer: "",
    }),
  );
  let catalog = [...fixtureEvents],
    loading,
    loadFailed = false,
    fetched = false;
  const awaitingCatalog = new Set();
  function observeCatalog(ctx) {
    if (!fetched && !loadFailed) {
      awaitingCatalog.add(ctx);
      if (!loading) loadCatalog(ctx);
    }
  }
  function ready() {
    for (const c of awaitingCatalog) {
      if (c.root.isConnected && c.root.querySelector("[data-wait-catalog]"))
        c.refresh();
    }
    awaitingCatalog.clear();
  }
  function loadCatalog(ctx, force = false) {
    if (loading && !force) return loading;
    awaitingCatalog.add(ctx);
    loading = fetch(new URL("../data/events.json", location.href.split("#")[0]))
      .then((r) => {
        if (!r.ok) throw Error();
        return r.json();
      })
      .then((items) => {
        catalog = [
          ...fixtureEvents,
          ...items
            .filter(
              (i) =>
                i.is_public &&
                !i.is_private &&
                !i.is_house_party &&
                i.date_start &&
                i.title &&
                i.status === "LIVE",
            )
            .map((i) => {
              let types = [];
              try {
                types = JSON.parse(i.event_types || "[]");
              } catch {}
              const url = safeUrl(i.ticket_url);
              const ticket =
                i.admission === "TICKETED" &&
                url &&
                new URL(url).pathname.replace(/\/+$/, "")
                  ? url
                  : "";
              return {
                id: String(i.id),
                title: i.title,
                venue: i.venue_name || "",
                start: i.date_start.slice(0, 16),
                age:
                  { ALL_AGES: "All ages", "18_PLUS": "18+", "21_PLUS": "21+" }[
                    i.age_requirement
                  ] || "Unknown",
                admission:
                  { TICKETED: "Ticketed", FREE: "Free", DOOR_FEE: "Door fee" }[
                    i.admission
                  ] || "Unknown",
                type: eventType26(i, types),
                address: i.address || "",
                scene: "",
                host: "",
                ticket,
                website: ticket ? "" : url,
                source: "Public catalogue snapshot",
                updated: (i.updated_at || "").slice(0, 10),
                desc: i.description || "",
                flyer: safeUrl(i.poster_image_url),
              };
            }),
        ];
        loadFailed = false;
        fetched = true;
        ready();
      })
      .catch(() => {
        loadFailed = true;
        ready();
      });
    return loading;
  }
  function store(ctx) {
    return (ctx.data.memberEvents ||= {
      people: {},
      threads: {},
      posts: [],
      notices: [],
      requests: [],
      eventEdits: {},
      team: {},
      invites: [],
      receipts: [],
      scans: {},
      passes: {},
      freezes: {},
      allowances: {},
      reports: [],
    });
  }
  function person(s, id) {
    if (!Object.hasOwn(s.people, id))
      Object.defineProperty(s.people, id, {
        enumerable: true,
        writable: true,
        configurable: true,
        value: {
          name:
            {
              guest: "Sam",
              user: "Tucker",
              promoter: "Event promoter",
              doorstaff: "Door staff",
              talent: "River",
            }[id] || id,
          bio: "",
          ring: "Progress",
          photo: "",
          cover: "",
          following: [],
          blocked: [],
          saved: {},
          going: {},
          private: false,
        },
      });
    if (
      id === "talent" &&
      ["Talent", "Door & coat-check talent"].includes(s.people[id].name)
    )
      s.people[id].name = "River";
    return s.people[id];
  }
  function lineup(s,id,manual=[]){
    const talent=Object.entries(s.team[id]?.members||{}).filter(([,role])=>role==="Performer").map(([key])=>person(s,key).name);
    return [...new Set([...manual,...talent])];
  }
  function allEvents(s) {
    return [...catalog, ...(s.published || [])].map((e) => ({
      ...e,
      ...(s.eventEdits[e.id] || {}),
      lineup:lineup(s,e.id,s.eventEdits[e.id]?.lineup||e.lineup||[]),
    }));
  }
  function record(s, key) {
    return allEvents(s).find((e) => e.id === String(key || "locker"));
  }
  const when = (e) => {
    const d = new Date(e.start + ":00Z");
    return (
      d.toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
        timeZone: "UTC",
      }) +
      " · " +
      d.toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
        timeZone: "UTC",
      }) +
      " PT"
    );
  };
  function register(id, title, render) {
    api.register(id, {
      title,
      render(ctx) {
        const s = store(ctx),
          user = String(ctx.user || "Tucker"),
          role = ctx.role;
        const self = person(s, user),
          p = ctx.params || {};
        const jump = (to, params = {}) => ctx.go(to, params);
        const set = (patch) => {
          Object.assign(p, patch);
          ctx.refresh();
        };
        const persist = () => ctx.save();
        const redraw = () => {
          persist();
          ctx.refresh();
        };
        const notify = (title, to = id, params = {}, recipient = user) => {
          s.notices.unshift({
            id: unique(),
            title,
            to,
            params,
            recipient,
            time: now(),
            read: false,
          });
          persist();
        };
        const output = (html, actions = {}, forms = {}) => {
          ctx.root.innerHTML =
            '<div class="me-workspace">' +
            html +
            '</div>';
          const host = ctx.root.firstElementChild;
          host.addEventListener("click", (event) => {
            const b = event.target.closest("[data-mcmd]");
            if (!b || !host.contains(b)) return;
            const fn = actions[b.dataset.mcmd];
            if (fn) fn(b.dataset.key, b);
          });
          host.addEventListener("click", (event) => {
            const wrap = event.target.closest("[data-me-choice]");
            if (!wrap || !host.contains(wrap)) return;
            const input = wrap.querySelector(".me-choice-proxy");
            const openBtn = event.target.closest("[data-me-open]");
            if (openBtn && wrap.contains(openBtn)) {
              const rows = wrap.querySelector(".me-choice-rows");
              const willOpen = rows.hidden;
              rows.hidden = !willOpen;
              openBtn.setAttribute("aria-expanded", String(willOpen));
              return;
            }
            const pick = event.target.closest("[data-me-val]");
            if (!pick || !wrap.contains(pick)) return;
            const val = pick.dataset.meVal;
            wrap.querySelectorAll("[data-me-val]").forEach((b) => {
              const on = b === pick;
              b.classList.toggle("selected", on);
              if (b.hasAttribute("aria-pressed"))
                b.setAttribute("aria-pressed", String(on));
              if (b.getAttribute("role") === "option")
                b.setAttribute("aria-selected", String(on));
            });
            const rows = wrap.querySelector(".me-choice-rows");
            if (rows) {
              rows.hidden = true;
              const ob = wrap.querySelector("[data-me-open]");
              if (ob) {
                ob.setAttribute("aria-expanded", "false");
                const curEl = ob.querySelector("[data-me-cur]");
                if (curEl) curEl.textContent = val;
              }
            }
            if (input && input.value !== val) {
              input.value = val;
              input.dispatchEvent(new Event("change", { bubbles: true }));
              input.dispatchEvent(new Event("input", { bubbles: true }));
            }
          });
          host.addEventListener("submit", (event) => {
            const el = event.target.closest("[data-mform]");
            if (!el) return;
            event.preventDefault();
            if (!el.reportValidity()) return;
            const fn = forms[el.dataset.mform];
            if (fn) fn(Object.fromEntries(new FormData(el)), el);
          });
        };
        const feedback = (msg) => {
          if (window.GovToast) GovToast.show({ title: msg });
        };
        const signin = () =>
          jump("G01", { returnId: id, returnParams: { ...p } });
        const authorized = () => {
          if (role !== "visitor") return true;
          signin();
          return false;
        };
        const unavailable = (
          message = "This item is unavailable in this view.",
        ) =>
          output(note(message) + btn("back", "Go back"), {
            back: () => ctx.back(),
          });
        const gate = () => {
          if (role !== "visitor") return true;
          output(
            note("Sign in with a demo profile to continue.") +
              btn("signin", "Sign in"),
            { signin },
          );
          return false;
        };
        const openThread = (thread, title, opts = {}) =>
          jump("G05", { thread, title, ...opts });
        render({
          ctx,
          s,
          user,
          role,
          self,
          p,
          id,
          jump,
          set,
          persist,
          redraw,
          notify,
          output,
          feedback,
          authorized,
          gate,
          unavailable,
          openThread,
        });
      },
    });
  }
  function imageData(file, aspect = 1, zoom = 1) {
    return new Promise((resolve, reject) => {
      if (
        !file ||
        !file.type.startsWith("image/") ||
        file.size > 8 * 1024 * 1024
      ) {
        reject(Error("Choose an image under 8 MB."));
        return;
      }
      const url = URL.createObjectURL(file),
        img = new Image();
      img.onload = () => {
        try {
          const canvas = document.createElement("canvas");
          canvas.width = aspect === 1 ? 230 : 540;
          canvas.height = canvas.width / aspect;
          const scale =
            Math.max(canvas.width / img.width, canvas.height / img.height) *
            zoom;
          canvas
            .getContext("2d")
            .drawImage(
              img,
              (canvas.width - img.width * scale) / 2,
              (canvas.height - img.height * scale) / 2,
              img.width * scale,
              img.height * scale,
            );
          resolve(canvas.toDataURL("image/jpeg", 0.72));
        } catch {
          reject(Error("This image could not be read. Choose another file."));
        } finally {
          URL.revokeObjectURL(url);
        }
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        reject(Error("Unable to open this image."));
      };
      img.src = url;
    });
  }
  register(
    "G01",
    "Account and recovery",
    ({
      ctx,
      s,
      p,
      self,
      user,
      role,
      jump,
      set,
      redraw,
      output,
      feedback,
      notify,
    }) => {
      const mode = p.mode || (role === "visitor" ? "signin" : "account");
      function enter(name,handle) {
        const account = p.account || "user";
        const id = name ? "member-" + unique() : account;
        const member = person(s, id);
        if (name) member.name = name;
        if (handle) member.handle = handle;
        ctx.data.sessionUserByPov ||= {};
        const previous = ctx.data.sessionUserByPov.user;
        ctx.data.sessionUserByPov.user = id;
        if(!ctx.save()){
          ctx.data.sessionUserByPov.user=previous;
          if(name)delete s.people[id];
          ctx.notify("Could not save this demo profile on this device.");
          return;
        }
        // A POV change can replace the account form. Keep the dialog until history unwinds.
        const flowDialog = ctx.root.closest("dialog.flow-sheet");
        window.__setPov?.("user");
        if (p.textInvite) window.__setWorld?.("afterz", true);
        if (p.returnId && p.returnId !== "G01")
          jump(p.returnId, p.returnParams || {});
        else if (p.textInvite)
          jump("G28", { textInvite:p.textInvite, inviteAction:p.inviteAction });
        else {
          document.querySelector('#home.open [data-close="home"]')?.click();
          if (p.shared && flowDialog && window.ZayShare?.visit) {
            const shared = p.shared;
            flowDialog.addEventListener("close", () => window.ZayShare.visit(shared), { once: true });
            ctx.close();
            return;
          }
          ctx.close();
          if(p.fromInbox){
            window.DemoFlows.openRoomInbox(p.fromInbox === "notif" ? "notif" : "msg");
          }else{
            window.__setWorld?.("hub",true);
            window.__snapTo?.("full");
            window.hubShowTab?.("hub");
          }
        }
      }
      const title = {
        signin: "Sign in",
        google: "Choose a demo Google profile",
        create: "Join ZayList",
        reset: "Reset password",
        expired: "Expired reset link",
        status: "Account status",
        appeal: "Appeal restriction",
      }[mode];
      const accounts = Object.keys(s.people).filter(
        (k) => k === "user" || k.startsWith("member-"),
      );
      const actions = {
        mode: (key) => set({ mode: key, googleCreate:key==="google" && mode==="create" }),
        account: (key) => set({ account: key }),
        google: () => p.googleCreate ? set({mode:"create",viaGoogle:true}) : enter(),
        status: () => set({ mode: "status" }),
        signout: () => {
          if (ctx.data.sessionUserByPov) delete ctx.data.sessionUserByPov.user;
          ctx.save();
          window.__setPov?.("visitor");
          jump("G01", { mode: "signin" });
        },
      };
      if (mode === "status") {
        const restricted = Boolean(
          self.restricted || p.example === "restricted",
        );
        output(
          note(
            restricted
              ? "Posting restricted · demo moderation case"
              : "Your demo account is active.",
          ) +
            (restricted
              ? self.appeal
                ? row("Appeal received", self.appeal.time)
                : btn("mode", "Appeal decision", "appeal")
              : buttons(
                  btn("mode", "Account settings", "account"),
                  btn("example", "Preview a restricted account"),
                )),
          { ...actions, example: () => set({ example: "restricted" }) },
        );
        return;
      }
      if (mode === "expired") {
        output(
          note("This demo reset link has expired.") +
            btn("mode", "Send a new link", "reset"),
          actions,
        );
        return;
      }
      if (mode === "reset-sent") {
        output(
          note(
            "If this demo account is eligible, a recovery request has been recorded.",
          ) +
            buttons(
              btn("mode", "Open demo recovery link", "recovery"),
              btn("mode", "Return to sign in", "signin"),
            ),
          actions,
        );
        return;
      }
      if (mode === "recovery") {
        if (!self.resetUntil || Date.now() > self.resetUntil) {
          output(
            note("This demo link has expired.") +
              btn("mode", "Send a new link", "reset"),
            actions,
          );
          return;
        }
        output(
          note(
            "A new sample credential will replace the demo credential on this device.",
          ) + btn("reset", "Reset demo credential"),
          {
            reset: () => {
              delete self.resetUntil;
              ctx.save();
              set({ mode: "signin" });
              ctx.notify("Demo credential reset.");
            },
          },
        );
        return;
      }
      if (mode === "google") {
        output(
          note("Simulated Google sign-in in Demo B.") +
            btn("google", "Continue as demo member"),
          actions,
        );
        return;
      }
      if (
        mode === "reset" ||
        mode === "appeal" ||
        mode === "create" ||
        mode === "signin"
      ) {
        const fields =
          mode === "appeal"
            ? field(
                "Reason for review",
                textarea("reason", "", 'required maxlength="400"'),
              )
            : mode === "create"
              ? note("Demo B saves this profile on this device. Use the sample credentials below.") +
                field("Handle",input("handle","","text",'required minlength="3" maxlength="32" pattern="[A-Za-z0-9_]{3,32}" autocapitalize="none" autocomplete="off" spellcheck="false" placeholder="your_handle" aria-describedby="handleHelp"')) +
                '<small id="handleHelp">3 to 32 letters, numbers or underscores.</small>' +
                field("Display name (optional)",input("name","","text",'maxlength="45" autocomplete="off" placeholder="Defaults to your handle"'))
              : "";
        output(
          "<h3>" +
            h(title) +
            "</h3>" +
            (p.textInvite ? note("Your Afterz invite will be here after you join or sign in.") : "") +
            (mode === "signin" && accounts.length
              ? buttons(
                  ...accounts.map((id) =>
                    btn(
                      "account",
                      person(s, id).name,
                      id,
                      (p.account || "user") === id ? "selected" : "",
                    ),
                  ),
                )
              : "") +
            form(
              "account",
              fields +
                (mode === "appeal"
                  ? ""
                  : field(
                      "Demo email",
                      input(
                        "email",
                        "member@example.invalid",
                        "email",
                        "readonly",
                      ),
                    )) +
                ((mode === "signin" || mode === "create") && !p.viaGoogle
                  ? field(
                      "Demo password",
                      input("password", "demo-member", "password", "readonly"),
                    )
                  : "") +
                submit(
                  mode === "reset"
                    ? "Request reset"
                    : mode === "appeal"
                      ? "Submit appeal"
                      : mode === "create"
                        ? "Create demo profile"
                        : "Continue",
                ),
            ) +
            buttons(
              p.viaGoogle && mode==="create" ? "" : btn("mode", "Demo Google sign-in", "google"),
              mode === "create" ? btn("mode", "Sign in instead", "signin") : btn("mode", "Create account", "create"),
              btn("mode", "Forgot password", "reset"),
            ),
          actions,
          {
            account: (values,el) => {
              if(mode==="create"){
                const handle=String(values.handle||"").trim();
                const field=el.elements.namedItem('handle');
                const taken=Object.values(s.people).some(person=>person.handle?.toLowerCase()===handle.toLowerCase());
                if(taken||!/^[A-Za-z0-9_]{3,32}$/.test(handle)){
                  field.setCustomValidity(taken?"That handle is already used on this device.":"Use 3 to 32 letters, numbers or underscores.");
                  field.oninput=()=>field.setCustomValidity("");
                  field.reportValidity();return;
                }
                enter(values.name?.trim()||handle,handle);return;
              }
              if (mode === "appeal") {
                self.appeal = { reason: values.reason, time: now() };
                notify("Account appeal received", "G01", { mode: "status" });
                set({ mode: "status" });
              } else if (mode === "reset") {
                self.resetUntil = Date.now() + 10 * 60 * 1000;
                ctx.save();
                set({ mode: "reset-sent" });
              } else enter(values.name?.trim());
            },
          },
        );
        return;
      }
      output(
        row(
          role === "visitor" ? "Visitor" : self.name,
          role === "visitor" ? "Browse public records" : self.handle ? "@"+self.handle : "Current demo account",
        ) +
          buttons(
            btn("mode", "Sign in", "signin"),
            btn("mode", "Create account", "create"),
            btn("mode", "Reset password", "reset"),
            btn("status", "Account status"),
            role !== "visitor" ? btn("signout", "Sign out") : "",
          ),
        actions,
      );
    },
  );
  register(
    "G02",
    "Edit your profile",
    ({ ctx, self, p, set, gate, output, feedback, jump }) => {
      if (!gate()) return;
      const section = p.section || "About",
        photo = allowedImage(self.photo),
        cover = allowedImage(self.cover);
      const preview =
        '<article class="me-profile" data-ring="' +
        h(normRing(self.ring)) +
        '">' +
        (cover ? '<img class="me-cover" src="' + cover + '" alt="">' : "") +
        (photo
          ? '<img class="me-avatar" src="' +
            photo +
            '" alt="Your chosen profile image">'
          : '<span class="me-avatar">' + h(self.name.slice(0, 1)) + "</span>") +
        "<h3>" +
        h(self.name) +
        "</h3><p>" +
        h(self.bio) +
        "</p></article>";
      const tabs = ["About", "Photo", "Cover", "Avatar"].map((t) =>
        btn("section", t, t, t === section ? "selected" : ""),
      );
      const controls =
        section === "About"
          ? field(
              "Display name",
              input("name", self.name, "text", 'required maxlength="45"'),
            ) +
            field("About", textarea("bio", self.bio, 'maxlength="360"')) +
            field("Hometown", input("hometown", self.hometown || "", "text", 'maxlength="60"')) +
            field("Instagram", input("instagram", self.instagram || "", "text", 'maxlength="31" placeholder="@username" pattern="@?[a-zA-Z0-9_.]{1,30}"')) +
            field("Bluesky", input("bluesky", self.bluesky || "", "text", 'maxlength="80" placeholder="@username.bsky.social" pattern="@?[a-zA-Z0-9.\\-]{1,79}"')) +
            field("Website", input("website", self.website || "", "url", 'maxlength="240" placeholder="https://…"')) +
            field(
              "Profile visibility",
              select(
                "visibility",
                ["Public", "Private"],
                self.private ? "Private" : "Public",
              ),
            )
          : section === "Avatar"
            ? field(
                "Avatar ring",
                select(
                  "ring",
                  RING_LABELS,
                  normRing(self.ring),
                ),
              )
            : field(
                "Choose image",
                '<input type="file" name="image" accept="image/*" required>',
              ) +
              field(
                "Crop zoom",
                '<input type="range" name="zoom" min="1" max="2" step=".1" value="1">',
              ) +
              '<img class="me-crop" alt="Crop preview" hidden>';
      output(
        preview +
          buttons(...tabs) +
          form("update", controls + submit("Save changes")) +
          buttons(
            btn("preview", "Public preview"),
            btn("preferences", "Notification preferences"),
          ),
        {
          section: (key) => set({ section: key }),
          preview: () => jump("G03", { preview: true }),
          preferences: () => jump("G31"),
        },
        {
          update: async (v, el) => {
            try {
              if (section === "Photo" || section === "Cover") {
                self[section.toLowerCase()] = await imageData(
                  v.image,
                  section === "Photo" ? 1 : 3,
                  Number(v.zoom),
                );
              } else if (section === "About") {
                self.name = v.name.trim() || self.name;
                self.bio = v.bio.trim();
                self.hometown = v.hometown.trim();
                self.instagram = v.instagram.trim().replace(/^@/,"");
                self.bluesky = v.bluesky.trim().replace(/^@/,"");
                self.website = safeUrl(v.website.trim());
                self.private = v.visibility === "Private";
              } else self.ring = v.ring;
              ctx.save();
              ctx.refresh();
              ctx.notify("Profile saved.");
            } catch (error) {
              feedback(error.message);
            }
          },
        },
      );
      const file = ctx.root.querySelector("[name=image]");
      if (file) {
        let request = 0;
        const previewCrop = async () => {
          const n = ++request;
          if (!file.files[0]) return;
          try {
            const result = await imageData(
              file.files[0],
              section === "Photo" ? 1 : 3,
              Number(ctx.root.querySelector("[name=zoom]").value),
            );
            const el = ctx.root.querySelector(".me-crop");
            if (n === request && el) {
              el.src = result;
              el.hidden = false;
            }
          } catch (error) {
            feedback(error.message);
          }
        };
        file.onchange = previewCrop;
        ctx.root.querySelector("[name=zoom]").oninput = previewCrop;
      }
    },
  );
  register(
    "G03",
    "Member profile",
    ({
      ctx,
      s,
      user,
      self,
      p,
      authorized,
      jump,
      openThread,
      redraw,
      output,
      unavailable,
    }) => {
      const member = p.member || (user === "visitor" ? "Robin" : user);
      if (
        typeof member !== "string" ||
        (!Object.hasOwn(s.people, member) && !profileMembers().includes(member) && !["user","guest","promoter","talent","doorstaff","venueowner","owner"].includes(member))
      )
        return unavailable();
      const profile = person(s, member),
        owner = member === user && !p.preview;
      if (
        (profile.private && !owner) ||
        profile.blocked.includes(user) ||
        self.blocked.includes(member)
      )
        return unavailable();
      if (window.ZLProfile) {
        return window.ZLProfile.render({
          ctx, s, user, self, member, profile, owner,
          events: allEvents(s), person: (id) => person(s, id),
          photo: allowedImage(profile.photo), cover: allowedImage(profile.cover),
          contacts: profileMembers(),
        });
      }
      const posts = s.posts.filter(
        (post) => post.by === member && post.audience === "Public",
      );
      const top = profile.following
        .filter(
          (id) =>
            Object.hasOwn(s.people, id) &&
            !s.people[id].private &&
            !s.people[id].blocked.includes(user) &&
            !self.blocked.includes(id),
        )
        .slice(0, 8);
      output(
        "<h3>" +
          h(profile.name) +
          "</h3>" +
          note(profile.bio || "No bio shared.") +
          buttons(
            ...(owner
              ? [
                  btn("edit", "Edit profile"),
                  btn("saved", "Private collections"),
                ]
              : member === user
                ? []
                : [
                    btn(
                      "follow",
                      self.following.includes(member) ? "Unfollow" : "Follow",
                    ),
                    btn("message", "Message"),
                    btn("block", "Block"),
                    btn("report", "Report"),
                  ]),
          ) +
          "<h4>Top 8</h4>" +
          (top.length
            ? buttons(...top.map((id) => btn("person", person(s, id).name, id)))
            : note("No public connections selected.")) +
          "<h4>Hosting</h4>" +
          allEvents(s)
            .filter((e) => e.host === member)
            .map((e) => row(e.title, when(e), btn("event", "View", e.id)))
            .join("") +
          (!allEvents(s).some((e) => e.host === member)
            ? note("No public events listed.")
            : "") +
          "<h4>Public posts</h4>" +
          (posts.length
            ? posts.map((v) => row(v.text, dateLabel(v.time))).join("")
            : note("No public posts yet.")),
        {
          edit: () => jump("G02"),
          saved: () => jump("G08", { view: "schedule" }),
          person: (key) => jump("G03", { member: key }),
          event: (event) => jump("G07", { event }),
          follow: () => {
            if (!authorized()) return;
            self.following = self.following.includes(member)
              ? self.following.filter((i) => i !== member)
              : [...self.following, member];
            redraw();
          },
          message: () => {
            if (authorized())
              openThread(
                "dm-" + [user, member].sort().join(":"),
                profile.name,
                {
                  participants: [user, member],
                  source: { id: "G03", params: { member } },
                },
              );
          },
          block: () => {
            if (authorized() && confirm("Block " + profile.name + "?")) {
              self.blocked.push(member);
              redraw();
            }
          },
          report: () => {
            if (
              authorized() &&
              !s.reports.some((r) => r.target === member && r.by === user)
            ) {
              s.reports.push({ target: member, by: user, time: now() });
              redraw();
              alert("Profile report recorded in this demo.");
            }
          },
        },
      );
    },
  );
  register(
    "G04",
    "Your Hub",
    ({ ctx, s, user, self, p, set, gate, output, jump, redraw, notify }) => {
      if (!gate()) return;
      const tab = p.tab || "Activity",
        group = p.group || "Following";
      let body = "";
      if (tab === "People") {
        const people =
          group === "Followers"
            ? Object.keys(s.people).filter((k) =>
                person(s, k).following.includes(user),
              )
            : group === "Following"
              ? self.following
              : profileMembers().filter(id => id !== user);
        body =
          buttons(
            ...["Following", "Followers", "Discover", "Places"].map((k) =>
              btn("group", k, k, k === group ? "selected" : ""),
            ),
          ) +
          (group === "Places"
            ? btn("places", "Browse followed places")
            : people.length
              ? people
                  .filter(
                    (id) =>
                      !self.blocked.includes(id) &&
                      !person(s, id).blocked.includes(user),
                  )
                  .map((id) =>
                    row(
                      person(s, id).name,
                      "Member",
                      btn("member", "View profile", id),
                    ),
                  )
                  .join("")
              : note("No people here yet. Use Discover to find a member."));
      } else {
        const visible = s.posts.filter(
          (v) =>
            (v.by === user ||
              (!self.blocked.includes(v.by) &&
                !person(s, v.by).blocked.includes(user) &&
                (v.audience === "Public" ||
                  (v.audience === "Followers" &&
                    self.following.includes(v.by))))) &&
            (!p.filter || p.filter === "Any" || v.audience === p.filter),
        );
        body =
          buttons(
            btn("compose", "New post"),
            ...["Any", "Public", "Followers", "Only me"].map((k) =>
              btn("filter", k, k, k === (p.filter || "Any") ? "selected" : ""),
            ),
          ) +
          (p.compose
            ? form(
                "post",
                note("Posting as " + self.name) +
                  field(
                    "Audience",
                    select(
                      "audience",
                      ["Public", "Followers", "Only me"],
                      "Public",
                    ),
                  ) +
                  field(
                    "Post",
                    textarea("text", "", 'required maxlength="800"'),
                  ) +
                  submit("Publish post"),
              )
            : "") +
          (visible.length
            ? visible
                .map((v) =>
                  row(
                    v.text,
                    person(s, v.by).name +
                      " · " +
                      v.audience +
                      " · " +
                      dateLabel(v.time),
                    btn("member", "Profile", v.by),
                  ),
                )
                .join("")
            : note("No posts in this view. Open People to follow a member."));
      }
      output(
        row(
          "Your passes",
          "Admission and drink passes for your events",
          btn("passes", "Open wallet"),
        ) +
          buttons(
            ...["Activity", "People"].map((k) =>
              btn("tab", k, k, k === tab ? "selected" : ""),
            ),
          ) +
          body,
        {
          passes: () => jump("G12"),
          tab: (tab) => set({ tab }),
          group: (group) => set({ group }),
          filter: (filter) => set({ filter }),
          compose: () => set({ compose: !p.compose }),
          member: (member) => jump("G03", { member }),
          places: () => jump("G13"),
        },
        {
          post: (v) => {
            if (!v.text.trim()) return;
            s.posts.unshift({
              by: user,
              audience: v.audience,
              text: v.text.trim(),
              time: now(),
            });
            ctx.save();
            set({ compose: false, filter: "Any" });
          },
        },
      );
    },
  );
  // ZayDark-only blocks live with that profile. A sitewide block must
  // also reach the shared list used for discovery and ordinary messages.
  register("PrivateProfileBlock","Privacy",({self,p,role,persist})=>{
    if(role==="visitor"||!/^pdxd[0-9]+$/.test(p.peer))return;
    const blocked=new Set(self.blocked);
    if(p.enabled)blocked.add(p.peer);else blocked.delete(p.peer);
    self.blocked=[...blocked];
    persist();
  });
  function threadVisible(thread, user, s, ctx) {
    if (!thread || window.WorldInbox?.blocked(thread.key,user)) return false;
    if (
      window.DemoMobility?.threadAllowed &&
      !window.DemoMobility.threadAllowed(thread.key, user, ctx.data)
    )
      return false;
    if (
      window.DemoCommunity?.threadAllowed &&
      !window.DemoCommunity.threadAllowed(thread.key, user, ctx.data)
    )
      return false;
    if (thread.key.startsWith("event-chat:"))
      return Boolean(
        person(s, user).going[thread.key.slice(11)]?.state === "Going",
      );
    if (
      /^(scene-chat:|destination-chat:|beach-chat:)/.test(thread.key) &&
      window.DemoCommunity?.threadAllowed
    )
      return true;
    return (
      thread.participants.includes(user) &&
      thread.participants.every(
        (id) =>
          !person(s, id).blocked.includes(user) &&
          !person(s, user).blocked.includes(id),
      )
    );
  }
  register(
    "G05",
    "Inbox",
    ({
      ctx,
      s,
      user,
      self,
      p,
      set,
      jump,
      gate,
      unavailable,
      notify,
      output,
      redraw,
      feedback,
    }) => {
      if (!gate()) return;
      const rooms = window.WorldInbox;
      rooms?.seed(s,user);
      const key = String(p.thread || ""),
        eligible = (t) => threadVisible(t, user, s, ctx);
      const safeKey =
        key.length < 360 &&
        !["__proto__", "constructor", "prototype"].includes(key);
      if (key && safeKey && !Object.hasOwn(s.threads, key) && p.title) {
        const members = Array.isArray(p.participants)
          ? p.participants.filter((i) => typeof i === "string")
          : [user];
        if (!members.includes(user)) return unavailable();
        const thread = {
          key,
          title: String(p.title),
          world: p.world,
          topic: key.startsWith("zd-chat:") ? String(p.topic || "") : "",
          participants: [...new Set(members)],
          source: p.source?.id ? p.source : null,
          anon: !!p.anonymous,
          consent: {},
          archived: [],
          read: {},
          messages: [],
          created: now(),
        };
        if (!eligible(thread)) return unavailable();
        s.threads[key] = thread;
        ctx.save();
      }
      if (key) {
        const t = safeKey && Object.hasOwn(s.threads, key) && s.threads[key];
        if (key==='zd-chat:forum:after-hours' && p.joinForum && p.participants?.includes(user) &&
            t && !t.participants.includes(user)) {
          const next={...t,participants:[...t.participants,user]};
          if(!eligible(next))return unavailable();
          t.participants=next.participants;
        }
        if (!eligible(t)) return unavailable();
        t.read[user] = t.messages.length;
        ctx.save();
        const revealed =
          t.anon &&
          t.participants.length === 2 &&
          t.participants.every((n) => t.consent[n]);
        const anonymousLabel = t.anon && !revealed;
        const source = t.source?.id
          ? btn(
              "source",
              "Open " + (anonymousLabel ? "source post" : "source record"),
            )
          : "";
        const dark = rooms?.isDark(t) || key.startsWith('zd-');
        const header = t.anon ? (dark ? "Masked chat" : "Anonymous conversation") :
          key.startsWith("dm-") ? person(s,t.participants.find(id=>id!==user)||user).name : t.title;
        const archived = t.archived.includes(user),
          messages = t.messages;
        const group=!t.anon&&(t.participants.length>2||/^(event|scene|destination|beach|zd)-chat:/.test(key));
        const reactionIcons=["👍","🎉","❤️"];
        const chatFace = (id, name, avatar) => id && !t.anon && !dark
          ? '<button type="button" class="chat-face" data-profile-member="'+h(id)+'" aria-label="View profile of '+h(name)+'">'+avatar+'</button>'
          : '<span class="chat-face">'+avatar+'</span>';
        const peer = !group && key.startsWith("dm-") && t.participants.find(id => id !== user);
        const message=m=>{
          const name=m.by===user?"You":dark?"ZayDark member":anonymousLabel?"Other member":person(s,m.by).name;
          const photo=dark||anonymousLabel?"":allowedImage(person(s,m.by).photo);
          const avatar=photo?'<img alt="" src="'+photo+'">':h(name.slice(0,1));
          const reactions=group?reactionIcons.map((icon,i)=>{
            const list=i===2?m.likes||[]:m.reactions?.[i]||[];
            return '<button type="button" data-mcmd="react" data-key="'+i+':'+h(m.id)+'" aria-pressed="'+list.includes(user)+'">'+icon+' '+(list.length||'')+'</button>';
          }).join(''):heartBtn("heart",(m.likes||[]).includes(user),(m.likes||[]).includes(user)?"Liked":"Like",m.id);
          return '<article class="chat-post">'+chatFace(m.by,name,avatar)+'<div><strong>'+h(name)+'</strong><time>'+h(dateLabel(m.at))+'</time><p>'+h(m.text)+'</p>'+
            (peer && m.by === peer && !dark && !t.anon && m.darkPass ? btn("darkPass","View ZayDark profile · 18+",m.id) : "")+
            (peer && !dark && !t.anon && m.sharedMember ? btn("sharedMember","View profile",m.id) : "")+
            (m.image?'<img class="me-attachment" alt="Attached image" src="'+allowedImage(m.image)+'">':'')+
            '<div class="chat-reactions">'+reactions+'</div></div></article>';
        };
        output(
          '<section class="chat-window"><header>'+chatFace(peer,header,h(header.slice(0,1)))+'<div><strong>'+h(header)+'</strong><small>'+
          (group?(t.participants.length>2?t.participants.length+" members":"Group chat"):"Conversation")+
          '</small></div><details><summary aria-label="Chat options">•••</summary>'+
            buttons(btn("list","All messages"),source,btn("archive",archived?"Restore":"Archive"),btn("report","Report thread"))+
            '</details></header>'+(t.topic?note(t.topic):'')+
            (dark
              ? note(t.anon ? "Masked · Your main profile stays hidden." : "ZayDark · Your main profile stays separate.")
              : t.anon
              ? row(
                  revealed
                    ? "Names shared"
                    : t.consent[user]
                      ? "Waiting for the other member"
                      : "Your name is hidden",
                  revealed
                    ? t.participants.map((n) => person(s, n).name).join(" and ")
                    : "Both members choose separately.",
                  btn(
                    "consent",
                    t.consent[user] ? "Withdraw permission" : "Share my name",
                  ),
                )
              : "") +
            (messages.length
              ? messages.map(message).join("")
              : note("Start the conversation.")) +
            form(
              "send",
              textarea("text",p.draft||'','aria-label="Reply" rows="1" placeholder="Write a message…" maxlength="900"')+
              '<label class="chat-file" title="Attach image">+<input type="file" name="attachment" aria-label="Attach image" accept="image/*"></label>'+
              submit(p.retry?"Retry":"Send"),
            )+'</section>',
          {
            sharedMember: id => {
              const item=messages.find(m=>m.id===id);
              if (eligible(t) && peer && !dark && !t.anon && item?.sharedMember) jump("G03",{member:item.sharedMember});
            },
            darkPass: id => {
              const item=messages.find(m=>m.id===id);
              if (!eligible(t) || !peer || t.anon || dark || item?.by !== peer) return;
              window.ZLProfile?.reveal(item.darkPass, peer);
            },
            react: (key,button)=>{
              if(!eligible(t)||!group)return;
              const i=Number(key[0]),m=messages.find(m=>m.id===key.slice(2));
              if(!m||!reactionIcons[i])return;
              const list=i===2?(m.likes||=[]):((m.reactions||={})[i]||=[]);
              if(list.includes(user))list.splice(list.indexOf(user),1);else list.push(user);
              ctx.save();
              button.setAttribute("aria-pressed",String(list.includes(user)));
              button.textContent=reactionIcons[i]+" "+(list.length||"");
            },
            source: () => {
              if (eligible(t) && t.source)
                jump(t.source.id, t.source.params || {});
            },
            list: () => jump("G05"),
            archive: () => {
              if (!eligible(t)) return unavailable();
              t.archived = archived
                ? t.archived.filter((n) => n !== user)
                : [...t.archived, user];
              ctx.save();
              jump("G05", { filter: archived ? "All" : "Archived" });
            },
            consent: () => {
              if (!eligible(t)) return unavailable();
              t.consent[user] = !t.consent[user];
              redraw();
            },
            heart: (id) => {
              if (!eligible(t)) return unavailable();
              const m = messages.find((m) => m.id === id);
              if (m) {
                m.likes = m.likes.includes(user)
                  ? m.likes.filter((n) => n !== user)
                  : [...m.likes, user];
                redraw();
              }
            },
            report: () => {
              if (!eligible(t)) return unavailable();
              if (!s.reports.some((r) => r.by === user && r.target === key)) {
                s.reports.push({ by: user, target: key, time: now() });
                ctx.save();
              }
              feedback("Report received.");
            },
          },
          {
            send: async (v, el) => {
              if (!eligible(t)) return unavailable();
              const text = v.text.trim();
              if (!text && !v.attachment?.size) {
                feedback("Enter a message or choose an image.");
                return;
              }
              const sendButton = el.querySelector("[type=submit]");
              sendButton.disabled = true;
              try {
                const image = v.attachment?.size
                  ? await imageData(v.attachment, 1)
                  : "";
                if (!eligible(t)) return unavailable();
                const withShare = peer && !dark && !t.anon && p.draft === text && p.shareTo === peer;
                if (withShare && p.darkPass && !window.ZLProfile?.valid(p.darkPass, peer)) {
                  throw Error("This share has expired. Go live unmasked and try again.");
                }
                t.messages.push({
                  ...(withShare && p.darkPass ? {darkPass:p.darkPass} : {}),
                  ...(withShare && p.sharedMember ? {sharedMember:p.sharedMember} : {}),
                  id: unique(),
                  by: user,
                  text,
                  at: now(),
                  image,
                  likes: [],
                });
                t.archived = [];
                p.draft = "";
                delete p.darkPass; delete p.sharedMember; delete p.shareTo;
                p.retry = false;
                redraw();
              } catch (error) {
                p.draft = text;
                p.retry = true;
                sendButton.disabled = false;
                sendButton.textContent = "Retry message";
                feedback(error.message);
              }
            },
          },
        );
        return;
      }
      const tab = p.view === "notifications" ? "Notifications" : "Messages",
        filter = p.filter || "All";
      const notices = s.notices.filter((n) => n.recipient === user);
      const ops = (ctx.data.mobilityOps?.notices || []).filter(
        (n) => n.to === user,
      );
      const legacy = window.DemoLandingActivity?.inboxRows?.() || {
        threads: [],
        notices: [],
      };
      const legacyRows = tab === "Messages" ? legacy.threads : legacy.notices;
      const matching =
        filter === "Archived" && tab === "Messages"
          ? []
          : legacyRows.filter(
              (t) =>
                (!p.worldFilter || String(t.context).toLowerCase()===p.worldFilter) &&
                (!p.scope ||
                  String(t.context).toLowerCase() ===
                    String(p.scope).toLowerCase()) &&
                (filter !== "Unread" ||
                  tab === "Notifications" ||
                  !self.roomReads?.[t.id]),
            );
      const extras =
        matching
          .map((t) =>
            row(
              t.title,
              [t.context, t.preview || t.detail].filter(Boolean).join(" · "),
              btn("native", "Open", t.id),
            ),
          )
          .join("") +
        (tab === "Notifications"
          ? ops
              .map((n) =>
                row(n.title, dateLabel(n.time), btn("ops", "Open", n.id)),
              )
              .join("")
          : "");
      const threads = Object.values(s.threads)
        .filter(eligible)
        .filter((t) => !p.worldFilter || rooms?.worldOf(t)===p.worldFilter)
        .filter((t) => !p.scope || t.key.startsWith(p.scope))
        .filter((t) =>
          filter === "Archived"
            ? t.archived.includes(user)
            : !t.archived.includes(user) &&
              (filter !== "Unread" || t.messages.length > (t.read[user] || 0)),
        )
        .sort((a, b) =>
          (b.messages.at(-1)?.at || b.created).localeCompare(
            a.messages.at(-1)?.at || a.created,
          ),
        );
      const preview=(t)=>rooms.preview(t,user,h,p.worldFilter==="zaydark",s);
      if (p.inboxPreview && rooms) {
        output(threads.map(preview).join(""),{
          thread:(thread)=>api.open("G05",{thread})
        });
        return;
      }
      output(
        buttons(
          ...["Messages", "Notifications"].map((k) =>
            btn("tab", k, k, k === tab ? "selected" : ""),
          ),
        ) +
          (tab === "Notifications"
            ? notices.length
              ? notices
                  .map((n) =>
                    row(
                      n.title,
                      dateLabel(n.time) + (n.read ? " · Read" : " · New"),
                      btn("notice", "Open", n.id),
                    ),
                  )
                  .join("")
              : extras
                ? ""
                : note("No new notifications for this profile.")
            : buttons(
                ...["Unread", "All", "Archived"].map((k) =>
                  btn("filter", k, k, k === filter ? "selected" : ""),
                ),
                p.scope||p.worldFilter ? btn("clear", "All worlds") : "",
              ) +
              (threads.length
                ? threads
                    .map((t) =>
                      rooms ? preview(t) : row(
                        t.anon ? "Anonymous conversation" : t.title,
                        t.messages.at(-1)?.text || "No messages yet",
                        btn("thread", "Open", t.key),
                      ),
                    )
                    .join("")
                : extras
                  ? ""
                  : note("No messages match this view.")) +
              btn("people", "Find a member")) +
          extras +
          btn("room", "Room notifications"),
        {
          room: () => {
            ctx.close();
            api.openRoomInbox?.("notif");
          },
          native: (id) => {
            (self.roomReads ||= {})[id] = true;
            ctx.save();
            ctx.close();
            window.DemoLandingActivity.openInboxRow(
              id,
              tab === "Notifications",
            );
          },
          ops: (id) => {
            const n = ops.find((n) => n.id === id);
            if (n) {
              n.read = true;
              ctx.save();
              jump(n.source, n.source === "G31" ? { notice: n.id } : n.params);
            }
          },
          tab: (k) =>
            set({ view: k === "Notifications" ? "notifications" : "messages" }),
          filter: (filter) => set({ filter }),
          clear: () => set({ scope: "", worldFilter:"" }),
          people: () => jump("G04", { tab: "People", group: "Discover" }),
          thread: (thread) => jump("G05", { thread }),
          notice: (id) => {
            const n = notices.find((n) => n.id === id);
            if (n) {
              n.read = true;
              ctx.save();
              jump(n.to, n.params);
            }
          },
        },
      );
    },
  );
  register("G06", "Discover Eventz", ({ ctx, s, p, set, jump, output }) => {
    observeCatalog(ctx);
    const scope = p.scope || "What’s next",
      date = p.date || "",
      age = p.age || "Any",
      admission = p.admission || "Any",
      type = p.type || "Any",
      q = p.q || "";
    let list = allEvents(s)
      .filter((e) => !date || e.start.startsWith(date))
      .filter((e) => age === "Any" || e.age === age)
      .filter((e) => admission === "Any" || e.admission === admission)
      .filter((e) => type === "Any" || e.type === type)
      .filter((e) =>
        (e.title + " " + e.venue).toLowerCase().includes(q.toLowerCase()),
      );
    list = list
      .filter((e) => {
        if (scope === "All dates") return true;
        if (scope === "Past") return e.start < eventMoment;
        if (scope === "Tonight")
          return e.start.startsWith("2026-12-02") && e.start >= eventMoment;
        if (scope === "Weekend")
          return e.start >= "2026-12-04" && e.start < "2026-12-07";
        if (scope === "This week")
          return e.start >= eventMoment && e.start < "2026-12-07";
        if (scope === "Plan ahead") return e.start >= "2026-12-07";
        return e.start >= eventMoment;
      })
      .sort((a, b) =>
        scope === "Past"
          ? b.start.localeCompare(a.start)
          : a.start.localeCompare(b.start),
      );
    const total = Math.min(p.limit || 30, list.length);
    output(
      note("Demo clock · Wed, Dec 2 · noon Pacific") +
        buttons(
          ...[
            "What’s next",
            "Tonight",
            "This week",
            "Weekend",
            "Plan ahead",
            "Past",
            "All dates",
          ].map((k) => btn("scope", k, k, k === scope ? "selected" : "")),
        ) +
        form(
          "filter",
          field("Event or venue", input("q", q, "search", 'maxlength="90"')) +
            field("Occurrence date", input("date", date, "date")) +
            field(
              "Age requirement",
              select("age", ["Any", "All ages", "18+", "21+", "Unknown"], age),
            ) +
            field(
              "Admission",
              select(
                "admission",
                ["Any", "Free", "Door fee", "Ticketed", "Unknown"],
                admission,
              ),
            ) +
            field(
              "Event type",
              select(
                "type",
                ["Any", ...EVENT_TYPES_26],
                type,
              ),
            ) +
            buttons(submit("Apply filters"), btn("clear", "Clear filters")),
        ) +
        note(list.length + " matching occurrences") +
        (loadFailed
          ? btn("retry", "Retry catalogue")
          : catalog.length === fixtureEvents.length
            ? "<p data-wait-catalog>Loading catalogue…</p>"
            : "") +
        list
          .slice(0, total)
          .map((e) =>
            row(
              e.title,
              when(e) + " · " + e.venue,
              btn("event", "View details", e.id),
            ),
          )
          .join("") +
        (total < list.length ? btn("more", "Load more occurrences") : "") +
        (!list.length
          ? note("No matching events. Clear filters or choose All dates.")
          : ""),
      {
        event: (event) => jump("G07", { event }),
        scope: (scope) => set({ scope, limit: 30 }),
        clear: () =>
          set({
            date: "",
            age: "Any",
            admission: "Any",
            type: "Any",
            q: "",
            limit: 30,
            scope: "All dates",
          }),
        more: () => set({ limit: total + 30 }),
        retry: () => {
          loadCatalog(ctx, true);
          set({});
        },
      },
      {
        filter: (v) =>
          set({ ...v, limit: 30, scope: v.date ? "All dates" : scope }),
      },
    );
  });
  function needEvent(c) {
    observeCatalog(c.ctx);
    const e = record(c.s, c.p.event);
    if (e) {
      if (
        c.p.occurrence &&
        String(c.p.occurrence).slice(0, 10) !== e.start.slice(0, 10)
      ) {
        c.unavailable("This dated occurrence is unavailable.");
        return null;
      }
      return e;
    }
    if (catalog.length === fixtureEvents.length && !loadFailed)
      c.output("<p data-wait-catalog>Loading event…</p>");
    else if (loadFailed)
      c.output(note("Catalogue unavailable.") + btn("retry", "Retry"), {
        retry: () => {
          loadCatalog(c.ctx, true);
          c.set({});
        },
      });
    else c.unavailable("This occurrence is unavailable.");
    return null;
  }
  register("G07", "Event details", (c) => {
    const e = needEvent(c);
    if (!e) return;
    const native = window.demoBEventRecord?.(e.id);
    const { p, s, set, jump, output, self, authorized, redraw } = c,
      tab = p.tab || "Overview";
    const grant = permission(s, e, c.user);
    const placeId = {
      "Eagle Portland": 5,
      "CC Slaughters": 1,
      "Hawks PDX": 52,
      "Steam Portland": 500000129,
      "Nova PDX": 36,
    }[e.venue];
    const sceneId = { "PDX Collar Guard": "pdx-collar-guard" }[e.scene];
    const nearby = allEvents(s)
      .filter((o) => o.id !== e.id && o.venue === e.venue && o.start >= e.start)
      .slice(0, 3);
    let details =
      tab === "People"
        ? buttons(
            e.host ? btn("host", "View " + e.host) : "",
            sceneId ? btn("scene", e.scene) : e.scene ? note(e.scene) : "",
            btn("attendance", "Attendees and event chat"),
          )
        : tab === "More"
          ? note(e.source + (e.updated ? " · " + e.updated : "")) +
            buttons(
              btn("exports", "Tickets, directions and calendar"),
              btn("claim", "Claim this event"),
            )
          : window.ForecastLine.event(e.start, e.id, e.address) +
            (native?.desc || e.desc ? note(native?.desc || e.desc) : "") +
            (native?.update
              ? row(
                  "Host update",
                  native.update
                    .replace(/^Host update: /, "")
                    .split(" — it rides on")[0],
                )
              : "") +
            row(
              e.venue,
              e.address || "Address unavailable",
              placeId ? btn("venue", "Place details") : "",
            ) +
            (e.lineup?.length ? row("Lineup", e.lineup.join(", ")) : "") +
            (nearby.length
              ? "<h4>More at this venue</h4>" +
                nearby
                  .map((o) => row(o.title, when(o), btn("event", "View", o.id)))
                  .join("")
              : "");
    const hero = native
      ? '<div class="me-native-event"></div>'
      : (e.flyer
          ? '<img class="me-flyer" alt="Event flyer" loading="lazy" src="' +
            h(e.flyer) +
            '">'
          : "") +
        "<h3>" +
        h(e.title) +
        "</h3>" +
        note(when(e) + " · " + e.venue);
    output(
      hero +
        note(e.age + " · " + (native?.price || e.admission)) +
        buttons(
          heartBtn("save", !!self.saved[e.id], self.saved[e.id] ? "Saved" : "Save"),
          btn("attendance", self.going[e.id]?.state || "Interested"),
          btn("exports", "Tickets and travel"),
          ["Event owner", "Event admin", "Cohost", "Editor", "Performer"].includes(grant)
            ? btn("manage", "Event workspace")
            : "",
          ["Event owner", "Cohost", "Door staff", "Bar staff"].includes(grant)
            ? btn("door", "Event Mode")
            : "",
        ) +
        buttons(
          ...["Overview", "People", "More"].map((k) =>
            btn("tab", k, k, k === tab ? "selected" : ""),
          ),
        ) +
        details,
      {
        manage: () => jump("G11", { event: e.id }),
        door: () => jump("G12", { event: e.id, view: "door" }),
        tab: (tab) => set({ tab }),
        save: () => {
          if (authorized()) {
            self.saved[e.id] = !self.saved[e.id];
            redraw();
          }
        },
        attendance: () => jump("G08", { event: e.id }),
        exports: () => jump("G09", { event: e.id }),
        claim: () => jump("G10", { mode: "claim", event: e.id }),
        host: () => jump("G03", { member: e.host }),
        scene: () => jump("G15", { id: sceneId }),
        venue: () => jump("G14", { id: placeId }),
        event: (event) => jump("G07", { event }),
      },
    );
    if (native) {
      const hero = c.ctx.root.querySelector(".me-native-event"),
        template = document.querySelector("#tpl-event");
      const face = template?.content
        .querySelector(".evc-motif")
        ?.cloneNode(true);
      if (face) {
        const fields = {
          name: e.title,
          when: when(e),
          mc: e.age,
          venue: e.venue + (e.scene ? " · " + e.scene : ""),
          addr: e.address,
        };
        for (const node of face.querySelectorAll("[data-f]")) {
          if (node.dataset.f === "tape") node.style.cssText = native.tape;
          else node.textContent = fields[node.dataset.f] || "";
        }
        hero.append(face);
      } else {
        hero.textContent = e.title + " · " + when(e);
      }
    }
  });
  register("G08", "Attendance and schedule", (c) => {
    const { ctx, user, s, self, p, jump, gate, output, redraw, openThread } = c;
    if (!gate()) return;
    if (p.view === "schedule") {
      observeCatalog(ctx);
      const entries = allEvents(s).filter(
        (e) => self.saved[e.id] || self.going[e.id],
      );
      output(
        "<h3>My schedule</h3>" +
          (catalog.length === fixtureEvents.length && !loadFailed
            ? "<span data-wait-catalog></span>"
            : "") +
          (entries.length
            ? entries
                .map((e) =>
                  row(
                    e.title,
                    when(e) +
                      " · " +
                      [self.saved[e.id] ? "Saved" : "", self.going[e.id]?.state]
                        .filter(Boolean)
                        .join(" · "),
                    btn("event", "Open", e.id),
                  ),
                )
                .join("")
            : note("Save an event or choose Interested to add it here.")) +
          btn("browse", "Browse Eventz"),
        { event: (event) => jump("G07", { event }), browse: () => jump("G06") },
      );
      return;
    }
    const e = needEvent(c);
    if (!e) return;
    const attending = self.going[e.id],
      eligible = attending?.state === "Going";
    const visibleNames = Object.entries(s.people)
      .filter(
        ([id, m]) =>
          id !== user &&
          !self.blocked.includes(id) &&
          !m.blocked.includes(user) &&
          m.going[e.id]?.state === "Going" &&
          (m.going[e.id].visibility === "Public" ||
            (m.going[e.id].visibility === "Friends only" &&
              self.following.includes(id) &&
              m.following.includes(user))),
      )
      .map(([, m]) => m.name);
    output(
      "<h3>" +
        h(e.title) +
        "</h3>" +
        note(when(e)) +
        buttons(
          heartBtn("save", !!self.saved[e.id], self.saved[e.id] ? "Saved" : "Save"),
          btn("schedule", "My schedule"),
        ) +
        form(
          "rsvp",
          field(
            "Attendance",
            select(
              "state",
              ["Interested", "Going", "Remove attendance"],
              attending?.state || "Interested",
            ),
          ) +
            field(
              "Shown to others",
              select(
                "visibility",
                ["Public", "Friends only", "Anonymous"],
                attending?.visibility || "Public",
              ),
            ) +
            note(
              "Anonymous keeps your name off the attendee list. Friends only shows it to mutual follows.",
            ) +
            submit("Save attendance"),
        ) +
        row(
          "Attendees",
          eligible
            ? visibleNames.join(", ") ||
                "No members have shared their name here."
            : "Choose Going to open the attendee view.",
          eligible ? btn("chat", "Event chat") : "",
        ),
      {
        save: () => {
          self.saved[e.id] = !self.saved[e.id];
          redraw();
        },
        schedule: () => jump("G08", { view: "schedule" }),
        chat: () => {
          if (eligible)
            openThread("event-chat:" + e.id, e.title, {
              source: { id: "G07", params: { event: e.id } },
            });
        },
      },
      {
        rsvp: (v) => {
          if (v.state === "Remove attendance") delete self.going[e.id];
          else self.going[e.id] = { state: v.state, visibility: v.visibility };
          redraw();
          ctx.notify("Schedule updated.");
        },
      },
    );
  });
  function download(name, body, type) {
    const url = URL.createObjectURL(new Blob([body], { type }));
    const link = document.createElement("a");
    link.href = url;
    link.download = name;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 3000);
  }
  const ical = (value) =>
    String(value)
      .replace(/\\/g, "\\\\")
      .replace(/\r?\n/g, "\\n")
      .replace(/[;,]/g, (c) => "\\" + c);
  const stamp = (s) => s.replace(/[-:]/g, "") + "00";
  function localEventURL(id) {
    return api.link("G07", { event: id }).href;
  }
  register("G09", "Tickets, travel and export", (c) => {
    const e = needEvent(c);
    if (!e) return;
    const { ctx, s, self, role, output, feedback } = c,
      address = e.address || e.venue;
    const selected = allEvents(s).filter(
      (r) =>
        r.id === e.id ||
        (role !== "visitor" && (self.going[r.id] || self.saved[r.id])),
    );
    const link = (href, label) =>
      '<a class="me-button" href="' +
      h(href) +
      '" target="_blank" rel="noopener noreferrer">' +
      h(label) +
      "</a>";
    output(
      "<h3>" +
        h(e.title) +
        "</h3>" +
        note(when(e)) +
        (e.ticket
          ? link(e.ticket, "Tickets")
          : note("Ticket link unavailable")) +
        buttons(
          e.website ? link(e.website, "Venue or listing website") : "",
          address
            ? link(
                "https://www.google.com/maps/dir/?api=1&destination=" +
                  encodeURIComponent(address),
                "Directions",
              )
            : "",
          btn("share", "Share occurrence link"),
        ) +
        form(
          "export",
          field(
            "Format",
            select(
              "format",
              ["Calendar (.ics)", "Stories image (.png)"],
              "Calendar (.ics)",
            ),
          ) +
            "<fieldset><legend>Include occurrences</legend>" +
            selected
              .map((r) =>
                field(
                  r.title + " · " + when(r),
                  '<input type="checkbox" name="occurrence" value="' +
                    h(r.id) +
                    '" ' +
                    (r.id === e.id ? "checked" : "") +
                    ">",
                ),
              )
              .join("") +
            "</fieldset>" +
            submit("Export selection"),
        ) +
        '<input class="me-share-url" readonly value="' +
        h(localEventURL(e.id)) +
        '" aria-label="Occurrence link" hidden>',
      {
        share: async () => {
          const url = localEventURL(e.id);
          try {
            if (!navigator.clipboard) throw Error();
            await navigator.clipboard.writeText(url);
            feedback("Occurrence link copied.");
          } catch {
            const el = ctx.root.querySelector(".me-share-url");
            el.hidden = false;
            el.focus();
            el.select();
            feedback("Select and copy the occurrence link.");
          }
        },
      },
      {
        export: async (v, el) => {
          const ids = new FormData(el).getAll("occurrence"),
            items = selected.filter((x) => ids.includes(x.id));
          if (!items.length) {
            feedback("Select at least one occurrence.");
            return;
          }
          if (v.format.startsWith("Calendar")) {
            const lines = [
              "BEGIN:VCALENDAR",
              "VERSION:2.0",
              "PRODID:-//Zaylist//Demo B//EN",
              "CALSCALE:GREGORIAN",
              "X-WR-TIMEZONE:America/Los_Angeles",
            ];
            items.forEach((r) => {
              lines.push(
                "BEGIN:VEVENT",
                "UID:" + r.id + "@demo-b.zaylist",
                "DTSTAMP:" +
                  new Date()
                    .toISOString()
                    .replace(/[-:]/g, "")
                    .replace(/\.\d{3}/, ""),
                "DTSTART;TZID=America/Los_Angeles:" + stamp(r.start),
                "SUMMARY:" + ical(r.title),
                "LOCATION:" + ical(r.address || r.venue),
                "URL:" + localEventURL(r.id),
                "END:VEVENT",
              );
            });
            lines.push("END:VCALENDAR");
            download(
              "zaylist-demo-events.ics",
              lines.join("\r\n") + "\r\n",
              "text/calendar;charset=utf-8",
            );
          } else {
            const canvas = document.createElement("canvas");
            canvas.width = 900;
            canvas.height = Math.max(1200, 200 + items.length * 125);
            const g = canvas.getContext("2d");
            g.fillStyle = "#090d11";
            g.fillRect(0, 0, canvas.width, canvas.height);
            g.fillStyle = "#00ffff";
            g.font = "bold 52px sans-serif";
            g.fillText("Zaylist · My Eventz", 40, 88);
            items.forEach((r, i) => {
              g.fillStyle = "white";
              g.font = "bold 37px sans-serif";
              g.fillText(r.title, 40, 200 + i * 125, 820);
              g.font = "25px sans-serif";
              g.fillText(when(r) + " · " + r.venue, 40, 242 + i * 125, 820);
            });
            const a = document.createElement("a");
            a.href = canvas.toDataURL("image/png");
            a.download = "my-eventz-story.png";
            a.click();
          }
          feedback("Export ready.");
        },
      },
    );
  });
  function reviewer(role) {
    return ["admin", "owner", "fullaccess"].includes(role);
  }
  register("G10", "Event submissions and claims", (c) => {
    const {
      ctx,
      s,
      user,
      self,
      p,
      role,
      set,
      jump,
      gate,
      unavailable,
      output,
      feedback,
      notify,
      redraw,
    } = c;
    if (!gate()) return;
    const mode = p.mode || "submit",
      step = p.step || 1;
    const my = s.requests.filter((r) => r.by === user),
      draft = self.submission || {};
    const receipt = s.requests.find(
      (r) => r.id === p.receipt && (r.by === user || reviewer(role)),
    );
    const receipts = () =>
      buttons(
        btn("list", "My requests"),
        reviewer(role) ? btn("queue", "Review submissions") : "",
      );
    const actions = {
      draft: () => {
        const el = ctx.root.querySelector("[data-mform=facts]");
        if (el)
          self.submission = {
            ...draft,
            ...Object.fromEntries(new FormData(el)),
          };
        ctx.save();
        ctx.notify("Draft saved in this browser.");
      },
      list: () => set({ mode: "receipts", receipt: "" }),
      queue: () => set({ mode: "queue", receipt: "" }),
      open: (receipt) => set({ receipt }),
      new: () => set({ mode: "submit", step: 1, receipt: "" }),
      back: () => set({ step: Math.max(step - 1, 1) }),
      sample: () => {
        self.submission = {
          ...draft,
          suggestions: true,
          title: "The Locker Room",
          venue: "Eagle Portland",
          start: "2026-12-02T21:00",
        };
        ctx.save();
        set({ step: 2 });
      },
      existing: (event) => jump("G07", { event }),
    };
    function fileRequest(kind, fields) {
      const request = {
        id: unique(),
        kind,
        by: user,
        status: "Pending",
        at: now(),
        ...fields,
      };
      s.requests.unshift(request);
      if (kind === "submission") delete self.submission;
      notify((kind === "claim" ? "Claim" : "Submission") + " received", "G10", {
        receipt: request.id,
      });
      set({ receipt: request.id });
    }
    if (p.receipt) {
      if (!receipt) return unavailable();
      output(
        row(
          receipt.title,
          receipt.kind + " · " + receipt.status + " · " + dateLabel(receipt.at),
        ) +
          note(receipt.venue || "") +
          (receipt.comment ? note(receipt.comment) : "") +
          (receipt.proof && reviewer(role)
            ? note("Evidence supplied · " + receipt.proof)
            : "") +
          (reviewer(role) && receipt.status === "Pending"
            ? form(
                "decide",
                field(
                  "Decision",
                  select("decision", ["Accepted", "Declined"], "Accepted"),
                ) +
                  field(
                    "Review note",
                    textarea("comment", "", 'required maxlength="300"'),
                  ) +
                  submit("Record decision"),
              )
            : "") +
          receipts(),
        actions,
        {
          decide: (v) => {
            if (!reviewer(role) || receipt.status !== "Pending") return;
            receipt.status = v.decision;
            receipt.comment = v.comment;
            receipt.reviewer = user;
            if (v.decision === "Accepted" && receipt.kind === "claim") {
              const grant = eventTeam(s, record(s, receipt.event));
              grant.members[receipt.by] = "Editor";
            }
            if (v.decision === "Accepted" && receipt.kind === "submission") {
              (s.published ||= []).push({
                id: "submission-" + receipt.id,
                title: receipt.title,
                start: receipt.start,
                venue: receipt.venue,
                age: "Unknown",
                admission: "Unknown",
                type: "Social",
                source: "Reviewed demo submission",
                updated: now().slice(0, 10),
                desc: receipt.comment || "",
                host: receipt.by,
                flyer: receipt.image || "",
                ticket: safeUrl(receipt.ticket),
              });
            }
            notify(
              receipt.title + " · " + receipt.status,
              "G10",
              { receipt: receipt.id },
              receipt.by,
            );
            redraw();
          },
        },
      );
      return;
    }
    if (mode === "queue" || mode === "receipts") {
      if (mode === "queue" && !reviewer(role)) return unavailable();
      const list =
        mode === "queue"
          ? s.requests.filter((r) => r.status === "Pending")
          : my;
      if(mode==="queue")ctx.setTitle?.("Submissions & claims");
      output(
        (mode === "queue" ? "" : "<h3>My requests</h3>") +
          (list.length
            ? list
                .map((r) =>
                  row(
                    r.title,
                    r.kind + " · " + r.status,
                    btn("open", "View receipt", r.id),
                  ),
                )
                .join("")
            : note("No requests in this view.")) +
          (mode === "queue" ? "" : buttons(btn("new", "Submit an event"), receipts())),
        actions,
      );
      return;
    }
    if (mode === "claim") {
      const e = needEvent(c);
      if (!e) return;
      const previous = my.find(
        (r) =>
          r.kind === "claim" && r.event === e.id && r.status !== "Declined",
      );
      output(
        row(e.title, when(e)) +
          (previous
            ? row(
                "Claim " + previous.status,
                "Your previous request",
                btn("open", "Track", previous.id),
              )
            : form(
                "claim",
                note(
                  "The reviewer sees your demo identity, event occurrence and proof.",
                ) +
                  field(
                    "Relationship and proof",
                    textarea(
                      "proof",
                      "",
                      'required minlength="5" maxlength="500"',
                    ),
                  ) +
                  submit("Send claim"),
              )) +
          receipts(),
        actions,
        {
          claim: (v) =>
            fileRequest("claim", {
              event: e.id,
              title: e.title,
              proof: v.proof,
            }),
        },
      );
      return;
    }
    if (step === 1) {
      output(
        note("1 · Flyer / 2 · Details / 3 · Review") +
          form(
            "flyer",
            field(
              "Event flyer (optional)",
              '<input type="file" name="flyer" accept="image/*">',
            ) +
              submit(
                draft.title ? "Continue saved draft" : "Continue to details",
              ),
          ) +
          buttons(btn("sample", "Try sample flyer")) +
          receipts(),
        actions,
        {
          flyer: async (v, el) => {
            if (v.flyer?.size) {
              const button = el.querySelector("[type=submit]");
              button.disabled = true;
              try {
                draft.image = await imageData(v.flyer, 1);
                if (
                  typeof TextDetector === "function" &&
                  typeof createImageBitmap === "function"
                ) {
                  try {
                    const bitmap = await createImageBitmap(v.flyer);
                    try {
                      const detected = await new TextDetector().detect(bitmap);
                      draft.ocr = detected
                        .map((x) => x.rawValue)
                        .join(" ")
                        .slice(0, 450);
                    } finally {
                      bitmap.close();
                    }
                  } catch {
                    draft.ocr = "";
                  }
                }
              } catch (error) {
                feedback(error.message);
                button.disabled = false;
                return;
              }
            }
            self.submission = draft;
            ctx.save();
            set({ step: 2 });
          },
        },
      );
      return;
    }
    if (step === 2) {
      output(
        note("2 of 3 · Confirm the event details") +
          (draft.image
            ? '<img class="me-attachment" alt="Submitted flyer preview" src="' +
              allowedImage(draft.image) +
              '">'
            : "") +
          (draft.ocr
            ? note("Detected text · " + draft.ocr)
            : draft.suggestions
              ? note("Sample flyer suggestions · verify each field.")
              : note("Enter the details shown on your flyer.")) +
          form(
            "facts",
            field(
              "Title",
              input(
                "title",
                draft.title || "",
                "text",
                'required maxlength="100"',
              ),
            ) +
              field(
                "Pacific date and time",
                input("start", draft.start || "", "datetime-local", "required"),
              ) +
              field(
                "Venue",
                input(
                  "venue",
                  draft.venue || "",
                  "text",
                  'required maxlength="100"',
                ),
              ) +
              field(
                "Ticket URL (optional)",
                input("ticket", draft.ticket || "", "url"),
              ) +
              buttons(
                btn("back", "Back to flyer"),
                btn("draft", "Save draft"),
                submit("Review details"),
              ),
          ) +
          receipts(),
        actions,
        {
          facts: (v) => {
            if (v.ticket && !safeUrl(v.ticket))
              return feedback("Use an http or https ticket address.");
            self.submission = { ...draft, ...v };
            ctx.save();
            set({ step: 3 });
          },
        },
      );
      return;
    }
    observeCatalog(ctx);
    if (!fetched && !loadFailed) {
      output("<p data-wait-catalog>Checking for duplicate occurrences…</p>");
      return;
    }
    const duplicate = allEvents(s).find(
      (e) =>
        e.title.toLowerCase() === String(draft.title || "").toLowerCase() &&
        e.start.slice(0, 10) === String(draft.start || "").slice(0, 10),
    );
    output(
      note("3 of 3 · Review") +
        (loadFailed
          ? note(
              "Snapshot unavailable. Only locally available occurrences could be checked for duplicates.",
            )
          : "") +
        row(draft.title, draft.venue + " · " + draft.start + " PT") +
        (draft.ticket ? note("Ticket URL · " + draft.ticket) : "") +
        (duplicate
          ? row(
              "Possible duplicate · " + duplicate.title,
              when(duplicate),
              btn("existing", "Use existing event", duplicate.id),
            )
          : "") +
        form(
          "send",
          (duplicate
            ? field(
                "Explain the difference",
                textarea("comment", "", 'required maxlength="300"'),
              )
            : "") +
            field(
              "I confirmed the date, venue and ticket information",
              '<input type="checkbox" required>',
            ) +
            buttons(btn("back", "Edit details"), submit("Submit for review")),
        ),
      actions,
      {
        send: (v) =>
          fileRequest("submission", { ...draft, comment: v.comment || "" }),
      },
    );
  });
  function eventTeam(s, e) {
    return (s.team[e.id] ||=
      e.id === "locker"
        ? {
            owner: "promoter",
            members: { doorstaff: "Door staff" },
            lineup: [],
          }
        : {
            owner: e.id.startsWith("submission-") ? e.host : null,
            members: {},
            lineup: [],
          });
  }
  function permission(s, e, user) {
    const team = eventTeam(s, e);
    return team.owner === user ? "Event owner" : team.members[user] || "";
  }
  function chooseAssignment(c,id) {
    if(!c.p.assigned || c.p.event) return false;
    const allowed={manage:["Event owner","Event admin","Cohost","Editor"],team:["Event owner","Event admin","Cohost"],door:["Event owner","Cohost","Bar staff","Door staff"]}[c.p.assigned]||[];
    const choices=allEvents(c.s).filter(e=>{
      const team=c.s.team[e.id];
      if(!team && e.id!=="locker" && e.host!==c.user)return false;
      return allowed.includes(permission(c.s,e,c.user));
    });
    if(choices.length===1){c.p.event=choices[0].id;return false;}
    c.output(choices.length?choices.map(e=>row(e.title,when(e),btn("pick","Open",e.id))).join(""):note("No events assigned yet."),
      {pick:event=>c.jump(id,{...c.p,event})});
    return true;
  }
  register("G11", "Event workspace", (c) => {
    const {
      ctx,
      s,
      user,
      p,
      gate,
      output,
      jump,
      set,
      notify,
      feedback,
      redraw,
      unavailable,
    } = c;
    if (!gate()) return;
    if (chooseAssignment(c,"G11")) return;
    const e = needEvent(c);
    if (!e) return;
    const team = eventTeam(s, e),
      grant = permission(s, e, user);
    const invitation = s.invites.find(
      (v) => v.id === p.invitation && v.to === user && v.event === e.id,
    );
    if (p.invitation) {
      if (!invitation) return unavailable();
      output(
        row(
          e.title,
          "Invitation for " + invitation.role + " · " + invitation.status,
        ) +
          (invitation.status === "Pending"
            ? buttons(
                btn("decision", "Accept", "Accepted"),
                btn("decision", "Decline", "Declined"),
              )
            : ""),
        {
          decision: (status) => {
            if (invitation.status !== "Pending"||window.DemoFlows.user()!==user||!["Accepted","Declined"].includes(status))return;
            const issuer=permission(s,e,invitation.by);
            if(issuer!=="Event owner"&&(issuer!=="Event admin"||invitation.role==="Event admin"))return feedback("The inviter no longer has permission.");
            if(team.owner===user||Object.hasOwn(team.members,user))return feedback("Already on this team.");
            invitation.status = status;
            if (status === "Accepted") team.members[user] = invitation.role;
            notify(
              "Invitation " + status.toLowerCase() + " · " + e.title,
              "G11",
              { event: e.id, tab: "Invitations" },
              invitation.by,
            );
            redraw();
          },
        },
      );
      return;
    }
    if (grant === "Performer") {
      output(
        row(e.title, when(e) + " · Confirmed performer") +
          row("Lineup", lineup(s,e.id,team.lineup).join(", ") || "Lineup pending") +
          btn("event", "Public event detail"),
        { event: () => jump("G07", { event: e.id }) },
      );
      return;
    }
    if (!["Event owner", "Event admin", "Editor", "Cohost"].includes(grant))
      return unavailable(
        "This profile has no management grant for this event.",
      );
    const owner = grant === "Event owner",
      tab = p.tab || "Overview";
    const tabs =
      grant === "Editor"
        ? ["Overview"]
        : [
            "Overview",
            "Team",
            "Updates",
            "Invitations",
            ...(owner ? ["More"] : []),
          ];
    if (!tabs.includes(tab)) return unavailable();
    let body = "";
    if (tab === "Overview")
      body =
        form(
          "edit",
          field(
            "Event title",
            input("title", e.title, "text", 'required maxlength="100"'),
          ) +
            field(
              "Venue",
              input("venue", e.venue, "text", 'required maxlength="100"'),
            ) +
            field(
              "Pacific start",
              input("start", e.start, "datetime-local", "required"),
            ) +
            field(
              "Lineup",
              textarea("lineup", team.lineup.join(", "), 'maxlength="300"'),
            ) +
            submit("Save event"),
        ) +
        buttons(
          btn("preview", "Public detail"),
          grant !== "Editor" ? btn("door", "Door workspace") : "",
        );
    const manager=owner||grant==="Event admin";
    const roles=["Performer","Door staff","Bar staff","Editor","Cohost",...(owner?["Event admin"]:[])];
    const people=[...new Set(["talent","guest","user","doorstaff","promoter","venueowner","admin",...Object.keys(s.people)])]
      .filter(key=>key!==user&&key!==team.owner&&key!=="visitor"&&!Object.hasOwn(team.members,key));
    const canManage=role=>manager&&roles.includes(role)&&window.DemoFlows.user()===user&&permission(s,e,user)===grant;
    const picker=(name,items,current,display=x=>x)=>'<select name="'+name+'">'+items.map(x=>
      '<option value="'+h(x)+'"'+(x===current?' selected':'')+'>'+h(display(x))+'</option>').join('')+'</select>';
    if(tab==="Team"){
      const entries=Object.entries(team.members);
      body='<section class="access-card">'+row(e.title,(entries.length+1)+" members · This event only")+
        note("Performers join the lineup once they accept. Event admins can invite talent and staff. Only the owner can grant admin access or transfer ownership.")+
        (manager&&people.length?form("invite",
          field("Invite a demo member",picker("to",people,people[0],x=>person(s,x).name+" · "+x))+
          field("Event role",picker("role",roles,"Performer"))+submit("Invite to event")):"")+
        row(person(s,team.owner).name,"Event owner")+
        entries.map(([m,r])=>row(person(s,m).name,r,canManage(r)&&m!==user?btn("remove","Remove",m):"")+
          (canManage(r)&&m!==user?form("role",input("member",m,"hidden")+
            field("Role for "+person(s,m).name,picker("role",roles,r))+submit("Update role")):"")).join("")+"</section>";
    }
    if (tab === "Invitations") {
      const invitations = s.invites.filter((v) => v.event === e.id);
      body = invitations.length
        ? invitations
            .map((v) =>
              row(
                person(s, v.to).name,
                v.role + " · " + v.status,
                canManage(v.role) && v.status === "Pending"
                  ? btn("revoke", "Withdraw invitation", v.id)
                  : "",
              ),
            )
            .join("")
        : note("No invitations for this event.");
    }
    const deliver = (receipt) => {
      for (const member of receipt.targets) {
        if (
          receipt.sent.includes(member) ||
          person(s, member).going[e.id]?.state !== "Going"
        )
          continue;
        if (!navigator.onLine || person(s, member).deliveryPaused) continue;
        notify(receipt.message, "G07", { event: e.id }, member);
        receipt.sent.push(member);
      }
      receipt.count = receipt.sent.length;
      receipt.pending = receipt.targets.filter(
        (id) =>
          !receipt.sent.includes(id) &&
          person(s, id).going[e.id]?.state === "Going",
      ).length;
      receipt.status = receipt.pending
        ? receipt.count
          ? "Partially delivered"
          : "Delivery pending"
        : receipt.count
          ? "Delivered in demo"
          : "No eligible recipients";
      ctx.save();
    };
    const audience = Object.keys(s.people).filter(
      (k) => s.people[k].going[e.id]?.state === "Going",
    );
    if (tab === "Updates") {
      body = form(
        "prepare",
        note("Only members marked Going receive this update.") +
          field(
            "Audience",
            select("audience", ["Going members"], "Going members"),
          ) +
          field(
            "Update",
            textarea("message", p.message || "", 'required maxlength="400"'),
          ) +
          submit("Preview recipients"),
      );
      if (p.preview)
        body += row(
          "Preview · " + audience.length + " eligible",
          p.message,
          btn("send", "Send update"),
        );
      body += s.receipts
        .filter((r) => r.event === e.id)
        .map((r) =>
          row(
            r.message,
            r.status +
              " · " +
              r.count +
              " delivered" +
              (r.pending ? " · " + r.pending + " awaiting retry" : "") +
              " · " +
              dateLabel(r.time),
            r.pending ? btn("retry", "Retry unsent recipients", r.id) : "",
          ),
        )
        .join("");
    }
    if (tab === "More" && owner)
      body = form(
        "transfer",
        field("New event owner", select("to", Object.keys(team.members), "")) +
          field(
            "Type TRANSFER to confirm",
            input("confirm", "", "text", 'required pattern="TRANSFER"'),
          ) +
          submit("Transfer event ownership"),
      );
    output(
      row(e.title, when(e) + " · " + grant) +
        buttons(
          ...tabs.map((k) => btn("tab", k, k, k === tab ? "selected" : "")),
        ) +
        body,
      {
        tab: (tab) => set({ tab, preview: false }),
        preview: () => jump("G07", { event: e.id }),
        door: () => jump("G12", { event: e.id, view: "door" }),
        remove: (id) => {
          if (
            canManage(team.members[id]) && id!==user &&
            Object.hasOwn(team.members, id) &&
            confirm("Remove access to " + e.title + " for " + id + "?")
          ) {
            delete team.members[id];
            notify("Event access removed", "G07", { event: e.id }, id);
            redraw();
          }
        },
        revoke: (id) => {
          const v = s.invites.find((x) => x.event === e.id && x.id === id);
          if (v?.status === "Pending" && canManage(v.role)) {
            v.status = "Withdrawn";
            redraw();
          }
        },
        retry: (id) => {
          const r = s.receipts.find((r) => r.id === id && r.event === e.id);
          if (r && r.pending) {
            deliver(r);
            redraw();
          }
        },
        send: () => {
          if (!p.preview) return;
          const r = {
            id: unique(),
            event: e.id,
            message: p.message,
            targets: [...audience],
            sent: [],
            time: now(),
          };
          s.receipts.unshift(r);
          deliver(r);
          set({ preview: false, message: "" });
        },
      },
      {
        edit: (v) => {
          team.lineup = v.lineup
            .split(",")
            .map((x) => x.trim())
            .filter(Boolean);
          s.eventEdits[e.id] = {
            ...s.eventEdits[e.id],
            title: v.title.trim(),
            venue: v.venue.trim(),
            start: v.start,
            lineup: team.lineup,
          };
          redraw();
          ctx.notify("Event saved.");
        },
        role: (v) => {
          if(v.member===user||!canManage(team.members[v.member])||!canManage(v.role))return;
          if(v.role===team.members[v.member])return;
          if(!confirm("Change "+person(s,v.member).name+" to "+v.role+" for this event?"))return;
          team.members[v.member]=v.role;
          notify("Event role changed to "+v.role,"G07",{event:e.id},v.member);
          redraw();
        },
        invite: (v) => {
          if(!canManage(v.role)||!people.includes(v.to)||Object.hasOwn(team.members,v.to))return;
          if (
            s.invites.some(
              (x) =>
                x.event === e.id && x.to === v.to && x.status === "Pending",
            )
          )
            return feedback("This member already has a pending invitation.");
          const inv = {
            id: unique(),
            by: user,
            to: v.to,
            event: e.id,
            role: v.role,
            status: "Pending",
          };
          s.invites.unshift(inv);
          notify(
            "Invitation · " + e.title,
            "G11",
            { event: e.id, invitation: inv.id },
            v.to,
          );
          set({ tab: "Invitations" });
        },
        prepare: (v) => set({ preview: true, message: v.message }),
        transfer: (v) => {
          if (
            owner &&
            Object.hasOwn(team.members, v.to) &&
            v.confirm === "TRANSFER"
          ) {
            delete team.members[v.to];
            team.owner = v.to;
            team.members[user] = "Cohost";
            notify("Event ownership transferred", "G11", { event: e.id }, v.to);
            ctx.save();
            set({ tab: "Overview" });
          }
        },
      },
    );
  });
  function passSet(s) {
    if (!s.passFixturesReady) {
      for (const [code, kind, owner, status, event] of [
        ["LOCK-GUEST", "Guest", "user", "Active", "locker"],
        ["LOCK-DRINK", "Drink", "user", "Active", "locker"],
        ["LOCK-USED", "Guest", "Robin", "Admitted", "locker"],
        ["LOCK-OLD", "Drink", "Jules", "Expired", "locker"],
        ["RUFF-GUEST", "Guest", "user", "Active", "ruff"],
      ])
        s.passes[code] = { code, kind, owner, status, event };
      s.passFixturesReady = true;
    }
    if (!s.passes["LOCK-SAM"])
      s.passes["LOCK-SAM"] = {
        code: "LOCK-SAM",
        kind: "Guest",
        owner: "guest",
        status: "Active",
        event: "locker",
      };
    return s.passes;
  }
  // Version 1-L, byte mode, mask 0. Demo pass codes fit the 17-byte payload.
  function passQR(code) {
    const payload = new TextEncoder().encode(code);
    if (payload.length > 17) return "";
    const bits = [];
    function append(value, size) {
      for (let i = size - 1; i >= 0; i--) bits.push((value >>> i) & 1);
    }
    append(4, 4);
    append(payload.length, 8);
    for (const byte of payload) append(byte, 8);
    append(0, Math.min(4, 152 - bits.length));
    while (bits.length % 8) bits.push(0);
    let pad = 236;
    while (bits.length < 152) {
      append(pad, 8);
      pad ^= 236 ^ 17;
    }
    const bytes = [];
    for (let i = 0; i < bits.length; i += 8)
      bytes.push(bits.slice(i, i + 8).reduce((sum, b) => sum * 2 + b, 0));
    function gf(a, b) {
      let y = 0;
      for (let i = 7; i >= 0; i--) {
        y = (y << 1) ^ ((y >>> 7) * 285);
        y ^= ((b >>> i) & 1) * a;
      }
      return y;
    }
    const divisor = [127, 122, 154, 164, 11, 68, 117],
      rem = Array(7).fill(0);
    for (const byte of bytes) {
      const factor = byte ^ rem.shift();
      rem.push(0);
      for (let j = 0; j < 7; j++) rem[j] ^= gf(divisor[j], factor);
    }
    for (const byte of rem) append(byte, 8);
    const grid = Array.from({ length: 21 }, () => Array(21).fill(null));
    function finder(cx, cy) {
      for (let dy = -4; dy <= 4; dy++)
        for (let dx = -4; dx <= 4; dx++) {
          const x = cx + dx,
            y = cy + dy;
          if (x < 0 || y < 0 || x >= 21 || y >= 21) continue;
          const r = Math.max(Math.abs(dx), Math.abs(dy));
          grid[y][x] = r !== 2 && r !== 4;
        }
    }
    finder(3, 3);
    finder(17, 3);
    finder(3, 17);
    for (let i = 8; i < 13; i++) grid[6][i] = grid[i][6] = i % 2 === 0;
    const f = (i) => Boolean((0x77c4 >>> i) & 1);
    for (let i = 0; i < 6; i++) grid[i][8] = f(i);
    grid[7][8] = f(6);
    grid[8][8] = f(7);
    grid[8][7] = f(8);
    for (let i = 9; i < 15; i++) grid[8][14 - i] = f(i);
    for (let i = 0; i < 8; i++) grid[8][20 - i] = f(i);
    for (let i = 8; i < 15; i++) grid[6 + i][8] = f(i);
    grid[13][8] = true;
    let index = 0,
      up = true;
    for (let right = 20; right >= 1; right -= 2) {
      if (right === 6) right--;
      for (let step = 0; step < 21; step++) {
        const y = up ? 20 - step : step;
        for (let x = right; x >= right - 1; x--) {
          if (grid[y][x] !== null) continue;
          grid[y][x] = Boolean(bits[index++]) !== ((x + y) % 2 === 0);
        }
      }
      up = !up;
    }
    const path = grid
      .flatMap((row, y) =>
        row.map((dot, x) =>
          dot ? "M" + (x + 4) + " " + (y + 4) + "h1v1h-1z" : "",
        ),
      )
      .join("");
    return (
      '<svg class="me-pass-qr" viewBox="0 0 29 29" role="img" aria-label="Pass QR code" shape-rendering="crispEdges"><rect width="29" height="29" fill="white"/><path d="' +
      path +
      '" fill="black"/></svg>'
    );
  }
  register("G12", "Pass wallet and event mode", (c) => {
    const {
      ctx,
      s,
      user,
      p,
      set,
      jump,
      gate,
      output,
      feedback,
      redraw,
      unavailable,
      notify,
    } = c;
    if (!gate()) return;
    if (chooseAssignment(c,"G12")) return;
    const e = needEvent(c);
    if (!e) return;
    const passes = passSet(s),
      grant = permission(s, e, user),
      owner = grant === "Event owner";
    if (p.view === "door" || p.view === "lists") {
      if (!["Event owner", "Cohost", "Door staff", "Bar staff"].includes(grant))
        return unavailable(
          "Event Mode requires an assignment for this occurrence.",
        );
      const type = p.kind || (grant === "Bar staff" ? "Drink" : "Guest"),
        permitted = (kind) =>
          grant === "Event owner" ||
          grant === "Cohost" ||
          (grant === "Door staff" && kind === "Guest") ||
          (grant === "Bar staff" && kind === "Drink");
      if (!permitted(type)) return unavailable();
      const scan = (code) => {
        code = String(code).trim().toUpperCase();
        const pass = Object.hasOwn(passes, code) ? passes[code] : null;
        let result = "Unknown demo code";
        if (pass) {
          if (pass.event !== e.id) result = "Wrong event";
          else if (pass.kind !== type) result = "Wrong pass type";
          else if (["Admitted", "Redeemed"].includes(pass.status))
            result = "Already processed";
          else if (pass.status !== "Active") result = pass.status;
          else {
            pass.status = type === "Drink" ? "Redeemed" : "Admitted";
            result = pass.status;
            notify(
              e.title + " · " + result,
              "G12",
              { pass: code, event: e.id },
              pass.owner,
            );
          }
        }
        (s.scans[e.id] ||= []).unshift({ code, result, by: user, time: now() });
        ctx.save();
        set({ result });
      };
      const actions = {
        scanView: () => set({view:"door",result:""}),
        listView: () => set({view:"lists",result:""}),
        kind: (kind) => set({ kind, result: "" }),
        sample: (key) => scan(key),
        manual: () => ctx.root.querySelector("[name=code]")?.focus(),
        camera: async () => {
          if (
            !navigator.mediaDevices?.getUserMedia ||
            !window.BarcodeDetector
          ) {
            feedback(
              "Camera scanning is unavailable. Enter the printed code below.",
            );
            ctx.root.querySelector("[name=code]").focus();
            return;
          }
          let stream;
          try {
            stream = await navigator.mediaDevices.getUserMedia({
              video: { facingMode: "environment" },
              audio: false,
            });
            const video = ctx.root.querySelector(".me-camera");
            if (!video?.isConnected || !video.closest("dialog")?.open) {
              stream.getTracks().forEach((t) => t.stop());
              return;
            }
            video.srcObject = stream;
            video.hidden = false;
            await video.play();
            const detector = new BarcodeDetector({ formats: ["qr_code"] });
            let stopped = false,
              timer;
            const stop = () => {
              if (stopped) return;
              stopped = true;
              clearTimeout(timer);
              stream.getTracks().forEach((t) => t.stop());
              video.hidden = true;
              observer.disconnect();
            };
            const observer = new MutationObserver(() => {
              if (!video.isConnected || !video.closest("dialog")?.open) stop();
            });
            observer.observe(document.body, {
              subtree: true,
              childList: true,
              attributes: true,
              attributeFilter: ["open"],
            });
            video.onclick = stop;
            const detect = async () => {
              if (stopped) return;
              try {
                const found = await detector.detect(video);
                if (found.length) {
                  stop();
                  scan(found[0].rawValue);
                  return;
                }
              } catch {
                stop();
                feedback("Unable to scan. Enter the printed code.");
                return;
              }
              timer = setTimeout(detect, 300);
            };
            detect();
          } catch {
            stream?.getTracks().forEach((t) => t.stop());
            feedback("Camera unavailable. Use manual entry.");
          }
        },
        freeze: () => {
          if (
            owner &&
            confirm(
              (s.freezes[e.id] ? "Reopen" : "Freeze") +
                " this occurrence’s guest list?",
            )
          ) {
            s.freezes[e.id] = !s.freezes[e.id];
            redraw();
          }
        },
        issue: () => {
          if (!owner || s.freezes[e.id]) return;
          const allowance = s.allowances[e.id] ?? 1;
          const drawn = Object.values(passes).filter(
            (x) => x.event === e.id && x.drawn,
          ).length;
          if (drawn >= allowance)
            return feedback("The draw allowance has been reached.");
          const candidates = Object.keys(s.people).filter(
            (n) =>
              person(s, n).going[e.id]?.state === "Going" &&
              !Object.values(passes).some(
                (r) =>
                  r.event === e.id &&
                  r.owner === n &&
                  r.kind === "Guest" &&
                  r.status === "Active",
              ),
          );
          if (!candidates.length)
            return feedback("No eligible Going members without a pass.");
          const target =
              candidates[Math.floor(Math.random() * candidates.length)],
            code = "DRAW-" + unique().slice(0, 8).toUpperCase();
          passes[code] = {
            code,
            event: e.id,
            kind: "Guest",
            owner: target,
            status: "Active",
            drawn: true,
          };
          notify(
            "Your pass · " + e.title,
            "G12",
            { event: e.id, pass: code },
            target,
          );
          redraw();
          ctx.notify("Guest pass drawn.");
        },
        team: () => jump("G11", { event: e.id, tab: "Team" }),
      };
      const roster=Object.values(passes).filter(x=>x.event===e.id && x.kind===type);
      output(
        row(e.title, when(e) + " · " + grant) +
          (p.view==="lists" ?
            "<h4>"+(type==="Drink"?"Drink list":"Guest list")+" · "+roster.length+"</h4>"+
            (roster.map(x=>row(x.name||s.people[x.owner]?.name||x.owner,x.status)).join("") || note("No passes issued."))+
            btn("scanView","Open Event Mode") :
            btn("listView",type==="Drink"?"View drink list":"View guest list")+
          buttons(
            ...["Guest", "Drink"]
              .filter(permitted)
              .map((k) =>
                btn(
                  "kind",
                  k === "Guest" ? "Scan guest pass" : "Redeem drink",
                  k,
                  k === type ? "selected" : "",
                ),
              ),
          ) +
          buttons(btn("camera", "Open camera"), btn("manual", "Enter code")) +
          '<video class="me-camera" playsinline muted hidden aria-label="QR code scanner"></video>' +
          form(
            "scan",
            field(
              "Printed code",
              input(
                "code",
                "",
                "text",
                'required maxlength="60" autocomplete="off"',
              ),
            ) + submit(type === "Guest" ? "Admit guest" : "Redeem drink"),
          ) +
          note(
            "Fixture codes · LOCK-GUEST, LOCK-DRINK, LOCK-USED, LOCK-OLD, RUFF-GUEST",
          ) +
          (p.result ? row("Scan result", p.result) : "")) +
          (owner
            ? "<h4>List controls</h4>" +
              row(
                s.freezes[e.id] ? "Frozen" : "Open",
                "List status",
                btn("freeze", s.freezes[e.id] ? "Reopen list" : "Freeze list"),
              ) +
              (!s.freezes[e.id]
                ? form(
                    "allowance",
                    field(
                      "Draw allowance",
                      input(
                        "count",
                        s.allowances[e.id] ?? 1,
                        "number",
                        'required min="0" max="100"',
                      ),
                    ) + submit("Save allowance"),
                  ) + btn("issue", "Draw a guest pass")
                : "") +
              btn("team", "Manage team")
            : "") +
          "<h4>Recent scans</h4>" +
          ((s.scans[e.id] || [])
            .filter((x) => owner || x.by === user)
            .slice(0, 8)
            .map((x) => row(x.result, dateLabel(x.time)))
            .join("") || note("No scans in this view.")),
        actions,
        {
          scan: (v) => scan(v.code),
          allowance: (v) => {
            if (owner && !s.freezes[e.id]) {
              s.allowances[e.id] = Number(v.count);
              redraw();
            }
          },
        },
      );
      return;
    }
    const pass = Object.hasOwn(passes, p.pass) ? passes[p.pass] : null;
    if (
      p.pass &&
      (!pass ||
        pass.event !== e.id ||
        (pass.owner !== user && !pass.history?.includes(user)))
    )
      return unavailable();
    const mine = Object.values(passes).filter(
      (v) => v.owner === user || v.history?.includes(user),
    );
    if (!pass) {
      output(
        (mine.length
          ? mine
              .map((v) =>
                row(
                  (record(s, v.event)?.title || "Event") + " · " + v.kind,
                  v.owner === user ? v.status : "Gifted",
                  btn("pass", "View pass", v.code),
                ),
              )
              .join("")
          : note("No passes in this wallet.")) +
          (["Event owner", "Cohost", "Door staff", "Bar staff"].includes(grant)
            ? btn("door", "Event Mode")
            : ""),
        {
          pass: (code) =>
            jump("G12", { pass: code, event: passes[code].event }),
          door: () => jump("G12", { view: "door", event: e.id }),
        },
      );
      return;
    }
    const mineNow = pass.owner === user;
    const wallet = safeUrl(pass.signedWalletUrl);
    const hasWallet =
      wallet &&
      new URL(wallet).origin === location.origin &&
      new URL(wallet).pathname.endsWith(".pkpass");
    output(
      row(e.title, when(e) + " · " + pass.kind + " pass") +
        row(
          mineNow ? pass.status : "Gifted",
          mineNow && pass.status === "Active" ? pass.code : "Pass history",
        ) +
        (mineNow && pass.status === "Active" ? passQR(pass.code) : "") +
        (mineNow && pass.status === "Active"
          ? form(
              "gift",
              field(
                "Gift to a demo member",
                select(
                  "to",
                  [
                    "user",
                    "guest",
                    "talent",
                    "promoter",
                    "doorstaff",
                    ...demoNames,
                  ].filter((n) => n !== user),
                ),
              ) + submit("Gift pass"),
            ) +
            buttons(
              btn("download", "Save pass as text"),
              btn("revoke", "Revoke pass"),
            )
          : "") +
        (hasWallet && mineNow && pass.status === "Active"
          ? '<a class="me-button" href="' + h(wallet) + '">Add to Wallet</a>'
          : note(
              "Demo passes can be saved as text. A signed issuer pass is required for platform Wallet.",
            )),
      {
        download: () =>
          download(
            "demo-pass.txt",
            [
              e.title,
              when(e),
              pass.kind,
              pass.code,
              "Demo B · sample only",
            ].join("\n"),
            "text/plain",
          ),
        revoke: () => {
          if (mineNow && confirm("Revoke this pass?")) {
            pass.status = "Revoked";
            redraw();
          }
        },
      },
      {
        gift: (v) => {
          if (mineNow && pass.status === "Active" && v.to !== user) {
            pass.history = [...new Set([...(pass.history || []), user])];
            pass.owner = v.to;
            notify(
              "Gifted pass · " + e.title,
              "G12",
              { pass: pass.code, event: e.id },
              v.to,
            );
            redraw();
          }
        },
      },
    );
  });
})();
