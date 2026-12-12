import { useEffect, useState, type CSSProperties } from "react";
import { createRoot } from "react-dom/client";
import { createPortal, flushSync } from "react-dom";

type Card = {
  key: string;
  label: string;
  title: string;
  meta: string;
  src?: string;
  color: string;
  open: () => void;
  past: boolean;
  mark?: { sheet: string; index: number };
};
type Snapshot = {
  cards: Card[];
  actor: string;
  reports: "owner" | "fullaccess" | null;
};
type Mount = {
  world: HTMLElement;
  wall: HTMLElement;
  stats: HTMLElement;
  openCard: (card: Card) => void;
};

function Artwork({ card }: { card: Card }) {
  const [broken, setBroken] = useState(false);
  const n = card.mark?.index ?? 0;
  const sprite: CSSProperties | undefined = card.mark && {
    width: "72%", aspectRatio: "1", backgroundSize: "1000% 1000%",
    backgroundImage: 'url("' + card.mark.sheet + '")',
    backgroundPosition: (n % 10 * 100 / 9) + "% " + (Math.floor(n / 10) * 100 / 9) + "%",
  };
  return <span className="deck-art" aria-hidden="true">
    <i style={sprite}>{!card.mark && (card.key === "needz" ? "+" : card.title.slice(0, 1))}</i>
    {card.src && !broken && <>
      {card.key === "eventz" && <img className="deck-fill" loading="lazy" src={card.src} alt="" />}
      <img src={card.src} alt="" loading="lazy" onError={() => setBroken(true)} />
    </>}
  </span>;
}

type GridProps = Pick<Snapshot, "cards"> & Pick<Mount, "openCard">;

function Cards({ cards, openCard }: GridProps) {
  return <div className="deck-grid">
    {cards.map((card, index) => <button key={[card.key, card.title, index].join(":")} type="button"
      className="deck-card" data-deck-world={card.key} style={{ "--tint": card.color } as CSSProperties}
      onClick={() => openCard(card)}>
      <Artwork key={card.src} card={card} />
      <small>{card.label}</small><strong>{card.title}</strong><span className="deck-meta">{card.meta}</span>
    </button>)}
  </div>;
}

function SavedDeck({ cards, openCard }: GridProps) {
  const [filter, setFilter] = useState("All");
  const labels = ["All", ...new Set(cards.map(c => c.label))];
  const active = labels.includes(filter) ? filter : "All";
  const visible = active === "All" ? cards : cards.filter(c => c.label === active);
  const upcoming = visible.filter(c => !c.past);
  const past = visible.filter(c => c.past);
  return <>
    <header><h2>Your deck</h2><span>{cards.length} saved</span></header>
    {cards.length === 0 && <p>Heart a card to save it here.</p>}
    {labels.length > 2 && <div className="deck-filters" role="group" aria-label="Filter saved cards">
      {labels.map(label => <button key={label} type="button" aria-pressed={active === label}
        onClick={() => setFilter(label)}>{label}</button>)}
    </div>}
    {upcoming.length > 0 && <Cards cards={upcoming} openCard={openCard} />}
    {past.length > 0 && <details className="deck-past" key={active} open={upcoming.length === 0}>
      <summary>Past events · {past.length}</summary>
      <Cards cards={past} openCard={openCard} />
    </details>}
  </>;
}

const daily = [1280,1440,1470,1500,1810,2130,1770,1410,1550,1680,1760,2150,2340,1950];
const metrics = [
  ["Page views","12,840"], ["Unique visitors","4,280"], ["Active now","38"],
  ["Sessions","5,350"], ["Avg. session","2m 18s"], ["Bounce rate","32%"], ["Pages per session","2.4"],
];

function Report({ title, rows }: { title: string; rows: [string, string][] }) {
  return <details><summary>{title}</summary>
    {rows.map(([label, value]) => <div className="ha-rank" key={label}>
      <span>{label}</span><b>{value}</b>
    </div>)}
  </details>;
}

// These are sample values. The live site authorizes access to actual reports.
function Reports({ owner }: { owner: boolean }) {
  return <>
    <h2>Google Analytics</h2>
    <p>Open the floating Inbox on ZayList for current traffic, reporting status and the reports available to your account.</p>
    <a href="https://www.zaylist.com/admin?tab=stats" target="_blank" rel="noopener noreferrer">Open live Stats on ZayList</a>
    <p>Opens a new tab. Sign in with your ZayList staff account.</p>
    <div className="ha-kicker">Sample data · Last 7 days</div>
    <div className="ha-values">{metrics.map(([title, value]) =>
      <div key={title}><small>{title}</small><strong>{value}</strong></div>)}</div>
    <details open>
      <summary>Page views · 14 days</summary>
      <div className="ha-track" role="img" aria-label={"Daily sample page views, oldest first. " + daily.join(", ")}>
        {daily.map(n => <i key={n} title={String(n)} style={{ height: (n / 2340 * 100) + "%" }} />)}
      </div>
      <small>Previous week 11,400 · Current week 12,840 · +12.6%</small>
    </details>
    <Report title="Tracking and source" rows={[["GA4 tracking","On"],["GA4 reporting","On"],["Source","Google Analytics"]]} />
    <Report title="Top pages" rows={[[ "/", "4,710"],["/eventz","2,835"],["/placez","1,492"],["/outzide","982"]]} />
    <Report title="Traffic sources" rows={[["Direct","43%"],["Organic search","31%"],["Social","19%"],["Referral","7%"]]} />
    <Report title="Devices" rows={[["Mobile","81%"],["Desktop","16%"],["Tablet","3%"]]} />
    <Report title="New vs returning" rows={[["New","62%"],["Returning","38%"]]} />
    <Report title="Member growth" rows={[["Signups this week","118"],["RSVPs this week","352"],["New users today","21"]]} />
    {owner && <>
      <Report title="Action flow" rows={[["Posting completed","82%"],["Contact completed","76%"],["Reports opened","24"],["Reports completed","17"]]} />
      <Report title="Ads" rows={[["Live ads","4"],["Impressions","8,200"],["Clicks","246"],["Click-through rate","3%"]]} />
    </>}
  </>;
}

function Countdown({ start }: { start: string }) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 30000);
    return () => window.clearInterval(timer);
  }, []);
  const ms = Date.parse(start) - now;
  return ms > 0 ? Math.floor(ms / 3600000) + ":" + String(Math.floor(ms % 3600000 / 60000)).padStart(2, "0") : "DOORS";
}

function mount({ world, wall, stats, openCard }: Mount) {
  const root = createRoot(wall);
  const totals = Array.from(world.querySelectorAll("[data-deck-total]"));
  const countdown = world.querySelector<HTMLElement>("[data-hb-countdown]");
  const start = countdown?.dataset.hbCountdown;
  countdown?.replaceChildren();
  // The drawer owns the surrounding controls and moves the Stats host into Insights.
  // Keep those nodes intact so focus and scroll restoration survive tab changes.
  return ({ cards, actor, reports }: Snapshot) => {
    stats.hidden = !reports;
    flushSync(() => root.render(<>
      <SavedDeck key={actor} cards={cards} openCard={openCard} />
      {totals.map((target, index) => createPortal(String(cards.length), target, String(index)))}
      {start && countdown && createPortal(<Countdown start={start} />, countdown)}
      {reports && createPortal(<Reports key={actor} owner={reports === "owner"} />, stats)}
    </>));
  };
}

export function installDeck() {
  Object.assign(window, { ZLDeck: { mount } });
}
