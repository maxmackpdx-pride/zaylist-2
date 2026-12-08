/* The existing Glitz record keeps its controls, copy and live state. The photo
   is another view of the same object, including a member's current upload. */
(() => {
  "use strict";
  const base = new URL("./", document.currentScript.src);
  const atlasUrl = new URL("glitz-photos/demo-items-atlas.png", base).href;
  const tileNames = [
    "record-crate",
    "moving-boxes",
    "camping-tent",
    "porch-plants",
    "low-sun",
    "river-mouth",
    "night-market",
    "denim-jacket",
    "cycling-jacket",
    "reading-lamp",
    "leather-cuffs",
    "boots",
  ];
  const fixture = (name) => ({ tile: tileNames.indexOf(name) });
  let atlasReady;
  function loadAtlas() {
    if (!atlasReady)
      atlasReady = new Promise((resolve) => {
        const img = new Image();
        img.onload = () => resolve(true);
        img.onerror = () => resolve(false);
        img.src = atlasUrl;
      });
    return atlasReady;
  }
  const harness = new URL("../sellz/demo/leather-harness.webp", base).href;
  const sources = {
    "sell-room-harness": harness,
    "sell-room-records": fixture("record-crate"),
    "gift-room-boxes": fixture("moving-boxes"),
    "gift-room-tent": fixture("camping-tent"),
    "gift-room-plants": fixture("porch-plants"),
    "sell-room-jacket": fixture("denim-jacket"),
    "gift-jacket": fixture("cycling-jacket"),
    "iso-lamps": fixture("reading-lamp"),
  };
  const areaFor = (flow) => ({ G18: "giftz", G19: "sellz" })[flow];
  function uploaded(photo) {
    if (typeof photo !== "string") return "";
    if (/^data:image\/(?:jpeg|png|webp);base64,/.test(photo)) return photo;
    if (/^\/sellz\/[\w/-]+\.(?:jpe?g|png|webp)$/i.test(photo)) {
      return new URL(".." + photo, base).href;
    }
    return "";
  }
  const money = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
    minimumFractionDigits: 0,
  });
  function photoFrame(src, label, existing) {
    const frame = document.createElement("span");
    frame.className = "glitz-photo-frame";
    const image = existing || document.createElement("img");
    function unavailable() {
      image.remove();
      frame.classList.add("glitz-photo-missing");
      const message = document.createElement("span");
      message.textContent = "Photo unavailable";
      frame.prepend(message);
    }
    if (!existing && typeof src === "object" && src?.tile >= 0) {
      const tile = document.createElement("span");
      tile.className = "glitz-item-photo glitz-atlas-photo";
      tile.setAttribute("role", "img");
      tile.setAttribute("aria-label", label || "Listing photo");
      tile.style.backgroundImage = 'url("' + atlasUrl + '")';
      tile.style.backgroundPosition =
        (src.tile % 3) * 50 + "% " + (Math.floor(src.tile / 3) * 100) / 3 + "%";
      frame.classList.add("glitz-atlas-frame");
      frame.append(tile);
      loadAtlas().then((ok) => {
        if (!ok) {
          tile.remove();
          unavailable();
        }
      });
      return frame;
    }
    if (!src && !existing) {
      unavailable();
      return frame;
    }
    image.className = "glitz-item-photo";
    image.alt = label || (existing?.alt ?? "");
    image.loading = "lazy";
    image.decoding = "async";
    image.draggable = false;
    image.addEventListener("error", unavailable, { once: true });
    if (!existing) image.src = src;
    frame.append(image);
    if (image.complete && !image.naturalWidth) unavailable();
    return frame;
  }
  function decorate(node, area, source, title, existing) {
    if (!node || !area || node.dataset.glitzPhotoArea) return null;
    node.dataset.glitzPhotoArea = area;
    const frame = photoFrame(source, title, existing);
    node.prepend(frame);
    return frame;
  }
  function listing(node, post) {
    const area = areaFor(post?.flow);
    if (!area) return node;
    const existing = node.querySelector(":scope > img.cm-photo");
    const frame = decorate(
      node,
      area,
      uploaded(post.photo) || sources[post.id],
      post.title,
      existing,
    );
    if (!frame) return node;
    node.classList.add("glitz-photo-listing");
    const price =
      post.flow === "G18" && post.kind === "Giving"
        ? "Free"
        : post.flow === "G19" &&
            post.price !== null &&
            post.price !== undefined &&
            post.price !== "" &&
            Number.isFinite(Number(post.price))
          ? money.format(Number(post.price))
          : "";
    if (price) {
      const tag = document.createElement("span");
      tag.className = "glitz-photo-price";
      tag.textContent = price;
      frame.append(tag);
    }
    return node;
  }
  function detail(node, post) {
    const area = areaFor(post?.flow);
    if (!area) return node;
    const existing = node.querySelector(":scope > img.cm-photo");
    if (
      decorate(
        node,
        area,
        uploaded(post.photo) || sources[post.id],
        post.title,
        existing,
      )
    ) {
      node.classList.add("glitz-photo-detail");
    }
    return node;
  }
  function decorateRoom() {
    const room = document.querySelector('.world[data-world="glitz"]');
    if (!room) return;
    for (const node of room.querySelectorAll("[data-community-record]")) {
      if (node.closest('[data-seg-pane="mine"]')) continue;
      const id = node.dataset.communityRecord;
      if (!Object.hasOwn(sources, id)) continue;
      const title = node.querySelector(".ct,.pf-main .t")?.textContent.trim();
      decorate(node, areaFor(node.dataset.communityFlow), sources[id], title);
      const status = node.querySelector("[data-community-status]");
      if (status) {
        const sync = () => {
          node.dataset.glitzState = status.textContent.trim();
        };
        sync();
        new MutationObserver(sync).observe(status, {
          childList: true,
          characterData: true,
          subtree: true,
        });
      }
    }
    const sellerItems = room.querySelectorAll(
      '[data-seg-pane="sellz"] [data-more] .row-card',
    );
    for (const [i, name] of ["leather-cuffs", "boots"].entries()) {
      const node = sellerItems[i];
      if (node)
        decorate(
          node,
          "sellz",
          fixture(name),
          node.querySelector(".t")?.textContent,
        );
    }
    const maker = room.querySelector('[data-seg-pane="artitz"] .folio-card');
    if (maker) {
      const works = [...maker.querySelectorAll(".xbody .row-card")];
      // The lead photograph is the first work already listed by the artist.
      const names = ["low-sun", "river-mouth", "night-market"];
      const featured = decorate(
        maker,
        "artitz",
        fixture(names[0]),
        works[0]?.querySelector(".t")?.textContent,
      );
      if (featured && works[0]) {
        const price = works[0].textContent.match(/\$[\d,.]+/);
        if (price) {
          const tag = document.createElement("span");
          tag.className = "glitz-photo-price";
          tag.textContent =
            works[0].querySelector(".t").textContent.split(" — ")[0] +
            " · " +
            price[0];
          featured.append(tag);
        }
      }
      works.forEach((work, index) => {
        if (names[index])
          decorate(
            work,
            "artitz",
            fixture(names[index]),
            work.querySelector(".t")?.textContent,
          );
      });
    }
    const mine = room.querySelector(
      '[data-seg-pane="mine"] [data-community-record="sell-room-jacket"]',
    );
    const stats = mine?.querySelectorAll(":scope > .kv") || [];
    if (stats[0])
      decorate(stats[0], "sellz", sources["sell-room-jacket"], "Denim jacket");
    if (stats[1])
      decorate(
        stats[1],
        "giftz",
        sources["gift-room-plants"],
        "Plant cuttings",
      );
  }
  window.DemoGlitzPhotos = { list: listing, detail };
  // Community attaches stable record IDs while loading the existing room.
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", decorateRoom, { once: true });
  else decorateRoom();
})();
