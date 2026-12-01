import { useRef, useState, type ReactNode } from "react";
import "./drawer-collection.css";

type Props<T> = {
  title: string;
  rows: T[];
  render: (row: T, index: number) => ReactNode;
  size?: number;
  layout?: "rail" | "list";
};

/** Keep the number of mounted cards and artwork requests bounded as a reader browses. */
export default function DrawerCollection<T>({title, rows, render, size = 6, layout = "rail"}: Props<T>) {
  const [page, setPage] = useState(0);
  const scroller = useRef<HTMLDivElement>(null);
  if (!rows.length) return null;
  const last = Math.ceil(rows.length / size) - 1;
  const current = Math.min(last, page);
  const start = current * size;
  function move(next: number) {
    setPage(next);
    scroller.current?.scrollTo({left: 0, behavior: "instant"});
  }
  return <section className="world-collection" aria-label={title}>
    <header><h2 className="eyebrow">{title}</h2>
      {last > 0 && <div className="collection-paging">
        <button aria-label={`Previous ${title}`} disabled={!current} onClick={()=>move(current-1)}>‹</button>
        <span aria-live="polite">{start+1}–{Math.min(rows.length,start+size)} / {rows.length}</span>
        <button aria-label={`Next ${title}`} disabled={current===last} onClick={()=>move(current+1)}>›</button>
      </div>}
    </header>
    <div className={`collection-${layout}`} ref={scroller}>{rows.slice(start,start+size).map(render)}</div>
  </section>;
}
