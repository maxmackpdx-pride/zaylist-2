/* Demo B community rooms. Catalogue facts come from the published snapshot.
   Member actions stay in the local demo workspace and are scoped to the selected identity. */
(() => {
  "use strict";
  const api = window.DemoFlows;
  let lastState;
  const cache = new Map();
  const files = {
    places: "businesses",
    events: "events",
    spots: "destination-details",
    mizzed: "mizzed",
    sellz: "sellz",
    gigs: "gigs",
    housing: "housing",
  };
  const el = (tag, content, cls) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (content != null) node.textContent = String(content);
    return node;
  };
  const add = (parent, ...children) => {
    parent.append(...children.filter(Boolean));
    return parent;
  };
  const box = (...children) => add(el("div", null, "cm-stack"), ...children);
  const row = (...children) => add(el("div", null, "cm-actions"), ...children);
  const article = (...children) =>
    add(el("article", null, "cm-card"), ...children);
  const note = (text) => el("p", text, "cm-note");
  const tag = (text) => el("span", text, "cm-tag");
  const title = (text) => el("h3", text);
  const uid = () => crypto.randomUUID();
  const sampleNow = () => new Date(window.demoCalendarNow?.() || Date.now());
  const date = (offset = 0) => {
    const d = sampleNow();
    d.setDate(d.getDate() + offset);
    return [
      d.getFullYear(),
      String(d.getMonth() + 1).padStart(2, "0"),
      String(d.getDate()).padStart(2, "0"),
    ].join("-");
  };
  const dateLabel = (value) => {
    const d = new Date(value);
    if (isNaN(d)) return String(value || "").slice(0, 10);
    const hasTime = /T\d{2}:/.test(String(value || ""));
    return (
      d.toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
      }) +
      (hasTime
        ? " · " +
          d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })
        : "")
    );
  };
  const normalized = (value) =>
    String(value || "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, " ")
      .trim();
  const unique = (arr) => [...new Set(arr.filter(Boolean))].sort();
  const btn = (label, click, primary = false) => {
    const b = el("button", label, primary ? "cm-btn cm-primary" : "cm-btn");
    b.type = "button";
    b.onclick = click;
    return b;
  };
  function link(text, url) {
    let u;
    try {
      u = new URL(url, location.href);
    } catch {
      return null;
    }
    if (!["https:", "http:"].includes(u.protocol)) return null;
    const a = el("a", text, "cm-btn");
    a.href = u.href;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    return a;
  }
  const CM_CHEV =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="m6 9 6 6 6-6"/></svg>';
  /* Item 21 choice control: 7 options or fewer render as chips, more than
     7 as a browse list (a field button showing the current choice, opening
     a scrollable list of full-size rows). A proxy input carries the value
     under the field's name, so FormData readers work unchanged; __xcSet
     resets the control without firing change (the Clear-filters path). */
  function choiceControl(name, options, value, required, label) {
    const root = el("div", null, "cm-choice");
    const input = el("input", null, "cm-choice-proxy");
    input.type = "text";
    input.name = name;
    input.required = required;
    input.setAttribute("aria-label", label);
    input.setAttribute("aria-hidden", "true");
    input.tabIndex = -1;
    let cur = options.includes(value) ? value : options[0];
    input.value = cur === undefined ? "" : cur;
    root.append(input);
    root.dataset.first = options.length ? options[0] : "";
    const setVal = (v, fire) => {
      cur = v;
      input.value = v;
      root.querySelectorAll("[data-cm-val]").forEach((b) => {
        const on = b.dataset.cmVal === v;
        b.classList.toggle("on", on);
        if (b.hasAttribute("aria-pressed"))
          b.setAttribute("aria-pressed", String(on));
        if (b.getAttribute("role") === "option")
          b.setAttribute("aria-selected", String(on));
      });
      const curEl = root.querySelector("[data-cm-cur]");
      if (curEl) curEl.textContent = v;
      if (fire) input.dispatchEvent(new Event("change", { bubbles: true }));
    };
    root.__xcSet = (v) => setVal(v, false);
    if (options.length <= 7) {
      const row = el("div", null, "cm-choice-chips");
      options.forEach((v) => {
        const b = el("button", v, "cm-btn cm-choice-chip" + (v === cur ? " on" : ""));
        b.type = "button";
        b.dataset.cmVal = v;
        b.setAttribute("aria-pressed", String(v === cur));
        b.addEventListener("click", () => setVal(v, true));
        row.append(b);
      });
      root.append(row);
    } else {
      const btn = el("button", null, "cm-btn cm-choice-btn");
      btn.type = "button";
      btn.setAttribute("aria-haspopup", "listbox");
      btn.setAttribute("aria-expanded", "false");
      const curSpan = el("span", cur === undefined ? "" : cur, null);
      curSpan.dataset.cmCur = "";
      btn.append(curSpan);
      btn.insertAdjacentHTML("beforeend", CM_CHEV);
      const list = el("div", null, "cm-choice-rows");
      list.setAttribute("role", "listbox");
      if (label) list.setAttribute("aria-label", label);
      list.hidden = true;
      options.forEach((v) => {
        const r = el("button", v, "cm-btn cm-choice-row" + (v === cur ? " on" : ""));
        r.type = "button";
        r.dataset.cmVal = v;
        r.setAttribute("role", "option");
        r.setAttribute("aria-selected", String(v === cur));
        r.addEventListener("click", () => {
          setVal(v, true);
          list.hidden = true;
          btn.setAttribute("aria-expanded", "false");
        });
        list.append(r);
      });
      btn.addEventListener("click", () => {
        const willOpen = list.hidden;
        list.hidden = !willOpen;
        btn.setAttribute("aria-expanded", String(willOpen));
      });
      root.append(btn, list);
    }
    return root;
  }
  function field(
    label,
    name,
    type = "text",
    options = null,
    value = "",
    required = true,
  ) {
    const wrap = el("label", null, "cm-field");
    wrap.append(el("span", label));
    if (options)
      return add(wrap, choiceControl(name, options, value, required, label));
    const i = el(type === "textarea" ? "textarea" : "input");
    i.name = name;
    i.required = required;
    i.setAttribute("aria-label", label);
    if (type !== "textarea") i.type = type;
    if (type === "number") {
      i.min = "0";
      i.step = "any";
    }
    if (["text", "textarea"].includes(type))
      i.maxLength = type === "textarea" ? 1200 : 180;
    if (value !== undefined && value !== null && String(value)) i.value = value;
    return add(wrap, i);
  }
  function form(fields, action, onSubmit) {
    const f = el("form", null, "cm-form");
    const save = el("button", action, "cm-btn cm-primary");
    save.type = "submit";
    f.onsubmit = (e) => {
      e.preventDefault();
      if (f.reportValidity())
        onSubmit(
          Object.fromEntries(
            [...new FormData(f)].map(([k, v]) => [
              k,
              typeof v === "string" ? v.trim() : v,
            ]),
          ),
          f,
        );
    };
    return add(f, ...fields, save);
  }
  function preview(root, label, details, confirm, cancel) {
    const dialog = article(
      tag("Review"),
      title(label),
      ...details.map(note),
      row(btn("Confirm", confirm, true), btn("Keep editing", cancel)),
    );
    dialog.classList.add("cm-dialog");
    root.replaceChildren(dialog);
    dialog.setAttribute("tabindex", "-1");
    dialog.focus();
  }
  function scope(ctx) {
    const s = (ctx.data.community ||= {});
    for (const k of [
      "follows",
      "claims",
      "edits",
      "scenes",
      "bookmarks",
      "offers",
      "households",
      "visits",
      "beaches",
      "reports",
      "drafts",
      "pauses",
      "applications",
      "ratings",
    ])
      s[k] ||= {};
    s.posts ||= [];
    lastState = s;
    return s;
  }
  function toggle(arr, id) {
    const i = arr.indexOf(id);
    if (i === -1) arr.push(id);
    else arr.splice(i, 1);
  }
  function thread(ctx, key, text, people, anonymous = false) {
    ctx.openThread(key, text, {
      source: { id: ctx.cmId, params: { ...ctx.params } },
      participants: unique(people),
      anonymous,
    });
  }
  function requireMember(c) {
    if (c.role !== "visitor") return true;
    c.go("G01", { returnId: c.cmId, returnParams: c.params });
    return false;
  }
  function write(c, msg) {
    if (c.s.posts.length) showNativeStates(c.s, c.user);
    c.save();
    if (msg) c.notify(msg);
    c.refresh();
  }
  function same(c, p) {
    c.go(c.cmId, p);
  }
  function source(file) {
    if (!cache.has(file)) {
      const url = new URL(
        "../data/" + files[file] + ".json",
        new URL("./", location.href),
      );
      cache.set(
        file,
        fetch(url)
          .then((r) => {
            if (!r.ok) throw Error(r.status);
            return r.json();
          })
          .catch((err) => {
            cache.delete(file);
            throw err;
          }),
      );
    }
    return cache.get(file);
  }
  function screen(id, label, datasets, render) {
    api.register(id, {
      title: label,
      render(ctx) {
        const host = el("div", null, "cm-screen");
        ctx.root.replaceChildren(host);
        const c = {
          ...ctx,
          cmId: id,
          params: ctx.params || {},
          s: scope(ctx),
          host,
        };
        if (!datasets.length) {
          render(c, {});
          return;
        }
        host.append(note("Loading catalogue…"));
        Promise.all(datasets.map(source))
          .then((vals) => {
            if (!ctx.root.contains(host)) return;
            if (datasets.includes("spots"))
              includeRoomSpots(vals[datasets.indexOf("spots")]);
            if (datasets.includes("places")) {
              const i = datasets.indexOf("places"),
                base = vals[i].slice();
              // The original landing includes this historical demonstration card.
              if (!base.some((p) => normalized(p.name) === "crush bar"))
                base.push({
                  id: "crush",
                  type: "bar",
                  name: "Crush Bar",
                  neighborhood: "Buckman",
                  address: "1400 SE Morrison St",
                  description: "Historical Demo B place card.",
                  active: 1,
                });
              for (const request of Object.values(c.s.claims)) {
                if (request.status === "Approved" && request.name && request.id)
                  base.push({
                    id: request.id,
                    name: request.name,
                    type: "Community listing",
                    active: 1,
                    neighborhood: request.area,
                    website: request.source,
                    steward: request.steward,
                  });
              }
              vals[i] = base;
            }
            host.replaceChildren();
            render(c, Object.fromEntries(datasets.map((n, i) => [n, vals[i]])));
          })
          .catch(() => {
            if (ctx.root.contains(host))
              host.replaceChildren(
                note("The demo catalogue could not be loaded."),
                btn("Try again", ctx.refresh),
              );
          });
      },
    });
  }
  const names = {
    user: "Dev",
    promoter: "M.",
    scenezadmin: "Scene moderator",
    venueowner: "J. + K.",
    placezowner: "Place steward",
    talent: "River",
    guest: "Guest",
    propmanager: "Property manager",
    owner: "Tucker",
  };
  const who = (id) => names[id] || id;
  function selector(value, options, onChange, label) {
    const w = field(label, "filter", "text", options, value, false);
    w.querySelector(".cm-choice-proxy").addEventListener("change", (e) =>
      onChange(e.target.value),
    );
    return w;
  }
  function listWithFilters(c, records, filters, draw, display) {
    const { host, params } = c,
      active = { ...params.filters };
    const fields = el("div", null, "cm-filters");
    const results = box();
    let shown = params.shown || 20;
    function update() {
      params.filters = { ...active };
      params.shown = shown;
      results.replaceChildren();
      const matches = records.filter((r) =>
        filters.every(
          (f) =>
            !active[f.key] ||
            active[f.key] === f.label ||
            f.match(r, active[f.key]),
        ),
      );
      results.append(
        note(
          matches.length + " " + (matches.length === 1 ? "match" : "matches"),
        ),
      );
      matches
        .slice(0, shown)
        .forEach((record) => results.append(draw(record, { ...active })));
      if (matches.length > shown)
        results.append(
          btn("Show more", () => {
            shown += 20;
            update();
          }),
        );
      if (!matches.length)
        results.append(note("Try another filter or clear your selection."));
    }
    filters.forEach((f) =>
      fields.append(
        selector(
          active[f.key] || f.label,
          [f.label, ...f.values],
          (val) => {
            active[f.key] = val;
            shown = 20;
            update();
          },
          f.label,
        ),
      ),
    );
    fields.append(
      btn("Clear filters", () => {
        for (const f of filters) delete active[f.key];
        for (const n of fields.querySelectorAll(".cm-choice"))
          n.__xcSet?.(n.dataset.first);
        shown = 20;
        update();
      }),
    );
    add(host, display, fields, results);
    update();
  }
  function unavailable(c, what) {
    add(c.host, title(what + " unavailable"), btn("Back", c.back));
  }
  function listRow(a, b, action, label = "Open") {
    return article(title(a), b && note(b), btn(label, action));
  }
  const placeAliases = {
    hawks: "Hawks PDX",
    sanctuary: "Sanctuary Club",
    nova: "Nova PDX",
    eagle: "Eagle Portland",
    ccs: "CC Slaughters",
    sportsbra: "The Sports Bra",
    "mis-tacones": "Mis Tacones",
  };
  function lookupPlace(places, id) {
    return places.find(
      (r) =>
        String(r.id) === String(id) ||
        normalized(r.name) === normalized(placeAliases[id] || id),
    );
  }
  function keyFor(id, user) {
    return JSON.stringify([String(id), String(user)]);
  }
  function venueAccess(c,p,team,owner){
    const id=String(p.id),me=c.user;
    const actors=["user","promoter","talent","guest","doorstaff","propmanager","scenezadmin"]
      .filter(key=>key!==me&&key!==p.steward&&!team[key]&&c.s.claims[keyFor(id,key)]?.status!=="Approved");
    const roles=["Viewer","Editor",...(owner?["Venue admin"]:[])];
    const active=()=>api.user()===me&&(owner||team[me]?.active&&team[me].role==="Venue admin");
    const panel=article();
    panel.classList.add("access-card");
    const members=Object.entries(team);
    const choices=(name,items,value)=>{
      const select=document.createElement("select");
      select.name=name;
      select.setAttribute("aria-label",name);
      for(const [key,label] of items)select.add(new Option(label,key));
      select.value=value;return select;
    };
    const roleOptions=roles.map(r=>[r,r]);
    add(panel,tag(p.name),title("Venue team · "+(1+members.filter(([,m])=>m.active).length)),
      note("Editors update the description. Venue admins also manage hours, editors and viewers. Only the steward can grant admin access."),
      note("Demo invitations appear on this venue under the invited profile."));
    if(actors.length)add(panel,form([
      choices("Member",actors.map(k=>[k,who(k)+" · "+k]),actors[0]),
      choices("Permission",roleOptions,"Viewer")
    ],"Invite to venue",values=>{
      if(!active()||!actors.includes(values.Member)||team[values.Member]||!roles.includes(values.Permission))return;
      team[values.Member]={role:values.Permission,active:false,by:me};
      write(c,"Venue invite saved.");
    }));
    add(panel,title("Members"),note((p.steward?who(p.steward):id==="5"?"J. + K.":"Place steward")+" · Owner"));
    for(const [key,item] of members){
      const line=article(title(who(key)),note(item.role+" · "+(item.active?"Active":"Pending")));
      const allowed=()=>active()&&key!==me&&team[key]===item&&roles.includes(item.role);
      if(allowed()){
        const select=choices("Role for "+who(key),roleOptions,item.role);
        select.onchange=()=>{
          if(!allowed()||!roles.includes(select.value))return;
          item.role=select.value;write(c,"Venue access updated.");
        };
        add(line,select,btn(item.active?"Remove":"Withdraw",()=>{
          if(!allowed()||!confirm("Remove "+who(key)+" from "+p.name+"?"))return;
          delete team[key];write(c,"Venue access removed.");
        }));
      }
      panel.append(line);
    }
    return panel;
  }
  function placeControl(c, places, p) {
    const { s, user, host, params } = c,
      id = String(p.id);
    const own =
      (["venueowner", "placezowner"].includes(c.role) && id === "5") ||
      p.steward === user ||
      s.claims[keyFor(id, user)]?.status === "Approved";
    const team=((s.venueTeams ||= {})[id] ||= id==="5"?{promoter:{role:"Editor",active:true}}:{});
    const member=team[user];
    const admin=own||member?.active&&member.role==="Venue admin";
    const partial=member?.active&&member.role==="Editor";
    if(!own&&member&&!member.active){
      const respond=accept=>{
        if(api.user()!==user||team[user]!==member||member.active)return;
        if(accept)member.active=true;
        else delete team[user];
        write(c,accept?"Joined the venue team.":"Invitation declined.");
      };
      add(host,article(title("Join "+p.name+"?"),note(member.role+" · This venue only"),
        row(btn("Accept",()=>respond(true)),btn("Decline",()=>respond(false)))));
    }
    const follow = (s.follows[id] ||= []);
    const req = s.claims[keyFor(id, user)];
    add(
      host,
      tag(p.type),
      title(p.name),
      note(p.address || p.neighborhood),
      row(
        btn(follow.includes(user) ? "Unfollow" : "Follow", () => {
          if (!requireMember(c)) return;
          toggle(follow, user);
          write(c);
        }),
        btn("Place details", () => c.go("G14", { id })),
      ),
    );
    if (admin || partial) {
      add(
        host,
        title(own ? "Owned location" : member.role),
        selector(p.name, [p.name], () => {}, "Location"),
        form(
          [
            field(
              "Public description",
              "description",
              "textarea",
              null,
              s.edits[id]?.description ?? p.description ?? "",
            ),
            admin &&
              field(
                "Published hours",
                "hours",
                "text",
                null,
                s.edits[id]?.hours ?? p.hours ?? "",
                false,
              ),
          ],
          "Save place changes",
          (values) => {
            if(api.user()!==user||(!own&&!(team[user]?.active&&["Venue admin","Editor"].includes(team[user].role))))return;
            if(!own&&team[user]?.role!=="Venue admin")delete values.hours;
            s.edits[id] = { ...s.edits[id], ...values };
            write(c, "Place details saved.");
          },
        ),
      );
      if (admin)
        add(
          host,
          venueAccess(c,p,team,own),
          btn("Venue events", () => c.go("G14", { id })),
          btn("Preview audience", () => same(c, { id, view: "audience" })),
        );
      if (own && params.view === "audience")
        add(
          host,
          article(
            title("Place followers"),
            note(follow.length + " demo followers · Place updates"),
            note("Public event details can be read by any visitor."),
          ),
        );
    } else if(member){
      if(member.active)add(host,tag("Venue viewer"),btn("View venue events",()=>c.go("G14",{id})));
    } else if (req)
      add(
        host,
        article(
          tag(req.status),
          title("Claim receipt"),
          note(req.when + " · " + p.name),
        ),
      );
    else
      add(
        host,
        form(
          [field("Evidence for the place reviewer", "evidence", "textarea")],
          "Request stewardship",
          (v) => {
            if (!requireMember(c)) return;
            s.claims[keyFor(id, user)] = {
              place: p.name,
              evidence: v.evidence,
              when: date(),
              status: "Pending review",
            };
            write(c, "Claim received.");
          },
        ),
      );
    add(
      host,
      btn("Add a place", () => same(c, { view: "add" })),
    );
  }
  screen("G13", "Place stewardship", ["places"], (c, { places }) => {
    if (c.params.view === "add") {
      add(
        c.host,
        title("Add a place"),
        form(
          [
            field("Place name", "name"),
            field("Public area", "area"),
            field("Supporting source", "source", "url"),
          ],
          "Compare places",
          (v) => {
            if (!requireMember(c)) return;
            const matches = places
              .filter(
                (p) =>
                  normalized(p.name).includes(normalized(v.name)) ||
                  normalized(v.name).includes(normalized(p.name)),
              )
              .slice(0, 5);
            const body = box(
              title("Compare possible matches"),
              note(v.name + " · " + v.area),
              ...matches.map((p) => btn(p.name, () => same(c, { id: p.id }))),
              !matches.length && note("No matching place in the catalogue."),
              btn(
                "Request a new place",
                () => {
                  c.s.claims[keyFor("add:" + normalized(v.name), c.user)] = {
                    ...v,
                    id: "added-" + uid(),
                    steward: c.user,
                    status: "Pending review",
                    when: date(),
                  };
                  c.save();
                  same(c, { view: "receipt", name: v.name });
                },
                true,
              ),
              btn("Edit", c.refresh),
            );
            c.host.replaceChildren(body);
          },
        ),
      );
      return;
    }
    if (c.params.view === "receipt") {
      const req =
        c.s.claims[keyFor("add:" + normalized(c.params.name), c.user)];
      if (!req) return unavailable(c, "Receipt");
      add(
        c.host,
        tag(req.status),
        title(req.name),
        note(req.when + " · Sent to place review"),
        btn("Full directory", () => c.go("G14", {})),
      );
      return;
    }
    const p = lookupPlace(places, c.params.id || "5");
    if (!p) return unavailable(c, "Place");
    placeControl(c, places, p);
  });
  screen(
    "G14",
    "Place directory",
    ["places", "events"],
    (c, { places, events }) => {
      if (c.params.id) {
        const p = lookupPlace(places, c.params.id);
        if (!p) return unavailable(c, "Place");
        const edits = c.s.edits[p.id] || {},
          when = sampleNow(),
          related = events.filter(
            (e) =>
              e.is_public &&
              !e.is_private &&
              !e.is_house_party &&
              e.status === "LIVE" &&
              e.date_start &&
              normalized(e.venue_name) === normalized(p.name),
          );
        add(
          c.host,
          tag(p.type),
          title(p.name),
          note(p.address),
          note(edits.description || p.description || ""),
          note(edits.hours || p.hours || "Hours unavailable"),
          link("Venue website", p.website || "invalid:"),
          p.phone && note("Contact · " + p.phone),
          btn("Follow or manage", () => c.go("G13", { id: p.id })),
          title("Locations"),
        );
        let loc = [];
        try {
          loc = JSON.parse(p.locations || "[]");
        } catch {}
        (loc.length ? loc : [{ label: "Primary", address: p.address }]).forEach(
          (l) =>
            c.host.append(
              note([l.label, l.address].filter(Boolean).join(" · ")),
            ),
        );
        for (const future of [true, false]) {
          c.host.append(title(future ? "Upcoming events" : "Past events"));
          const found = related.filter(
            (e) => new Date(e.date_start) >= when === future,
          );
          if (!found.length) c.host.append(note("No events in this snapshot."));
          found
            .slice(0, 8)
            .forEach((e) =>
              c.host.append(
                btn(e.title + " · " + dateLabel(e.date_start), () =>
                  c.go("G07", {
                    event: String(e.id),
                    occurrence: e.date_start.slice(0, 10),
                  }),
                ),
              ),
            );
        }
        return;
      }
      const bounds = window.__liveMap?.getBounds?.();
      const all = places.filter(
        (p) =>
          p.active &&
          (c.params.view !== "map" ||
            !bounds ||
            (Number.isFinite(p.lng) &&
              Number.isFinite(p.lat) &&
              bounds.contains([p.lng, p.lat]))),
      );
      const toolbar = row(
        btn(
          c.params.view === "map"
            ? "Full directory"
            : "Places in this map area",
          () => same(c, c.params.view === "map" ? {} : { view: "map" }),
        ),
        btn("Add a place", () => c.go("G13", { view: "add" })),
      );
      listWithFilters(
        c,
        all,
        [
          {
            key: "type",
            label: "All categories",
            values: unique(all.map((p) => p.type)),
            match: (r, v) => r.type === v,
          },
          {
            key: "area",
            label: "All neighborhoods",
            values: unique(all.map((p) => p.neighborhood)),
            match: (r, v) => r.neighborhood === v,
          },
          {
            key: "hours",
            label: "All hours",
            values: ["Hours listed", "Hours unavailable"],
            match: (r, v) =>
              Boolean(c.s.edits[r.id]?.hours || r.hours) ===
              (v === "Hours listed"),
          },
        ],
        (p, filters) =>
          listRow(
            p.name,
            [p.type, p.neighborhood].filter(Boolean).join(" · "),
            () => same(c, { id: p.id, filters }),
          ),
        toolbar,
      );
    },
  );
  const sceneNames = {
    "yes-coach": ["Yes Coach", "Request to join"],
    "pdx-pah": ["PDX PAH", "Request to join"],
    "pdx-collar-guard": ["PDX Collar Guard", "Join"],
    "bad-girls": ["Bad Girls", "Invite only"],
    "pdx-gaymers": ["PDX Gaymers", "Request to join"],
    "oregon-state-leather": ["Oregon State Leather", "Join"],
    "portland-leather-alliance": ["Portland Leather Alliance", "Join"],
    "klip-klop-productions": ["Klip Klop Productions", "Request to join"],
  };
  function sceneState(s, id) {
    return (s.scenes[id] ||= {
      owner: id === "pdx-pah" ? "scenezadmin" : "owner",
      members: { promoter: "Member", talent: "Invited" },
      posts: [],
      audit: [],
      reports: [],
    });
  }
  function isJoined(g, user) {
    return (
      g.owner === user || ["Member", "Moderator"].includes(g.members[user])
    );
  }
  screen("G15", "Scene membership and Board", [], (c) => {
    const { s, user, host, params } = c,
      id = params.id;
    if (!id) {
      Object.entries(sceneNames).forEach(([key, [name, policy]]) =>
        host.append(listRow(name, policy, () => same(c, { id: key }))),
      );
      return;
    }
    if (!Object.hasOwn(sceneNames, id)) return unavailable(c, "Scene");
    const [name, policy] = sceneNames[id],
      g = sceneState(s, id),
      owner = g.owner === user,
      mod = owner || g.members[user] === "Moderator",
      joined = isJoined(g, user),
      status = g.members[user],
      sourceParams = { id };
    const mutate = (msg, fn) => {
      fn();
      g.audit.unshift({ msg, by: user, day: date() });
      write(c, msg);
    };
    add(
      host,
      tag(policy),
      title(name),
      note(owner ? "Scene owner" : status || "Visitor"),
    );
    if (!joined) {
      if (
        status === "Invited" ||
        (policy !== "Invite only" &&
          status !== "Pending" &&
          status !== "Removed")
      )
        host.append(
          btn(
            status === "Invited"
              ? "Accept invitation"
              : status === "Declined"
                ? "Request again"
                : policy,
            () => {
              if (!requireMember(c)) return;
              const next =
                policy === "Request to join" && status !== "Invited"
                  ? "Pending"
                  : "Member";
              mutate(
                next === "Pending"
                  ? "Membership request sent."
                  : "Membership active.",
                () => {
                  g.members[user] = next;
                },
              );
            },
            true,
          ),
        );
      if (status === "Pending")
        host.append(
          btn("Withdraw request", () =>
            mutate("Request withdrawn.", () => {
              delete g.members[user];
            }),
          ),
        );
      if (policy === "Invite only" && !status)
        host.append(note("An invitation from this scene is required."));
    }
    if (joined) {
      add(
        host,
        btn("Club chat", () =>
          thread(c, "scene-chat:" + id, name + " · club chat", [
            g.owner,
            ...Object.keys(g.members).filter((u) => isJoined(g, u)),
          ]),
        ),
        !owner &&
          btn("Leave scene", () =>
            mutate("Left scene.", () => {
              delete g.members[user];
            }),
          ),
      );
    }
    if (mod)
      host.append(
        btn(
          params.view === "moderate" ? "Return to Board" : "Manage this scene",
          () =>
            same(
              c,
              params.view === "moderate"
                ? sourceParams
                : { id, view: "moderate" },
            ),
        ),
      );
    if (params.view === "moderate") {
      if (!mod) return;
      add(host, title("Members and requests"));
      for (const [u, st] of Object.entries(g.members)) {
        const card = article(title(who(u)), tag(st));
        host.append(card);
        const change = (next) =>
          mutate(who(u) + " · " + next, () => {
            g.members[u] = next;
          });
        if (st === "Pending")
          add(
            card,
            row(
              btn("Approve", () => change("Member")),
              btn("Decline", () => change("Declined")),
            ),
          );
        if (isJoined(g, u) && u !== g.owner && u !== user) {
          if (owner)
            add(
              card,
              btn(
                st === "Moderator" ? "Return to member" : "Make moderator",
                () =>
                  preview(
                    host,
                    "Change scene role",
                    [
                      who(u),
                      name,
                      st +
                        " → " +
                        (st === "Moderator" ? "Member" : "Moderator"),
                    ],
                    () => change(st === "Moderator" ? "Member" : "Moderator"),
                    c.refresh,
                  ),
              ),
              btn("Transfer ownership", () =>
                preview(
                  host,
                  "Transfer this scene",
                  [name, "New owner · " + who(u)],
                  () =>
                    mutate("Ownership transferred.", () => {
                      g.members[g.owner] = "Moderator";
                      g.owner = u;
                      delete g.members[u];
                    }),
                  c.refresh,
                ),
              ),
            );
          if (owner || st !== "Moderator")
            card.append(btn("Remove from scene", () => change("Removed")));
        }
      }
      add(
        host,
        title("Reports"),
        ...g.reports.map((r) =>
          article(
            tag(r.status),
            note(r.reason),
            r.status === "Open" &&
              btn("Resolve", () =>
                mutate("Report resolved.", () => {
                  r.status = "Resolved";
                }),
              ),
          ),
        ),
        !g.reports.length && note("No reports."),
        title("Audit"),
        ...g.audit.map((a) => note(a.day + " · " + who(a.by) + " · " + a.msg)),
      );
      return;
    }
    if (policy === "Invite only" && !joined) {
      host.append(note("Members can read this scene’s Board."));
      return;
    }
    add(host, title("Scene Board"));
    if (joined)
      host.append(
        form(
          [field("Post to this scene", "body", "textarea")],
          "Publish",
          (v) => {
            g.posts.unshift({
              id: uid(),
              body: v.body,
              by: user,
              replies: [],
              votes: [],
            });
            write(c, "Post published.");
          },
        ),
      );
    if (!g.posts.length) host.append(note("No posts in this demo Board yet."));
    for (const post of g.posts) {
      const card = article(
        tag(who(post.by)),
        title(post.body),
        note(post.votes.length + " votes"),
        ...post.replies.map((r) => note(who(r.by) + " · " + r.body)),
      );
      if (joined)
        add(
          card,
          btn(post.votes.includes(user) ? "Remove vote" : "Vote", () => {
            toggle(post.votes, user);
            write(c);
          }),
          form([field("Reply", "body")], "Post reply", (v) => {
            post.replies.push({ by: user, body: v.body });
            write(c);
          }),
        );
      if (c.role !== "visitor")
        card.append(
          btn("Report post", () => {
            if (!g.reports.some((r) => r.post === post.id && r.by === user))
              g.reports.push({
                post: post.id,
                by: user,
                reason: "Post review · " + post.body,
                status: "Open",
              });
            write(c, "Report recorded.");
          }),
        );
      host.append(card);
    }
  });
  const boards = {
    G17: { name: "Mizzed", world: "outzide", kinds: ["Connection"] },
    G18: { name: "Giftz", world: "glitz", kinds: ["Giving", "Looking for"] },
    G19: {
      name: "Sellz",
      world: "glitz",
      kinds: [
        "Furniture",
        "Clothing",
        "Leather and gear",
        "Equipment",
        "Other",
      ],
    },
    G20: { name: "Gigz", world: "gigz", kinds: ["Hiring", "Available"] },
    G21: {
      name: "Our Haüz",
      world: "houz",
      kinds: ["Looking", "Offering", "Forming", "Managed"],
    },
  };
  // Keep each paper card and its full drawer on one fixture ID, including posts
  // cloned from a room's Board template after the drawer has mounted.
  const nativeRecords = [];
  const nativeBindings = [];
  const slug = (t) => normalized(t).replace(/ /g, "-");
  const textOf = (node, sel) =>
    node.querySelector(sel)?.textContent.trim() || "";
  const bodyOf = (node) =>
    [...node.childNodes]
      .filter((n) => n.nodeType === Node.TEXT_NODE)
      .map((n) => n.textContent.trim())
      .filter(Boolean)
      .join(" ");
  const world = (w) => document.querySelector('.world[data-world="' + w + '"]');
  function bindNative(node, rec, target, action = "Open listing") {
    if (!node || !rec.title) return;
    if (!nativeRecords.some((p) => p.id === rec.id)) nativeRecords.push(rec);
    node.dataset.communityRecord = rec.id;
    node.dataset.communityFlow = rec.flow;
    nativeBindings.push(node);
    const button = el("button", action, "mini-btn2");
    button.type = "button";
    button.dataset.communityOpen = "";
    (target || node).append(button);
  }
  function scanNative() {
    const base = (id, flow, owner, title, kind, more) => ({
      id,
      flow,
      owner,
      title,
      kind,
      created: date(),
      status: "Available",
      ...more,
    });
    for (const node of world("mizzed")?.querySelectorAll(
      ".post[data-mz-world]",
    ) || []) {
      const name = textOf(node, "b"),
        key = node.dataset.mzWorld,
        age = Number(
          node.querySelector("[data-posted-days]")?.dataset.postedDays || 0,
        );
      bindNative(
        node,
        base("mizzed-room-" + key, "G17", "promoter", name, "Connection", {
          area: name.split(",").pop().trim(),
          description: bodyOf(node),
          context: key,
          expires: date(30 - age),
        }),
        node.querySelector(".lfrow"),
        "Open post",
      );
    }
    for (const [selector, id, kind, status, price] of [
      [
        "[data-seg-pane=sellz] .db-card:nth-of-type(1)",
        "sell-room-harness",
        "Leather and gear",
        "Available",
        60,
      ],
      [
        "[data-seg-pane=sellz] .db-card:nth-of-type(2)",
        "sell-room-records",
        "Vinyl",
        "Available",
        120,
      ],
      [
        "[data-seg-pane=giftz] .db-card:nth-of-type(1)",
        "gift-room-boxes",
        "Giving",
        "Available",
      ],
      [
        "[data-seg-pane=giftz] .db-card:nth-of-type(2)",
        "gift-room-tent",
        "Giving",
        "Available",
      ],
      [
        "[data-seg-pane=giftz] .pf-card",
        "gift-room-plants",
        "Giving",
        "Available",
      ],
    ]) {
      const node = world("glitz")?.querySelector(selector);
      if (!node) continue;
      bindNative(
        node,
        base(
          id,
          id.startsWith("gift") ? "G18" : "G19",
          "promoter",
          textOf(node, ".ct,.t"),
          kind,
          {
            status,
            price,
            condition: "Good",
            description: textOf(node, ".cm,.m"),
            area: id === "sell-room-records" ? "St. Johns" : "Portland",
          },
        ),
        node.querySelector(".xbody") || node,
      );
    }
    const mine = world("glitz")?.querySelector("[data-seg-pane=mine] .db-card");
    if (mine)
      bindNative(
        mine,
        base("sell-room-jacket", "G19", "user", "Denim jacket", "Clothing", {
          condition: "Good",
          area: "Portland",
        }),
        mine.querySelector(".btnrow"),
      );
    for (const node of world("gigz")?.querySelectorAll(
      "[data-seg-pane=work] [data-expand],[data-seg-pane=talent] [data-expand]",
    ) || []) {
      const available = node.closest("[data-seg-pane=talent]"),
        title = textOf(node, ".road-kind,.t"),
        target = node.querySelector(".xbody") || node.nextElementSibling;
      bindNative(
        node,
        base(
          "gig-room-" + slug(title),
          "G20",
          available ? "talent" : "promoter",
          title,
          available ? "Available" : "Hiring",
          {
            pay: textOf(node, ".price-pill") || "Ask poster",
            role: textOf(node, ".m") || "Crew",
            schedule: textOf(node, ".road-when,.lfrow") || "Flexible",
            description: textOf(node, ".xbody p,.m"),
            area: "Portland",
          },
        ),
        target,
      );
      if (target?.matches(".folio-detail")) {
        target.dataset.communityRecord = node.dataset.communityRecord;
        target.dataset.communityFlow = "G20";
      }
    }
    for (const node of world("houz")?.querySelectorAll(
      ".pf-card[data-expand]",
    ) || []) {
      const name = textOf(node, ".pf-main .t");
      if (!name) continue;
      bindNative(
        node,
        base(
          "housing-room-" + slug(name),
          "G21",
          "promoter",
          name,
          "Offering",
          {
            description: textOf(node, ".m"),
            area: name.split(" in ").pop(),
            price: textOf(node, ".price-pill").split("·").pop().trim(),
          },
        ),
        node.querySelector(".xbody"),
      );
    }
    for (const tpl of document.querySelectorAll("template[id^=tpl-board-]")) {
      const room = tpl.id.slice("tpl-board-".length);
      for (const node of tpl.content.querySelectorAll(".post")) {
        const name = textOf(node, "b"),
          source = textOf(node, ".pm");
        let id = "board-" + room + "-" + slug(name),
          flow = "G16",
          kind = "Board post";
        if (source.startsWith("Mizzed")) {
          id = "mizzed-room-" + (room === "placez" ? "placez" : "outzide");
          flow = "G17";
          kind = "Connection";
        } else if (
          room === "gigz" ||
          source.startsWith("Gigz") ||
          name.startsWith("Gigz")
        ) {
          flow = "G20";
          kind = "Hiring";
        }
        bindNative(
          node,
          base(id, flow, "promoter", name, kind, {
            area: room,
            description: bodyOf(node),
            context: source,
            sourceWorld: room,
          }),
          node,
          "Open post",
        );
      }
    }
    const openListing = (e) => {
      const root = e.target.closest("[data-community-record]");
      if (!root) return;
      const action = e.target.closest(
        "[data-community-open],[data-claim],[data-dir],[data-thatwasme],[data-renew],[data-offer] button,[data-open-inbox],[data-listing-act],.folio-detail [data-open-board]",
      );
      if (!action && !root.matches(".board .post")) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      const offer = action?.closest("[data-offer]")
        ? action.textContent.match(/\$(\d+)/)?.[1]
        : "";
      api.open(root.dataset.communityFlow, {
        id: root.dataset.communityRecord,
        ...(offer ? { offer } : {}),
      });
    };
    document.addEventListener("click", openListing, true);
  }
  scanNative();
  function addNativeRecords(c) {
    const s = c.s;
    let seeded = false;
    for (const p of nativeRecords)
      if (!s.posts.some((existing) => existing.id === p.id)) {
        s.posts.push({ ...p });
        seeded = true;

      }
    if (seeded) c.save();
  }
  function showNativeStates(s, user) {
    for (const node of nativeBindings) {
      const post = s.posts.find((p) => p.id === node.dataset.communityRecord);
      if (!post) continue;
      const state = statusOf(post);
      if (post.flow === "G17") {
        const renew = node.querySelector("[data-renew]");
        if (renew) renew.hidden = post.owner !== user;
        const reply = node.querySelector("[data-thatwasme]");
        if (reply) reply.hidden = post.owner === user || closed(post);
      }
      if (post.flow === "G18" || post.flow === "G19") {
        const claim = node.querySelector("[data-claim]");
        if (claim)
          claim.hidden =
            closed(post) || post.owner === user || state === "Reserved";
        let badge = node.querySelector("[data-community-status]");
        if (!badge) {
          badge = el("span", null, "lf ghost");
          badge.dataset.communityStatus = "";
          (
            node.querySelector(":scope > .ct,:scope > .pf-main > .t") ||
            node.querySelector("[data-community-open]")
          )?.after(badge);
        }
        badge.textContent = state;
        const legacy = node.querySelector(
          ".lfrow .ghost:not([data-community-status])",
        );
        if (legacy && legacy.textContent.trim() === "Unclaimed")
          legacy.hidden = state !== "Available";

      }
    }
  }

  const boardFiles = ["mizzed", "sellz", "gigs", "housing"];
  function seedPosts(c, src) {
    addNativeRecords(c);
    showNativeStates(c.s, c.user);
    if (c.s.seededBoards) return;
    const addSeed = (flow, id, owner, title, kind, extra = {}) =>
      c.s.posts.push({
        flow,
        id,
        owner,
        title,
        kind,
        created: date(),
        status: "Available",
        ...extra,
      });
    for (const r of src.mizzed)
      addSeed(
        "G17",
        "mizzed-" + r.id,
        "promoter",
        r.title || r.body,
        "Connection",
        {
          area: r.spotted,
          context: r.world,
          description: r.body,
          expires: r.expired ? date(-1) : date(7),
        },
      );
    addSeed(
      "G18",
      "gift-jacket",
      "promoter",
      "Reflective cycling jacket",
      "Giving",
      {
        area: "Inner SE",
        description: "Lightly used shell, size M.",
        expires: date(21),
      },
    );
    addSeed(
      "G18",
      "iso-lamps",
      "talent",
      "Looking for a reading lamp",
      "Looking for",
      { area: "North Portland", expires: date(21) },
    );
    for (const r of src.sellz)
      addSeed("G19", "sell-" + r.id, "promoter", r.title, r.category, {
        condition: r.condition,
        price: r.price_cents / 100 || 0,
        area: r.neighborhood,
        description: r.description,
        photo: parsePhotos(r.photo_urls)[0],
        expires: r.expires_at?.slice(0, 10),
      });
    for (const r of src.gigs)
      addSeed(
        "G20",
        "gig-" + r.id,
        "owner",
        r.title,
        r.type === "POSTING_GIG" ? "Hiring" : "Available",
        {
          description: r.description,
          area: r.location,
          pay: r.compensation || r.pay || "Ask poster",
          role: r.role,
          schedule: r.gig_date || "Flexible",
        },
      );
    addSeed(
      "G20",
      "talent-door",
      "talent",
      "Door and coat check",
      "Available",
      {
        area: "SE Portland",
        role: "Door staff",
        schedule: date(1),
        pay: "Paid",
        description: "Available for an evening shift.",
      },
    );
    for (const r of src.housing)
      if (!r.hidden && !r.gone)
        addSeed(
          "G21",
          "housing-" + r.id,
          r.type === "MANAGED" ? "propmanager" : "promoter",
          r.headline,
          r.type[0] + r.type.slice(1).toLowerCase(),
          {
            area: parsePhotos(r.areas).join(", "),
            price: r.rent || r.budget,
            description: r.body,
            photo: parsePhotos(r.photo_urls)[0],
            schedule: r.move_in || r.move_timeline || "Flexible",
            tags: parsePhotos(r.tags).join(", "),
          },
        );
    addSeed(
      "G21",
      "managed-sample",
      "propmanager",
      "Courtyard studio",
      "Managed",
      {
        area: "Inner NE",
        price: "$950/mo",
        schedule: "Flexible",
        description: "Demo managed studio with shared courtyard.",
      },
    );
    c.s.seededBoards = true;
    c.save();
  }
  function parsePhotos(val) {
    try {
      const a = JSON.parse(val || "[]");
      return Array.isArray(a) ? a : [];
    } catch {
      return [];
    }
  }
  function photoNode(photo, alt) {
    if (!photo) return null;
    let src;
    if (/^data:image\/(?:png|jpeg|webp);base64,/.test(photo)) src = photo;
    else if (
      /^\/(?:sellz|hausing)\/[\w/.-]+\.(?:jpeg|jpg|png|webp)$/i.test(photo)
    )
      src = "../" + photo.slice(1);
    if (!src) return null;
    const img = el("img", null, "cm-photo");
    img.src = src;
    img.alt = alt;
    img.loading = "lazy";
    return img;
  }
  const expired = (p) => p.expires && p.expires < date();
  const statusOf = (p) =>
    expired(p) && !["Closed", "Given", "Sold", "Withdrawn"].includes(p.status)
      ? "Expired"
      : p.flow === "G18" && p.kind === "Giving" && p.status === "Reserved" ? "Available" : p.status;
  const closed = (p) =>
    ["Closed", "Given", "Sold", "Withdrawn", "Expired"].includes(statusOf(p));
  function syncNative() {
    let state = lastState;
    if (!state) {
      try {
        state = JSON.parse(
          localStorage.getItem("zaylist.demo-b.flows.v1"),
        )?.community;
      } catch {}
    }
    const posts = state?.posts?.length ? state.posts : nativeRecords;
    showNativeStates({ posts }, api.user());
  }
  syncNative();
  document.addEventListener("demo:afterz-pov", syncNative);

  function report(c, p) {
    const key = keyFor(p.id, c.user);
    if (c.s.reports[key]) {
      c.notify("Report already received.");
      return;
    }
    c.host.replaceChildren(
      title("Report this post"),
      note(p.title),
      form(
        [field("Reason for review", "reason", "textarea")],
        "Send report",
        (v) => {
          c.s.reports[key] = {
            reason: v.reason,
            status: "In review",
            when: date(),
          };
          write(c, "Report received.");
        },
      ),
      btn("Back", c.refresh),
    );
  }
  function photoPresenter(flow) {
    if (flow === "G21") return window.DemoHauzPhotos;
    if (flow === "G18" || flow === "G19") return window.DemoGlitzPhotos;
  }
  function photoCard(node, record) {
    return photoPresenter(record.flow)?.list(node, record) || node;
  }
  function composer(c, flow, existing) {
    const { s, host, user, role } = c,
      cfg = boards[flow],
      eventId = flow === "G17" && (existing?.event || c.params.eventId),
      event = eventId && window.EventzTickets?.pastEvent(eventId),
      draftKey = keyFor(flow + (existing?.id || (eventId ? ":" + eventId : "")), user),
      base = { ...existing, ...s.drafts[draftKey] };
    if (eventId && !existing && !window.EventzTickets?.postingTimeLeft(event)) {
      add(host, title("Posting closed"), note("You have 7 days after the event ends to post."), btn("Back", c.back));
      return;
    }
    if (role === "visitor") {
      add(
        host,
        note("Sign in to post."),
        btn("Sign in", () => requireMember(c)),
      );
      return;
    }
    if (existing && existing.owner !== user) return unavailable(c, "Editor");
    const paused = flow === "G18" && s.pauses[user];
    let draft = { kind: c.params.kind, area: event?.venue, ...base };
    function render() {
      host.replaceChildren(
        title(existing ? "Edit " + cfg.name : cfg.name + " · new post"),
      );
      const kinds = cfg.kinds.filter(
        (k) => k !== "Managed" || role === "propmanager",
      );
      if (!kinds.includes(draft.kind)) draft.kind = kinds[0];
      if (flow === "G21") window.DemoHauzPhotos?.accent(host, draft);
      const kindPicker = selector(
        draft.kind,
        kinds,
        (val) => {
          remember();
          draft.kind = val;
          render();
        },
        "Post type",
      );
      const fields = [
        kindPicker,
        field("Title", "title", "text", null, draft.title),
        field(
          "Description",
          "description",
          "textarea",
          null,
          draft.description,
        ),
        field("Approximate area", "area", "text", null, draft.area),
      ];
      if (flow === "G17") {
        const context = field(event ? "Linked event" : "Context or event", "context", "text", null, event?.title || draft.context);
        if (event) context.querySelector("input").readOnly = true;
        fields.push(
          context,
          field(
            "Reply through",
            "expires",
            "date",
            null,
            draft.expires || date(7),
          ),
        );
      }
      if (flow === "G18")
        fields.push(
          field(
            draft.kind === "Giving" ? "Item condition" : "What would help",
            "condition",
            "text",
            null,
            draft.condition,
          ),
          field(
            "Available through",
            "expires",
            "date",
            null,
            draft.expires || date(21),
          ),
        );
      if (flow === "G19")
        fields.push(
          field(
            "Condition",
            "condition",
            "text",
            ["New", "Like new", "Good", "Fair"],
            draft.condition,
          ),
          field("Asking price ($)", "price", "number", null, draft.price),
          field(
            "Available through",
            "expires",
            "date",
            null,
            draft.expires || date(21),
          ),
        );
      if (flow === "G20")
        fields.push(
          field("Role", "role", "text", null, draft.role),
          field("Compensation", "pay", "text", null, draft.pay),
          field(
            "Shift or availability",
            "schedule",
            "date",
            null,
            draft.schedule,
          ),
          field(
            "Event occurrence ID (optional)",
            "event",
            "text",
            null,
            draft.event,
            false,
          ),
        );
      if (flow === "G21")
        fields.push(
          field(
            draft.kind === "Looking"
              ? "Monthly budget"
              : draft.kind === "Forming"
                ? "Target household rent"
                : "Monthly rent",
            "price",
            "text",
            null,
            draft.price,
          ),
          field("Availability", "schedule", "text", null, draft.schedule),
          field(
            draft.kind === "Managed"
              ? "Listing contact role"
              : "Household details",
            "household",
            "text",
            null,
            draft.household,
          ),
          field("Tags", "tags", "text", null, draft.tags, false),
        );
      const f = form(fields, "Preview public card", (v) => {
        draft = { ...draft, ...v };
        delete draft.filter;
        showPreview();
      });
      const remember = () => {
        Object.assign(draft, Object.fromEntries(new FormData(f)));
        delete draft.filter;
      };
      if (["G19", "G21"].includes(flow)) {
        const pic = field(
            "Photo (optional)",
            "upload",
            "file",
            null,
            "",
            false,
          ),
          input = pic.querySelector("input");
        input.accept = "image/jpeg,image/png,image/webp";
        input.onchange = async () => {
          const file = input.files[0];
          if (!file) return;
          if (
            !["image/jpeg", "image/png", "image/webp"].includes(file.type) ||
            file.size > 350000
          ) {
            input.value = "";
            c.notify("Choose a JPG, PNG or WebP under 350 KB.");
            return;
          }
          const reader = new FileReader();
          f.querySelector("[type=submit]").disabled = true;
          reader.onload = () => {
            draft.photo = reader.result;
            f.querySelector("[type=submit]").disabled = false;
          };
          reader.onerror = () => {
            c.notify("Could not read that photo.");
            f.querySelector("[type=submit]").disabled = false;
          };
          reader.readAsDataURL(file);
        };
        f.insertBefore(pic, f.lastChild);
      }
      add(
        host,
        f,
        btn("Save draft", () => {
          remember();
          delete draft.upload;
          s.drafts[draftKey] = draft;
          c.save();
          c.notify("Draft saved.");
        }),
      );
      if (paused)
        host.append(
          note(
            "Gift posting paused for this demo profile. You can save this draft and request review.",
          ),
        );
    }
    function showPreview() {
      const rec = { ...draft };
      delete rec.upload;
      if (event) {
        Object.assign(rec, {
          event: event.id, eventTitle: event.title, eventStart: event.start.toISOString(), context: event.title,
        });
      }
      const pic = photoNode(rec.photo, rec.title);
      const preview = article(
        pic,
        title(rec.title),
        note(
          [rec.kind, rec.area, rec.price, rec.pay].filter(Boolean).join(" · "),
        ),
        note(rec.description),
      );
      host.replaceChildren(
        tag("Public preview"),
        photoCard(preview, { ...rec, flow }),
      );
      if (paused) {
        host.append(
          note("Posting is paused."),
          btn("Save and request review", () => {
            s.drafts[draftKey] = rec;
            s.applications[keyFor("gift-review", user)] = {
              status: "Pending review",
            };
            write(c, "Review requested.");
          }),
        );
      } else
        host.append(
          btn(
            existing ? "Save changes" : "Publish post",
            () => {
              if (eventId && !existing && !window.EventzTickets?.postingTimeLeft(event)) {
                host.replaceChildren(title("Posting closed"), note("You have 7 days after the event ends to post."), btn("Back", c.back));
                return;
              }
              const post = existing || {
                id: uid(),
                flow,
                owner: user,
                status: "Available",
                created: date(),
              };
              Object.assign(post, rec);
              if (!existing) s.posts.unshift(post);
              delete s.drafts[draftKey];
              c.save();
              same(c, { id: post.id, ...(eventId ? { eventsOnly: "1", eventId } : {}) });
            },
            true,
          ),
        );
      host.append(btn("Edit preview", render));
    }
    render();
  }
  function boardDetail(c, p) {
    const { s, user, host } = c,
      own = p.owner === user,
      open = !closed(p),
      cfg = boards[p.flow] || { name: "Boardz" };
    const saved = (s.bookmarks[user] ||= []);
    add(
      host,
      tag(cfg.name + " · " + statusOf(p)),
      photoNode(p.photo, p.title),
      title(p.title),
      note([p.kind, p.area, p.context].filter(Boolean).join(" · ")),
      p.description !== p.title && p.description && note(p.description),
      note(
        [
          p.price != null && p.price !== ""
            ? (p.flow === "G19" ? "$" : "") + p.price
            : "",
          p.condition,
          p.pay,
          p.role,
          p.schedule,
          p.household,
          p.tags,
        ]
          .filter(Boolean)
          .join(" · "),
      ),
      p.expires && note("Through " + p.expires),
      row(
        btn(saved.includes(p.id) ? "Unsave" : "Save post", () => {
          if (!requireMember(c)) return;
          toggle(saved, p.id);
          write(c);
        }),
        btn("Back to " + cfg.name, () => c.go(p.flow,
          p.flow === "G17" && p.event ? { eventsOnly: "1", eventId: p.event } : {})),
      ),
    );
    photoPresenter(p.flow)?.detail(host, p);
    if (p.flow === "G16") {
      add(
        host,
        note("From the " + p.sourceWorld + " board."),
        btn("Return to board", () => {
          c.close();
          window.__setWorld?.(p.sourceWorld, true);
          document
            .querySelector('[data-open-board="' + p.sourceWorld + '"]')
            ?.click();
        }),
      );
      return;
    }
    if (p.event)
      host.append(btn("Linked event", () => p.flow === "G17"
        ? same(c, { eventsOnly: "1", eventId: p.event })
        : c.go("G07", { event: p.event })));
    if (s.reports[keyFor(p.id, user)])
      host.append(tag("Report · " + s.reports[keyFor(p.id, user)].status));
    if (!own && c.role !== "visitor")
      host.append(btn("Report", () => report(c, p)));
    if (own)
      add(
        host,
        row(
          btn("Edit post", () => same(c, { id: p.id, view: "edit" })),
          btn("Renew for 30 days", () => {
            p.expires = date(30);
            p.status = "Available";
            write(c, "Listing renewed.");
          }),
          open &&
            btn(p.flow === "G20" ? "Withdraw post" : "Close post", () =>
              preview(
                host,
                "Close listing",
                [p.title],
                () => {
                  p.status = p.flow === "G20" ? "Withdrawn" : "Closed";
                  write(c, "Listing closed.");
                },
                c.refresh,
              ),
            ),
        ),
      );
    if (!open) {
      host.append(note("This listing is read-only."));
      return;
    }
    const offers = (s.offers[p.id] ||= []);
    if (p.flow === "G17") {
      if (!own)
        add(
          host,
          btn(
            "That was me",
            () => {
              if (!requireMember(c)) return;
              thread(
                c,
                "mizzed:" + p.id + ":" + user,
                "Mizzed · " + p.area,
                [p.owner, user],
                true,
              );
            },
            true,
          ),
        );
      return;
    }
    if (p.flow === "G21" && p.kind === "Managed") {
      if (own) {
        add(host, title("Applications"));
        const apps = Object.values(s.applications).filter(
          (a) => a.post === p.id,
        );
        if (!apps.length) host.append(note("No applications yet."));
        apps.forEach((a) => {
          const card = article(
            tag(a.status),
            title(who(a.by)),
            note(a.details),
          );
          host.append(card);
          if (["Pending", "Review requested"].includes(a.status))
            add(
              card,
              btn("Approve", () => {
                a.status = "Approved";
                write(c);
              }),
              form([field("Shareable reason", "reason")], "Decline", (v) => {
                a.status = "Declined";
                a.reason = v.reason;
                write(c);
              }),
            );
        });
      } else {
        const k = keyFor(p.id, user),
          app = s.applications[k];
        if (app)
          add(
            host,
            tag(app.status),
            app.reason && note(app.reason),
            app.status === "Declined" &&
              btn("Request review", () => {
                app.status = "Review requested";
                write(c);
              }),
          );
        else
          host.append(
            form(
              [
                field(
                  "Introduce yourself to the manager",
                  "details",
                  "textarea",
                ),
              ],
              "Apply privately",
              (v) => {
                if (!requireMember(c)) return;
                s.applications[k] = {
                  post: p.id,
                  by: user,
                  details: v.details,
                  status: "Pending",
                  date: date(),
                };
                write(c);
              },
            ),
          );
      }
      return;
    }
    if (p.flow === "G21") {
      add(
        host,
        btn("Household requests", () => c.go("G22", { listing: p.id })),
      );
    }
    if (p.flow === "G20" || p.flow === "G21") {
      p.contacts ||= [];
      if (!own)
        add(
          host,
          btn(
            "Contact through Inbox",
            () => {
              if (!requireMember(c)) return;
              if (!p.contacts.includes(user)) p.contacts.push(user);
              c.save();
              thread(c, "post:" + p.id + ":" + user, p.title, [user, p.owner]);
            },
            true,
          ),
        );
      if (p.flow === "G20" && p.kind === "Hiring") {
        if (own)
          for (const u of p.contacts) {
            add(
              host,
              article(
                title(who(u)),
                btn("Conversation", () =>
                  thread(c, "post:" + p.id + ":" + u, p.title, [u, p.owner]),
                ),
                !p.assigned &&
                  btn("Offer assignment", () => {
                    p.offered = u;
                    write(c, "Assignment offered.");
                  }),
              ),
            );
          }
        if (p.offered === user && !p.assigned)
          add(
            host,
            row(
              btn("Accept assignment", () => {
                p.assigned = user;
                write(c, "Assignment accepted.");
              }),
              btn("Decline assignment", () => {
                delete p.offered;
                write(c);
              }),
            ),
          );
        if (p.assigned && (own || p.assigned === user))
          host.append(tag("Assigned · " + who(p.assigned)));
      }
      return;
    }
    if (p.flow === "G18" && p.kind === "Giving") {
      const queue = window.GiftRequests;
      const list = queue.read(p.id);
      const index = list.indexOf(user);
      host.append(note(list.length + " of 3 requests · " + Math.max(0, list.length - 1) + " of 2 waiting-list spots taken"));
      // Pickup details belong to the first requester and the giver.
      const first = list[0];
      if (first && (own || first === user)) {
        const entry = offers.find((o) => o.by === first);
        for (const [sender, spot] of Object.entries(entry?.pickup || {}))
          host.append(note("Pickup shared by " + who(sender) + " · " + spot));
        host.append(form([field("Optional private pickup location", "location", "text", null, entry?.pickup?.[user] || "")],
          "Share with other participant", (v) => {
            if (queue.read(p.id)[0] !== first) { c.refresh(); return; }
            const record = entry || { by: first, status: "Requested" };
            if (!entry) offers.push(record);
            (record.pickup ||= {})[user] = v.location;
            write(c);
          }));
      }
      if (own) {
        list.forEach((person, i) => {
          host.append(article(tag(queue.position(i)), title(who(person)),
            btn("Private conversation", () => thread(c, "offer:" + p.id + ":" + person, p.title, [p.owner, person]))));
        });
        if (list.length) host.append(btn("Mark given", async () => {
          p.status = "Given";
          c.save();
          await queue.change(p.id, null, "clear");
          write(c, "Marked given.");
        }));
      } else if (index >= 0) {
        add(host, tag(queue.position(index)), btn("Withdraw request", async () => {
          const entry = offers.find((o) => o.by === user);
          if (entry) { entry.status = "Withdrawn"; delete entry.pickup; c.save(); }
          await queue.change(p.id, user, "withdraw");
          c.refresh();
        }), btn("Private conversation", () => thread(c, "offer:" + p.id + ":" + user, p.title, [user, p.owner])));
      } else if (list.length < queue.limit) {
        host.append(btn(list.length ? "Join waiting list" : "Request item", async () => {
          if (!requireMember(c)) return;
          await queue.change(p.id, user, "request");
          c.refresh();
        }, true));
      } else host.append(note("Request list full"));
      return;
    }
    const isGift = p.flow === "G18",
      mine = offers.find((o) => o.by === user);
    if (!own && !mine && p.status === "Available") {
      const label = isGift
        ? p.kind === "Giving"
          ? "Express interest"
          : "Offer to help"
        : "Make offer";
      host.append(
        form(
          [
            field(
              isGift ? "Private note" : "Offer amount ($)",
              "offer",
              isGift ? "text" : "number",
              null,
              !isGift ? c.params.offer : "",
            ),
          ],
          label,
          (v) => {
            if (!requireMember(c)) return;
            offers.push({
              by: user,
              offer: v.offer,
              status: "Pending",
              expires: date(5),
            });
            c.save();
            thread(c, "offer:" + p.id + ":" + user, p.title, [user, p.owner]);
          },
        ),
      );
    }
    function offerState(o) {
      return o.status === "Pending" && o.expires < date()
        ? "Expired"
        : o.status;
    }
    for (const o of offers.filter((o) => own || o.by === user)) {
      const state = offerState(o),
        card = article(
          tag(state),
          title(own ? who(o.by) : "Your " + (isGift ? "interest" : "offer")),
          note(isGift ? o.offer : "$" + o.offer),
          btn("Private conversation", () =>
            thread(c, "offer:" + p.id + ":" + o.by, p.title, [p.owner, o.by]),
          ),
        );
      host.append(card);
      const choose = () => {
        o.status = "Accepted";
        p.status = "Reserved";
        for (const other of offers)
          if (other !== o && other.status === "Pending")
            other.status = "Declined";
        write(c, "Selection saved.");
      };
      if (own && state === "Pending" && p.status === "Available")
        add(
          card,
          row(
            btn(
              isGift ? "Choose recipient" : "Accept offer",
              () =>
                preview(
                  host,
                  "Confirm selection",
                  [p.title, who(o.by), o.offer],
                  choose,
                  c.refresh,
                ),
              true,
            ),
            btn("Decline", () => {
              o.status = "Declined";
              write(c);
            }),
          ),
        );
      if (state === "Accepted") {
        o.pickup ||= {};
        for (const [sender, spot] of Object.entries(o.pickup))
          card.append(note("Pickup shared by " + who(sender) + " · " + spot));
        card.append(
          form(
            [
              field(
                "Optional private pickup location",
                "location",
                "text",
                null,
                o.pickup[user] || "",
              ),
            ],
            "Share with other participant",
            (v) => {
              o.pickup[user] = v.location;
              write(c);
            },
          ),
        );
        if (own)
          add(
            card,
            btn(isGift ? "Mark given" : "Mark sold", () => {
              p.status = isGift ? "Given" : "Sold";
              write(c);
            }),
            btn("Reopen listing", () => {
              p.status = "Available";
              o.status = "Withdrawn";
              delete o.pickup;
              write(c);
            }),
          );
      }
    }
  }
  function eventConnections(c) {
    const { host, s, params } = c;
    const calendar = window.EventzTickets;
    const posts = s.posts.filter(p => p.flow === "G17" && p.event
      && (!params.eventId || p.event === params.eventId) && statusOf(p) === "Available");
    const event = params.eventId && calendar?.pastEvent(params.eventId);
    const format = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" });
    if (params.eventId) {
      add(host,
        title(event?.title || posts[0]?.eventTitle || "Event connections"),
        event && note([format.format(event.start), event.venue].join(" · ")),
        event && note("Posting window · " + calendar.postingLabel(event)),
        event && calendar.postingTimeLeft(event) > 0 && btn("Post a Mizzed connection", () => {
          if (!requireMember(c)) return;
          same(c, { ...params, view: "compose" });
        }, true),
        btn("All event connections", () => same(c, { eventsOnly: "1" })),
      );
    } else {
      add(host, title("Mizzed by event"));
    }
    if (!posts.length) {
      host.append(note("No event connections posted yet."));
      return;
    }
    const groups = new Map();
    for (const post of posts) {
      if (!groups.has(post.event)) groups.set(post.event, []);
      groups.get(post.event).push(post);
    }
    const dateFor = post => Date.parse(post.eventStart) || 0;
    const sorted = [...groups.values()].sort((a, b) => dateFor(b[0]) - dateFor(a[0]));
    for (const group of sorted) {
      const first = group[0];
      if (!params.eventId) {
        const label = [first.eventTitle, dateFor(first) && format.format(dateFor(first))].filter(Boolean).join(" · ");
        host.append(btn(label, () => same(c, { eventsOnly: "1", eventId: first.event })));
      }
      for (const post of group) {
        host.append(listRow(post.title, post.description,
          () => same(c, { ...params, id:post.id }), "Read connection"));
      }
    }
  }

  function boardsScreen(c, src) {
    seedPosts(c, src);
    const { s, user, role, host, params, cmId: flow } = c,
      cfg = boards[flow];
    if (params.view === "compose") return composer(c, flow);
    if (params.id) {
      const post = s.posts.find(
        (p) =>
          p.flow === flow &&
          (p.id === String(params.id) ||
            p.id ===
              ({ G17: "mizzed-", G19: "sell-", G20: "gig-", G21: "housing-" }[
                flow
              ] || "") +
                params.id),
      );
      if (!post) return unavailable(c, "Post");
      return params.view === "edit"
        ? composer(c, flow, post)
        : boardDetail(c, post);
    }
    if (flow === "G17" && params.eventsOnly) return eventConnections(c);
    const toolbar = row(
      btn(
        flow === "G19" ? "Sell yours" : "New post",
        () => same(c, { view: "compose" }),
        true,
      ),
      btn("My Boardz", () => c.go("G16", { flow })),
    );
    if (flow === "G21" && role === "propmanager")
      toolbar.append(
        btn(params.view === "manage" ? "All housing" : "Manage listings", () =>
          same(c, params.view === "manage" ? {} : { view: "manage" }),
        ),
      );
    if (flow === "G20")
      toolbar.append(
        btn(
          params.view === "assignments" ? "Browse gigs" : "My assignments",
          () =>
            same(
              c,
              params.view === "assignments" ? {} : { view: "assignments" },
            ),
        ),
      );
    if (flow === "G18" && c.role === "owner")
      toolbar.append(
        btn("Posting permissions", () => {
          host.replaceChildren(
            title("Giftz posting permissions"),
            ...["user", "promoter", "talent"].map((u) =>
              btn((s.pauses[u] ? "Resume " : "Pause ") + who(u), () => {
                s.pauses[u] = !s.pauses[u];
                write(c, "Posting permission updated.");
              }),
            ),
          );
        }),
      );
    let records = s.posts.filter((p) => p.flow === flow);
    if (params.view === "manage")
      records = records.filter(
        (p) =>
          role === "propmanager" && p.owner === user && p.kind === "Managed",
      );
    if (params.view === "assignments")
      records = records.filter(
        (p) => p.assigned === user || p.offered === user,
      );
    const filters = [
      {
        key: "kind",
        label: "All types",
        values: cfg.kinds,
        match: (p, v) => p.kind === v,
      },
    ];
    if (flow === "G19")
      filters.push(
        {
          key: "condition",
          label: "All conditions",
          values: unique(records.map((p) => p.condition)),
          match: (p, v) => p.condition === v,
        },
        {
          key: "price",
          label: "All prices",
          values: ["Under $50", "$50 and up"],
          match: (p, v) =>
            v === "Under $50" ? Number(p.price) < 50 : Number(p.price) >= 50,
        },
      );
    if (flow === "G20")
      filters.push(
        {
          key: "role",
          label: "All roles",
          values: unique(records.map((p) => p.role)),
          match: (p, v) => p.role === v,
        },
        {
          key: "pay",
          label: "All compensation",
          values: unique(records.map((p) => p.pay)),
          match: (p, v) => p.pay === v,
        },
        {
          key: "time",
          label: "All dates",
          values: unique(records.map((p) => p.schedule)),
          match: (p, v) => p.schedule === v,
        },
      );
    listWithFilters(
      c,
      records,
      filters,
      (p, filters) =>
        photoCard(
          listRow(
            p.title,
            [p.kind, p.area, statusOf(p)].filter(Boolean).join(" · "),
            () => same(c, { id: p.id, filters }),
          ),
          p,
        ),
      toolbar,
    );
  }
  for (const [id, conf] of Object.entries(boards))
    screen(id, conf.name, boardFiles, boardsScreen);
  screen("G16", "My Boardz", boardFiles, (c, src) => {
    if (c.params.id) {
      seedPosts(c, src);
      const post = c.s.posts.find(
        (p) => p.id === String(c.params.id) && p.flow === "G16",
      );
      return post ? boardDetail(c, post) : unavailable(c, "Board post");
    }
    if (c.role === "visitor") {
      add(
        c.host,
        note("Sign in to see your saved and authored posts."),
        btn("Sign in", () => requireMember(c)),
      );
      return;
    }
    seedPosts(c, src);
    const saved = c.s.bookmarks[c.user] || [],
      tab = c.params.view || c.params.tab || "Saved",
      flow = c.params.flow;
    add(
      c.host,
      row(
        ...["Saved", "My posts", "Archive"].map((view) =>
          btn(view, () => same(c, { flow, view }), tab === view),
        ),
      ),
      selector(
        flow ? boards[flow]?.name || "All categories" : "All categories",
        ["All categories", ...Object.values(boards).map((b) => b.name)],
        (v) =>
          same(c, {
            view: tab,
            flow: Object.keys(boards).find((f) => boards[f].name === v),
          }),
        "Category",
      ),
    );
    const records = c.s.posts.filter(
      (p) =>
        (!flow || p.flow === flow) &&
        (tab === "Saved"
          ? saved.includes(p.id) && !closed(p)
          : tab === "My posts"
            ? p.owner === c.user && !closed(p)
            : (p.owner === c.user || saved.includes(p.id)) && closed(p)),
    );
    if (!records.length) c.host.append(note("No posts here yet."));
    for (const p of records)
      c.host.append(
        photoCard(
          listRow(
            p.title,
            (boards[p.flow]?.name || "Boardz") + " · " + statusOf(p),
            () => c.go(p.flow, { id: p.id }),
          ),
          p,
        ),
      );
  });
  function homeState(s, id) {
    return (s.households[id] ||= {
      name: "Juniper household",
      lead: "promoter",
      members: ["promoter"],
      shortlist: [],
      dates: [],
      status: "Forming",
      requests: {},
      asks: [],
    });
  }
  function homeWorkspace(c) {
    const { s, host, user, params } = c,
      id = params.home || "juniper";
    if (id !== "juniper" && !Object.hasOwn(s.households, id))
      return unavailable(c, "Household");
    const g = homeState(s, id),
      lead = g.lead === user,
      member = g.members.includes(user);
    add(
      host,
      tag(g.status),
      title(g.name),
      note("Shared publicly · approximate area and household size only"),
      note(
        g.members.length +
          " household member" +
          (g.members.length === 1 ? "" : "s"),
      ),
    );
    const homes = Object.entries(s.households).filter(
      ([k, v]) => k !== id && v.members.includes(user),
    );
    homes.forEach(([k, v]) =>
      host.append(btn(v.name, () => same(c, { home: k }))),
    );
    if (c.role === "visitor") {
      host.append(btn("Sign in to request membership", () => requireMember(c)));
      return;
    }
    if (!member) {
      const req = g.requests[user];
      if (req)
        add(
          host,
          tag(
            req.status === "Pending" && req.expires < date()
              ? "Expired"
              : req.status,
          ),
          note("Requested " + req.date),
          req.expires && note("Valid through " + req.expires),
        );
      if (
        (!req || req.status === "Declined" || req.expires < date()) &&
        g.status !== "Full"
      )
        host.append(
          btn(
            "Request membership",
            () => {
              g.requests[user] = {
                status: "Pending",
                date: date(),
                expires: date(7),
              };
              write(c, "Request sent.");
            },
            true,
          ),
        );
      if (req)
        add(
          host,
          btn("Request messages", () =>
            thread(
              c,
              "house-request:" + id + ":" + user,
              g.name + " · request",
              [g.lead, user],
            ),
          ),
        );
    }
    add(
      host,
      btn("Start a household", () => {
        host.replaceChildren(
          title("Start a household"),
          form([field("Household name", "name")], "Create household", (v) => {
            const h = uid();
            s.households[h] = {
              ...homeState(s, h),
              name: v.name,
              members: [user],
              lead: user,
            };
            c.save();
            same(c, { home: h });
          }),
        );
      }),
    );
    if (lead) {
      add(host, title("Requests and waitlist"));
      for (const [by, r] of Object.entries(g.requests)) {
        const pending = r.status === "Pending" && r.expires >= date(),
          status =
            r.expires < date() && r.status === "Pending" ? "Expired" : r.status;
        const card = article(
          title(who(by)),
          tag(status),
          note(r.date + " · valid through " + r.expires),
          btn("Messages", () =>
            thread(c, "house-request:" + id + ":" + by, g.name + " · request", [
              user,
              by,
            ]),
          ),
        );
        if (pending || status === "Waitlisted")
          add(
            card,
            row(
              g.status !== "Full" &&
                btn("Accept", () => {
                  r.status = "Accepted";
                  if (!g.members.includes(by)) g.members.push(by);
                  write(c);
                }),
              pending &&
                btn("Waitlist", () => {
                  r.status = "Waitlisted";
                  write(c);
                }),
              btn("Decline", () => {
                r.status = "Declined";
                write(c);
              }),
            ),
          );
        host.append(card);
      }
      add(
        host,
        form(
          [field("Shortlist a listing", "listing")],
          "Add to shortlist",
          (v) => {
            g.shortlist.push(v.listing);
            write(c);
          },
        ),
        form([field("Viewing date", "date", "date")], "Add viewing", (v) => {
          g.dates.push(v.date);
          write(c);
        }),
        row(
          btn(g.status === "Full" ? "Reopen household" : "Mark full", () => {
            g.status = g.status === "Full" ? "Forming" : "Full";
            write(c);
          }),
          g.status !== "Household" &&
            btn("Convert to household", () =>
              preview(
                host,
                "Convert this group",
                [g.name, g.members.length + " members"],
                () => {
                  g.status = "Household";
                  write(c);
                },
                c.refresh,
              ),
            ),
        ),
      );
    }
    if (member)
      add(
        host,
        title("Members"),
        note(g.members.map(who).join(" · ")),
        title("Shortlist"),
        note(g.shortlist.join(" · ") || "No listings shortlisted."),
        title("Viewing dates"),
        note(g.dates.join(" · ") || "No dates yet."),
      );
    const ownAsks = g.asks.filter((a) => a.people.includes(user));
    add(
      host,
      title("Combined asks"),
      note(
        "Each participant reviews the same public listing and chooses whether to share their profile name and budget.",
      ),
    );
    const counterpart = lead ? (user === "user" ? "promoter" : "user") : g.lead;
    add(
      host,
      form(
        [
          field(
            "Listing or match",
            "listing",
            "text",
            null,
            params.listing || "",
          ),
          field("Monthly budget to share", "budget"),
        ],
        "Review combined ask",
        (v) => {
          preview(
            host,
            "Review combined ask",
            [
              v.listing,
              "Participants · " + [user, counterpart].map(who).join(" & "),
              "Shared budget · " + v.budget,
            ],
            () => {
              g.asks.push({
                ...v,
                id: uid(),
                people: [user, counterpart],
                consents: { [user]: true },
                status: "Awaiting consent",
                date: date(),
              });
              write(c, "Your consent recorded.");
            },
            c.refresh,
          );
        },
      ),
    );
    for (const a of ownAsks) {
      const card = article(
        tag(a.status),
        title(a.listing),
        note(a.people.map(who).join(" & ") + " · " + a.budget),
        note(a.date),
      );
      host.append(card);
      if (a.status === "Awaiting consent" && !a.consents[user])
        add(
          card,
          row(
            btn("Accept combined ask", () => {
              a.consents[user] = true;
              a.status = "Shared";
              write(c);
            }),
            btn("Decline", () => {
              a.status = "Declined";
              write(c);
            }),
          ),
        );
      if (a.status !== "Withdrawn" && a.consents[user])
        card.append(
          btn("Withdraw consent", () => {
            a.status = "Withdrawn";
            a.consents[user] = false;
            write(c);
          }),
        );
      card.append(
        btn("Ask messages", () =>
          thread(c, "house-ask:" + a.id, g.name + " · combined ask", a.people),
        ),
      );
    }
  }
  screen("G22", "Household requests", [], homeWorkspace);
  const aliases = {
    rooster: "rooster-rock",
    sauvie: "sauvie-island",
    silverfalls: "silver-falls",
    "silver-falls-state-park": "silver-falls",
    trillium: "trillium-lake",
    timberline: "timberline-trail",
  };
  function includeRoomSpots(spots) {
    for (const [id, name, kind] of [
      ["trillium-lake", "Trillium Lake", "Paddling"],
      ["timberline-trail", "Timberline Trail", "Hiking"],
    ]) {
      if (!spots[id])
        spots[id] = {
          id,
          name,
          kind,
          kindLabel: kind,
          region: "Mt. Hood National Forest",
          sourceName: "Mt. Hood National Forest",
          officialUrl: "https://www.fs.usda.gov/r06/mthood",
          note: "Check access, road conditions and advisories before departure.",
        };
    }
    return spots;
  }
  function idOf(id, spots) {
    if (Object.hasOwn(spots, id)) return id;
    if (Object.hasOwn(aliases, id) && Object.hasOwn(spots, aliases[id]))
      return aliases[id];
    return Object.keys(spots).find(
      (k) => normalized(spots[k].name) === normalized(id),
    );
  }
  function spotImage(d) {
    const short = Object.keys(aliases).find((k) => aliases[k] === d.id);
    const photoName = String(d.photo || "")
      .split("/")
      .pop();
    const image =
      window.DemoOutingArt?.(short) ||
      (photoName === d.id + "-640.webp"
        ? "../outzide-art/catalog/" + photoName
        : "");
    if (!image) return null;
    const img = el("img", null, "cm-photo");
    img.src = image;
    img.alt = d.photoAlt || d.name;
    img.loading = "lazy";
    img.onerror = () => img.remove();
    return img;
  }
  function spotStatus(d) {
    const facts = (d.facts || []).filter((f) => f.value);
    return article(
      title("Conditions and access"),
      note(
        "Catalogue snapshot · check current conditions with the official source.",
      ),
      ...facts.map((f) =>
        note(
          [f.label, f.value, f.source, f.asOf?.slice(0, 10)]
            .filter(Boolean)
            .join(" · "),
        ),
      ),
      !facts.length && note("Current readings unavailable."),
      note(d.conditions?.access || d.note || "Access information unavailable."),
      d.officialUrl && link(d.sourceName || "Official source", d.officialUrl),
    );
  }
  screen("G23", "Outdoor destinations", ["spots"], (c, { spots }) => {
    const { host, params } = c;
    if (params.id) {
      const d = spots[idOf(params.id, spots)];
      if (!d) return unavailable(c, "Destination");
      add(
        host,
        spotImage(d),
        tag(d.kindLabel),
        title(d.name),
        note(d.region),
        spotStatus(d),
        title("Plan your trip"),
        note(d.note || d.hook),
        note(
          [d.goTime, d.driveMin ? d.driveMin + " min drive" : ""]
            .filter(Boolean)
            .join(" · "),
        ),
        !d.directionsDisabled &&
          Number.isFinite(d.lat) &&
          Number.isFinite(d.lng) &&
          link(
            "Directions",
            "https://www.google.com/maps/dir/?api=1&destination=" +
              [d.lat, d.lng].join(","),
          ),
        btn("Plan a visit", () => c.go("G24", { id: d.id }), true),
        ["rooster-rock", "sauvie-island"].includes(d.id) &&
          btn("At the beach", () => c.go("G25", { id: d.id })),
      );
      return;
    }
    const records = Object.values(spots),
      filters = [
        {
          key: "activity",
          label: "All activities",
          values: unique(records.map((d) => d.kind)),
          match: (d, v) => v === d.kind,
        },
        {
          key: "area",
          label: "All areas",
          values: unique(records.map((d) => d.region)),
          match: (d, v) => v === d.region,
        },
      ];
    listWithFilters(c, records, filters, (d, filters) =>
      listRow(d.name, d.region, () => {
        if (Number.isFinite(d.lng) && Number.isFinite(d.lat))
          window.__liveMap?.easeTo?.({ center: [d.lng, d.lat], duration: 0 });
        same(c, { id: d.id, filters });
      }),
    );
  });
  function visit(s, id) {
    return (s.visits[id] ||= { followers: [], checkins: {}, posts: [] });
  }
  function beach(s, id, day) {
    return (s.beaches[id + "|" + day] ||= {
      planned: [],
      here: [],
      rides:
        day === date()
          ? [
              {
                id: id + "-" + day + "-out",
                owner: "talent",
                direction: "Going there",
                area: "NE Portland",
                time: "13:15",
                seats: "2",
              },
              {
                id: id + "-" + day + "-return",
                owner: "promoter",
                direction: "Coming back",
                area: "Inner SE Portland",
                time: "17:00",
                seats: "1",
              },
            ]
          : [],
    });
  }
  function allowed(key, user, data) {
    const s = data?.community;
    if (typeof key !== "string") return false;
    if (key.startsWith("mizzed:")) {
      const post = s?.posts?.find((p) => p.id === key.split(":")[1]);
      return !!post && !closed(post);
    }
    if (key.startsWith("scene-chat:")) {
      const g = s?.scenes?.[key.slice(11)];
      return !!g && isJoined(g, user);
    }
    if (key.startsWith("destination-chat:"))
      return s?.visits?.[key.slice(17)]?.checkins?.[user]?.date === date();
    if (key.startsWith("beach-chat:")) {
      const [id, day] = key.slice(11).split("|");
      return (
        day === date() && !!s?.beaches?.[id + "|" + day]?.here?.includes(user)
      );
    }
    return true;
  }
  window.DemoCommunity = { threadAllowed: allowed };
  screen("G24", "Plan a visit", ["spots"], (c, { spots }) => {
    const { s, host, user } = c;
    for (const [native, full] of Object.entries(aliases)) {
      const record = spots[full];
      if (
        record &&
        window.SPOTS &&
        !Object.hasOwn(window.SPOTS, native) &&
        !native.includes("-")
      )
        window.SPOTS[native] = {
          name: record.name,
          meta: record.region,
          desc: record.note || "",
        };
    }
    if (c.params.view === "choose-host") {
      add(host, title("Choose an outing destination"));
      for (const [native, full] of Object.entries(aliases))
        if (!native.includes("-") && spots[full])
          host.append(
            btn(spots[full].name, () =>
              c.go("G24", { id: full, view: "host" }),
            ),
          );
      return;
    }
    const id = idOf(c.params.id || "rooster-rock", spots),
      d = spots[id];
    if (!d) return unavailable(c, "Destination");
    const g = visit(s, id),
      checked = g.checkins[user]?.date === date(),
      follows = g.followers.includes(user),
      short = Object.keys(aliases).find((k) => aliases[k] === id);
    if (
      c.params.view === "host" &&
      short &&
      Object.hasOwn(window.SPOTS || {}, short)
    ) {
      add(
        host,
        title(d.name),
        note(
          "Create a public outing on Eventz and the Flyer Wall, or a private plan.",
        ),
        btn(
          "Continue to outing form",
          () => {
            if (!requireMember(c)) return;
            c.close();
            window.openForm?.("hostOuting", { spot: short });
          },
          true,
        ),
      );
      return;
    }
    add(
      host,
      tag("Outzide"),
      title(d.name),
      note(d.region),
      btn(follows ? "Unfollow place" : "Follow place", () => {
        if (!requireMember(c)) return;
        toggle(g.followers, user);
        write(c);
      }),
    );
    if (!checked)
      host.append(
        btn(
          "Check in",
          () => {
            if (!requireMember(c)) return;
            host.replaceChildren(
              title("Check in at " + d.name),
              note(
                "Demo check-in opens today’s location chat and allows posting on this destination wall.",
              ),
              form(
                [
                  field("Show this check-in to", "audience", "text", [
                    "Only me",
                    "Checked-in members",
                  ]),
                ],
                "Confirm check-in",
                (v) => {
                  g.checkins[user] = { date: date(), audience: v.audience };
                  write(c, "Checked in for today.");
                },
              ),
              btn("Cancel", c.refresh),
            );
          },
          true,
        ),
      );
    else
      add(
        host,
        tag("Checked in · " + g.checkins[user].audience),
        btn("Open location chat", () =>
          thread(
            c,
            "destination-chat:" + id,
            d.name + " · location chat",
            Object.keys(g.checkins).filter(
              (u) => g.checkins[u].date === date(),
            ),
          ),
        ),
        btn("End check-in", () => {
          delete g.checkins[user];
          write(c);
        }),
      );
    if (checked) {
      const visible = Object.entries(g.checkins).filter(
        ([, v]) => v.date === date() && v.audience === "Checked-in members",
      );
      if (visible.length)
        host.append(
          note("Visible here · " + visible.map(([u]) => who(u)).join(", ")),
        );
    }
    add(host, title("Destination wall"));
    if (checked)
      host.append(
        form(
          [
            field("Write a wall post", "body", "textarea"),
            field("Your rating", "rating", "text", [
              "No rating",
              "1",
              "2",
              "3",
              "4",
              "5",
            ]),
          ],
          "Post to wall",
          (v) => {
            g.posts.unshift({
              ...v,
              id: uid(),
              by: user,
              when: date(),
              comments: [],
            });
            write(c);
          },
        ),
      );
    if (!g.posts.length)
      host.append(note("No wall posts yet. Check in to share a visit."));
    for (const po of g.posts) {
      const card = article(
        title(po.body),
        note(
          [who(po.by), po.when, po.rating !== "No rating" && po.rating + "/5"]
            .filter(Boolean)
            .join(" · "),
        ),
        ...po.comments.map((m) => note(who(m.by) + " · " + m.text)),
      );
      host.append(card);
      if (checked)
        card.append(
          form([field("Comment", "text")], "Reply", (v) => {
            po.comments.push({ ...v, by: user });
            write(c);
          }),
        );
      if (c.role !== "visitor")
        card.append(
          btn(s.reports[keyFor(po.id, user)] ? "Reported" : "Report", () => {
            s.reports[keyFor(po.id, user)] = {
              status: "In review",
              date: date(),
            };
            write(c);
          }),
        );
    }
    add(host, title("Public outings"));
    const outings = (window.DemoOutings?.all() || []).filter(
      (o) => o.spot === short || o.spot === id,
    );
    if (!outings.length) host.append(note("No public outings here yet."));
    for (const o of outings)
      host.append(
        listRow(
          o.title,
          [o.date, o.time, o.status].filter(Boolean).join(" · "),
          () => {
            c.close();
            window.openDemoOuting?.(o.id);
          },
        ),
      );
    if (short && Object.hasOwn(window.SPOTS || {}, short))
      host.append(
        btn("Host an outing here", () => {
          if (!requireMember(c)) return;
          c.close();
          window.openForm?.("hostOuting", { spot: short });
        }),
      );
    if (["rooster-rock", "sauvie-island"].includes(id))
      host.append(btn("At the beach", () => c.go("G25", { id })));
  });
  screen("G25", "At the beach", ["spots"], (c, { spots }) => {
    const { host, params, s, user } = c,
      id = idOf(params.id || "rooster-rock", spots),
      d = spots[id];
    if (!d || !["rooster-rock", "sauvie-island"].includes(id))
      return unavailable(c, "Beach day");
    const day = /^\d{4}-\d\d-\d\d$/.test(params.day) ? params.day : date(),
      g = beach(s, id, day),
      past = day < date(),
      here = g.here.includes(user),
      selected = params.tab || "Beach";
    add(
      host,
      title(d.name),
      selector(
        d.name,
        ["Rooster Rock", "Sauvie Island"],
        (v) =>
          same(c, {
            id: v === "Rooster Rock" ? "rooster-rock" : "sauvie-island",
            day,
            tab: selected,
          }),
        "Beach",
      ),
    );
    const pick = field("Beach day", "day", "date", null, day);
    pick.querySelector("input").onchange = (e) => {
      if (e.target.value) same(c, { id, day: e.target.value, tab: selected });
    };
    add(
      host,
      pick,
      row(
        ...["Beach", "Day chat", "Carpools"].map((tab) =>
          btn(tab, () => same(c, { id, day, tab }), tab === selected),
        ),
      ),
      past && tag("Past day · closed"),
    );
    if (selected === "Beach") {
      add(
        host,
        spotStatus(d),
        note(
          [d.goTime, d.driveMin ? d.driveMin + " min drive" : ""]
            .filter(Boolean)
            .join(" · "),
        ),
        g.planned.includes(user) && tag("Planned"),
      );
      if (!past && !here)
        add(
          host,
          btn(g.planned.includes(user) ? "Cancel plan" : "Plan to go", () => {
            if (!requireMember(c)) return;
            toggle(g.planned, user);
            write(c);
          }),
          day === date() &&
            btn("Verify demo check-in", () => {
              if (!requireMember(c)) return;
              preview(
                host,
                "Confirm demo arrival",
                [
                  d.name,
                  day,
                  "Your selected demo identity can enter the beach day chat.",
                ],
                () => {
                  if (!g.here.includes(user)) g.here.push(user);
                  write(c, "Demo arrival verified.");
                },
                c.refresh,
              );
            }),
        );
      if (here && !past)
        add(
          host,
          tag("Here · demo verified"),
          btn("Check out", () => {
            toggle(g.here, user);
            write(c);
          }),
        );
    } else if (selected === "Day chat") {
      if (day === date() && here)
        add(
          host,
          btn(
            "Enter day chat",
            () =>
              thread(
                c,
                "beach-chat:" + id + "|" + day,
                d.name + " · " + day,
                g.here,
              ),
            true,
          ),
        );
      else
        host.append(
          note(
            past
              ? "Chat closed for this date."
              : "Verify your demo arrival on the beach day to enter chat.",
          ),
        );
    } else {
      for (const direction of ["Going there", "Coming back"]) {
        const trips = g.rides.filter((r) => r.direction === direction);
        add(
          host,
          title(direction),
          !trips.length && note("No carpools listed for this direction."),
        );
        for (const ride of trips) {
          host.append(
            listRow(
              ride.area,
              ride.time + " · " + ride.seats + " seats",
              () => {
                host.replaceChildren(
                  tag(direction),
                  title(d.name + " · " + day),
                  note(ride.area + " · " + ride.time),
                  note(ride.seats + " seats · " + who(ride.owner)),
                  !past && ride.owner !== user
                    ? btn("Carpool conversation", () => {
                        if (requireMember(c))
                          thread(
                            c,
                            "beach-ride:" + ride.id + ":" + user,
                            d.name + " · " + direction,
                            [user, ride.owner],
                          );
                      })
                    : note(past ? "This day is closed." : "Your carpool"),
                  btn("Back to carpools", c.refresh),
                );
              },
            ),
          );
        }
      }
      if (!past)
        host.append(
          form(
            [
              field("Direction", "direction", "text", [
                "Going there",
                "Coming back",
              ]),
              field("Approximate area", "area"),
              field("Time", "time", "time"),
              field("Seats", "seats", "text", ["1", "2", "3", "4", "5", "6"]),
            ],
            "Offer carpool",
            (v) => {
              if (!requireMember(c)) return;
              g.rides.push({ ...v, id: uid(), owner: user });
              write(c, "Carpool posted.");
            },
          ),
        );
    }
  });
})();
