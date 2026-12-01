// The one worldmark. Big over the globe on home, pinned small top-center in
// worlds. The artwork is production's rainbow ZAYLIST master, ported verbatim:
// public/brand/family/zaylist-primary.svg (the file production's HomeStage
// serves at /brand/family/zaylist-primary.svg). Do not redraw or recolor it.
export default function Worldmark({
  variant,
  hidden,
  onTap,
}: {
  variant: "home" | "world";
  hidden: boolean;
  onTap: () => void;
}) {
  return (
    <button
      type="button"
      className={`worldmark worldmark-${variant}${hidden ? " worldmark-hidden" : ""}`}
      onClick={onTap}
      aria-label="Zaylist — back home"
      tabIndex={hidden ? -1 : 0}
    >
      <img
        className="wm-art"
        src={`${import.meta.env.BASE_URL}brand/family/zaylist-primary.svg`}
        alt="ZAYLIST"
        draggable={false}
      />
    </button>
  );
}
