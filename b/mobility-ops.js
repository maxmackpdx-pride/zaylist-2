/* Demo B public catalog and browser-only participation / workspace fixtures. */
(() => {
  "use strict";
  const h = (value) =>
    String(value ?? "").replace(
      /[&<>"']/g,
      (x) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[x],
    );
  const own = (map, key) => Object.hasOwn(map, key);
  const uid = () => crypto.randomUUID();
  const when = (value) => {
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
  const safeURL = (url) => {
    try {
      const u = new URL(url);
      return ["https:", "http:", "tel:"].includes(u.protocol) ? u.href : "";
    } catch {
      return "";
    }
  };
  const link = (label, url) =>
    safeURL(url)
      ? '<a class="mo-link" href="' +
        h(safeURL(url)) +
        '" ' +
        (/^https?:/.test(url)
          ? 'target="_blank" rel="noopener noreferrer"'
          : "") +
        ">" +
        h(label) +
        "</a>"
      : "";
  const paragraph = (s) => "<p>" + h(s) + "</p>";
  const section = (label, inner) =>
    '<section class="mo-section"><h3>' +
    h(label) +
    "</h3>" +
    inner +
    "</section>";
  const MO_CHEV =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="m6 9 6 6 6-6"/></svg>';
  /* Item 21 choice control: 7 options or fewer render as chips, more than
     7 as a browse list (a field button showing the current choice, opening
     a scrollable list of full-size rows). A proxy input carries the value
     under the field's name, so FormData readers work unchanged. */
  const choiceCtl = (name, options, value) => {
    const cur = options.includes(value) ? value : options[0];
    const proxy =
      '<input type="text" class="mo-xc-proxy" name="' +
      name +
      '" value="' +
      h(cur) +
      '" tabindex="-1" aria-hidden="true">';
    if (options.length <= 7)
      return (
        '<span class="mo-xc" data-mo-choice>' +
        proxy +
        options
          .map(
            (x) =>
              '<button type="button" class="mo-xc-chip' +
              (x === cur ? " on" : "") +
              '" data-mo-val="' +
              h(x) +
              '" aria-pressed="' +
              (x === cur) +
              '">' +
              h(x) +
              "</button>",
          )
          .join("") +
        "</span>"
      );
    return (
      '<span class="mo-xc mo-xc-wide" data-mo-choice>' +
      proxy +
      '<button type="button" class="mo-xc-btn" data-mo-open aria-haspopup="listbox" aria-expanded="false"><span data-mo-cur>' +
      h(cur) +
      "</span>" +
      MO_CHEV +
      "</button>" +
      '<span class="mo-xc-rows" role="listbox" hidden>' +
      options
        .map(
          (x) =>
            '<button type="button" class="mo-xc-row' +
            (x === cur ? " on" : "") +
            '" role="option" aria-selected="' +
            (x === cur) +
            '" data-mo-val="' +
            h(x) +
            '">' +
            h(x) +
            "</button>",
        )
        .join("") +
      "</span></span>"
    );
  };
  const field = (label, name, options, value) =>
    "<label>" + h(label) + choiceCtl(name, options, value) + "</label>";
  const input = (label, name, value = "", attrs = "") =>
    "<label>" +
    h(label) +
    '<input name="' +
    name +
    '" value="' +
    h(value) +
    '" maxlength="160" ' +
    attrs +
    "></label>";
  const area = (label, name, value = "") =>
    "<label>" +
    h(label) +
    '<textarea name="' +
    name +
    '" rows="3" maxlength="600" required>' +
    h(value) +
    "</textarea></label>";
  const detail = (title, caption = "") =>
    "<strong>" +
    h(title) +
    "</strong>" +
    (caption ? "<small>" + h(caption) + "</small>" : "");
  const members = {
    user: "Dev",
    guest: "Sam",
    promoter: "M.",
    talent: "River",
    doorstaff: "R.",
    venueowner: "J. + K.",
    owner: "Tucker",
    keyholder: "Keyholder",
    admin: "Admin",
    fullaccess: "Full access",
    qsearch: "Researcher",
  };
  const who = (id) => members[id] || id;
  const adminRoles = ["owner", "admin", "fullaccess", "keyholder"];
  const memberDrawers = new Set(["G27", "G28", "G31"]);
  const scopes = [
    "Event",
    "Place",
    "Outzide",
    "People",
    "Boardz",
    "Scenez",
    "Guides",
    "Needz",
  ];
  const state = (c) =>
    (c.data.mobilityOps ||= {
      rides: [],
      cases: {},
      grants: {},
      links: [],
      notices: [],
      preferences: {},
      contacts: [],
      audit: [],
      operations: {},
      research: { grant: "active", paired: false, revision: 0 },
    });
  const persist = (c) => {
    c.save();
    c.refresh();
  };
  let mounted = null;
  const render = (id, title, body, allow) =>
    window.DemoFlows.register(id, {
      title,
      render(c) {
        if (mounted?.cleanup) {
          /* Scene teardown is best-effort: a map scene that never fully
             mounted throws inside dispose(), and that throw must not
             abort the next screen's render. Fire once, then clear. */
          try {
            mounted.cleanup();
          } catch {}
          mounted.cleanup = null;
        }
        const dom = c.root,
          p = c.params || {},
          db = state(c),
          actions = [],
          forms = [];
        const page = document.createElement("div");
        page.className = p.rail ? "catalogue-rail" : "mo-page";
        const active = () =>
          page.isConnected &&
          page.parentNode === dom &&
          dom.closest("dialog")?.open !== false &&
          (window.DemoFlows.role?.() || c.role) === c.role &&
          (window.DemoFlows.user?.() || c.user) === c.user;
        const b = (label, fn, sub = "", pressed) => {
          const index = actions.push(fn) - 1;
          return (
            '<button type="button" data-mo-action="' +
            index +
            '"' +
            (pressed == null ? "" : ' aria-pressed="' + !!pressed + '"') +
            ">" +
            detail(label, sub) +
            "</button>"
          );
        };
        const form = (fields, label, fn) =>
          '<form data-mo-form="' +
          (forms.push(fn) - 1) +
          '">' +
          fields +
          '<button type="submit">' +
          h(label) +
          "</button></form>";
        const railResult = (record, index) => {
          const action = actions.push(() => {
            document.getElementById("searchBtn")?.click();
            window.DemoFlows.open("G30", record.query ? { q: record.query } : { record: record.id });
          }) - 1;
          return '<button type="button" class="sr-item" style="--i:' + index +
            '" data-mo-action="' + action + '"><span><span class="st">' +
            h(record.name) + '</span><div class="sm">' + h(record.subtitle) +
            '</div></span><span class="wtag">' + h(record.scope) + '</span></button>';
        };
        const nav = (patch = {}) => c.go(id, { ...p, ...patch });
        const msg = (s) => {
          c.notify(s);
        };
        const view = { ...c, p, db, b, form, railResult, nav, msg, page, active, state };
        mounted = view;
        dom.replaceChildren(page);
        if (c.role === "visitor" && memberDrawers.has(id)) {
          page.innerHTML =
            paragraph("Sign in with a demo profile to open " + title + ".") +
            b("Sign in", () =>
              c.go("G01", {
                mode: "signin",
                returnId: id,
                returnParams: { ...p },
              }),
            );
        } else {
          page.innerHTML =
            allow && !allow(c, db)
              ? paragraph(
                  "This workspace is unavailable for the current demo role.",
                )
              : body(view);
        }
        page.addEventListener("click", (e) => {
          const btn = e.target.closest("[data-mo-action]");
          if (btn && active()) actions[Number(btn.dataset.moAction)]?.(e);
        });
        if (!page.__xcChoice) {
          page.__xcChoice = true;
          page.addEventListener("click", (e) => {
            const wrap = e.target.closest("[data-mo-choice]");
            if (!wrap || !page.contains(wrap)) return;
            const input = wrap.querySelector(".mo-xc-proxy");
            const openBtn = e.target.closest("[data-mo-open]");
            if (openBtn && wrap.contains(openBtn)) {
              const rows = wrap.querySelector(".mo-xc-rows");
              const willOpen = rows.hidden;
              rows.hidden = !willOpen;
              openBtn.setAttribute("aria-expanded", String(willOpen));
              return;
            }
            const pick = e.target.closest("[data-mo-val]");
            if (!pick || !wrap.contains(pick)) return;
            const val = pick.dataset.moVal;
            wrap.querySelectorAll("[data-mo-val]").forEach((b) => {
              const on = b === pick;
              b.classList.toggle("on", on);
              if (b.hasAttribute("aria-pressed"))
                b.setAttribute("aria-pressed", String(on));
              if (b.getAttribute("role") === "option")
                b.setAttribute("aria-selected", String(on));
            });
            const rows = wrap.querySelector(".mo-xc-rows");
            if (rows) {
              rows.hidden = true;
              const ob = wrap.querySelector("[data-mo-open]");
              if (ob) {
                ob.setAttribute("aria-expanded", "false");
                const curEl = ob.querySelector("[data-mo-cur]");
                if (curEl) curEl.textContent = val;
              }
            }
            if (input && input.value !== val) {
              input.value = val;
              input.dispatchEvent(new Event("change", { bubbles: true }));
              input.dispatchEvent(new Event("input", { bubbles: true }));
            }
          });
        }
        page.addEventListener("submit", (e) => {
          e.preventDefault();
          if (active())
            forms[Number(e.target.dataset.moForm)]?.(
              Object.fromEntries(new FormData(e.target)),
              e.target,
            );
        });
      },
    });
  const catalogue = new Map();
  const searchFiles = ["events", "businesses", "needz", "sellz", "destinations", "gigs", "housing", "mizzed"];
  function load(c, file) {
    const entry = catalogue.get(file);
    if (entry?.result) return entry.result;
    if (entry?.failed) return null;
    if (!entry) {
      const promise = fetch("../data/" + file + ".json")
        .then((r) => {
          if (!r.ok) throw Error();
          return r.json();
        })
        .then(
          (result) => catalogue.set(file, { result }),
          () => catalogue.set(file, { failed: true }),
        );
      catalogue.set(file, { promise });
    }
    catalogue.get(file).promise.then(() => {
      if (c.active()) c.refresh();
    });
    return null;
  }
  const loadStatus = (c, files) =>
    files.some((x) => catalogue.get(x)?.failed)
      ? c.b(
          "Retry catalog download",
          () => {
            files.forEach((x) => {
              if (catalogue.get(x)?.failed) catalogue.delete(x);
            });
            c.refresh();
          },
          "The public snapshot could not be loaded.",
        )
      : '<p role="status">Loading the public catalog…</p>';
  const sourceText = (v) =>
    String(v || "")
      .replace(/\s+/g, " ")
      .trim();
  function needRows(raw) {
    if (!raw) return [];
    return raw.resources.flatMap((r, i) => {
      const row = {
        id: "n" + i,
        type: "Organizations",
        name: r.name,
        r,
        tags: r.serviceTags || [],
        category: r.categoryIds || r.categories || [],
      };
      return [
        row,
        ...(r.programs || []).map((x, j) => ({
          ...row,
          id: row.id + "p" + j,
          type: "Programs",
          name: x.name,
          r: { ...r, ...x },
          parent: r.name,
        })),
        ...(r.locations || []).map((x, j) => ({
          ...row,
          id: row.id + "s" + j,
          type:
            r.name === "Food banks & pantries" ? "Pantry sites" : "Locations",
          name: x.name || r.name,
          r: { ...r, addr: x.address, lat: x.lat, lng: x.lng },
          parent: r.name,
        })),
      ];
    });
  }
  const urgent = (q) =>
    /urgent|crisis|suicid|unsafe|emergency|immediate/i.test(q);
  const immediate = () =>
    section(
      "Immediate help",
      link("Call 911 · Emergency", "tel:911") +
        link(
          "Call or text 988 · Crisis support",
          "https://988lifeline.org/get-help/",
        ) +
        link("Call 211 · Local resources", "tel:211"),
    );
  function needDetail(row) {
    const r = row.r;
    return section(
      row.name,
      paragraph([row.type, row.parent, r.scope].filter(Boolean).join(" · ")) +
        link(r.phoneLabel || "Call provider", r.phone) +
        link(r.cta || "Provider website", r.url) +
        paragraph(
          r.hours || "Hours unlisted. Check with the provider before visiting.",
        ) +
        (r.addr ? paragraph(r.addr) : "") +
        paragraph(r.desc || r.sub || "") +
        paragraph(r.howToStart || "") +
        (row.tags.length ? paragraph(row.tags.join(" · ")) : "") +
        paragraph(
          "Source checked " +
            (r.contactChecked || r.sourceChecked || "date unavailable"),
        ) +
        link("Check source", r.contactSourceUrl || r.sourceUrl),
    );
  }
  render("G29", "NEEDZ resource directory", (c) => {
    const raw = load(c, "needz"),
      p = c.p,
      q = String(p.q || "").trim();
    if (!raw) return immediate() + loadStatus(c, ["needz"]);
    const rows = needRows(raw);
    if (p.resource) {
      const row = rows.find(
        (x) => x.id === p.resource || x.name === p.resource,
      );
      return row ? needDetail(row) : paragraph("This resource is unavailable.");
    }
    const types = [
      "All",
      "Organizations",
      "Programs",
      "Pantry sites",
      "Locations",
    ];
    const tags = [
      "All",
      ...new Set(
        rows.flatMap((x) => x.tags).filter((x) => typeof x === "string"),
      ),
    ].sort((a, b) => (a === "All" ? -1 : b === "All" ? 1 : a.localeCompare(b)));
    const results = rows.filter(
      (x) =>
        (p.kind == null || p.kind === "All" || x.type === p.kind) &&
        (p.tag == null || p.tag === "All" || x.tags.includes(p.tag)) &&
        [x.name, x.r.scope, x.r.desc, ...x.tags]
          .join(" ")
          .toLowerCase()
          .includes(q.toLowerCase()),
    );
    const limit = Number(p.limit) || 30;
    return (
      immediate() +
      section(
        "Browse resources",
        c.form(
          input("Search organizations, programs or pantry sites", "q", q) +
            field("Type", "kind", types, p.kind) +
            field("Eligibility or service", "tag", tags, p.tag),
          "Find resources",
          (v) => c.nav({ ...v, limit: 30 }),
        ),
      ) +
      (urgent(q) ? paragraph("Immediate help is available above.") : "") +
      paragraph(results.length + " directory matches") +
      results
        .slice(0, limit)
        .map((x) =>
          c.b(
            x.name,
            () => c.nav({ resource: x.id }),
            [x.type, x.parent || x.r.scope].filter(Boolean).join(" · "),
          ),
        )
        .join("") +
      (results.length > limit
        ? c.b("Show more resources", () => c.nav({ limit: limit + 30 }))
        : "") +
      (!results.length
        ? c.b("Clear filters", () => c.nav({ q: "", kind: "All", tag: "All" }))
        : "")
    );
  });
  function catalogRows(c) {
    const ev = load(c, "events"),
      pl = load(c, "businesses"),
      ne = load(c, "needz"),
      sell = load(c, "sellz"),
      destinations = load(c, "destinations"),
      gigs = load(c, "gigs"),
      housing = load(c, "housing"),
      mizzed = load(c, "mizzed");
    const knownPosts = new Set((c.data.community?.posts || []).map((post) => post.id));
    const acceptedPlaces = Object.values(c.data.community?.claims || {}).filter(
      (x) => x.status === "Approved" && x.name && x.id,
    );
    const createdBoard = (c.data.community?.posts || []).filter(
      (x) =>
        ["G17", "G18", "G19", "G20", "G21"].includes(x.flow) &&
        x.status === "Available" &&
        !x.hidden,
    );
    const event = (ev || [])
      .filter(
        (x) =>
          !!x.is_public &&
          !x.is_private &&
          !x.is_house_party &&
          x.status === "LIVE",
      )
      .map((x) => ({
        id: "e" + x.id,
        dest: "G07",
        params: { event: String(x.id), occurrence: x.date_start?.slice(0, 10) },
        scope: "Event",
        name: x.title,
        subtitle: x.venue_name,
        date: x.date_start,
        desc: x.description,
        age:
          { "18_PLUS": "18+", "21_PLUS": "21+", ALL_AGES: "All ages" }[
            x.age_requirement
          ] || "Unknown",
        lat: x.lat,
        lng: x.lng,
      }));
    return [
      ...event,
      ...acceptedPlaces.map((x) => ({
        id: "newplace-" + x.id,
        dest: "G14",
        params: { id: x.id },
        scope: "Place",
        name: x.name,
        subtitle: x.area,
        desc: "Community listing",
      })),
      ...createdBoard.map((x) => ({
        id: "board-" + x.id,
        dest: x.flow,
        params: { id: x.id },
        scope: "Boardz",
        name: x.title,
        subtitle: x.kind,
        desc: x.description,
      })),
      ...(pl || [])
        .filter((x) => x.active)
        .map((x) => ({
          id: "p" + x.id,
          dest: "G14",
          params: { id: String(x.id) },
          scope: "Place",
          name: x.name,
          subtitle: x.neighborhood,
          desc: x.description,
          lat: x.lat,
          lng: x.lng,
        })),
      ...needRows(ne).map((x) => ({
        id: x.id,
        scope: "Needz",
        name: x.name,
        subtitle: x.r.scope,
        desc: x.r.sub,
        lat: x.r.lat,
        lng: x.r.lng,
      })),
      ...(sell || [])
        .filter((x) => !knownPosts.has("sell-" + x.id) && x.status === "ACTIVE")
        .map((x) => ({
          id: "s" + x.id,
          dest: "G19",
          params: { id: "sell-" + x.id },
          scope: "Boardz",
          name: x.title,
          subtitle: x.category,
          desc: x.description,
        })),
      ...[...(destinations?.featured || []), ...(destinations?.directory || [])]
        .filter((x, index, all) => all.findIndex((other) => other.id === x.id) === index)
        .map((x) => ({
          id: "destination-" + x.id, scope: "Outzide", name: x.name,
          subtitle: x.region, desc: [x.hook, x.kindLabel, x.note].filter(Boolean).join(" "),
          dest: "G23", params: { id: x.id },
        })),
      ...(gigs || []).filter((x) => x.status === "LIVE" && !knownPosts.has("gig-" + x.id))
        .map((x) => ({ id: "gig-" + x.id, scope: "Boardz", name: x.title,
          subtitle: x.location, desc: x.description, dest: "G20", params: { id: "gig-" + x.id } })),
      ...(housing || []).filter((x) => !x.hidden && !x.gone && x.status === "ACTIVE" && !knownPosts.has("housing-" + x.id))
        .map((x) => ({ id: "housing-" + x.id, scope: "Boardz", name: x.headline,
          subtitle: x.name, desc: x.body, dest: "G21", params: { id: "housing-" + x.id } })),
      ...(mizzed || []).filter((x) => !x.expired && !knownPosts.has("mizzed-" + x.id))
        .map((x) => ({ id: "mizzed-" + x.id, scope: "Boardz", name: x.title || x.body,
          subtitle: x.spotted, desc: x.body, dest: "G17", params: { id: "mizzed-" + x.id } })),
      ...[
        "Robin",
        "Jules",
        "Mika",
        ...Object.keys(c.data.memberEvents?.people || {}),
      ]
        .filter(
          (id, index, all) => all.indexOf(id) === index && id !== "visitor",
        )
        .filter((id) => {
          const person = c.data.memberEvents?.people[id],
            viewer = c.data.memberEvents?.people[c.user];
          return (
            (!person?.private || id === c.user) &&
            !person?.blocked?.includes(c.user) &&
            !viewer?.blocked?.includes(id)
          );
        })
        .map((id) => ({
          id: "member-" + id,
          scope: "People",
          name: c.data.memberEvents?.people[id]?.name || who(id),
          subtitle: "Member profile",
          dest: "G03",
          params: { member: id },
        })),
      ...[
        ["locker", "The Locker Room", "Eagle Portland", "21+"],
        ["sauvie", "Sauvie Island River Day", "Collins Beach", "Unknown"],
      ].map(([id, name, subtitle, age]) => ({
        id: "demo-" + id,
        scope: "Event",
        name,
        subtitle,
        age,
        dest: "G07",
        params: { event: id },
      })),
      {
        id: "scene-pah",
        scope: "Scenez",
        name: "PDX PAH",
        subtitle: "Community · Portland",
        dest: "G15",
        params: { id: "pdx-pah" },
      },
      {
        id: "guide-beach",
        scope: "Guides",
        name: "At the beach",
        subtitle: "Rooster Rock and Sauvie Island",
        dest: "G25",
        params: { id: "rooster-rock" },
      },
    ];
  }
  render("G30", "Search Zaylist", (c) => {
    const rows = catalogRows(c),
      p = c.p,
      q = sourceText(p.q).toLowerCase(),
      s = scopes.includes(p.scope) ? p.scope : "All";
    if (p.rail) {
      const files = searchFiles;
      const tokens = q.split(/\s+/).filter(Boolean);
      const rank = (row) => {
        const name = sourceText(row.name).toLowerCase();
        return name === q ? 0 : name.includes(q) ? 1 :
          tokens.every((token) => name.includes(token)) ? 2 :
            sourceText(row.subtitle).toLowerCase().includes(q) ? 3 : 4;
      };
      const hits = q ? rows.filter((row) => {
        const text = [row.name, row.subtitle, row.desc].map(sourceText).join(" ").toLowerCase();
        return tokens.every((token) => text.includes(token));
      }).sort((a, b) => rank(a) - rank(b)) : [];
      const loading = files.some((file) => !catalogue.get(file)?.result);
      return hits.slice(0, 40).map(c.railResult).join("") +
        (hits.length > 40 ? c.railResult({ query: p.q, name: "See all " + hits.length + " matches", subtitle: "Search Zaylist", scope: "All" }, 0) : "") +
        (loading ? '<div class="sr-none">' + loadStatus(c, files) + '</div>' :
          !hits.length ? '<div class="sr-none" role="status">Nothing in any world matches “' + h(p.q) + '” yet.</div>' : "");
    }
    if (p.record) {
      const x = rows.find((x) => x.id === p.record);
      if (!x)
        return searchFiles.some(
          (f) => !catalogue.get(f)?.result,
        )
          ? loadStatus(c, searchFiles)
          : paragraph("This record is unavailable.");
      return section(
        x.name,
        paragraph(
          [x.scope, x.subtitle, x.date?.slice(0, 10), x.age]
            .filter(Boolean)
            .join(" \u00b7 "),
        ) +
          paragraph(x.desc || "") +
          (x.dest
            ? c.b("Open " + x.scope, () => c.go(x.dest, x.params || {}))
            : "") +
          (x.scope === "Needz"
            ? c.b("Resource details", () => c.go("G29", { resource: x.id }))
            : ""),
      );
    }
    /* Embed mode (Dec 10, Tucker): G30's home is the lip search panel.
       The panel's own input and scope chips drive q and scope in as
       params, so the embedded screen carries no second search box;
       only the event-age choice stays here, as a pressed-button row. */
    const embed = !!p.embed,
      ageNow = p.age || "Any";
    const ageCtl = embed
      ? section(
          "Event age",
          ["Any", "All ages", "18+", "21+", "Unknown"]
            .map((a) => c.b(a, () => c.nav({ age: a }), "", a === ageNow))
            .join(""),
        )
      : "";
    let searchTimer;
    if (!embed)
      c.page.addEventListener("input", (e) => {
        if (e.target.name !== "q") return;
        clearTimeout(searchTimer);
        // A catalogue response can repaint this form before the debounce expires.
        // Capture edits now so every later render sees the query the member typed.
        Object.assign(c.p, Object.fromEntries(new FormData(e.target.form)), {
          limit: 40,
        });
        searchTimer = setTimeout(() => {
          if (c.active()) c.refresh();
        }, 280);
      });
    let result = embed
      ? ageCtl
      : c.form(
          input("Search across rooms", "q", p.q || "") +
            field("Scope", "scope", ["All", ...scopes], s) +
            field(
              "Event age",
              "age",
              ["Any", "All ages", "18+", "21+", "Unknown"],
              p.age,
            ),
          "Search",
          (v) => c.nav({ ...v, limit: 40 }),
        );
    if (!q && s === "All" && (!p.age || p.age === "Any"))
      return embed
        ? result +
            paragraph(
              "Type in the search field, or pick a scope, to search every world.",
            )
        : result +
            section(
              "Explore a room",
              scopes.map((t) => c.b(t, () => c.nav({ scope: t }))).join(""),
            );
    const files = searchFiles;
    if (files.some((f) => !catalogue.get(f)?.result))
      result += loadStatus(c, files);
    const filtered = rows
      .map((x) => ({
        ...x,
        match: [
          ["Name", x.name],
          ["Location or category", x.subtitle],
          ["Description", x.desc],
        ].find(([, v]) => v && v.toLowerCase().includes(q)),
      }))
      .filter(
        (x) =>
          x.match &&
          (s === "All" || x.scope === s) &&
          (!p.age || p.age === "Any" || x.age === p.age),
      );
    const limit = Number(p.limit) || 40;
    return (
      result +
      paragraph(filtered.length + " matches \u00b7 " + s) +
      scopes
        .map((t) => {
          const matches = filtered.filter((x) => x.scope === t);
          return matches.length
            ? section(
                t,
                matches
                  .slice(0, limit)
                  .map((x) =>
                    c.b(
                      x.name,
                      () => c.nav({ record: x.id }),
                      [x.match[0], x.subtitle, x.date?.slice(0, 10)]
                        .filter(Boolean)
                        .join(" \u00b7 "),
                    ),
                  )
                  .join("") +
                  (matches.length > limit
                    ? c.b("Show more " + t + " results", () =>
                        c.nav({ limit: limit + 40 }),
                      )
                    : ""),
              )
            : "";
        })
        .join("") +
      (!filtered.length
        ? embed
          ? c.b(
              "Clear the age filter",
              () => c.nav({ age: "Any" }),
              "Or try a shorter spelling or another scope above.",
            )
          : c.b(
              "Search all rooms",
              () => c.nav({ q: "", scope: "All", age: "Any" }),
              "Try a venue name, neighborhood or shorter spelling.",
            )
        : "")
    );
  });
  const mapLayers = ["Event", "Place", "Outzide", "Needz", "Ridez", "Afterz"];
  // Only the neighborhood centroids are plotted for participant maps.
  const zonePoints = {
    "Inner SE": [-122.647, 45.512],
    "North Portland": [-122.696, 45.584],
    "NE Portland": [-122.636, 45.552],
    Downtown: [-122.678, 45.519],
    Westside: [-122.727, 45.505],
  };
  const coarsePoint = (area) =>
    Object.entries(zonePoints).find(([key]) =>
      String(area).toLowerCase().includes(key.toLowerCase()),
    )?.[1] || null;
  render("G26", "Map layers", (c) => {
    const events = load(c, "events"),
      places = load(c, "businesses"),
      dest = load(c, "destinations"),
      needs = load(c, "needz");
    const allowedLayers =
      c.role === "visitor" ? mapLayers.slice(0, 4) : mapLayers;
    const enabled = (c.db.mapLayers ||= ["Event", "Place", "Outzide"]).filter(
      (layer) => allowedLayers.includes(layer),
    );
    if (c.role !== "visitor") seedRides(c.db);
    const ridePoints = (c.role === "visitor" ? [] : c.db.rides)
      .filter((r) => r.actor === c.user && r.status !== "Cancelled")
      .map((r) => ({
        title: r.start + " → " + r.end,
        area: r.start,
        id: r.id,
        layer: "Ridez",
      }));
    const partyPoints = (
      c.role === "visitor" ? [] : window.DemoLandingActivity?.roomList?.() || []
    )
      .filter((r) => !["revoked", "closed", "declined"].includes(r.status))
      .map((r) => ({
        title: r.title,
        area: r.area,
        id: r.id,
        layer: "Afterz",
      }));
    const points = [
      ...[...ridePoints, ...partyPoints].flatMap((r) => {
        const point = coarsePoint(r.area);
        return point
          ? [
              [
                r.title,
                r.layer,
                ...point,
                r.layer + "/" + r.id,
                r.area + " · approximate area",
              ],
            ]
          : [];
      }),
      ...(events || [])
        .filter(
          (x) =>
            x.is_public &&
            !x.is_private &&
            !x.is_house_party &&
            x.status === "LIVE",
        )
        .map((x) => [
          x.title,
          "Event",
          x.lng,
          x.lat,
          "e" + x.id,
          x.date_start?.slice(0, 10),
        ]),
      ...(places || [])
        .filter((x) => x.active)
        .map((x) => [
          x.name,
          "Place",
          x.lng,
          x.lat,
          "p" + x.id,
          x.neighborhood,
        ]),
      ...(dest?.featured || []).map((x) => [
        x.name,
        "Outzide",
        x.lng,
        x.lat,
        x.id,
        x.region,
      ]),
      ...needRows(needs).map((x) => [
        x.name,
        "Needz",
        x.r.lng,
        x.r.lat,
        x.id,
        x.r.scope,
      ]),
    ].filter(
      (x) =>
        x[2] != null &&
        x[3] != null &&
        Number.isFinite(+x[2]) &&
        Number.isFinite(+x[3]) &&
        enabled.includes(x[1]),
    );
    const files = ["events", "businesses", "destinations", "needz"],
      selected = points.find((x) => x[4] === c.p.point);
    if (c.p.point)
      return selected
        ? section(
            selected[0],
            paragraph([selected[1], selected[5]].filter(Boolean).join(" · ")) +
              c.b("Open details", () =>
                selected[1] === "Outzide"
                  ? c.go("G23", { id: selected[4] })
                  : selected[1] === "Needz"
                    ? c.go("G29", { resource: selected[4] })
                    : selected[1] === "Ridez"
                      ? c.go("G27", { ride: selected[4].slice(6) })
                      : selected[1] === "Afterz"
                        ? c.go("G28", { room: selected[4].slice(7) })
                        : selected[1] === "Event"
                          ? c.go("G07", { event: selected[4].slice(1) })
                          : selected[1] === "Place"
                            ? c.go("G14", { id: selected[4].slice(1) })
                            : c.go("G30", { record: selected[4] }),
              ),
          )
        : files.some((f) => !catalogue.get(f)?.result)
          ? loadStatus(c, files)
          : paragraph("This point is unavailable in the selected layers.");
    const groups = new Map();
    for (const point of points) {
      const key =
        Number(point[2]).toFixed(3) + "," + Number(point[3]).toFixed(3);
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(point);
    }
    let map,
      marks = [];
    function highlight(id) {
      marks.forEach(({ button, group }) =>
        button.setAttribute(
          "aria-pressed",
          String(group.some((r) => r[4] === id)),
        ),
      );
    }
    const initialized = () => {
      if (!c.active()) return;
      const target = c.page.querySelector(".mo-map");
      const status = c.page.querySelector(".mo-map-status");
      const list = c.page.querySelector(".mo-map-list");
      const camera = c.db.camera || {};
      list.scrollTop = c.db.mapScroll || 0;
      list.addEventListener("scroll", () => {
        c.db.mapScroll = list.scrollTop;
      }, { passive: true });

      let io;
      const scene = window.DemoBMap.mount(target, {
        title: "Map layers and locations",
        onUnavailable() {
          status.textContent = "Map unavailable. Browse the list below.";
        },
        onCamera() {
          if (!map || !c.active()) return;
          const { lng, lat } = map.getCenter();
          c.db.camera = { center: [lng, lat], zoom: map.getZoom() };
          c.save();
        },
        onReady(next, renderer) {
          map = next;
          marks = [];
          if (!map || !c.active()) return;
          map.jumpTo({ center: camera.center || [-122.65, 45.53], zoom: camera.zoom ?? 9, pitch: 0, bearing: 0 });
          for (const group of groups.values()) {
            const [title, , lng, lat, id] = group[0];
            // Markers belong to the same document as the renderer.
            const button = map.getContainer().ownerDocument.createElement("button");
            button.type = "button";
            button.className = "mo-map-pin";
            button.textContent = group.length > 1 ? group.length : "•";
            button.setAttribute("aria-label", title +
              (group.length > 1 ? " and " + (group.length - 1) + " other results here" : ""));
            button.onclick = () => {
              const item = list.querySelector('[data-point="' + CSS.escape(id) + '"] button');
              item?.focus();
              item?.scrollIntoView({ block: "nearest" });
              highlight(id);
            };
            new renderer.Marker({ element: button }).setLngLat([lng, lat]).addTo(map);
            marks.push({ button, group });
          }
          if (c.db.mapSelected) highlight(c.db.mapSelected);
          status.textContent = "Select a pin or browse the matching list.";
        },
      });
      if (window.IntersectionObserver) {
        io = new IntersectionObserver((items) => {
          const visible = items.find(item => item.isIntersecting);
          if (visible) highlight(visible.target.dataset.point);
        }, { root: list, threshold: 0.85 });
        list.querySelectorAll("[data-point]").forEach(node => io.observe(node));
      }
      c.cleanup = () => {
        io?.disconnect();
        scene.dispose();
      };
    };
    requestAnimationFrame(initialized);
    return (
      '<div class="mo-toolbar">' +
      allowedLayers
        .map((t, i) =>
          c.b(
            t,
            () => {
              c.db.mapLayers = enabled.includes(t)
                ? enabled.filter((v) => v !== t)
                : [...enabled, t];
              persist(c);
            },
            i >= files.length
              ? "Participant areas"
              : catalogue.get(files[i])?.failed
                ? "Unavailable"
                : !catalogue.get(files[i])?.result
                  ? "Loading"
                  : "",
            enabled.includes(t),
          ),
        )
        .join("") +
      "</div>" +
      '<div class="mo-map"></div><p class="mo-map-status" role="status">Loading the basemap…</p>' +
      (files.some((f) => !catalogue.get(f)?.result)
        ? loadStatus(c, files)
        : "") +
      section(
        "Map results · " + points.length,
        '<div class="mo-map-list">' +
          points
            .map(
              (x) =>
                '<div data-point="' +
                h(x[4]) +
                '">' +
                c.b(
                  x[0],
                  () => {
                    c.db.mapSelected = x[4];
                    c.save();
                    c.nav({ point: x[4] });
                  },
                  [x[1], x[5]].filter(Boolean).join(" · "),
                ) +
                "</div>",
            )
            .join("") +
          "</div>",
      ) +
      (!points.length
        ? paragraph("Select an available layer to see locations.")
        : "")
    );
  });
  const zones = [
    "Inner SE",
    "North Portland",
    "NE Portland",
    "Downtown",
    "Westside",
  ];
  const periods = ["Now", "Later tonight", "Tomorrow"];
  function seedRides(db) {
    if (db.rideSeeds) return;
    db.rides.push(
      {
        id: "river-return",
        kind: "offer",
        actor: "doorstaff",
        start: "Inner SE",
        end: "North Portland",
        period: "Now",
        seats: 3,
        status: "Open",
        event: "",
        privateShares: {},
      },
      {
        id: "late-shift",
        kind: "offer",
        actor: "talent",
        start: "Downtown",
        end: "NE Portland",
        period: "Later tonight",
        seats: 2,
        status: "Open",
        event: "",
        privateShares: {},
      },
    );
    db.rideSeeds = true;
  }
  const confirmed = (r) =>
    ["Accepted", "At pickup", "Arrived", "I’m OK"].includes(r.status);
  const taken = (rides, id) =>
    rides
      .filter((x) => x.offer === id && confirmed(x))
      .reduce((sum, x) => sum + Number(x.seats), 0);
  function matches(db, req) {
    return db.rides.filter(
      (r) =>
        r.kind === "offer" &&
        r.actor !== req.actor &&
        r.status === "Open" &&
        r.start === req.start &&
        r.end === req.end &&
        r.period === req.period &&
        r.seats - taken(db.rides, r.id) >= req.seats &&
        (!r.event || !req.event || r.event === req.event),
    );
  }
  window.DemoMobility = {
    threadAllowed(key, user, data) {
      if (!String(key).startsWith("ride:")) return true;
      if (user === "visitor") return false;
      const rides = data?.mobilityOps?.rides || [],
        r = rides.find((item) => item.id === key.slice(5));
      if (!r || !confirmed(r)) return false;
      const offer = rides.find((item) => item.id === r.offer);
      return !!offer && (r.actor === user || offer.actor === user);
    },
  };
  render("G27", "Ridez & Ride Home", (c) => {
    seedRides(c.db);
    const rides = c.db.rides,
      p = c.p,
      user = c.user;
    const owned = rides.filter((r) => r.actor === user),
      get = (id) => rides.find((r) => r.id === id);
    const route = (r) => r.start + " → " + r.end;
    if (p.ride) {
      const r = get(p.ride),
        offer = r && get(r.offer),
        authorized =
          r && (r.actor === user || (offer?.actor === user && confirmed(r)));
      if (!authorized) return paragraph("This ride is unavailable.");
      const header = section(
        route(r),
        paragraph(
          [
            r.period,
            r.seats + " seat" + (r.seats === 1 ? "" : "s"),
            r.status,
            r.event,
          ]
            .filter(Boolean)
            .join(" · "),
        ),
      );
      const cancel = () => {
        r.status = "Cancelled";
        r.privateShares = {};
        if (r.kind === "offer")
          rides
            .filter(
              (req) =>
                req.offer === r.id &&
                ["Accepted", "At pickup"].includes(req.status),
            )
            .forEach((req) => {
              req.status = "Cancelled";
              req.privateShares = {};
            });
        persist(c);
      };
      if (r.status === "Cancelled")
        return header + c.b("Start another ride", () => c.go("G27", {}));
      if (r.kind === "offer") {
        const people = rides.filter((x) => x.offer === r.id && confirmed(x));
        return (
          header +
          paragraph(r.seats - taken(rides, r.id) + " remaining seats") +
          people
            .map((x) =>
              c.b(who(x.actor), () => c.nav({ ride: x.id }), x.status),
            )
            .join("") +
          c.b("Cancel offer", cancel)
        );
      }
      if (r.status === "Searching") {
        const opts = matches(c.db, r);
        if (p.choose) {
          const m = opts.find((it) => it.id === p.choose);
          return (
            header +
            (m
              ? section(
                  "Confirm your ride",
                  paragraph(who(m.actor) + " · " + route(m)) +
                    c.b("Confirm match", () => {
                      if (!matches(c.db, r).includes(m)) {
                        c.msg("Seats changed. Choose another ride.");
                        c.refresh();
                        return;
                      }
                      r.offer = m.id;
                      r.status = "Accepted";
                      persist(c);
                    }),
                )
              : paragraph("These seats are no longer available."))
          );
        }
        return (
          header +
          section(
            opts.length ? "Matching offers" : "No matching rides",
            opts.length
              ? opts
                  .map((x) =>
                    c.b(
                      who(x.actor),
                      () => c.nav({ choose: x.id }),
                      route(x) +
                        " · " +
                        (x.seats - taken(rides, x.id)) +
                        " open",
                    ),
                  )
                  .join("")
              : paragraph(
                  "Try another area or departure window. Your request stays open.",
                ),
          ) +
          c.b("Edit request", () => c.go("G27", { mode: r.mode, edit: r.id })) +
          c.b("Cancel request", cancel)
        );
      }
      const share = r.privateShares || {};
      const passengers = [r.actor, offer?.actor].filter(Boolean);
      return (
        header +
        section(
          "Pickup & arrival",
          paragraph("Shared only with confirmed ride participants.") +
            (Object.entries(share).length
              ? Object.entries(share)
                  .map(([id, text]) => paragraph(who(id) + " · " + text))
                  .join("")
              : paragraph("No pickup point shared.")) +
            (r.status === "Accepted" || r.status === "At pickup"
              ? c.form(
                  input(
                    "Demo pickup point",
                    "pickup",
                    share[user] || "",
                    "required",
                  ),
                  "Share with ride",
                  (v) => {
                    r.privateShares ||= {};
                    r.privateShares[user] = v.pickup.trim();
                    persist(c);
                  },
                )
              : "") +
            (own(share, user)
              ? c.b("Stop sharing pickup", () => {
                  delete r.privateShares[user];
                  persist(c);
                })
              : "") +
            (r.status === "Accepted"
              ? c.b("At pickup", () => {
                  r.status = "At pickup";
                  persist(c);
                })
              : "") +
            (r.status === "At pickup"
              ? c.b("Mark arrived", () => {
                  r.status = "Arrived";
                  r.privateShares = {};
                  persist(c);
                })
              : "") +
            (r.status === "Arrived" &&
            r.mode === "Ride Home" &&
            user === r.actor
              ? c.b("I’m OK", () => {
                  r.status = "I’m OK";
                  persist(c);
                })
              : ""),
        ) +
        c.b("Ride conversation", () =>
          c.openThread("ride:" + r.id, route(r), {
            source: { id: "G27", params: { ride: r.id } },
            participants: passengers,
          }),
        ) +
        (["Accepted", "At pickup"].includes(r.status)
          ? c.b("Cancel ride", cancel)
          : "")
      );
    }
    const modes = ["Get a ride", "Give a ride", "Ride Home"];
    if (modes.includes(p.mode)) {
      const edit = owned.find(
        (r) => r.id === p.edit && r.status === "Searching",
      );
      return section(
        p.mode,
        c.form(
          field("Pickup area", "start", zones, edit?.start) +
            field("Destination area", "end", zones, edit?.end || zones[1]) +
            field("Departure", "period", periods, edit?.period) +
            field(
              "Seats",
              "seats",
              ["1", "2", "3", "4"],
              String(edit?.seats || 1),
            ) +
            input(
              "Related event (optional)",
              "event",
              edit?.event || p.event || "",
            ),
          p.mode === "Give a ride"
            ? "Publish demo offer"
            : "Find matching rides",
          (v) => {
            if (v.start === v.end) {
              c.msg("Choose two different areas.");
              return;
            }
            const r = edit || { id: uid(), actor: user, privateShares: {} };
            Object.assign(r, v, {
              mode: p.mode,
              kind: p.mode === "Give a ride" ? "offer" : "request",
              status: p.mode === "Give a ride" ? "Open" : "Searching",
              seats: Number(v.seats),
            });
            if (!edit) rides.push(r);
            c.save();
            c.go("G27", { ride: r.id });
          },
        ),
      );
    }
    return (
      section(
        "Plan a ride",
        modes.map((m) => c.b(m, () => c.nav({ mode: m }))).join(""),
      ) +
      section(
        "Your rides",
        owned.length
          ? owned
              .slice()
              .reverse()
              .map((r) =>
                c.b(
                  route(r),
                  () => c.nav({ ride: r.id }),
                  r.period + " · " + r.status,
                ),
              )
              .join("")
          : paragraph("Your requests and offered seats will appear here."),
      )
    );
  });
  render("G28", "Afterz guest lists", (c) => {
    const api = window.DemoLandingActivity,
      p = c.p;
    if (!api?.roomList)
      return paragraph(
        "Gatherings are unavailable. Reopen Afterz to try again.",
      );
    if (p.textInvite) {
      const links = window.AfterzTextInvite;
      const invite = links?.publicDetails(p.invite) || links?.readPending(p.textInvite);
      const saved = api.claimTextInvite(invite);
      if (!saved) return paragraph("This Afterz invite is unavailable.");
      const run = (intent) => {
        if (intent === "spot") {
          if (!api.textInviteAction(saved.id, intent)) c.msg("This spot request is unavailable.");
          c.refresh();
          return;
        }
        window.addEventListener("popstate", () => {
          window.__setWorld?.("afterz", true);
          api.textInviteAction(saved.id, intent);
        }, { once: true });
        c.close();
      };
      const spot = saved.status === "pending" ? "Your spot request is saved."
        : saved.status === "declined" ? "The host declined your spot request."
        : "Request a spot to get on the guest list.";
      return section(saved.title,
        paragraph([saved.when, saved.area].join(" · ")) +
        (saved.description ? paragraph(saved.description) : "") +
        paragraph("Invite saved to your Zaylist profile on this device.") +
        (saved.admitted
          ? (p.inviteAction === "ride"
            ? c.b("Request a ride", () => run("ride")) + c.b("Join group chat", () => run("chat"))
            : c.b("Join group chat", () => run("chat")) + c.b("Request a ride", () => run("ride")))
          : paragraph(spot) +
            paragraph("Chat and rides open after the host approves your spot.") +
            (saved.imported ? paragraph("Demo only. Requests from a shared link are saved here on this device.") : "") +
            (!saved.status ? c.b("I’m 18+ · Request a spot", () => run("spot")) : "")));
    }
    if (p.view === "vips") {
      const people = api.vipList();
      return section(
        "My VIP list",
        paragraph(
          "These people are automatically invited when you host a gathering.",
        ) +
          c.form(
            '<fieldset class="mo-vip-list"><legend>People</legend>' +
              people
                .map(
                  (person) =>
                    "<label><span>" +
                    h(person.name) +
                    '</span><input type="checkbox" name="vip-' +
                    h(person.id) +
                    '"' +
                    (person.selected ? " checked" : "") +
                    "></label>",
                )
                .join("") +
              "</fieldset>",
            "Save VIP list",
            (values) => {
              const selected = people
                .filter((person) => values["vip-" + person.id] === "on")
                .map((person) => person.id);
              if (!api.setVIPs(c.user, selected)) {
                c.msg("Your account changed. Open your VIP list again.");
                return;
              }
              c.back();
            },
          ),
      );
    }
    const rooms = api.roomList();
    const act = (id, cmd, guest) => {
      const done = api.roomAction(id, cmd, guest);
      if (!done) c.msg("The guest list changed. Check its latest status.");
      c.refresh();
    };
    if (p.room) {
      const room = rooms.find((r) => r.id === p.room);
      if (!room) return paragraph("This gathering is unavailable.");
      const st = String(room.status || "invited").toLowerCase(),
        requests = room.requests || {};
      let out = section(
        room.title,
        paragraph(
          [room.when, room.area, room.status].filter(Boolean).join(" · "),
        ) +
          paragraph(room.summary || "") +
          (room.capacity ? paragraph(room.left + " of " + room.capacity + " places available") : ""),
      );
      if (room.hasInvitePolicy && st !== "closed") {
        return out + c.b("Open Afterz card", () => {
          c.close();
          api.openRoomById(room.id);
        });
      }
      if (room.isHost && st !== "closed") {
        out +=
          section(
            "Guest requests",
            Object.keys(requests).length
              ? Object.entries(requests)
                  .map(([guest, status]) =>
                    section(
                      who(guest),
                      paragraph(status) +
                        (["pending", "waitlisted"].includes(status)
                          ? (room.left > 0
                              ? c.b("Accept " + who(guest), () =>
                                  act(room.id, "accept", guest),
                                )
                              : "") +
                            c.b("Decline " + who(guest), () =>
                              act(room.id, "decline", guest),
                            )
                          : "") +
                        (status === "accepted"
                          ? c.b("Revoke admission", () =>
                              act(room.id, "revoke", guest),
                            )
                          : ""),
                    ),
                  )
                  .join("")
              : paragraph("No requests yet."),
          ) + c.b("Close gathering", () => c.nav({ confirmClose: true }));
        if (p.confirmClose)
          out += section(
            "Close this guest list?",
            c.b("Confirm closure", () => act(room.id, "close")),
          );
      } else if (["invited", "available", "withdrawn"].includes(st)) {
        out += c.b(room.left > 0 ? "Request to join" : "Join waitlist", () =>
          act(room.id, "request"),
        );
      } else if (["pending", "waitlisted"].includes(st))
        out += c.b("Withdraw request", () => act(room.id, "withdraw"));
      if ((st === "accepted" || room.isHost) && st !== "closed")
        out += section(
          "Private gathering details",
          paragraph(
            room.address || "Your host has not shared a meeting point.",
          ) +
            c.b("Party chat", () => {
              c.close();
              api.roomAction(room.id, "chat");
            }) +
            c.b("Find a ride", () =>
              c.go("G27", { mode: "Get a ride", event: room.title }),
            ) +
            (!room.isHost
              ? c.b("Leave gathering", () => act(room.id, "leave"))
              : ""),
        );
      return out;
    }
    const group = (label, items) =>
      section(
        label,
        items.length
          ? items
              .map((x) =>
                c.b(
                  x.title,
                  () => c.nav({ room: x.id }),
                  [x.when, x.area, x.status].join(" · "),
                ),
              )
              .join("")
          : paragraph("No gatherings here yet."),
      );
    return (
      c.b("Host an Afterz", () => { c.close(); window.openForm("afterzStandalone"); }) +
      group(
        "Invitations & upcoming",
        rooms.filter((x) => !x.isHost),
      ) +
      group(
        "Hosting",
        rooms.filter((x) => x.isHost),
      )
    );
  });
  const noticesFor = (db, user) => db.notices.filter((x) => x.to === user);
  function notice(db, to, title, id, params = {}) {
    const key = uid();
    db.notices.unshift({
      id: key,
      to,
      title,
      source: id,
      params: id === "G31" ? { notice: key } : params,
      time: Date.now(),
    });
  }
  function dispatch(c, draft, recipients) {
    const key = "broadcast:" + c.user + ":" + draft.scope,
      prev = c.db[key];
    if (prev && Date.now() - prev < 60000) {
      c.msg("A demo broadcast was sent within the last minute.");
      return;
    }
    for (const target of recipients) notice(c.db, target, draft.message, "G31");
    c.db[key] = Date.now();
    c.db.audit.unshift({
      title:
        draft.scope +
        " broadcast · " +
        recipients.length +
        " Inbox notices delivered · 0 queued · 0 failed",
      time: Date.now(),
      by: c.user,
    });
    persist(c);
  }
  // The audience picker and message share a single form. Changing the target
  // never erases typed copy, and the final step rechecks the recipient list.
  function broadcast(c, scope, targets) {
    const key="preview:"+scope+":"+c.user;
    const editKey="editing:"+scope+":"+c.user;
    const draft=c.db[key];
    const groups=typeof targets==="function"?["Community","Promoters","Staff"]:[scope];
    const recipients=group=>typeof targets==="function"?targets(group):targets;
    const count=group=>{
      const n=recipients(group).length;
      return n+" demo recipient"+(n===1?"":"s");
    };
    if(draft){
      const audience=groups.includes(draft.scope)?draft.scope:scope;
      const ids=recipients(audience);
      const edit=()=>{
        c.db[editKey]=draft;
        delete c.db[key];
        persist(c);
      };
      c.setTitle?.("Review broadcast");
      return section(audience+" · "+count(audience),
        '<blockquote class="staff-message">'+h(draft.message)+'</blockquote>'+
        paragraph("Inbox delivery only. Wait one minute between sends.")+
        '<div class="staff-actions">'+c.b("Edit",edit)+
        c.b("Send demo broadcast",()=>{
          const current=recipients(audience);
          if(!current.length || JSON.stringify(current)!==JSON.stringify(draft.ids||ids)){
            edit();
            return c.msg("The audience changed. Preview again.");
          }
          const recent=c.db["broadcast:"+c.user+":"+audience];
          if(recent && Date.now()-recent<60000)return c.msg("Wait one minute before sending again.");
          delete c.db[key];
          dispatch(c,draft,current);
          c.msg("Sent to "+count(audience)+".");
        })+"</div>");
    }
    const edited=c.db[editKey];
    const selected=groups.includes(edited?.scope)?edited.scope:scope;
    const picker=groups.length>1?
      '<label class="staff-select">Audience<select name="audience">'+
      groups.map(g=>'<option value="'+h(g)+'"'+(selected===g?" selected":"")+'>'+h(g+" · "+count(g))+'</option>').join("")+
      "</select></label>":paragraph(count(selected));
    const composer=c.form(picker+area("Message","message",edited?.message||""),"Preview",v=>{
      const group=groups.includes(v.audience)?v.audience:scope;
      const ids=recipients(group);
      if(!ids.length)return c.msg("No eligible recipients.");
      if(!v.message.trim())return c.msg("Write a message first.");
      delete c.db[editKey];
      c.db[key]={scope:group,message:v.message.trim(),ids};
      persist(c);
    });
    return groups.length>1?composer:section(scope+" broadcast",composer);
  }
  render("G31", "Notifications & devices", (c) => {
    const prefs = (c.db.preferences[c.user] ||= {}),
      api = window.Notification;
    const perm = api?.permission || "unsupported";
    const text = {
      unsupported: "Browser notifications are unavailable on this device.",
      denied:
        "Blocked in this browser. Change the notification permission in site settings.",
      default: "Permission has not been requested.",
      granted:
        "Browser permission granted. This demo delivers notices to Inbox.",
    };
    const memberNotices = (c.data.memberEvents?.notices || [])
      .filter((n) => n.recipient === c.user)
      .map((n) => ({
        id: n.id,
        title: n.title,
        source: n.to,
        params: n.params,
        time: n.time,
        original: n,
        get read() {
          return n.read;
        },
        set read(val) {
          n.read = val;
        },
      }));
    const notices = [...noticesFor(c.db, c.user), ...memberNotices].sort(
      (a, b) => new Date(b.time) - new Date(a.time),
    );
    const shown = notices.filter((n) => {
      const category = {
        G05: "Replies",
        G27: "Rides",
        G07: "Events",
        G08: "Events",
        G10: "Events",
        G11: "Events",
      }[n.source];
      return !category || prefs[category] !== false;
    });
    return (
      section(
        "This device",
        paragraph(text[perm] || perm) +
          (perm === "default"
            ? c.p.preview
              ? section(
                  "Permission preview",
                  paragraph(
                    "This browser may ask to allow notifications for Demo B.",
                  ) +
                    c.b("Continue to browser prompt", async () => {
                      try {
                        await api.requestPermission();
                      } catch {
                        c.msg(
                          "The browser could not show its permission prompt.",
                        );
                      }
                      if (c.active()) c.refresh();
                    }),
                )
              : c.b("Enable on this device", () => c.nav({ preview: true }))
            : ""),
      ) +
      section("Inbox categories",
        '<div class="staff-switches">'+["Replies","Rides","Events"].map(k=>
          c.b(k,()=>{
            c.db.preferences[c.user]={...prefs,[k]:prefs[k]===false};
            persist(c);
          },"",prefs[k]!==false)
        ).join("")+'</div>'+paragraph("Muted categories stay in Inbox."))+
      section(
        "Inbox notices",
        shown.length
          ? shown
              .map((n) =>
                c.b(
                  n.title,
                  () => {
                    n.read = true;
                    c.save();
                    n.source === "G31"
                      ? c.nav({ notice: n.id })
                      : c.go(n.source, n.params);
                  },
                  (n.read ? "Read" : "Unread") + " · " + when(n.time),
                ),
              )
              .join("")
          : c.b("Open Inbox", () => c.go("G05", {})),
      ) +
      (c.p.notice
        ? paragraph(
            notices.find((n) => n.id === c.p.notice)?.title ||
              "Notice unavailable.",
          )
        : "") +
      (c.role === "promoter"
        ? broadcast(c, "Event followers", ["user", "guest"]) +
          auditList(c, c.user)
        : "")
    );
  });
  const cases = [
    {
      id: "E-18",
      kind: "Event submission",
      title: "Midnight Matinee",
      evidence: "The flyer and venue calendar list different start times.",
      source: "Flyer Wall",
    },
    {
      id: "P-12",
      kind: "Place claim",
      title: "Cobalt Room stewardship",
      evidence: "A demo manager supplied a venue listing for review.",
      source: "Placez",
    },
    {
      id: "R-41",
      kind: "Report",
      title: "Community board report",
      evidence: "A member flagged an outdated public contact on a sample post.",
      source: "Boardz",
    },
    {
      id: "H-09",
      kind: "Housing flag",
      title: "Deposit before viewing",
      evidence:
        "A fictional housing listing requests a deposit before scheduling a visit.",
      source: "Our Haüz",
    },
  ];
  const granted = (c, k) =>
    c.role !== "keyholder" ||
    (c.db.grants.keyholder || ["Report", "Housing flag"]).includes(k);
  const caseState = (c, id) =>
    c.db.cases[id] || { status: "Open", assignee: "", version: 0, log: [] };
  function auditList(c, user) {
    const changes = c.db.audit
      .filter((x) => !user || x.by === user)
      .slice(0, 12);
    return changes.length
      ? section(
          "Receipts",
          changes
            .map((x) => paragraph(when(x.time) + " · " + x.title))
            .join(""),
        )
      : "";
  }
  render(
    "G32",
    "Admin review queue",
    (c) => {
      const community = c.data.community || {},
        linked = [];
      for (const [key, value] of Object.entries(community.claims || {})) {
        let id, user;
        try {
          [id, user] = JSON.parse(key);
        } catch {
          continue;
        }
        linked.push({
          id: "place/" + key,
          kind: "Place claim",
          title: value.place || value.name || "Place submission",
          evidence: value.evidence || value.address || "Proposed new place",
          source: "Placez",
          value,
          user,
          destination: {
            id: "G13",
            params: id.startsWith("add:")
              ? { view: "receipt", name: value.name }
              : { id },
          },
        });
      }
      for (const [key, value] of Object.entries(community.reports || {})) {
        let id, user;
        try {
          [id, user] = JSON.parse(key);
        } catch {
          continue;
        }
        const post = community.posts?.find((item) => item.id === id);
        linked.push({
          id: "report/" + key,
          kind: "Report",
          title: post?.title || "Community post report",
          source: "Community board",
          evidence: value.reason || "Member requested a review.",
          value,
          user,
          destination: post ? { id: post.flow, params: { id } } : null,
        });
      }
      for (const value of c.data.memberEvents?.reports || []) {
        linked.push({
          id: "member-report/" + JSON.stringify([value.target, value.by]),
          kind: "Report",
          title: "Member or conversation report",
          source: "Member Inbox",
          evidence: "Report submitted " + when(value.time) + ".",
          user: value.by,
          value,
          destination: null,
        });
      }
      const permitted = [...linked, ...cases].filter((x) => granted(c, x.kind));
      if (c.p.case) {
        const entry = permitted.find((x) => x.id === c.p.case);
        if (!entry) return paragraph("This case is unavailable for your role.");
        const record = caseState(c, entry.id),
          version = record.version;
        const change = (action, status, assignee) => {
          const current = caseState(c, entry.id);
          if (current.version !== version) {
            c.msg(
              "Another decision updated this case. The record has been refreshed.",
            );
            c.refresh();
            return;
          }
          const next = {
            status,
            assignee,
            version: version + 1,
            log: [
              ...current.log,
              { label: action, by: c.user, time: Date.now() },
            ],
          };
          c.db.cases[entry.id] = next;
          if (entry.value && ["Approved", "Rejected"].includes(status)) {
            entry.value.status = status;
            notice(
              c.db,
              entry.user,
              "Review " + status.toLowerCase() + " · " + entry.title,
              entry.destination?.id || "G31",
              entry.destination?.params || {},
            );
          }
          c.db.audit.unshift({
            title: entry.id + " · " + action,
            by: c.user,
            time: Date.now(),
          });
          if (status === "Escalated")
            notice(c.db, "owner", "Escalated · " + entry.title, "G32", {
              case: entry.id,
            });
          persist(c);
        };
        let controls = "";
        if (record.status === "Open" && !record.assignee)
          controls = c.b("Claim case", () => change("Claimed", "Open", c.user));
        else if (record.status === "Open" && record.assignee === c.user)
          controls =
            c.b("Release claim", () => change("Released", "Open", "")) +
            ["Approve", "Reject", "Escalate"]
              .map((t, i) =>
                c.b(t, () =>
                  change(
                    t,
                    ["Approved", "Rejected", "Escalated"][i],
                    i === 2 ? "owner" : c.user,
                  ),
                ),
              )
              .join("");
        else if (record.status === "Escalated" && c.role === "owner")
          controls =
            c.b("Resolve escalation", () =>
              change("Resolved", "Approved", c.user),
            ) + c.b("Return to queue", () => change("Returned", "Open", ""));
        return (
          section(
            entry.title,
            paragraph(
              [
                entry.id,
                entry.kind,
                record.status,
                record.assignee && who(record.assignee),
              ]
                .filter(Boolean)
                .join(" · "),
            ) +
              paragraph(entry.source + " · " + entry.evidence) +
              controls,
          ) +
          section(
            "Activity",
            record.log.length
              ? record.log
                  .map((x) =>
                    paragraph(
                      when(x.time) + " · " + who(x.by) + " · " + x.label,
                    ),
                  )
                  .join("")
              : paragraph("Awaiting review."),
          )
        );
      }
      const tabs = ["Open", "Mine", "Escalated", "History"],
        tab = tabs.includes(c.p.tab) ? c.p.tab : "Open";
      const byTab = (t) =>
        permitted.filter((e) => {
          const r = caseState(c, e.id);
          return t === "Mine"
            ? r.assignee === c.user
            : t === "History"
              ? ["Approved", "Rejected"].includes(r.status)
              : r.status === t;
        });
      c.setTitle("Review queue");
      return '<div class="staff-filters" role="group" aria-label="Review status">'+
        tabs.map(t=>c.b(t,()=>{c.p.tab=t;c.refresh();}, String(byTab(t).length),tab===t)).join("")+"</div>"+
        '<div class="staff-rows">'+(byTab(tab).map(e=>
          c.b(e.title,()=>c.nav({case:e.id}),e.kind)).join("")||paragraph("No cases in this view."))+"</div>"+
        (["owner","admin","fullaccess"].includes(c.role)?c.b("Event submissions & claims",()=>c.go("G10",{mode:"queue"}),
          (c.data.memberEvents?.requests||[]).filter(r=>r.status==="Pending").length+" pending"):"");
    },
    (c) => adminRoles.includes(c.role),
  );
  render(
    "G33",
    "Owner Desk",
    (c) => {
      const tab = c.p.tab || "Review queue";
      if(tab==="Review queue"){
        c.setTitle("Audit log");
        return auditList(c)||paragraph("No changes yet.");
      }
      if(tab==="Owner inbox"){
        c.setTitle("Owner inbox");
        return ownerInbox(c);
      }
      if(tab==="Team"){
        const researcher=c.p.person==="qsearch";
        c.setTitle(researcher?"Researcher":"Keyholder");
        const grant=c.db.grants.keyholder||["Report","Housing flag"];
        const options=researcher?["Midnight Matinee"]:[...new Set(cases.map(x=>x.kind))];
        const enabled=kind=>researcher?c.db.research.grant==="active":grant.includes(kind);
        const rows=options.map((kind,i)=>
          '<label>'+h(kind)+'<input type="checkbox" role="switch" name="scope'+i+'"'+(enabled(kind)?" checked":"")+'></label>'
        ).join("");
        return paragraph(researcher?"Allow the researcher to review this event.":"Choose which cases this keyholder can review and decide.")+
          c.form('<div class="staff-switches">'+rows+"</div>","Save permissions",v=>{
            const next=options.filter((kind,i)=>v["scope"+i]);
            if(researcher){
              const status=next.length?"active":"revoked";
              if(status!==c.db.research.grant){
                c.db.research.grant=status;
                c.db.research.paired=false;
                c.db.audit.unshift({title:"Researcher access "+status,by:c.user,time:Date.now()});
              }
            }else{
              c.db.grants.keyholder=next;
              for(const kind of options.filter(k=>grant.includes(k)!==next.includes(k))){
                c.db.audit.unshift({title:"Keyholder · "+kind+(next.includes(kind)?" granted":" removed"),by:c.user,time:Date.now()});
              }
            }
            persist(c);
            c.msg("Permissions saved.");
          });
      }
      let inner="";
      if (tab === "Place/Scene links") {
        c.setTitle("Place & scene links");
        const pair = c.p.pair;
        inner = section(
          "Link a place and a scene",
          pair && ["Cobalt Room", "Glasshouse"].includes(pair)
            ? paragraph(
                pair +
                  " will appear as a place linked to the demo scene Night Chorus.",
              ) +
                c.b("Confirm relationship", () => {
                  if (!c.db.links.includes(pair)) c.db.links.push(pair);
                  c.db.audit.unshift({
                    title: "Place linked · " + pair,
                    time: Date.now(),
                    by: c.user,
                  });
                  c.save();
                  c.go("G33", { tab });
                })
            : ["Cobalt Room", "Glasshouse"]
                .map((x) =>
                  c.db.links.includes(x)
                    ? paragraph(x + " · Linked to Night Chorus")
                    : c.b(x, () => c.nav({ pair: x }), "Preview relationship"),
                )
                .join(""),
        );
      }
      if(tab==="Broadcast"){
        c.setTitle("Broadcast");
        const targets=scope=>directory(c).filter(x=>x.id!==c.user &&
          c.db.preferences[x.id]?.Events!==false &&
          (scope==="Community" || (scope==="Promoters"?x.role==="promoter":
            ["admin","fullaccess","keyholder","doorstaff","qsearch"].includes(x.role)))).map(x=>x.id);
        const history=c.db.audit.filter(x=>x.by===c.user&&x.title.includes("broadcast")).slice(0,8);
        inner=broadcast(c,"Community",targets)+(history.length?
          '<details class="staff-history"><summary>Recent broadcasts</summary>'+
          history.map(x=>paragraph(when(x.time)+" · "+x.title)).join("")+"</details>":"");
      }
      return inner;
    },
    (c) => c.role === "owner",
  );
  function ownerInbox(c) {
    const rows = c.db.contacts.filter(x => x.status !== "Saved for retry").reverse();
    return section("Member messages", rows.map(x =>
      section(x.topic + " · " + who(x.by),
        paragraph(when(x.time)) + paragraph(x.message) +
        (x.screen ? paragraph(x.screen) : "") +
        (x.reply ? paragraph("Replied · " + x.reply) :
          c.form(area("Private reply","reply"),"Reply in demo",v=>{
            const reply = v.reply.trim();
            if (!reply || x.reply) return;
            x.reply = reply;
            x.status = "Answered";
            notice(c.db,x.by,"Owner replied · " + x.topic,"G36",{topic:x.topic,receipt:x.id});
            c.db.audit.unshift({title:"Replied · "+x.id.slice(0,8),by:c.user,time:Date.now()});
            persist(c);
          })))
    ).join("") || paragraph("No contact or bug reports yet.")) +
      c.b("Review escalations",()=>c.go("G32",{tab:"Escalated"}));
  }
  function directory(c) {
    const people = c.data.memberEvents?.people || {};
    const team = c.db.team ||= {};
    return [...new Set([...Object.keys(members), ...Object.keys(people)])].map(id=>({
      id,name: people[id]?.name || who(id), role: team[id] || id,
    }));
  }
  function memberList(c,tab,q) {
    const owner = c.role === "owner";
    const rows = directory(c);
    const editing = rows.find(x=>x.id===c.p.person);
    if(owner && editing) {
      c.setTitle("Member access");
      const {id,name,role} = editing;
      const editable = ["guest","talent","user","promoter","admin"].includes(id);
      const next = c.p.change;
      const actions = ["promoter","admin","user"].filter(r=>r!==role);
      return section(name, paragraph(id+" · "+role) +
        (!editable ? paragraph("This profile has dedicated permissions.") :
         actions.includes(next) ?
          paragraph("Change site role to "+next+"? Event assignments stay separate.") +
          c.b("Confirm role change",()=>{
            c.db.team[id]=next;
            c.db.audit.unshift({title:name+" · "+role+" → "+next,by:c.user,time:Date.now()});
            notice(c.db,id,"Your site role is now "+next,"G31");
            c.save();
            c.go("G34",{tab});
          }) : actions.map(r=>c.b(r==="user"?"Remove site access":r==="admin"?"Make admin":"Add promoter",
            ()=>c.nav({change:r}))).join("")) + c.b("Back to list",()=>c.go("G34",{tab})));
    }
    return (owner && tab!=="Members" ? c.b(tab==="Team"?"Add team member":"Add promoter",()=>c.go("G34",{tab:"Members"}),"Choose a member") : "") +
      (rows.filter(x=>(tab==="Members" || (tab==="Promoters" ? x.role==="promoter" :
        ["admin","owner","keyholder","qsearch","fullaccess"].includes(x.role))) &&
        (x.id+" "+x.name+" "+x.role).toLowerCase().includes(q))
        .sort((a,b)=>Number(["keyholder","qsearch"].includes(b.id))-Number(["keyholder","qsearch"].includes(a.id)))
        .map(x=>{
          if(!owner) return paragraph(x.name+" · "+x.role);
          if(x.id==="keyholder"||x.id==="qsearch")
            return c.b(x.name,()=>c.go("G33",{tab:"Team",person:x.id}),x.id==="keyholder"?"Review permissions":"Event access");
          const role=x.role==="user"?"Member":x.role==="fullaccess"?"Full access":x.role;
          return c.b(x.name,()=>c.nav({person:x.id}),x.name.toLowerCase()===role.toLowerCase()?"":role[0].toUpperCase()+role.slice(1));
        }).join("") || paragraph("No matching members."));
  }
  function sponsors(c) {
    const ads=c.db.sponsors ||= [];
    return section("Sponsor placements · demo",
      c.form(input("Sponsor","name","","required")+input("Placement","slot","","required"),
        "Save draft",v=>{
          ads.unshift({name:v.name.trim(),slot:v.slot.trim(),active:false});
          persist(c);
        }) + ads.map(x=>c.b(x.name,()=>{
          x.active=!x.active;
          c.db.audit.unshift({title:x.name+(x.active?" activated":" paused"),by:c.user,time:Date.now()});
          persist(c);
        },x.slot+" · "+(x.active?"Pause":"Activate"))).join(""));
  }
  render("G34","Administration",c=>{
    if(c.role==="keyholder") return c.b("My review queue",()=>c.go("G32",{}));
    const tabs=["Eventz","Gigz","Promoters"];
    if(["owner","fullaccess"].includes(c.role)) tabs.push("Activity");
    if(c.role==="owner") tabs.push("Team","Members","Sponsors");
    const tab=tabs.includes(c.p.tab)?c.p.tab:tabs[0];
    c.setTitle(tab==="Team"?"Team & permissions":tab);
    const q=sourceText(c.p.q).toLowerCase();
    let inner="";
    if(tab==="Activity") {
      const list=directory(c);
      inner=section("Demo activity",paragraph(list.length+" profiles · "+list.filter(x=>x.role==="promoter").length+" promoters")+
        paragraph((c.data.memberEvents?.requests||[]).filter(x=>x.status==="Pending").length+" pending event requests")+
        paragraph(Object.values(c.db.cases).filter(x=>["Approved","Rejected"].includes(x.status)).length+" reviewed cases · "+c.db.notices.length+" notices"));
    } else if(tab==="Sponsors") inner=sponsors(c);
    else {
      if(!c.p.person) inner='<div class="staff-search">'+c.form(
        '<input type="search" placeholder="Search '+h(tab.toLowerCase())+'" aria-label="Search '+h(tab)+'" name="q" value="'+h(q)+'">',
        "Search",v=>{Object.assign(c.p,{q:v.q,start:0});c.refresh();})+"</div>";
      if(tab==="Eventz" || tab==="Gigz") {
        const rows=catalogRows(c).filter(x=>x.dest===(tab==="Eventz"?"G07":"G20") &&
          (x.name+" "+x.subtitle).toLowerCase().includes(q));
        const start=Number(c.p.start)||0, file=tab==="Eventz"?"events":"gigs";
        inner+= !catalogue.get(file)?.result ? loadStatus(c,[file]) :
          section(rows.length+" matches", rows.slice(start,start+12).map(x=>
            c.b(x.name,()=>c.go(x.dest,x.params),x.subtitle)).join("")+
            (start?c.b("Previous",()=>c.nav({start:start-12})):"")+
            (start+12<rows.length?c.b("Next",()=>c.nav({start:start+12})):""));
      } else inner+=memberList(c,tab,q);
    }
    return inner;
  },c=>adminRoles.includes(c.role));
  render(
    "G35",
    "Research workspace",
    (c) => {
      const r = c.db.research;
      if (r.grant !== "active")
        return section(
          "Research grant revoked",
          paragraph("Ask your workspace owner to renew the event grant."),
        );
      if (!r.paired)
        return section(
          "Pair demo workspace",
          paragraph(
            "Pair this browser with a fictional researcher grant for Midnight Matinee. The demo uses no live credentials.",
          ) +
            c.b("Pair demo researcher", () => {
              r.paired = true;
              persist(c);
            }),
        );
      const status = r.status || "Awaiting review",
        history = r.history || [];
      function decide(status, hour) {
        r.status = status;
        r.hour = hour;
        r.revision++;
        r.history = [
          { time: Date.now(), by: c.user, title: status + " · " + hour },
          ...(r.history || []),
        ];
        persist(c);
      }
      return (
        section(
          "Midnight Matinee",
          paragraph("Paired researcher · 1 event · revision " + r.revision) +
            paragraph(
              "Event start · " + (r.hour || "9:00 PM") + " · " + status,
            ),
        ) +
        section(
          "Compare evidence",
          paragraph("Demo venue calendar · Fri 11 December · 9:00 PM") +
            paragraph(
              "Demo organizer correction · Fri 11 December · doors 9:00 PM, event 9:30 PM",
            ) +
            (status !== "Correction applied" && status !== "Kept current time"
              ? c.b("Review proposed edit", () => c.nav({ review: true }))
              : ""),
        ) +
        (c.p.review &&
        !["Correction applied", "Kept current time"].includes(status)
          ? section(
              "Start time correction",
              paragraph("9:00 PM → 9:30 PM. Apply only to this occurrence.") +
                c.b("Apply correction", () =>
                  decide("Correction applied", "9:30 PM"),
                ) +
                c.b("Keep current time", () =>
                  decide("Kept current time", "9:00 PM"),
                ),
            )
          : "") +
        (status === "Correction applied"
          ? c.b("Roll back correction", () => decide("Rolled back", "9:00 PM"))
          : "") +
        (history.length
          ? section(
              "Decision history",
              history
                .map((x) => paragraph(when(x.time) + " · " + x.title))
                .join(""),
            )
          : "") +
        link(
          "Open the live QSearch tools",
          "https://www.zaylist.com/admin?tab=qsearch",
        ) +
        paragraph("The live console checks its own account permissions.") +
        c.b("Disconnect demo workspace", () => {
          r.paired = false;
          persist(c);
        })
      );
    },
    (c) => c.role === "qsearch",
  );
  const topics = [
    "Access & Safety",
    "Legal",
    "Contact",
    "Report a bug",
    "Sponsors",
    "Support",
  ];
  render("G36", "Help & information", (c) => {
    const p = c.p,
      topic = topics.includes(p.topic) ? p.topic : null;
    if (!topic)
      return (
        topics.map((t) => c.b(t, () => c.nav({ topic: t }))).join("") +
        c.b("Immediate help & resources", () => c.go("G29", {}))
      );
    if (topic === "Contact" || topic === "Report a bug") {
      const receipts = c.db.contacts.filter(
          (x) => x.by === c.user && x.topic === topic,
        ),
        one = receipts.find((x) => x.id === p.receipt);
      if (one)
        return section(
          "Demo receipt",
          paragraph(one.topic + " · " + one.id.slice(0, 8)) +
            paragraph(when(one.time) + " · " + one.status) +
            paragraph(one.message) +
            (one.reply ? paragraph("Owner reply · " + one.reply) : "") +
            (one.screen ? paragraph("Screen included · " + one.screen) : "") +
            (one.status === "Saved for retry"
              ? c.b("Retry local submission", () => {
                  if (!navigator.onLine) {
                    c.msg("Reconnect to retry.");
                    return;
                  }
                  one.status = "Received in demo";
                  persist(c);
                })
              : ""),
        );
      const draft = c.db["contactDraft:" + c.user + ":" + topic];
      if (p.preview && draft)
        return section(
          "Review your " + (topic === "Contact" ? "message" : "bug report"),
          paragraph(draft.message) +
            paragraph(
              draft.screen
                ? "Included screen · " + draft.screen
                : "Screen omitted",
            ) +
            c.b("Submit to demo", () => {
              const receipt = {
                ...draft,
                topic,
                by: c.user,
                id: uid(),
                time: Date.now(),
                status:
                  navigator.onLine === false
                    ? "Saved for retry"
                    : "Received in demo",
              };
              c.db.contacts.push(receipt);
              delete c.db["contactDraft:" + c.user + ":" + topic];
              c.save();
              c.go("G36", { topic, receipt: receipt.id });
            }),
        );
      return (
        section(
          topic,
          c.form(
            area("Message", "message", draft?.message || "") +
              field(
                "Screen context",
                "context",
                ["Omit", "Include current room"],
                draft?.screen ? "Include current room" : "Omit",
              ),
            "Preview submission",
            (v) => {
              const room =
                document.querySelector(".world.active")?.dataset.world ||
                "About";
              c.db["contactDraft:" + c.user + ":" + topic] = {
                message: v.message,
                screen: v.context === "Omit" ? "" : room,
              };
              c.save();
              c.nav({ preview: true });
            },
          ) +
            paragraph("Demo submissions stay in this browser.") +
            link(
              "Contact the live Zaylist team",
              "https://www.zaylist.com/contact",
            ),
        ) +
        (receipts.length
          ? section(
              "Your receipts",
              receipts
                .slice()
                .reverse()
                .map((x) =>
                  c.b(
                    x.topic + " · " + x.id.slice(0, 8),
                    () => c.nav({ receipt: x.id }),
                    x.status,
                  ),
                )
                .join(""),
            )
          : "")
      );
    }
    const details = {
      "Access & Safety": [
        "Manage who can reach you from member profiles and Inbox. Report a card from its own menu so the review retains its source.",
        "Safety and support resources",
        "https://www.zaylist.com/needz",
      ],
      Legal: [
        "Read the policies published for Zaylist.",
        "Open legal information",
        "https://www.zaylist.com/legal",
      ],
      Sponsors: [
        "Explore sponsorship information or contact the team about a partnership.",
        "Open sponsors",
        "https://www.zaylist.com/sponsors",
      ],
      Support: [
        "For an account issue, use account recovery. For a product question, use Contact.",
        "Live contact information",
        "https://www.zaylist.com/contact",
      ],
    };
    const [copy, label, url] = details[topic];
    return section(
      topic,
      paragraph(copy) +
        link(label, url) +
        (topic === "Support"
          ? c.b("Account recovery", () => c.go("G01", {})) +
            c.b("Contact", () => c.nav({ topic: "Contact" }))
          : "") +
        (topic === "Access & Safety"
          ? c.b("Immediate help", () => c.go("G29", {}))
          : ""),
    );
  });
  const opRows = [
    [
      "Catalogue freshness",
      "Catalog snapshot",
      "231 public records checked",
      "06:00 PT",
    ],
    [
      "Ingest",
      "Venue calendar import",
      "Source connection timed out",
      "05:52 PT",
    ],
    ["Retention", "Scheduled retention", "Completed", "05:45 PT"],
    ["Ad delivery", "Demo campaign", "12 delivered · 1 queued", "05:30 PT"],
    [
      "Aggregate metrics",
      "Previous 24 hours",
      "18 event opens · 6 saves",
      "05:00 PT",
    ],
  ];
  render(
    "G39",
    "Operations",
    (c) => {
      const ops = c.db.operations,
        selection = opRows.find((x) => x[0] === c.p.job);
      if (selection) {
        const ingest = selection[0] === "Ingest",
          recovered = ingest && ops.retry;
        let out = section(
          selection[1],
          paragraph("Demo run · 8 Dec 2026 · " + selection[3]) +
            paragraph(recovered ? "Recovered in local replay" : selection[2]),
        );
        if (ingest)
          out +=
            section(
              "Affected scope",
              paragraph(
                "One sample venue feed. Existing public listings retain their last known values.",
              ) +
                c.b("View recovery steps", () => c.nav({ runbook: true })) +
                (!recovered
                  ? c.b("Retry sample import", () => {
                      ops.retry = { id: uid(), time: Date.now() };
                      c.db.audit.unshift({
                        title: "Venue calendar replay completed",
                        by: c.user,
                        time: Date.now(),
                      });
                      persist(c);
                    })
                  : paragraph("Replay completed · " + when(ops.retry.time))),
            ) +
            (c.p.runbook
              ? section(
                  "Venue import recovery",
                  paragraph(
                    "Check the venue source, compare its event date to the saved record, and replay the import. Review the next freshness result before publishing changes.",
                  ),
                )
              : "");
        return (
          out +
          section(
            "History",
            paragraph(selection[3] + " · " + selection[2]) +
              (recovered
                ? paragraph(when(ops.retry.time) + " · Sample import recovered")
                : ""),
          )
        );
      }
      return (
        paragraph("Demo service snapshot · 8 December 2026 · Pacific time") +
        opRows
          .map(([key, title, status, time]) =>
            c.b(
              title,
              () => c.nav({ job: key }),
              time +
                " · " +
                (key === "Ingest" && ops.retry ? "Recovered" : status),
            ),
          )
          .join("") +
        auditList(c, c.user)
      );
    },
    (c) => c.role === "owner",
  );
})();
