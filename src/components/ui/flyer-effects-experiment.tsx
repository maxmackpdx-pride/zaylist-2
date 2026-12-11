import { useState } from "react";
import { createRoot } from "react-dom/client";
import ClothWorksGallery, { type ClothWork } from "./cloth-works-gallery";
import { Satin } from "./satin";
const CSS = [
  ".fw-webgl-experiment{height:100%;min-height:0;display:flex;flex-direction:column;color:var(--ink);background:var(--z-black);--color-background:var(--z-black);--color-foreground:var(--ink);--color-muted-foreground:var(--ink-dim)}",
  ".fw-webgl-controls{display:flex;align-items:center;gap:8px;padding:12px 16px;flex-wrap:wrap}",
  ".fw-webgl-controls button,.fw-webgl-controls select{min-height:44px;padding:8px 14px;font:inherit;color:var(--ink);background:var(--surface);border:1px solid var(--line);border-radius:22px}",
  ".fw-webgl-controls button[aria-selected='true']{border-color:var(--cyan);color:var(--cyan)}",
  ".fw-webgl-controls select{max-width:100%;margin-left:auto}",
  ".fw-webgl-panel{position:relative;flex:1;min-height:0;display:grid;place-items:center;container-type:size}",
  ".fw-webgl-experiment .cwg-root{grid-template-rows:0 0 minmax(0,1fr) auto;font-family:var(--font-body)}",
  ".fw-webgl-experiment .cwg-head,.fw-webgl-experiment .cwg-title,.fw-webgl-experiment .cwg-about,.fw-webgl-experiment .cwg-info{display:none}",
  ".fw-webgl-experiment .cwg-foot{display:flex;justify-content:center;min-height:64px;padding:8px 16px 12px}",
  ".fw-webgl-experiment .cwg-toggle{height:44px;min-width:88px}",
  ".fw-webgl-experiment .cwg-index{grid-template-columns:1fr;align-items:start;overflow-y:auto;container-type:inline-size}",
  ".fw-webgl-experiment .cwg-grid{width:100%;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}",
  ".fw-webgl-satin{height:min(100%,125cqw);width:min(100%,80cqh);max-height:675px;max-width:540px;margin:0 auto;min-height:0}",
  ".fw-webgl-picker{min-height:44px;max-width:calc(100% - 32px);align-self:center;padding:8px 14px;color:var(--ink);background:var(--surface);border:1px solid var(--line);border-radius:22px;font:inherit}",
  ".fw-webgl-hint{margin:0;padding:8px 16px;color:var(--ink-dim);font-size:12px;text-align:center}",
].join("");
function FlyerEffects({ works }: { works: ClothWork[] }) {
  const [mode, setMode] = useState<"gallery" | "satin">("gallery");
  const [picked, setPicked] = useState(0);
  return (
    <div className="fw-webgl-experiment">
      <style>{CSS}</style>
      <div
        className="fw-webgl-controls"
        role="tablist"
        aria-label="Flyer cloth experiment"
      >
        <button
          type="button"
          role="tab"
          aria-selected={mode === "gallery"}
          onClick={() => setMode("gallery")}
        >
          Cloth Gallery
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === "satin"}
          onClick={() => setMode("satin")}
        >
          Satin
        </button>
      </div>
      <div
        className="fw-webgl-panel"
        role="tabpanel"
        aria-label={mode === "gallery" ? "Cloth Gallery" : "Satin"}
      >
        {mode === "gallery" ? (
          <ClothWorksGallery
            works={works}
            links={[]}
            cta={null}
            fontHref={null}
            height="100%"
            autoPlay
          />
        ) : (
          <div className="fw-webgl-satin">
            <Satin
              src={works[picked].src}
              alt={works[picked].title}
              gather={0.6}
              sheen={0.8}
            />
          </div>
        )}
      </div>
      {mode === "satin" ? (
        <select
          className="fw-webgl-picker"
          aria-label="Choose a blank flyer"
          value={picked}
          onChange={(e) => setPicked(Number(e.target.value))}
        >
          {works.map((w, i) => (
            <option key={i} value={i}>
              {w.title}
            </option>
          ))}
        </select>
      ) : null}
      <p className="fw-webgl-hint">
        {mode === "gallery"
          ? "Drag sideways to bend the sheets."
          : "Press, hold, and pull a sheet. Release to let it settle."}
      </p>
    </div>
  );
}
/** Keep the entire previous wall in an inert template so removing this entry restores it. */
export function mountFlyerEffectsExperiment(wall: HTMLElement) {
  const body = wall.querySelector<HTMLElement>(".fw-body");
  if (!body) return;
  const papers = Array.from(
    body.querySelectorAll<HTMLElement>(".fx-poster,.fx-blank"),
  );
  if (!papers.length) return;
  const works: ClothWork[] = papers.map((paper, i) => {
    const style = getComputedStyle(paper),
      colors =
        style.backgroundImage.match(/rgba?\([^)]+\)|#[\da-fA-F]{3,8}/g) || [];
    const image = document.createElement("canvas");
    image.width = 540;
    image.height = 600;
    const ctx = image.getContext("2d")!;
    const gradient = ctx.createLinearGradient(0, 0, 540, 600);
    gradient.addColorStop(0, colors[0] || style.backgroundColor);
    gradient.addColorStop(
      1,
      colors[colors.length - 1] || style.backgroundColor,
    );
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 540, 600);
    return {
      src: image.toDataURL("image/png"),
      title: "Blank flyer " + (i + 1),
    };
  });
  const saved = document.createElement("template");
  saved.dataset.webglWallBackup = "";
  while (body.firstChild) saved.content.append(body.firstChild);
  const mount = document.createElement("div");
  mount.style.cssText = "height:100%;min-height:0;width:100%";
  const previous = {
    padding: body.style.padding,
    overflow: body.style.overflow,
  };
  body.style.padding = "0";
  body.style.overflow = "hidden";
  body.append(saved, mount);
  const react = createRoot(mount);
  react.render(<FlyerEffects works={works} />);
  return () => {
    react.unmount();
    mount.remove();
    saved.remove();
    body.append(saved.content);
    body.style.padding = previous.padding;
    body.style.overflow = previous.overflow;
  };
}
