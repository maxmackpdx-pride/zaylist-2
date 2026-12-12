/* The same local request order is used by Glitz cards and Giftz board entries. */
(() => {
  "use strict";
  const limit = 3;
  const prefix = "zaylist.demo-b.gift-requests.";
  const marketIds = { "gift-room-boxes": "g1", "gift-room-tent": "g3", "gift-room-plants": "g4", "gift-jacket": "g5", m2: "g4" };
  const examples = { g3: ["talent"], g4: ["talent", "venueowner"] };
  const memory = new Map();
  const keyFor = (id) => marketIds[id] || id;
  function stored(key) {
    try { return JSON.parse(localStorage.getItem(key)); } catch { return null; }
  }
  function read(id) {
    const key = keyFor(id);
    const saved = memory.get(key) || stored(prefix + key);
    if (Array.isArray(saved)) return saved;
    const boardId = Object.keys(marketIds).find((id) => marketIds[id] === key) || id;
    const offers = stored("zaylist.demo-b.flows.v1")?.community?.offers?.[boardId];
    const active = Array.isArray(offers) ? offers.filter((o) => ["Accepted", "Pending"].includes(o.status))
      .sort((a, b) => Number(b.status === "Accepted") - Number(a.status === "Accepted")).map((o) => o.by) : examples[key] || [];
    const legacy = stored("zaylist-demo-b-glitz-v2")?.states?.[key];
    const people = [...active];
    if (legacy?.holdUntil > Date.now()) people.unshift("user");
    else if (legacy?.queued) people.push("user");
    return [...new Set(people.filter(Boolean))].slice(0, limit);
  }
  function change(id, actor, action) {
    const key = keyFor(id);
    const update = () => {
      const list = read(key);
      let next;
      if (action === "clear") next = [];
      else if (action === "withdraw") next = list.filter((person) => person !== actor);
      else if (action === "request" && actor && !list.includes(actor) && list.length < limit) next = [...list, actor];
      else return list;
      try { localStorage.setItem(prefix + key, JSON.stringify(next)); memory.delete(key); }
      catch { memory.set(key, next); }
      window.dispatchEvent(new Event("gift-requests-change"));
      return next;
    };
    return navigator.locks ? navigator.locks.request(prefix + key, update) : Promise.resolve(update());
  }
  function position(index) {
    return ["First requester", "First on the waiting list", "Second on the waiting list"][index];
  }
  window.addEventListener("storage", (e) => {
    if (e.key?.startsWith(prefix) || e.key === null) window.dispatchEvent(new Event("gift-requests-change"));
  });
  window.GiftRequests = { read, change, position, limit };
})();
