import {HouseholdIntroduction} from "../worlds/HouseholdIntroductions";
import DarkBlock from "./DarkBlock";
import { openAccount, useAccount } from "../you/account";
import { checkinExpiresAt } from "../shared/pacificTime.js";
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { request, staticPreview } from "../community/client";
import { ConversationView } from "../community/Controls";
import FormCard from "../components/dropins/FormCard";
import {
  previewSystemMessage,
  previewGovern,
  previewPin,
  type Governance,
  changePreviewMessage,
  nightMode,
  previewForumAction,
  previewForums,
  previewPage,
  previewRows,
  roomLabels,
  setPreviewRoom,
  type RoomKind,
  type RoomMessage,
  type RoomRow,
} from "./previewRooms";
import "./inbox.css";

const base = "/api/inbox/rooms";
const publish = () => window.dispatchEvent(new Event("room-changed"));
const roomPath = (kind: RoomKind, id: string | number) => base + "/" + kind + "/" + encodeURIComponent(id);
type ChatProps = { kind: RoomKind; refId: string | number; title: string };
type ModSettings = { slow: number; hold: number; autoDelete: number };
type Page = {
  readOnlyReason?: string;
  governance?: Governance;
  settings?: ModSettings;
  pinned?: string;
  writable: boolean;
  room: RoomRow;
  messages: RoomMessage[];
  moderate?: boolean;
  present?: { handle: string; name: string }[];
};

export function useRoomRows(enabled = true) {
  const account = useAccount();
  enabled = enabled && !!account;
  const [rows, setRows] = useState<RoomRow[]>([]);
  useEffect(() => {
    if (!enabled) {
      setRows([]);
      return;
    }
    let live = true,
      seq = 0;
    const read = async () => {
      const n = ++seq;
      try {
        const data = staticPreview ? previewRows() : await request<RoomRow[]>(base);
        if (live && n === seq) setRows(data);
      } catch {
        if (live && n === seq) setRows([]);
      }
    };
    const reset = () => {
      seq++;
      setRows([]);
      void read();
    };
    void read();
    const timer = window.setInterval(() => {
      if (!document.hidden) void read();
    }, 5000);
    window.addEventListener("room-changed", read);
    window.addEventListener("storage", read);
    window.addEventListener("account-changed", reset);
    return () => {
      live = false;
      clearInterval(timer);
      window.removeEventListener("room-changed", read);
      window.removeEventListener("storage", read);
      window.removeEventListener("account-changed", reset);
    };
  }, [enabled]);
  return enabled ? rows : [];
}
export function RoomChat(props: ChatProps) {
  const user = useAccount();
  if (!user) return <ChatSignIn />;
  if(props.kind==="introduction")return <HouseholdIntroduction id={Number(props.refId)} chat={<Chat {...props}/>}/>;
  if (!staticPreview && props.kind === "mizzed")
    return <ConversationView path={"/api/community/mizzed/threads/" + props.refId + "/messages"} anonymous />;
  return <Chat key={props.kind + "-" + props.refId} {...props} />;
}
function ChatSignIn() {
  return (
    <button type="button" className="btn-word" onClick={openAccount}>
      {staticPreview ? "Enter demo profile to chat" : "Sign in to chat"}
    </button>
  );
}
function Chat({ kind, refId, title }: ChatProps) {
  const [page, setPage] = useState<Page | null>(null),
    [body, setBody] = useState(""),
    [error, setError] = useState(""),
    [busy, setBusy] = useState(false);
  const [search, setSearch] = useState(""),
    [quote, setQuote] = useState<RoomMessage | null>(null),
    [edit, setEdit] = useState<number | null>(null);
  const [anon, setAnon] = useState(false),
    [tools, setTools] = useState<number | null>(null),
    [confirmed, setConfirmed] = useState(false);
  const requestKey = useRef(""),
    path = roomPath(kind, refId),
    dark = kind === "dark",
    sequence = useRef(0);
  const load = useCallback(async () => {
    const n = ++sequence.current;
    try {
      const data = staticPreview
        ? previewPage(kind, refId)
        : await request<Page>(path + "/view" + (search ? "?q=" + encodeURIComponent(search) : ""));
      if (n !== sequence.current) return;
      setPage(data);
      setError("");
      if (!staticPreview && !search && data.messages.length) {
        await request(path + "/read", "POST", {});
        window.dispatchEvent(new Event("inbox-changed"));
      }
    } catch (e) {
      if (n === sequence.current) {
        setPage(null);
        setError((e as Error).message);
      }
    }
  }, [path, kind, refId, search]);
  useEffect(() => {
    void load();
    const refresh = () => {
      if (!document.hidden) void load();
    };
    const timer = setInterval(refresh, 5000);
    window.addEventListener("storage", refresh);
    return () => {
      sequence.current++;
      clearInterval(timer);
      window.removeEventListener("storage", refresh);
    };
  }, [load]);
  async function act(action: "send" | "react" | "edit" | "delete", id?: number) {
    if (busy) return;
    if (action === "delete" && !window.confirm("Delete this message?")) return;
    const text = body.trim();
    if ((action === "send" || action === "edit") && !text) return;
    const confirmExposure = confirmed;
    setBusy(true);
    setError("");
    requestKey.current ||= crypto.randomUUID();
    try {
      if (staticPreview) changePreviewMessage(kind, refId, action, text, id, quote?.body);
      else
        await request(path + "/message", "POST", {
          action,
          id,
          body: text,
          quote: quote?.id,
          anonymous: anon,
          confirmExposure,
          requestId: requestKey.current,
        });
      if (action === "send" || action === "edit") {
        setBody("");
        setQuote(null);
        setEdit(null);
        requestKey.current = "";
      }
      await load();
      publish();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }
  if (kind === "match" && page?.room.exposed && page.room.mode === "Anonymous" && !confirmed)
    return (
      <section role="alertdialog" aria-label="Your profile is known" className="room-chat inbox-content">
        <h3>Your profile is known</h3>
        <p>
          You have talked as profiles. Continuing opens your original conversation and this person can see who
          you are.
        </p>
        <button className="btn-word" onClick={() => setConfirmed(true)}>
          Continue in original conversation
        </button>
      </section>
    );
  return (
    <section className="room-chat inbox-content" aria-label={title + " conversation"}>
      <div className="room-chat-heading">
        <p className="eyebrow">{roomLabels[kind]}</p>
        <h3>{title}</h3>
      </div>
      {page && (
        <>
          {page.pinned && (
            <aside className="room-pinned">
              <small>Pinned</small>
              <p>{page.pinned}</p>
            </aside>
          )}

          {dark && (page.messages.length > 0 || !!search) && (
            <label>
              Search messages
              <input type="search" value={search} onChange={(e) => setSearch(e.target.value)} />
            </label>
          )}
          <ol className="inbox-thread" role="log">
            {page.messages
              .filter((m) => !search || m.body.toLowerCase().includes(search.toLowerCase()))
              .map((m) => (
                <li key={m.id} data-message={m.id} tabIndex={-1}>
                  <strong>{m.name || "Member"}</strong>{" "}
                  <time dateTime={m.sentAt}>
                    {new Date(m.sentAt).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}
                    {m.edited ? " · edited" : ""}
                  </time>
                  {m.quote && (
                    <blockquote>
                      {m.quoteId ? (
                        <button
                          type="button"
                          onClick={async (e) => {
                            const list = e.currentTarget.closest("ol"),
                              quoted = list?.querySelector<HTMLElement>('[data-message="' + m.quoteId + '"]');
                            if (quoted) {
                              quoted.focus({ preventScroll: true });
                              quoted.scrollIntoView({ block: "nearest" });
                              return;
                            }
                            try {
                              const earlier = await request<Page>(path + "/view?message=" + m.quoteId);
                              setPage((p) =>
                                p
                                  ? {
                                      ...p,
                                      messages: [
                                        ...earlier.messages.filter(
                                          (q) => !p.messages.some((x) => x.id === q.id),
                                        ),
                                        ...p.messages,
                                      ],
                                    }
                                  : p,
                              );
                              requestAnimationFrame(() =>
                                list
                                  ?.querySelector<HTMLElement>('[data-message="' + m.quoteId + '"]')
                                  ?.focus(),
                              );
                            } catch (e) {
                              setError((e as Error).message);
                            }
                          }}
                        >
                          {m.quote}
                        </button>
                      ) : (
                        m.quote
                      )}
                    </blockquote>
                  )}
                  <p>{m.body}</p>
                  {page.writable &&
                    (!m.mine || dark || kind === "match" || kind === "party" || page.room.canPin) && (
                      <button
                        className="room-options"
                        type="button"
                        aria-expanded={tools === m.id}
                        onClick={() => setTools(tools === m.id ? null : m.id)}
                      >
                        Message options
                      </button>
                    )}
                  {tools === m.id && dark && page.writable && (
                    <div className="message-tools">
                      <button
                        type="button"
                        onClick={() => {
                          setEdit(null);
                          setQuote(m);
                        }}
                      >
                        Reply
                      </button>
                      {!m.mine && m.name && m.name !== "Anonymous" && (
                        <button
                          type="button"
                          onClick={() => {
                            setBody((d) => d + (d ? " " : "") + "@" + m.name + " ");
                            setTools(null);
                          }}
                        >
                          Mention
                        </button>
                      )}
                      <button
                        type="button"
                        aria-pressed={!!m.reacted}
                        aria-label={"Heart message " + m.id}
                        disabled={busy}
                        onClick={() => void act("react", m.id)}
                      >
                        ♥ {m.reaction || ""}
                      </button>
                      {!!m.mine && (
                        <button
                          type="button"
                          onClick={() => {
                            setQuote(null);
                            setEdit(m.id);
                            setBody(m.body);
                          }}
                        >
                          Edit
                        </button>
                      )}
                      {(!!m.mine || page.moderate) && (
                        <button type="button" disabled={busy} onClick={() => void act("delete", m.id)}>
                          Delete
                        </button>
                      )}
                    </div>
                  )}
                  {tools === m.id && (
                    <div className="message-tools">
                      {(page.moderate || page.room.canPin) && (
                        <button
                          type="button"
                          onClick={async () => {
                            try {
                              if (staticPreview) previewPin(kind, refId, m);
                              else await request(path + "/message", "POST", { action: "pin", id: m.id });
                              await load();
                            } catch (e) {
                              setError((e as Error).message);
                            }
                          }}
                        >
                          Pin
                        </button>
                      )}
                      {page.moderate && !m.mine && (
                        <button
                          type="button"
                          onClick={async () => {
                            try {
                              await request(path + "/message", "POST", { action: "mute", id: m.id });
                              setTools(null);
                            } catch (e) {
                              setError((e as Error).message);
                            }
                          }}
                        >
                          Mute for 24 hours
                        </button>
                      )}
                      {!m.mine && <MessageReport kind={kind} refId={refId} message={m.id} />}
                    </div>
                  )}
                </li>
              ))}
          </ol>
          {!page.messages.length && <p>No messages yet.</p>}
          {!!page.present?.length && (
            <details>
              <summary>Checked in here · {page.present.length}</summary>
              {page.present.map((peer) => (
                <FormCard key={peer.handle} title={"Message " + peer.name}>
                  <PresenceMessage handle={peer.handle} kind={kind} refId={refId} />
                </FormCard>
              ))}
            </details>
          )}
          {page.writable ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void act(edit ? "edit" : "send", edit ?? undefined);
              }}
            >
              {(quote || edit) && (
                <div className="room-reply">
                  {quote ? "Replying to " + quote.name : "Editing your message"}{" "}
                  <button
                    type="button"
                    onClick={() => {
                      setQuote(null);
                      setEdit(null);
                      setBody("");
                    }}
                  >
                    Cancel
                  </button>
                </div>
              )}
              {kind === "event" && (
                <label className="room-anon">
                  <input type="checkbox" checked={anon} onChange={(e) => setAnon(e.target.checked)} /> Post
                  anonymously
                </label>
              )}
              <label>
                Message
                <textarea
                  rows={2}
                  required
                  maxLength={1500}
                  value={body}
                  onChange={(e) => {
                    setBody(e.target.value);
                    requestKey.current = "";
                  }}
                />
              </label>
              <button className="btn-word" disabled={!body.trim() || busy}>
                {edit ? "Save message" : "Send"}
              </button>
            </form>
          ) : (
            <p>
              {kind === "housing"
                ? "Waiting for the recipient to accept."
                : kind === "system"
                  ? ""
                  : page.readOnlyReason || "This conversation is closed."}
            </p>
          )}
          {dark && page.governance && (
            <Moderators id={refId} data={page.governance} settings={page.settings} refresh={load} />
          )}
        </>
      )}
      {!page && !error && <p role="status">Loading conversation…</p>}
      {error && <p role="alert">{error}</p>}
    </section>
  );
}

function PresenceMessage({
  handle,
  kind,
  refId,
}: {
  handle: string;
  kind: RoomKind;
  refId: string | number;
}) {
  const [body, setBody] = useState(""),
    [status, setStatus] = useState(""),
    [busy, setBusy] = useState(false),
    key = useRef("");
  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        if (busy || !body.trim()) return;
        const form = e.currentTarget;
        setBusy(true);
        try {
          key.current ||= crypto.randomUUID();
          await request(roomPath(kind, refId) + "/contact", "POST", { handle, body, requestId: key.current });
          key.current = "";
          setStatus("Message sent.");
          setBody("");
          form.dispatchEvent(new Event("form-saved", { bubbles: true }));
        } catch (e) {
          setStatus((e as Error).message);
        } finally {
          setBusy(false);
        }
      }}
    >
      <label>
        Message @{handle}
        <textarea
          required
          maxLength={1500}
          value={body}
          onChange={(e) => {
            setBody(e.target.value);
            key.current = "";
          }}
        />
      </label>
      <button className="btn-word" disabled={busy}>
        Send private message
      </button>
      {status && <p role="status">{status}</p>}
    </form>
  );
}

type Forum = ReturnType<typeof previewForums>[number];
export function DarkRooms() {
  const user = useAccount();
  return user ? <DarkDirectory /> : <ChatSignIn />;
}
function DarkDirectory() {
  const [forums, setForums] = useState<Forum[]>([]),
    [selected, setSelected] = useState("city"),
    [error, setError] = useState("");
  const [busy, setBusy] = useState(false),
    [revision, setRevision] = useState(0);
  useEffect(() => {
    let live = true;
    if (staticPreview) setPreviewRoom("dark", "city", "Portland city chat", true);
    const read = async () => {
      try {
        const data = staticPreview ? previewForums() : await request<Forum[]>(base + "/dark-directory");
        if (live) setForums(data);
      } catch (e) {
        if (live) setError((e as Error).message);
      }
    };
    void read();
    return () => {
      live = false;
    };
  }, [revision]);
  async function action(
    type: "join" | "leave" | "create" | "close" | "settings",
    id: string,
    name = "",
    settings: Parameters<typeof previewForumAction>[3] = {},
  ) {
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      const newId = staticPreview
        ? previewForumAction(type, String(id), name, settings)
        : (
            await request<{ id: string | number }>(base + "/dark-directory", "POST", {
              action: type,
              id,
              name,
              ...settings,
            })
          ).id;
      if (type === "create") setSelected(String(newId));
      if (type === "leave" || type === "close") setSelected("city");
      setRevision((v) => v + 1);
      publish();
      return true;
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }
  const f = forums.find((f) => String(f.id) === selected);
  return (
    <section className="dark-rooms inbox-content">
      <div className="room-choices" aria-label="ZayDark conversations">
        <button className="chip" aria-pressed={selected === "city"} onClick={() => setSelected("city")}>
          Portland city chat
        </button>
        {forums.map((f) => (
          <button
            key={f.id}
            className="chip"
            aria-pressed={selected === String(f.id)}
            onClick={() => setSelected(String(f.id))}
          >
            {f.name}
          </button>
        ))}
      </div>
      {selected === "city" ? (
        <RoomChat kind="dark" refId="city" title="Portland city chat" />
      ) : (
        f &&
        (f.joined ? (
          <>
            <RoomChat kind="dark" refId={f.id} title={f.name} />
            {f.owner ? (
              <>
                <button
                  className="btn-word"
                  onClick={() => {
                    if (window.confirm(f.members <= 15 ? "Delete this forum?" : "Step down as founder?"))
                      void action("close", f.id);
                  }}
                >
                  {f.members <= 15 ? "Delete forum" : "Step down"}
                </button>
              </>
            ) : (
              <button className="btn-word" disabled={busy} onClick={() => void action("leave", f.id)}>
                Leave forum
              </button>
            )}
          </>
        ) : (
          <div className="room-join">
            <h3>{f.name}</h3>
            {f.pending ? (
              <p>Join request sent.</p>
            ) : f.restricted ? (
              <FormCard title="Request to join">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    void action("join", f.id, String(new FormData(e.currentTarget).get("note")));
                  }}
                >
                  <label>
                    Note to moderators
                    <input name="note" required maxLength={200} />
                  </label>
                  <button className="btn-word" disabled={busy}>
                    Send request
                  </button>
                </form>
              </FormCard>
            ) : (
              <button className="btn-word" disabled={busy} onClick={() => void action("join", f.id)}>
                Join forum
              </button>
            )}
          </div>
        ))
      )}
      <FormCard title="Create a forum" closeOnSave>
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            const form = e.currentTarget,
              data = new FormData(form);
            if (await action("create", "", String(data.get("name")), { restricted: data.has("restricted") }))
              form.dispatchEvent(new Event("form-saved", { bubbles: true }));
          }}
        >
          <label>
            Forum name
            <input name="name" required maxLength={64} />
          </label>
          <label className="room-anon">
            <input name="restricted" type="checkbox" /> Require a join request
          </label>
          <button className="btn-word" disabled={busy}>
            Create forum
          </button>
          {error && <p role="alert">{error}</p>}
        </form>
      </FormCard>
      {error && <p role="alert">{error}</p>}
    </section>
  );
}
const reasons = ["Abuse of moderation tools", "Harassment", "Privacy", "Spam", "Other"];
function Moderators({
  id,
  data,
  settings,
  refresh,
}: {
  id: string | number;
  data: Governance;
  settings?: ModSettings;
  refresh: () => Promise<void>;
}) {
  const [error, setError] = useState(""),
    [queue, setQueue] = useState<{ member: string; name: string; note: string }[]>([]);
  const mine = data.seats.some((s) => s.mine),
    path = roomPath("dark", id);
  useEffect(() => {
    let live = true;
    if (mine && !staticPreview && String(id) !== "city")
      request<typeof queue>(base + "/dark-directory/" + id + "/requests")
        .then((r) => {
          if (live) setQueue(r);
        })
        .catch((e) => {
          if (live) setError(e.message);
        });
    return () => {
      live = false;
    };
  }, [mine, id]);
  async function act(action: string, seat: number, note = "", reason = "", options?: ModSettings) {
    try {
      if (staticPreview) previewGovern(id, action, seat, options);
      else await request(path + "/govern", "POST", { action, seat, note, reason, ...options });
      setError("");
      await refresh();
    } catch (e) {
      setError((e as Error).message);
    }
  }
  return (
    <details className="room-moderators">
      <summary>
        Moderators · {data.seats.filter((s) => s.occupied).length} / {data.seats.length}
      </summary>
      {data.seats.map((s) => (
        <div key={s.seat}>
          <span>
            Chair {s.seat} · {s.mine ? "You" : s.occupied ? "Admin" : "Open"}{" "}
          </span>
          {s.mine ? (
            <button className="btn-word" onClick={() => void act("resign", s.seat)}>
              Step down
            </button>
          ) : s.occupied && !s.voted ? (
            <FormCard title={"Impeach chair " + s.seat}>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const f = new FormData(e.currentTarget);
                  void act("impeach", s.seat, String(f.get("note")), String(f.get("reason")));
                }}
              >
                <label>
                  Reason
                  <select name="reason">
                    {reasons.map((r) => (
                      <option key={r}>{r}</option>
                    ))}
                  </select>
                </label>
                <label>
                  Optional note
                  <textarea name="note" maxLength={500} />
                </label>
                <button className="btn-word">Submit vote</button>
              </form>
            </FormCard>
          ) : !s.occupied && !mine && data.cooldown <= Date.now() ? (
            <button className="btn-word" onClick={() => void act("claim", s.seat)}>
              Claim chair {s.seat}
            </button>
          ) : null}
        </div>
      ))}
      {mine && (
        <FormCard title="Moderator settings">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const f = new FormData(e.currentTarget);
              void act("settings", 0, "", "", {
                autoDelete: Number(f.get("auto")),
                slow: Number(f.get("slow")),
                hold: Number(f.get("hold")),
              });
            }}
          >
            <label>
              Slow mode
              <select name="slow" defaultValue={settings?.slow || 0}>
                {[0, 10, 30, 60].map((n) => (
                  <option key={n} value={n}>
                    {n ? n + " seconds" : "Off"}
                  </option>
                ))}
              </select>
            </label>
            <label>
              New member hold
              <select name="hold" defaultValue={settings?.hold || 0}>
                {[0, 5, 15].map((n) => (
                  <option key={n} value={n}>
                    {n ? n + " minutes" : "Off"}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Auto-delete
              <select name="auto" defaultValue={settings?.autoDelete || 0}>
                {[0, 24, 168].map((n) => (
                  <option key={n} value={n}>
                    {n === 168 ? "7 days" : n ? "24 hours" : "Off"}
                  </option>
                ))}
              </select>
            </label>
            <button className="btn-word">Save settings</button>
          </form>
          {queue.map((q) => (
            <div key={q.member}>
              <p>
                {q.name} · {q.note}
              </p>
              <button
                className="btn-word"
                onClick={async () => {
                  try {
                    await request(base + "/dark-directory", "POST", {
                      action: "approve",
                      id,
                      member: q.member,
                    });
                    setQueue((v) => v.filter((r) => r.member !== q.member));
                  } catch (e) {
                    setError((e as Error).message);
                  }
                }}
              >
                Approve
              </button>
            </div>
          ))}
        </FormCard>
      )}
      {error && <p role="alert">{error}</p>}
    </details>
  );
}
const reportCategories = [
  "Under 18 or age games",
  "Non-consensual behavior",
  "Exact location or personal information",
  "Spam or scam",
  "Harassment, misgendering or deadnaming",
  "Impersonation",
  "Illegal solicitation",
  "Harmful image",
  "Other",
];
export function DarkReport({ kind, refId }: { kind: "profile" | "party"; refId: string | number }) {
  return (
    <><DarkBlock onBlock={async scope=>{
      if(staticPreview)localStorage.setItem("zaylist-2:demo-report:"+kind+":"+refId,JSON.stringify({scope}));
      else await request(base+"/dark-directory","POST",{action:"block",kind,ref:refId,scope});
      window.dispatchEvent(new Event("zaylist:dark-report"));publish();
    }}/><ReportForm
      title={"Report " + kind}
      dark
      onSubmit={async (reason, scope) => {
        if (staticPreview) {
          savePreviewReport(kind, refId, reason, scope);
          return;
        }
        await request(base + "/dark-directory", "POST", {
          action: "report",
          kind,
          ref: refId,
          reason,
          scope,
        });
        window.dispatchEvent(new Event("zaylist:dark-report"));publish();
      }}
    /></>
  );
}
function savePreviewReport(kind: string, ref: string | number, reason: string, scope: string) {
  localStorage.setItem("zaylist-2:demo-report:" + kind + ":" + ref, JSON.stringify({ reason, scope }));
  const id = Date.now();
  setPreviewRoom("system", id, "Report received · " + kind, true, { writable: false });
  previewSystemMessage(id, "Your report was saved on this device.");
  window.dispatchEvent(new Event("zaylist:dark-report"));
}
export function MessageReport({
  kind,
  refId,
  message,
}: {
  kind: RoomKind;
  refId: string | number;
  message: number;
}) {
  return (
    <>{["dark","party","match"].includes(kind)&&<DarkBlock onBlock={async scope=>{
      if(staticPreview){localStorage.setItem("zaylist-2:demo-report:"+kind+":"+refId+":"+message,JSON.stringify({scope}));if(kind==="match")localStorage.setItem("zaylist-2:demo-report:profile:"+refId,JSON.stringify({scope}));}
      else await request(roomPath(kind,refId)+"/report","POST",{action:"block",id:message,scope});
      window.dispatchEvent(new Event("zaylist:dark-report"));publish();
    }}/>}<ReportForm
      title="Report message"
      dark={["dark", "match", "party"].includes(kind)}
      onSubmit={async (reason, scope) => {
        if (staticPreview) {
          savePreviewReport(kind, refId + ":" + message, reason, scope);publish();
          return;
        }
        await request(
          kind === "dm" ? "/api/inbox/threads/" + refId + "/report" : roomPath(kind, refId) + "/report",
          "POST",
          { id: message, reason, scope },
        );
        publish();
      }}
    /></>
  );
}
function ReportForm({
  title,
  dark,
  onSubmit,
}: {
  title: string;
  dark: boolean;
  onSubmit: (reason: string, scope: string) => Promise<void>;
}) {
  const [status, setStatus] = useState(""),
    [busy, setBusy] = useState(false);
  return (
    <FormCard title={title}>
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          if (busy) return;
          setBusy(true);
          const form = e.currentTarget,
            data = new FormData(form);
          const details = String(data.get("details") || "").trim(),
            category = String(data.get("category") || "");
          try {
            await onSubmit(
              [category, details].filter(Boolean).join(" — "),
              String(data.get("scope") || "none"),
            );
            form.dispatchEvent(new Event("form-saved", { bubbles: true }));
            setStatus(
              staticPreview
                ? "Report saved on this device."
                : "Report received. Look for a response in your inbox.",
            );
          } catch (e) {
            setStatus((e as Error).message);
          } finally {
            setBusy(false);
          }
        }}
      >
        {dark && (
          <label>
            Reason
            <select name="category" required defaultValue="">
              <option value="">Choose a reason</option>
              {reportCategories.map((r) => (
                <option key={r}>{r}</option>
              ))}
            </select>
          </label>
        )}
        <label>
          {dark ? "Details (optional)" : "What happened?"}
          <textarea name="details" required={!dark} maxLength={dark ? 180 : 240} />
        </label>
        {dark && (
          <label>
            Block this member
            <select name="scope">
              <option value="none">Send report only</option>
              <option value="dark">Block in ZayDark</option>
              <option value="platform">Block across Zaylist</option>
            </select>
          </label>
        )}
        <button className="btn-word" disabled={busy}>
          Submit report
        </button>
        {status && <p role="status">{status}</p>}
      </form>
    </FormCard>
  );
}
export function PlaceRoom({ refId, title }: { refId: string | number; title: string }) {
  const user = useAccount(),
    rows = useRoomRows(),
    [error, setError] = useState(""),
    [busy, setBusy] = useState(false);
  const joined = rows.some((r) => r.kind === "place" && r.refId === String(refId));
  async function enter() {
    setBusy(true);
    setError("");
    try {
      if (staticPreview)
        setPreviewRoom("place", refId, title, true, { expires: checkinExpiresAt(Date.now()) });
      else {
        const p = await new Promise<GeolocationPosition>((resolve, reject) =>
          navigator.geolocation.getCurrentPosition(resolve, reject, {
            timeout: 12000,
            maximumAge: 0,
            enableHighAccuracy: true,
          }),
        );
        await request(roomPath("place", refId) + "/check-in", "POST", {
          lat: p.coords.latitude,
          lng: p.coords.longitude,
          accuracy: p.coords.accuracy,
        });
      }
      publish();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }
  if (!user) return <ChatSignIn />;
  return joined ? (
    <RoomChat kind="place" refId={refId} title={title} />
  ) : (
    <div>
      <button className="btn-word" disabled={busy} onClick={() => void enter()}>
        {busy
          ? "Checking location…"
          : staticPreview
            ? "Try a visible check-in"
            : "Check in visibly to join chat"}
      </button>
      {error && <p role="alert">{error}</p>}
    </div>
  );
}
