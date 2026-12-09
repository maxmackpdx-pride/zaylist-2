/* Photos and post-type color stay on the housing record. The room keeps its own chrome. */
(() => {
  "use strict";
  const roomPhotos = {
    looking: "room-forming.jpg",
    offering: "room-offering.jpg",
    forming: "room-forming.jpg",
    managed: "unit-managed.jpg",
  };
  const kinds = {
    Looking: "looking",
    Offering: "offering",
    Forming: "forming",
    Managed: "managed",
  };
  const asset = (name) => "../hausing/demo/" + name;

  function source(photo, fallback) {
    // This one legacy housing fixture is a street market. Use a room photo for its card.
    if (!photo || /\/looking-bg\.jpg(?:[?#]|$)/i.test(photo)) return fallback;
    if (/^data:image\/(jpeg|png|webp);base64,/i.test(photo)) return photo;
    if (/^\/hausing\/[\w./-]+\.(jpe?g|webp|png)$/i.test(photo))
      return ".." + photo;
    return fallback;
  }

  function accent(node, record) {
    const kind = kinds[record?.kind];
    if (kind) node.dataset.hauzKind = kind;
  }

  function apply(card, kind, photo, imageName) {
    if (!card || !Object.hasOwn(roomPhotos, kind)) return card;
    const fallback = asset(imageName || roomPhotos[kind]);
    const img =
      card.querySelector(":scope > .cm-photo, :scope > .hauz-photo") ||
      document.createElement("img");
    if (!img.hasAttribute("alt")) img.alt = "";
    img.className = "hauz-photo";
    img.decoding = "async";
    img.src = source(photo, fallback);
    img.onerror = () => {
      img.onerror = null;
      img.src = asset(roomPhotos[kind]);
    };
    card.prepend(img);
    card.classList.add("hauz-photo-card");
    card.dataset.hauzKind = kind;
    return card;
  }

  function list(card, record) {
    return apply(card, kinds[record?.kind], record?.photo);
  }

  function detail(host, record) {
    if (!kinds[record?.kind]) return;
    accent(host, record);
    const header = document.createElement("article");
    const actions = host.querySelector(":scope > .cm-actions");
    for (const child of [...host.children]) {
      if (child === actions) break;
      header.append(child);
    }
    host.prepend(list(header, record));
  }

  function nativeCards() {
    const room = document.querySelector('.world[data-world="houz"]');
    if (!room) return;
    const railPhotos = [
      "room-forming.jpg",
      "room-offering.jpg",
      "unit-managed.jpg",
    ];
    room
      .querySelectorAll(":scope > .rail > .db-card")
      .forEach((card, index) => {
        apply(card, "looking", null, railPhotos[index % railPhotos.length]);
      });
    for (const card of room.querySelectorAll(
      ":scope > .pf-card[data-expand]",
    )) {
      const lents =
        card.querySelector(".pf-main .t")?.textContent ===
        "Shared house in Lents";
      apply(
        card,
        "offering",
        null,
        lents ? "room-forming.jpg" : "room-offering.jpg",
      );
    }
    apply(room.querySelector(":scope > .hz-match"), "forming");
    for (const card of room.querySelectorAll(":scope > .db-card")) {
      const kicker = card.querySelector(":scope > .ck")?.textContent || "";
      if (kicker.startsWith("Commercial post")) apply(card, "managed");
      else if (/^(Forming:|Household workspace)/.test(kicker))
        apply(card, "forming");
      else if (/^Viewing\b/.test(kicker))
        apply(
          card,
          "offering",
          null,
          kicker.includes("Lents") ? "room-forming.jpg" : null,
        );
    }
    for (const card of document.querySelectorAll(".dec-card")) {
      if (
        card.querySelector(".road-kind")?.textContent === "Our Haüz · Your post"
      )
        apply(card, "looking");
    }
  }

  window.DemoHauzPhotos = Object.freeze({ list, detail, accent });
  nativeCards();
})();
