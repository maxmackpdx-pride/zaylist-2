// DropDownCard — Phase 4: the card behaviour that drops down, built on
// the ported drawer/wheel (route /demo/wheel). Spec of record:
// docs/wheel-spec.md; card law (Tucker's standing rulings):
//   * Cards open by ONE CONTINUOUS GROW — no flip (the paper flip is
//     reserved for 'Ms. connection' only). The detail region grows
//     top-to-bottom out of the closed card.
//   * Open fills the drawer: the open card stretches to the sheet's
//     full width and grows to its full detail height.
//   * Closing shrinks back to the card's EXACT slot — same width,
//     same closed height, same place in the list.
//   * Reduced motion: the grow snaps (no transition).
// The card's data is the world entry already on this route
// (src/wheel/worlds.ts) — no invented data: dot + slot + sub in the
// closed form; the world's own banner + sub + a go-to action open.
//
// Made-by: Muse

import type { WheelWorld } from "./worlds";

interface Props {
  world: WheelWorld;
  open: boolean;
  onToggle: (key: string) => void;
  onGo: (key: string) => void;
}

export default function DropDownCard({ world, open, onToggle, onGo }: Props) {
  const bodyId = `dd-card-body-${world.key}`;
  return (
    <article className={`dd-card${open ? " dd-card-open" : ""}`}>
      <button
        type="button"
        className="dd-card-head"
        aria-expanded={open}
        aria-controls={bodyId}
        aria-label={`${world.slot} card`}
        onClick={() => onToggle(world.key)}
      >
        <span className="wheel-world-dot" style={{ background: `var(${world.token})` }} />
        <span className="dd-card-title">{world.slot}</span>
        <span className="wheel-world-row-sub">{world.sub}</span>
        <span className="dd-card-chevron" aria-hidden="true">{open ? "▴" : "▾"}</span>
      </button>
      <div id={bodyId} className="dd-card-grow" aria-hidden={!open}>
        <div className="dd-card-grow-inner">
          <div className="dd-card-detail">
            <img
              className="dd-card-hero"
              src={world.hero}
              srcSet={`${world.hero660} 660w, ${world.hero} 1320w`}
              sizes="480px"
              alt=""
              draggable={false}
              loading="lazy"
            />
            <p className="dd-card-sub">{world.sub}</p>
            <button
              type="button"
              className="dd-card-go"
              tabIndex={open ? 0 : -1}
              onClick={() => onGo(world.key)}
            >
              Go to {world.slot}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
