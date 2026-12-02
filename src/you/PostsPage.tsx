import { useEffect, useState, type CSSProperties } from "react";
import { api, type MizzedPost } from "../api";
import { fmtDay } from "./shared";

interface BoardRow {
  id: number;
  world: string;
  kind: string;
  body: string;
  author: string;
  created_at: string;
}

const BOARD_WORLDS = ["placez", "afterz", "outzide", "ridez", "houz", "zaydark"];
const WORLD_LABEL: Record<string, string> = {
  placez: "PLACEZ", afterz: "AFTERZ", outzide: "OUTZIDE",
  ridez: "RIDEZ", houz: "Our Haüz", zaydark: "ZAYDARK",
};
const WORLD_EDGE: Record<string, string> = {
  placez: "var(--ink)", afterz: "var(--afterz-yellow)", outzide: "var(--orange)",
  ridez: "var(--orange)", houz: "var(--cyan)", zaydark: "var(--red)",
};

function isMineMizzed(p: MizzedPost): boolean {
  return (p as { author?: string }).author === "you" || String(p.id).startsWith("local-");
}

// My Posts = the user's own Mizzed connections and board posts. The sandbox
// also seeds sample Mizzed posts (written anonymously, standing in for other
// members); they are shown under their own heading with a SAMPLE chip —
// never presented as the user's writing.
export default function PostsPage() {
  const [mine, setMine] = useState<MizzedPost[] | null>(null);
  const [samples, setSamples] = useState<MizzedPost[]>([]);
  const [board, setBoard] = useState<BoardRow[] | null>(null);

  useEffect(() => {
    let live = true;
    api
      .mizzed()
      .then((posts) => {
        if (!live) return;
        setMine(posts.filter(isMineMizzed));
        setSamples(posts.filter((p) => p.sample && !isMineMizzed(p)));
      })
      .catch(() => { if (live) setMine([]); });
    Promise.all(BOARD_WORLDS.map((w) => api.board(w).catch(() => [] as BoardRow[])))
      .then((all) => {
        if (!live) return;
        const rows = all.flat().filter((r) => r && r.author === "you");
        rows.sort((a, b) => String(b.created_at).localeCompare(String(a.created_at)));
        setBoard(rows);
      })
      .catch(() => { if (live) setBoard([]); });
    return () => { live = false; };
  }, []);

  const loading = mine === null || board === null;
  if (loading) return <p className="you-hint you-page">Loading your posts…</p>;

  const nothing = mine.length === 0 && board.length === 0;

  const MizzedRow = ({ p, sample }: { p: MizzedPost; sample?: boolean }) => (
    <article className="you-post">
      <div className="you-post-meta">
        <span className="chip" style={{ "--chip-edge": "var(--magenta)" } as CSSProperties}>
          MIZZED · {p.world}
        </span>
        {p.spotted && <span className="you-post-spotted mono">SPOTTED AT {p.spotted}</span>}
        {sample && (
          <span className="chip" style={{ "--chip-edge": "var(--ink-faint)" } as CSSProperties}>
            SAMPLE
          </span>
        )}
        {p.expired && <span className="you-post-spotted mono">EXPIRED</span>}
      </div>
      <p className="you-post-body">{p.body}</p>
      <p className="you-post-foot mono">
        {p.createdAt ? fmtDay(p.createdAt).toUpperCase() : ""}
        {p.replies ? ` · ${p.replies} REPL${p.replies === 1 ? "Y" : "IES"}` : " · NO REPLIES YET"}
      </p>
    </article>
  );

  return (
    <div className="you-page">
      {nothing && samples.length === 0 && (
        <div className="stub-note">
          <b>NO POSTS YET</b>
          Post a Mizzed Connection or pin something to a board and it will be
          kept here. Nothing has been added for you.
        </div>
      )}

      {mine.length > 0 && (
        <section>
          <h2 className="you-group-title eyebrow you-section-title">Your Mizzed posts · {mine.length}</h2>
          {mine.map((p) => <MizzedRow key={String(p.id)} p={p} />)}
        </section>
      )}

      {board.length > 0 && (
        <section>
          <h2 className="you-group-title eyebrow you-section-title">Your board posts · {board.length}</h2>
          {board.map((r) => (
            <article className="you-post" key={`${r.world}:${r.id}`}>
              <div className="you-post-meta">
                <span
                  className="chip"
                  style={{ "--chip-edge": WORLD_EDGE[r.world] || "var(--line)" } as CSSProperties}
                >
                  BOARD · {WORLD_LABEL[r.world] || r.world.toUpperCase()}
                </span>
                {r.kind && r.kind !== "post" && (
                  <span className="you-post-spotted mono">{r.kind.toUpperCase()}</span>
                )}
              </div>
              <p className="you-post-body">{r.body}</p>
              <p className="you-post-foot mono">{r.created_at ? fmtDay(r.created_at).toUpperCase() : ""}</p>
            </article>
          ))}
        </section>
      )}

      {samples.length > 0 && (
        <section>
          <h2 className="you-group-title eyebrow you-section-title">Seeded samples · {samples.length}</h2>
          <p className="you-hint">
            Sample Mizzed posts seeded in the sandbox so the board isn't empty.
            They are not yours — they are labeled SAMPLE wherever they appear.
          </p>
          {samples.map((p) => <MizzedRow key={String(p.id)} p={p} sample />)}
        </section>
      )}
    </div>
  );
}
