/* Public posting forms can be resumed after an offline reload, under the same demo identity. */
(() => {
  "use strict";
  const api = window.DemoFlows;
  const publicForms = new Set([
    "G04",
    "G10",
    "G13",
    "G17",
    "G18",
    "G19",
    "G20",
    "G21",
  ]);
  const region = document.querySelector(".flow-scroll");
  const prefix = "demo-b.offline-draft.";
  function key() {
    return prefix + encodeURIComponent(api.user());
  }
  function read() {
    try {
      const value = JSON.parse(localStorage.getItem(key()));
      return value && typeof value === "object" && !Array.isArray(value) ? value : {};
    } catch {
      return {};
    }
  }
  function write(value) {
    try {
      localStorage.setItem(key(), JSON.stringify(value));
    } catch {}
  }
  function fields(form) {
    return [...form.elements].filter(
      (e) =>
        e.name &&
        ["textarea", "select", "input"].includes(e.localName) &&
        !["password", "hidden", "file", "submit", "button"].includes(e.type),
    );
  }
  function signature(form) {
    return (
      api.current +
      "|" +
      fields(form)
        .map((e) => e.name)
        .join("|")
    );
  }
  function values(form) {
    return fields(form).map((el) => ({
      name: el.name,
      value:
        el.type === "checkbox" || el.type === "radio" ? el.checked : el.value,
    }));
  }
  function capture(e) {
    if (navigator.onLine || !publicForms.has(api.current)) return;
    const form = e.target.closest("form");
    if (!form || e.target.type === "search" || !fields(form).length) return;
    const drafts = read();
    const params = {};
    for (const [name, value] of Object.entries(api.params || {}))
      if (
        ["mode", "step", "view", "id", "tab", "kind", "event"].includes(name) &&
        ["string", "number"].includes(typeof value)
      )
        params[name] = value;
    drafts[signature(form)] = {
      route: api.current,
      params,
      title: document.getElementById("flowTitle").textContent,
      at: Date.now(),
      fields: values(form),
    };
    write(drafts);
  }
  function clear(form) {
    if (!form) return;
    const drafts = read();
    const k = signature(form);
    if (k in drafts) {
      delete drafts[k];
      write(drafts);
    }
  }
  region.addEventListener("input", capture);
  region.addEventListener("change", capture);
  region.addEventListener("submit", (e) => {
    const form = e.target;
    const route = api.current;
    const draftKey = signature(form);
    const identityKey = key();
    // Submitting is only an attempt. Keep a draft if validation leaves
    // the form mounted; successful synchronous handlers replace it.
    queueMicrotask(() => {
      if (form.isConnected || api.current !== route || key() !== identityKey) return;
      const drafts = read();
      delete drafts[draftKey];
      write(drafts);
    });
  }, true);
  document
    .querySelector("[data-flow-discard]")
    .addEventListener(
      "click",
      () => region.querySelectorAll("form").forEach(clear),
      true,
    );
  let resume = null;
  function restore() {
    if (!resume || resume.route !== api.current || resume.user !== api.user())
      return;
    const form = [...region.querySelectorAll("form")].find(
      (f) => signature(f) === resume.key,
    );
    if (!form) return;
    const controls = fields(form);
    resume.fields.forEach((field, i) => {
      const control = controls[i];
      if (!control || control.name !== field.name) return;
      if (typeof field.value === "boolean") control.checked = field.value;
      else if (control.closest(".cm-choice")?.__xcSet)
        control.closest(".cm-choice").__xcSet(field.value);
      else {
        control.value = field.value;
        const choice = control.closest("[data-me-choice],[data-mo-choice]");
        if (choice) {
          choice.querySelectorAll("[data-me-val],[data-mo-val]").forEach((button) => {
            const selected = (button.dataset.meVal ?? button.dataset.moVal) === field.value;
            button.classList.toggle("selected", selected && button.hasAttribute("data-me-val"));
            button.classList.toggle("on", selected && button.hasAttribute("data-mo-val"));
            if (button.hasAttribute("aria-pressed")) button.setAttribute("aria-pressed", String(selected));
            if (button.hasAttribute("aria-selected")) button.setAttribute("aria-selected", String(selected));
          });
          const label = choice.querySelector("[data-me-cur],[data-mo-cur]");
          if (label) label.textContent = field.value;
        }
      }
    });
    resume = null;
    // Restored fields are unsaved edits, even before another keystroke.
    form.dispatchEvent(new Event("change", { bubbles: true }));
    controls[0]?.focus();
  }
  new MutationObserver(restore).observe(region, {
    childList: true,
    subtree: true,
  });
  api.offlineDrafts = (root) => {
    const records = Object.entries(read());
    if (!records.length) return;
    const heading = document.createElement("h3");
    heading.textContent = "Offline drafts";
    root.append(heading);
    for (const [id, record] of records) {
      if (!record || !publicForms.has(record.route) || !Array.isArray(record.fields)) continue;
      const b = document.createElement("button");
      b.type = "button";
      b.textContent =
        "Resume " +
        record.title +
        " · " +
        new Date(record.at).toLocaleDateString("en-US", {
          weekday: "short",
          month: "short",
          day: "numeric",
        }) +
        " · " +
        new Date(record.at).toLocaleTimeString("en-US", {
          hour: "numeric",
          minute: "2-digit",
        });
      b.onclick = () => {
        resume = { ...record, key: id, user: api.user() };
        api.open(record.route, record.params);
        restore();
      };
      root.append(b);
    }
  };
  const notice = document.createElement("p");
  notice.className = "flow-network";
  notice.setAttribute("role", "status");
  document.querySelector(".flow-head").after(notice);
  function update() {
    notice.hidden = navigator.onLine;
    notice.textContent = navigator.onLine
      ? ""
      : "Offline · Browsing the saved demo edition";
  }
  window.addEventListener("online", update);
  window.addEventListener("offline", update);
  update();
})();
