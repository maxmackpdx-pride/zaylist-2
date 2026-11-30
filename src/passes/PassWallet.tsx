import { useCallback, useEffect, useRef, useState } from "react";
import qr from "qrcode-generator";
import AdminDesk from "../admin/AdminDesk";
import { AccessMessage } from "../community/Controls";
import { reasonText, request, staticPreview, useResource } from "../community/client";
import { fmtDayTime } from "../you/shared";
import {ActionForm,Fold} from "./PassForms";
import PassNameEditor from "./PassNameEditor";
import { EventRolePreview, RolePicker, type PreviewRole } from "./EventRolePreview";
import PartyOperations from "./PartyOperations";
import { ContactInvites, ClaimInvite, type Invite } from "./ContactInvites";
import { createPassQrReader } from "./readPassQr";
import "./passes.css";

type Listing = { id: number; title: string; venue: string | null; dateStart: string };
type Spot = Listing & {
  event: number;
  holder: string;
  canGift: boolean;
  ended: boolean;
  state: string;
  token: string | null;
  drinks: number;
  message: string;
  talentMessage: string;
};
type Rights = { role: string; allocate: boolean; edit: boolean; grantDrinks: boolean; allowance: number };
type Team = {
  event: Listing;
  ended: boolean;
  rights: Rights;
  entries: { id: number; state: string; name: string; handle: string; drinks: number; canRename: boolean }[];
  contactDelivery: { email: boolean; phone: boolean };
  invites: Invite[];
  roster: { handle: string; role: string; allowance: number; drinks: number }[];
  remaining: number;
  capacity: number;
  general: string;
  talent: string;
  drawAvailable: boolean;
  schedule: { days: number; daily: number | null } | null;
};
type Wallet = {
  spots: Spot[];
  teams: Listing[];
  canConfigure: boolean;
  canAdmin: boolean;
  wallet: { apple: boolean; google: boolean };
};
type Pending = { pendingPassId?: string | null; clearPendingPass?: () => void };

const stateLabels: Record<string, string> = {
  pending: "Invitation",
  accepted: "On the list",
  redeemed: "Admitted",
  declined: "Declined",
  gifted: "Gifted",
  removed: "Removed",
  expired: "Expired",
};
const base = "/api/passes";
function Handle({ label = "Member handle", optional = false }: { label?: string; optional?: boolean }) {
  return (
    <label>
      {label}
      <input
        name="handle"
        placeholder="@handle"
        autoCapitalize="none"
        autoComplete="off"
        required={!optional}
        maxLength={80}
      />
    </label>
  );
}
function Quantity({
  name,
  label,
  value,
  min = 0,
}: {
  name: string;
  label: string;
  value?: number;
  min?: number;
}) {
  return (
    <label>
      {label}
      <input name={name} type="number" min={min} max={100000} step={1} defaultValue={value} required />
    </label>
  );
}
function PassCode({ value }: { value: string }) {
  const code = qr(0, "M");
  code.addData(value);
  code.make();
  return (
    <figure className="pass-code">
      <img src={code.createDataURL(5, 20)} width={170} height={170} alt="Guest pass QR code" />
      <figcaption>
        <details>
          <summary>Manual door code</summary>
          <code>{value}</code>
        </details>
      </figcaption>
    </figure>
  );
}
function EventChat({ id }: { id: number }) {
  const path = base + "/chat/" + id,
    chat = useResource<{ id: number; handle: string; body: string; at: string }[]>(path, true);
  const [draft, setDraft] = useState("");
  if (!chat.data) return <AccessMessage error={chat.error} retry={chat.refresh} />;
  return (
    <section aria-label="Event chat">
      {chat.data.map((m) => (
        <p key={m.id}>
          <b>@{m.handle}</b> {m.body}
        </p>
      ))}
      {!chat.data.length && <p>No messages yet.</p>}
      <ActionForm
        path={path}
        button="Send message"
        build={() => ({ body: draft })}
        done={() => {
          setDraft("");
          chat.refresh();
        }}
      >
        <label>
          Message
          <input value={draft} maxLength={1500} required onChange={(e) => setDraft(e.target.value)} />
        </label>
      </ActionForm>
    </section>
  );
}
function GuestSpot({
  spot,
  providers,
  refresh,
  highlight,
}: {
  spot: Spot;
  providers: Wallet["wallet"];
  refresh: () => void;
  highlight: boolean;
}) {
  const path = base + "/spot/" + spot.id,
    canChange = !spot.ended && ["pending", "accepted"].includes(spot.state);
  const [open, setOpen] = useState(false);
  const holder = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    if (highlight) {
      setOpen(true);
      holder.current?.scrollIntoView({ block: "nearest" });
      holder.current?.querySelector("summary")?.focus();
    }
  }, [highlight]);
  return (
    <details
      className="pass-card pass-wallet-card"
      ref={holder}
      open={open}
      onToggle={(e) => setOpen(e.currentTarget.open)}
    >
      <summary>
        <span className="display pass-card-title">{spot.title}</span>
        <span className="pass-card-sub">
          {stateLabels[spot.state]}
          {spot.ended ? " · Event ended" : ""}
        </span>
      </summary>
      <p>{spot.holder}</p>
      <p>{[spot.venue, fmtDayTime(spot.dateStart)].filter(Boolean).join(" · ")}</p>
      {spot.message && <p>{spot.message}</p>}
      {spot.talentMessage && <p>{spot.talentMessage}</p>}
      {spot.token && (
        <>
          <PassCode value={spot.token} />
          <p>
            {spot.drinks} drink {spot.drinks === 1 ? "comp" : "comps"} remaining
          </p>
          <div className="pass-actions">
            <a className="btn-word" href={path + "/file/pdf"} download>
              Download PDF
            </a>
            {providers.apple && (
              <a className="btn-word" href={path + "/file/apple"}>
                Add to Apple Wallet
              </a>
            )}
            {providers.google && (
              <a className="btn-word" href={path + "/file/google"}>
                Add to Google Wallet
              </a>
            )}
          </div>
          <details>
            <summary>Replace pass code</summary>
            <ActionForm
              path={path}
              button="Replace code"
              confirm="Replace this code? Previously saved passes will stop working."
              build={() => ({ action: "regenerate" })}
              done={refresh}
            />
          </details>
        </>
      )}
      {!spot.ended && spot.state === "pending" && (
        <ActionForm path={path} button="Accept spot" build={() => ({ action: "accept" })} done={refresh} />
      )}
      {canChange && (
        <Fold name={spot.canGift ? "Gift or decline" : "Decline spot"}>
          {spot.canGift && (
            <ActionForm
              path={path}
              button="Gift spot"
              confirm="Give this spot to the named member? Your pass will close."
              build={(f) => ({ action: "gift", handle: f.get("handle") })}
              done={refresh}
            >
              <Handle />
            </ActionForm>
          )}
          <ActionForm
            path={path}
            button="Decline spot"
            confirm="Decline this spot and return it to the guest list?"
            build={() => ({ action: "decline" })}
            done={refresh}
          />
        </Fold>
      )}
      {["accepted", "redeemed"].includes(spot.state) && (
        <Fold name="Event chat">
          <EventChat id={spot.event} />
        </Fold>
      )}
    </details>
  );
}
function Scanner({ id, refresh }: { id: number; refresh: () => void }) {
  const [code, setCode] = useState(""),
    [inspected, setInspected] = useState(""),
    [busy, setBusy] = useState(false),
    [camera, setCamera] = useState(false);
  const [report, setReport] = useState(""),
    [remaining, setRemaining] = useState(0);
  const video = useRef<HTMLVideoElement>(null);
  const inFlight = useRef(false);
  const generation = useRef(0);
  const drinkAttempt = useRef<{token:string; id:string} | null>(null);

  useEffect(() => () => { generation.current++; }, [id]);
  const scan = useCallback(async (action:"inspect" | "admit" | "drink", rawCode:string) => {
    const token = rawCode.trim();
    if (inFlight.current || !token) return;
    inFlight.current = true;
    const version = ++generation.current;
    setBusy(true);
    setReport(action === "inspect" ? "Checking pass…" : "");
    if (action === "inspect") setInspected("");
    if (action === "drink" && drinkAttempt.current?.token !== token) {
      drinkAttempt.current = {token, id:crypto.randomUUID()};
    }
    try {
      const result = await request<{message:string; name:string; remaining:number}>(
        base + "/team/" + id + "/scan", "POST",
        {token, action, requestId:action === "drink" ? drinkAttempt.current?.id : undefined},
      );
      if (version !== generation.current) return;
      setInspected(token);
      setReport(result.name + " · " + result.message);
      setRemaining(result.remaining);
      if (action === "drink") drinkAttempt.current = null;
      refresh();
    } catch (error) {
      if (version !== generation.current) return;
      setReport(reasonText(error));
      if (action === "inspect" || [403,404,409].includes((error as {status?:number}).status || 0)) {
        setInspected("");
        refresh();
      }
    } finally {
      if (version === generation.current) {
        inFlight.current = false;
        setBusy(false);
      }
    }
  }, [id, refresh]);

  useEffect(() => {
    if (!camera) return;
    let alive = true,
      stream: MediaStream | undefined,
      timer = 0;
    const start = async () => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "environment" },
          audio: false,
        });
        if (!alive || !video.current) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }
        video.current.srcObject = stream;
        await video.current.play();
        const readQr = await createPassQrReader();
        const readFrame = async () => {
          if (!alive || !video.current) return;
          try {
            const match = await readQr(video.current);
            if (!alive) return;
            if (match?.trim()) {
              setCode(match);
              setCamera(false);
              void scan("inspect", match);
              return;
            }
            timer = window.setTimeout(readFrame, 200);
          } catch {
            if (alive) {
              setReport("Camera could not read this code. Enter it below.");
              setCamera(false);
            }
          }
        };
        void readFrame();
      } catch {
        if (alive) {
          setReport("Camera unavailable. Enter the door code below.");
          setCamera(false);
        }
      }
    };
    void start();
    return () => {
      alive = false;
      clearTimeout(timer);
      stream?.getTracks().forEach((t) => t.stop());
    };
  }, [camera, scan]);

  return (
    <section className="pass-form" aria-label="Door scanner">
      {window.isSecureContext && typeof navigator.mediaDevices?.getUserMedia === "function" && (
        <button className="btn-word" disabled={busy} onClick={() => {
          setReport("");
          setInspected("");
          setCamera(!camera);
        }}>
          {camera ? "Stop camera" : "Scan with camera"}
        </button>
      )}
      {camera && <video ref={video} muted playsInline aria-label="QR scanner camera" />}
      <label>
        Door code
        <input
          value={code}
          disabled={busy || camera}
          autoCapitalize="none"
          autoComplete="off"
          onChange={(e) => {
            setCode(e.target.value);
            setInspected("");
            setReport("");
          }}
        />
      </label>
      <button className="btn-word" disabled={busy || camera || !code.trim()} onClick={() => scan("inspect", code)}>
        Check pass
      </button>
      {report && <p role="status">{report}</p>}
      {!camera && inspected && inspected === code.trim() && (
        <>
          <p>{remaining} drinks remaining</p>
          <div className="pass-actions">
            <button className="btn-word" disabled={busy} onClick={() => scan("admit", code)}>
              Admit guest
            </button>
            {remaining > 0 && (
              <button className="btn-word" disabled={busy} onClick={() => scan("drink", code)}>
                Serve one drink
              </button>
            )}
          </div>
        </>
      )}
    </section>
  );
}
function Hosting({ id }: { id: number }) {
  const path = base + "/team/" + id,
    team = useResource<Team>(path, true);
  const [preview,setPreview] = useState<PreviewRole|null>(null);
  const [renameNotice, setRenameNotice] = useState("");
  if (!team.data) return <AccessMessage error={team.error} retry={team.refresh} />;
  const t = team.data,
    r = t.rights;
  const canInvite = r.allocate || r.allowance > 0;
  if (r.role === "owner" && preview) return <section className="pass-team">
    <RolePicker value={preview} onChange={setPreview}/>
    <EventRolePreview id={id} role={preview} exit={()=>setPreview(null)}/>
  </section>;
  return (
    <section className="pass-team">
      {r.role === "owner" && <RolePicker value={null} onChange={setPreview}/>}
      <div className="pass-rename-notice" role="status">{renameNotice}</div>
      <p>{t.ended ? "Event ended" : t.remaining + " of " + t.capacity + " guest spots available"}</p>
      {!t.ended && (
        <>
          <Fold name="Door and bar">
            <Scanner key={id} id={id} refresh={team.refresh} />
          </Fold>
          {canInvite && (
            <Fold name="Invite a guest">
              <ActionForm
                path={path + "/invite"}
                button="Send guest spot"
                build={(f) => ({ handle: f.get("handle"), drinks: Number(f.get("drinks") || 0) })}
                done={team.refresh}
              >
                <Handle />
                {r.grantDrinks && <Quantity name="drinks" label="Drink comps" value={0} />}
              </ActionForm>
            </Fold>
          )}
          {(canInvite || t.invites.length > 0) && (
            <Fold name="Invite someone without an account">
              <ContactInvites
                path={path}
                enabled={t.contactDelivery}
                invites={t.invites}
                canInvite={canInvite}
                reportRename={setRenameNotice}
                refresh={team.refresh}
              />
            </Fold>
          )}
          {r.allocate && (
            <Fold name="Guest list settings">
              <ActionForm
                path={path + "/config"}
                button="Save spot limit"
                build={(f) => ({ capacity: Number(f.get("capacity")) })}
                done={team.refresh}
              >
                <Quantity name="capacity" label="Total spot limit" value={t.capacity} />
              </ActionForm>
              {t.drawAvailable && (
                <ActionForm
                  path={path + "/draw"}
                  button="Draw from RSVPs"
                  build={(f) => ({ count: Number(f.get("count")) })}
                  done={team.refresh}
                >
                  <Quantity name="count" label="Spots to award" min={1} />
                </ActionForm>
              )}
              {t.drawAvailable && (
                <ActionForm
                  path={path + "/schedule"}
                  button="Save draw schedule"
                  build={(f) => ({
                    days: f.get("days") === "" ? null : Number(f.get("days")),
                    daily: f.get("daily") === "" ? null : Number(f.get("daily")),
                  })}
                  done={team.refresh}
                >
                  <label>
                    Days before the event to draw
                    <input
                      type="number"
                      name="days"
                      min={0}
                      max={100000}
                      defaultValue={t.schedule?.days ?? ""}
                      placeholder="Leave empty for manual draws"
                    />
                  </label>
                  <label>
                    Daily spot limit (optional)
                    <input
                      type="number"
                      name="daily"
                      min={1}
                      max={100000}
                      defaultValue={t.schedule?.daily ?? ""}
                    />
                  </label>
                </ActionForm>
              )}
            </Fold>
          )}
          {r.allocate && (
            <Fold name="Team and allowances">
              {t.roster.map((p) => (
                <p key={p.handle}>
                  @{p.handle} · {p.role} · {p.allowance} spots{p.drinks ? " · May grant drinks" : ""}
                </p>
              ))}
              <ActionForm
                path={path + "/roster"}
                button="Save team member"
                build={(f) => ({
                  handle: f.get("handle"),
                  role: f.get("role"),
                  allowance: Number(f.get("allowance")),
                  drinks: f.has("drinks"),
                })}
                done={team.refresh}
              >
                <Handle />
                <label>
                  Event role
                  <select name="role">
                    <option value="staff">Staff</option>
                    <option value="promoter">Promoter</option>
                    <option value="talent">Talent</option>
                    {r.role === "owner" && <option value="full">Full Zay’list access</option>}
                    <option value="remove">Remove access</option>
                  </select>
                </label>
                <Quantity name="allowance" label="Personal spot allowance" value={0} />
                <label className="pass-check">
                  <input type="checkbox" name="drinks" /> May grant drinks
                </label>
              </ActionForm>
            </Fold>
          )}
          {r.edit && (
            <Fold name="Guest messages">
              <ActionForm
                path={path + "/messages"}
                button="Save messages"
                build={(f) => ({ general: f.get("general"), talent: f.get("talent") })}
                done={team.refresh}
              >
                <label>
                  For accepted guests
                  <textarea name="general" maxLength={1500} defaultValue={t.general} />
                </label>
                <label>
                  For talent
                  <textarea name="talent" maxLength={1500} defaultValue={t.talent} />
                </label>
              </ActionForm>
            </Fold>
          )}
        </>
      )}
      <Fold name={"Guest list (" + t.entries.length + ")"}>
        {t.entries.length === 0 && <p>No guest spots allocated yet.</p>}
        {t.entries.map((s) => (
          <div key={s.id} className="pass-entry">
            <b>{s.name || "@" + s.handle}</b>
            <p>
              {stateLabels[s.state]} · {s.drinks} drink comps granted
            </p>
            <PassNameEditor path={path + "/entry"} spot={s.id} name={s.name}
              allowed={s.canRename} refresh={team.refresh} report={setRenameNotice}/>
            {!t.ended && r.grantDrinks && (
              <ActionForm
                path={path + "/entry"}
                button="Update drinks"
                build={(f) => ({ spot: s.id, action: "drinks", drinks: Number(f.get("drinks")) })}
                done={team.refresh}
              >
                <Quantity name="drinks" label="Drink limit" value={s.drinks} />
              </ActionForm>
            )}
            {!t.ended && r.edit && (
              <ActionForm
                path={path + "/entry"}
                button="Remove spot"
                confirm={"Remove " + s.name + " from this guest list and revoke their code?"}
                build={() => ({ spot: s.id, action: "remove" })}
                done={team.refresh}
              />
            )}
          </div>
        ))}
      </Fold>
      <Fold name="Party operations"><PartyOperations id={id} onChanged={team.refresh}/></Fold>
      <Fold name="Event chat">
        <EventChat id={id} />
      </Fold>
    </section>
  );
}
function Configure({ refresh }: { refresh: () => void }) {
  const choices = useResource<Listing[]>(base + "/events");
  if (!choices.data) return <AccessMessage error={choices.error} retry={choices.refresh} />;
  if (!choices.data.length) return <p>No upcoming events available to configure.</p>;
  return (
    <ActionForm
      path={base + "/configure"}
      button="Create guest list"
      build={(f) => ({
        event: Number(f.get("event")),
        capacity: Number(f.get("capacity")),
        handle: f.get("handle"),
      })}
      done={() => {
        refresh();
        choices.refresh();
      }}
    >
      <label>
        Event
        <select name="event" required defaultValue="">
          <option value="" disabled>
            Choose event
          </option>
          {choices.data.map((e) => (
            <option key={e.id} value={e.id}>
              {e.title} · {fmtDayTime(e.dateStart)}
            </option>
          ))}
        </select>
      </label>
      <Quantity name="capacity" label="Guest spot limit" min={1} />
      <Handle label="Host handle (defaults to you)" optional />
    </ActionForm>
  );
}
export default function PassWallet(props: Pending) {
  const [session, setSession] = useState(0);
  useEffect(() => {
    const clear = () => setSession((value) => value + 1);
    window.addEventListener("account-changed", clear);
    return () => window.removeEventListener("account-changed", clear);
  }, []);
  return <PersonalWallet key={session} {...props} />;
}
function PersonalWallet({ pendingPassId, clearPendingPass }: Pending) {
  const wallet = useResource<Wallet>(base, true);
  const readClaim = () => /^#invite=([a-zA-Z0-9_-]{43})$/.exec(location.hash)?.[1] || "";
  const [claim, setClaim] = useState(readClaim);
  useEffect(() => {
    const read = () => setClaim(readClaim());
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);
  const [selected, setSelected] = useState<number | null>(null),
    [activeInvite, setActiveInvite] = useState<string | null>(null);
  useEffect(() => {
    if (pendingPassId) {
      setActiveInvite(String(pendingPassId));
      clearPendingPass?.();
      wallet.refresh();
    }
  }, [pendingPassId, clearPendingPass, wallet.refresh]);
  if (staticPreview)
    return (
      <section>
        <h2 className="hub-section-title eyebrow">Guest passes</h2>
        <div className="stub-note">
          <b>Static preview</b>Guest invitations and door scans require the server-backed sandbox.
        </div>
      </section>
    );
  if (!wallet.data)
    return (
      <section>
        <h2 className="hub-section-title eyebrow">Guest passes</h2>
        {claim && <p>Sign in or create an account to claim this private invitation.</p>}
        <AccessMessage error={wallet.error} retry={wallet.refresh} />
      </section>
    );
  const w = wallet.data;
  return (
    <div className="pass-wallet">
      <h2 className="hub-section-title eyebrow">Guest passes</h2>
      {claim && (
        <ClaimInvite
          claim={claim}
          onClaim={(spot) => {
            history.replaceState(null, "", location.pathname + location.search);
            setClaim("");
            setActiveInvite(String(spot));
            wallet.refresh();
          }}
        />
      )}
      {!w.spots.length && <p className="search-hint">Your guest invitations will appear here.</p>}
      {activeInvite && !w.spots.some((s) => String(s.id) === activeInvite) && (
        <p role="status">This guest invitation is unavailable.</p>
      )}
      {w.spots.map((s) => (
        <GuestSpot
          key={s.id}
          spot={s}
          providers={w.wallet}
          refresh={wallet.refresh}
          highlight={String(s.id) === activeInvite}
        />
      ))}
      {(w.teams.length > 0 || w.canConfigure) && (
        <>
          <h2 className="hub-section-title eyebrow">Hosting</h2>
          {w.teams.map((e) => (
            <div key={e.id}>
              <button
                className="btn-word pass-team-toggle"
                aria-expanded={selected === e.id}
                onClick={() => setSelected(selected === e.id ? null : e.id)}
              >
                {e.title}
              </button>
              {selected === e.id && <Hosting key={e.id} id={e.id} />}
            </div>
          ))}
          {w.canConfigure && (
            <Fold name="Set up a guest list">
              <Configure refresh={wallet.refresh} />
            </Fold>
          )}
        </>
      )}
      {w.canAdmin && (
        <>
          <h2 className="hub-section-title eyebrow">Owner Desk</h2>
          <AdminDesk />
        </>
      )}
    </div>
  );
}
