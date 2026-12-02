import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { api, type BusinessRow, type EventRow } from "../api";
import type { Nav } from "../store";
import { useDropIns } from "../components/dropins/DropIns";
import FormCard from "../components/dropins/FormCard";
import DrawerCollection from "../components/DrawerCollection";
import { worldInk } from "../worlds/WorldCard";
import { ReportButton } from "./Controls";
import { RoomChat } from "../inbox/RoomChat";
import { openAccount, useAccount } from "../you/account";
import { request, reasonText } from "./client";
import { clubNews, followClub, following, joinClub, roster, writePost, type ClubPost } from "./scenezData";
import "./scenez.css";

function useClubData<T>(read: () => Promise<T>) {
  const [data, setData] = useState<T>(),
    [error, setError] = useState(""),
    [revision, setRevision] = useState(0);
  const refresh = useCallback(() => setRevision((v) => v + 1), []);
  useEffect(() => {
    let live = true;
    read()
      .then((value) => {
        if (live) {
          setData(value);
          setError("");
        }
      })
      .catch((e) => {
        if (live) setError(reasonText(e));
      });
    return () => {
      live = false;
    };
  }, [read, revision]);
  useEffect(() => {
    const reset = () => {
      setData(undefined);
      setError("");
      refresh();
    };
    window.addEventListener("community-moderated", refresh);
    window.addEventListener("clubs-changed", refresh);
    window.addEventListener("account-changed", reset);
    return () => {
      window.removeEventListener("community-moderated", refresh);
      window.removeEventListener("clubs-changed", refresh);
      window.removeEventListener("account-changed", reset);
    };
  }, [refresh]);
  return { data, error, refresh };
}
function NewsForm({ id, post }: { id?: number; post?: ClubPost }) {
  const account = useAccount();
  const title = post ? "Edit post" : id ? "Post to club" : "Post to community board";
  const [open, setOpen] = useState(false),
    [error, setError] = useState(""),
    [busy, setBusy] = useState(false);
  const key = useRef("");
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    const body = String(new FormData(e.currentTarget).get("body")).trim();
    if (!body) return;
    setBusy(true);
    try {
      key.current ||= crypto.randomUUID();
      if (id) await writePost(id, body, key.current, post);
      else {
        if (post) await api.editBoard(post.id, body);
        else await api.postBoard("scenez", "post", body);
        window.dispatchEvent(new Event("clubs-changed"));
      }
      setOpen(false);
    } catch (e) {
      setError(reasonText(e));
    } finally {
      setBusy(false);
    }
  }
  return (
    <>
      <button
        className="btn-word"
        onClick={() => {
          if (!account) {
            openAccount();
            return;
          }
          key.current = "";
          setError("");
          setOpen(true);
        }}
      >
        {title}
      </button>
      {open && (
        <FormCard title={title} initiallyOpen onClose={() => setOpen(false)}>
          <form className="community-form" onSubmit={submit}>
            <label>
              {id ? "Club news" : "Community post"}
              <textarea
                name="body"
                defaultValue={post?.body}
                maxLength={280}
                required
                onChange={() => (key.current = "")}
              />
            </label>
            {error && <p role="alert">{error}</p>}
            <button className="btn-word" disabled={busy}>
              {post ? "Save changes" : "Publish"}
            </button>
          </form>
        </FormCard>
      )}
    </>
  );
}
function Club({ club, nav }: { club: BusinessRow; nav: Nav }) {
  const account = useAccount(),
    memberMode = !!account,
    id = club.id;
  const member = useClubData(
    useCallback(
      () => (memberMode ? roster(id) : Promise.resolve({ member: false, manage: false, roster: [] })),
      [id, memberMode],
    ),
  );
  const news = useClubData(useCallback(() => clubNews(id), [id])),
    feed = useClubData(following);
  const [tab, setTab] = useState("Feed"),
    [joining, setJoining] = useState(false),
    [error, setError] = useState(""),
    [busy, setBusy] = useState(false);
  const getEvents = useCallback(async () => {
    if (tab !== "Events") return [];
    const name = club.name.toLowerCase();
    return (await api.events(200)).filter((e) =>
      [e.title, e.venue_name, e.description].some((s) => s?.toLowerCase().includes(name)),
    );
  }, [tab, club.name]);
  const events = useClubData<EventRow[]>(getEvents),
    f = feed.data?.follows.find((x) => x.club === id);
  async function act(fn: () => Promise<unknown>) {
    if (!memberMode) {
      openAccount();
      return;
    }
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      await fn();
    } catch (e) {
      setError(reasonText(e));
    } finally {
      setBusy(false);
    }
  }
  const joined = member.data?.member,
    hasRoster = joined || member.data?.manage;
  const site = club.website && /^https?:\/\//i.test(club.website) ? club.website : null;
  const sections = ["Feed", "Info", "Events", "Maps", ...(hasRoster ? ["People"] : [])];
  const selected = sections.includes(tab) ? tab : "Feed";
  return (
    <article className="scene-club" style={worldInk("var(--w-scenez)")}>
      {club.logoSvg && <img className="scene-logo" src={club.logoSvg} alt="" />}
      <div className="community-actions">
        <button
          className="btn-word"
          disabled={busy}
          aria-pressed={!!f}
          onClick={() => act(() => followClub(id, !f))}
        >
          {f ? "Following" : "Follow"}
        </button>
        <button
          className="btn-word"
          disabled={busy}
          onClick={() =>
            joined
              ? act(() => joinClub(id, club.name, false, false))
              : memberMode
                ? setJoining(true)
                : openAccount()
          }
        >
          {joined ? "Leave club" : "Join club"}
        </button>
      </div>
      {joining && (
        <FormCard title={"Join " + club.name} initiallyOpen onClose={() => setJoining(false)}>
          <form
            className="community-form"
            onSubmit={(e) => {
              e.preventDefault();
              const notify = new FormData(e.currentTarget).has("notify");
              void act(async () => {
                await joinClub(id, club.name, true, notify);
                setJoining(false);
              });
            }}
          >
            <p>Join the roster and open the club chat in your inbox.</p>
            <label>
              <input type="checkbox" name="notify" defaultChecked={!!f?.notify} /> Notify me of club news
            </label>
            <button className="btn-word" disabled={busy}>
              Join
            </button>
            {error && <p role="alert">{error}</p>}
          </form>
        </FormCard>
      )}
      <nav className="hub-view-rail" aria-label="Club sections">
        {sections.map((t) => (
          <button className="chip" key={t} aria-pressed={selected === t} onClick={() => setTab(t)}>
            {t}
          </button>
        ))}
      </nav>
      {selected === "Feed" && (
        <>
          {joined && (
            <>
              <RoomChat kind="club" refId={id} title={club.name} />
              <NewsForm id={id} />
            </>
          )}
          {news.data?.map((row) => (
            <article className="scene-news" key={row.id}>
              <small>{row.author}</small>
              <p>{row.body}</p>
              {row.mine ? <NewsForm id={id} post={row} /> : <ReportButton kind="board" id={row.id} />}
            </article>
          ))}
          {!news.data?.length && <p>No club news yet.</p>}
        </>
      )}
      {selected === "Info" && (
        <>
          {club.description && <p>{club.description}</p>}
          <p>{[club.neighborhood, club.address].filter(Boolean).join(" · ")}</p>
          {site && (
            <a className="btn-word" href={site} target="_blank" rel="noreferrer">
              Visit website
            </a>
          )}
          {f && (
            <label className="scene-option">
              <input
                type="checkbox"
                checked={!!f.notify}
                disabled={busy}
                onChange={(e) => act(() => followClub(id, true, e.target.checked))}
              />{" "}
              Notify me of club news
            </label>
          )}
        </>
      )}
      {selected === "Maps" && (
        <>
          {club.address || (club.lat != null && club.lng != null) ? (
            <a
              className="btn-word"
              href={
                "https://www.google.com/maps/search/?api=1&query=" +
                encodeURIComponent(club.address || [club.lat, club.lng].join(","))
              }
              target="_blank"
              rel="noreferrer"
            >
              Directions to {club.name}
            </a>
          ) : (
            <p>No public meeting address listed.</p>
          )}
        </>
      )}
      {selected === "Events" && (
        <>
          {events.data?.map((e) => (
            <button key={e.id} className="world-front" onClick={() => nav.openEvent(e.id)}>
              {e.title}
            </button>
          ))}
          {events.data?.length === 0 && <p>No upcoming club events.</p>}
        </>
      )}
      {selected === "People" &&
        member.data?.roster.map((m, i) => (
          <div key={m.memberId ?? i} className="scene-news">
            <p>
              {m.name}
              {m.title && " · " + m.title}
            </p>
            {member.data.manage && (
              <FormCard title={"Edit board title for " + m.name}>
                <form
                  className="community-form"
                  onSubmit={(e) => {
                    e.preventDefault();
                    const form = e.currentTarget,
                      title = new FormData(form).get("title");
                    void act(async () => {
                      await request("/api/community/clubs/" + id + "/title", "PUT", {
                        memberId: m.memberId,
                        title,
                      });
                      form.dispatchEvent(new Event("form-saved", { bubbles: true }));
                      member.refresh();
                    });
                  }}
                >
                  <label>
                    Board title
                    <input name="title" defaultValue={m.title} maxLength={60} />
                  </label>
                  <button className="btn-word">Save title</button>
                </form>
              </FormCard>
            )}
          </div>
        ))}
      {(error || member.error || news.error || feed.error || events.error) && (
        <p role="alert">{error || member.error || news.error || feed.error || events.error}</p>
      )}
    </article>
  );
}
function CommunityBoard() {
  const board = useClubData(useCallback(() => api.board("scenez"), []));
  return (
    <section className="scene-board">
      <h2 className="eyebrow">Community board</h2>
      <NewsForm />
      {board.data?.map((row) => (
        <article key={row.id} className="scene-news">
          <p>{row.body}</p>
          {row.author === "you" ? (
            <NewsForm
              post={{
                id: row.id,
                body: row.body,
                author: row.author,
                at: row.created_at,
                club: 0,
                mine: true,
              }}
            />
          ) : (
            <ReportButton kind="board" id={row.id} />
          )}
        </article>
      ))}
      {board.data?.length === 0 && <p>No community posts yet.</p>}
      {board.error && <p role="alert">{board.error}</p>}
    </section>
  );
}
export default function Scenez({ nav }: { nav: Nav }) {
  const { open } = useDropIns(),
    [tab, setTab] = useState("Following");
  const groups = useClubData(useCallback(() => api.businesses("group"), [])),
    feed = useClubData(following);
  const show = (club: BusinessRow) =>
    open({
      id: "club:" + club.id,
      title: club.name,
      accent: "var(--w-scenez)",
      content: <Club club={club} nav={nav} />,
    });
  useEffect(() => {
    function openLinkedClub() {
      const id = sessionStorage.getItem("zaylist:open-club");
      if (!id || !groups.data) return;
      sessionStorage.removeItem("zaylist:open-club");
      const club = groups.data.find((c) => c.id === Number(id));
      if (club) show(club);
    }
    openLinkedClub();
    window.addEventListener("open-club", openLinkedClub);
    return () => window.removeEventListener("open-club", openLinkedClub);
  }, [groups.data, open, nav]);
  const rows = (groups.data || []).filter(
    (club) => tab === "Discover" || feed.data?.follows.some((f) => f.club === club.id),
  );
  const suggestClubs = tab === "Following" && !!feed.data && rows.length === 0;
  return (
    <section className="scene-room" style={worldInk("var(--w-scenez)")}>
      <nav className="hub-view-rail" aria-label="Scenez views">
        {["Following", "Discover"].map((t) => (
          <button key={t} className="chip" aria-pressed={t === tab} onClick={() => setTab(t)}>
            {t}
          </button>
        ))}
      </nav>
      {(groups.error || feed.error) && (
        <p role="alert">
          {groups.error || feed.error}{" "}
          <button
            onClick={() => {
              groups.refresh();
              feed.refresh();
            }}
          >
            Retry
          </button>
        </p>
      )}
      {(!groups.data || !feed.data) && !(groups.error || feed.error) && <p role="status">Loading clubs…</p>}
      {tab === "Following" && groups.data && feed.data && (
        <>
          {!rows.length && (
            <div className="scene-empty">
              <h2>Find your people.</h2>
              <p>Follow a club to see its news here.</p>
              <button className="btn-word" onClick={() => setTab("Discover")}>
                Discover clubs
              </button>
            </div>
          )}
          {feed.data.news.map((n) => {
            const club = rows.find((c) => c.id === n.club);
            return (
              club && (
                <button className="scene-news" key={n.id} onClick={() => show(club)}>
                  <strong>{club.name}</strong>
                  <p>{n.body}</p>
                </button>
              )
            );
          })}
        </>
      )}
      <DrawerCollection
        title={suggestClubs ? "Clubs to follow" : tab === "Following" ? "Your clubs" : "Clubs & groups"}
        rows={suggestClubs ? (groups.data || []).slice(0, 4) : rows}
        render={(club) => (
          <button type="button" className="world-front club-front" onClick={() => show(club)} key={club.id}>
            <img
              src={club.logoSvg || import.meta.env.BASE_URL + "brand/sections/scenez.svg"}
              alt=""
              loading="lazy"
            />
            <strong>{club.name}</strong>
            <small>{club.neighborhood || "Portland"}</small>
          </button>
        )}
      />
      {tab === "Discover" && <CommunityBoard />}
    </section>
  );
}
