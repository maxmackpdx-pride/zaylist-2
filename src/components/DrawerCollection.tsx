import { useState, type ReactNode } from "react";
import "./drawer-collection.css";

type Props<T> = {
  title: string;
  rows: T[];
  render: (row: T, index: number) => ReactNode;
  size?: number;
  showHeading?: boolean;
  layout?: "grid" | "list";
};

export default function DrawerCollection<T>({title, rows, render, size = 6, showHeading = true, layout = "grid"}: Props<T>) {
  const [limit, setLimit] = useState(size);
  if (!rows.length) return null;
  const shown = Math.min(limit, rows.length);
  return <section className="world-collection" aria-label={title}>
    {showHeading && <header><h2>{title}</h2><span className="collection-total">{rows.length}</span></header>}
    <div className={`collection-${layout}`}>{rows.slice(0, shown).map(render)}</div>
    {shown < rows.length && <button className="collection-more" type="button"
      aria-label={`Show more ${title}`} onClick={() => setLimit(shown + size)}>Show more <span aria-hidden="true">↓</span></button>}
  </section>;
}
