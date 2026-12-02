import { useEffect, useRef, useState } from "react";
import {useDropIns} from "../components/dropins/DropIns";
import {EventRolePreview,RolePicker,type PreviewRole} from "./EventRolePreview";
import {RoomChat, useRoomRows} from "../inbox/RoomChat";
import PassNameEditor from "./PassNameEditor";
import EventUpdate from "./EventUpdate";
import HubPreview from "./HubPreview";
import GuestPassEntry from "./GuestPassEntry";
import qr from "qrcode-generator";
import AdminDesk from "../admin/AdminDesk";
import { AccessMessage } from "../community/Controls";
import { reasonText, request, staticPreview, useResource } from "../community/client";
import { fmtDayTime } from "../you/shared";
import {ActionForm,Fold} from "./PassForms";
import PartyOperations from "./PartyOperations";
import { ContactInvites, ClaimInvite, type Invite } from "./ContactInvites";
import "./passes.css";

type Listing = { id: number; title: string; venue: string | null; dateStart: string };
type Spot = Listing & {
  event: number;
  holder: string;
  ended: boolean;
  state: string;
  token: string | null;
  drinks: number;
  canGift:boolean;
  message: string;
  talentMessage: string;
};
type Rights = { role: string; allocate: boolean; edit: boolean; grantDrinks: boolean; allowance: number };
type Team = {
  event: Listing;
  ended: boolean;
  rights: Rights;
  entries: { id: number; state: string; canRename:boolean; name: string; handle: string; drinks: number }[];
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
  canDesk:boolean;
  deskEvents:number[];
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
function EventChat({id,staff=false}:{id:number;staff?:boolean}) {
  const kind=staff?"staff":"event";
  const row=useRoomRows().find(r=>r.kind===kind && r.refId===String(id));
  return row?<RoomChat kind={kind} refId={id} title={row.title}/>:<p>Chat opens 48 hours before doors.</p>;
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
  const path = base + "/spot/" + spot.id, canChange=spot.canGift;
  const [open, setOpen] = useState(false);
  const holder = useRef<HTMLDetailsElement>(null);
  const drop=useDropIns();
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
          <button className="btn-word" onClick={()=>drop.open({id:"qr-"+spot.id,title:"Your pass",presentation:"float",content:<><h3>{spot.title}</h3><PassCode value={spot.token}/><button className="btn-word" onClick={()=>drop.close("qr-"+spot.id)}>Done</button></>})}>Show pass QR</button>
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
        <Fold name="Gift or decline">
          <ActionForm
            path={path}
            button="Gift spot"
            confirm="Give this spot to the named member? Your pass will close."
            build={(f) => ({ action: "gift", handle: f.get("handle") })}
            done={refresh}
          >
            <Handle />
          </ActionForm>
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
type BarcodeReader = new (options: { formats: string[] }) => {
  detect: (video: HTMLVideoElement) => Promise<{ rawValue: string }[]>;
};
function Scanner({ id, refresh }: { id: number; refresh: () => void }) {
  const [code, setCode] = useState(""),
    [inspected, setInspected] = useState(""),
    [busy, setBusy] = useState(false),
    [camera, setCamera] = useState(false);
  const [report, setReport] = useState(""),
    [remaining, setRemaining] = useState(0);
  const video = useRef<HTMLVideoElement>(null),
    key = useRef<string | null>(null);
  const detector = (window as Window & { BarcodeDetector?: BarcodeReader }).BarcodeDetector;
  useEffect(() => {
    if (!camera || !detector) return;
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
        const reader = new detector({ formats: ["qr_code"] });
        video.current.srcObject = stream;
        await video.current.play();
        const scan = async () => {
          if (!alive || !video.current) return;
          try {
            const [match] = await reader.detect(video.current);
            if (!alive) return;
            if (match) {
              setCode(match.rawValue);
              setInspected("");
              key.current = null;
              setCamera(false);
              return;
            }
            timer = window.setTimeout(scan, 200);
          } catch {
            if (alive) {
              setReport("Camera could not read this code. Enter it below.");
              setCamera(false);
            }
          }
        };
        void scan();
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
  }, [camera, detector]);
  async function scan(action: string) {
    if (busy || !code.trim()) return;
    setBusy(true);
    setReport("");
    key.current ??= crypto.randomUUID();
    try {
      const result = await request<{ message: string; name: string; remaining: number }>(
        base + "/team/" + id + "/scan",
        "POST",
        { token: code.trim(), action, requestId: key.current },
      );
      setInspected(code.trim());
      setReport(result.message);
      setRemaining(result.remaining);
      key.current = null;
      refresh();
    } catch (e) {
      setReport(reasonText(e));
      if ((e as { status?: number }).status === 404) setInspected("");
    } finally {
      setBusy(false);
    }
  }
  return (
    <section className="pass-form" aria-label="Door scanner">
      {detector && navigator.mediaDevices && (
        <button className="btn-word" onClick={() => setCamera(!camera)}>
          {camera ? "Stop camera" : "Scan with camera"}
        </button>
      )}
      {camera && <video ref={video} muted playsInline aria-label="QR scanner camera" />}
      <label>
        Door code
        <input
          value={code}
          autoCapitalize="none"
          autoComplete="off"
          onChange={(e) => {
            setCode(e.target.value);
            setInspected("");
            setReport("");
            key.current = null;
          }}
        />
      </label>
      <button className="btn-word" disabled={busy || !code.trim()} onClick={() => scan("inspect")}>
        Check pass
      </button>
      {report && <p role="status">{report}</p>}
      {inspected && inspected === code.trim() && (
        <>
          <p>{remaining} drinks remaining</p>
          <div className="pass-actions">
            <button className="btn-word" disabled={busy} onClick={() => scan("admit")}>
              Admit guest
            </button>
            {remaining > 0 && (
              <button className="btn-word" disabled={busy} onClick={() => scan("drink")}>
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
  const [renameFeedback,setRenameFeedback]=useState("");
  const [preview,setPreview] = useState<PreviewRole|null>(null);
  if (!team.data) return <AccessMessage error={team.error} retry={team.refresh} />;
  const t = team.data,
    r = t.rights;
  if (r.role === "owner" && preview) return <section className="pass-team">
    <RolePicker value={preview} onChange={setPreview} />
    <EventRolePreview id={id} role={preview} exit={()=>setPreview(null)} />
  </section>;
  return (
    <section className="pass-team">
      <span className="eyebrow">Event access · {r.role}</span>
      {r.role === "owner" && <RolePicker value={null} onChange={setPreview} />}
      <p>{t.ended ? "Event ended" : t.remaining + " of " + t.capacity + " guest spots available"}</p>
      {!t.ended && (
        <>
          <Fold name="Event Mode · Door and bar">
            <Scanner id={id} refresh={team.refresh} />
            <EventChat id={id} staff/>
          </Fold>
          {(r.allocate || r.allowance > 0) && (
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
          {(r.allocate || r.allowance > 0 || t.invites.length > 0) && (
            <Fold name="Invite someone without an account">
              <ContactInvites
                path={path}
                reportRename={setRenameFeedback}
                enabled={t.contactDelivery}
                invites={t.invites}
                canInvite={r.allocate || r.allowance > 0}
                refresh={team.refresh}
              />
            </Fold>
          )}
          {r.role==="owner" && (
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
      {renameFeedback && <p role="status">{renameFeedback}</p>}
      <Fold name={"Guest list (" + t.entries.length + ")"}>
        {t.entries.length === 0 && <p>No guest spots allocated yet.</p>}
        {t.entries.map((s) => (
          <div key={s.id} className="pass-entry">
            <b>{s.name || "@" + s.handle}</b>
            <p>
              {stateLabels[s.state]} · {s.drinks} drink comps granted
            </p>
            <PassNameEditor path={path+"/entry"} spot={s.id} name={s.name} allowed={s.canRename} refresh={team.refresh} report={setRenameFeedback}/>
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
      {r.role!=="talent" && <Fold name="Party operations"><PartyOperations id={id} onChanged={team.refresh}/></Fold>}
      {!t.ended && <EventUpdate id={id}/>}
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
function PassDetail({id}:{id:number}) {
  const wallet = useResource<Wallet>(base,true);
  if (!wallet.data) return <AccessMessage error={wallet.error} retry={wallet.refresh} />;
  const spot = wallet.data.spots.find(spot=>spot.id===id);
  if (!spot) return <p role="status">This guest invitation is unavailable.</p>;
  return <GuestSpot spot={spot} providers={wallet.data.wallet} refresh={wallet.refresh} highlight />;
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
  const {open} = useDropIns();
  const [view,setView] = useState("Personal");
  const [enteredDesk,setEnteredDesk] = useState(false);
  const [limit,setLimit] = useState(8);
  const [activeInvite,setActiveInvite] = useState<string|null>(null);
  useEffect(() => {
    if (!pendingPassId || !wallet.data) return;
    const spot = wallet.data.spots.find(spot=>String(spot.id)===pendingPassId);
    setView("Personal");
    setActiveInvite(pendingPassId);
    clearPendingPass?.();
    if (spot) open({id:"pass-"+spot.id,title:spot.title,content:<PassDetail id={spot.id}/>});
  },[pendingPassId, clearPendingPass, wallet.data, open]);
  if (staticPreview) return <HubPreview/>;
  if (!wallet.data && wallet.error?.status === 401) return <GuestPassEntry claim={!!claim} />;
  if (!wallet.data)
    return (
      <section>
        <h2 className="hub-section-title eyebrow">Guest passes</h2>
        {claim && <p>Sign in or create an account to claim this private invitation.</p>}
        <AccessMessage error={wallet.error} retry={wallet.refresh} />
      </section>
    );
  const w = wallet.data;
  const sections = ["Personal", ...(w.teams.length || w.canConfigure ? ["Hosting"] : []), ...(w.canDesk ? ["Owner Desk"] : [])];
  const selected = claim || !sections.includes(view) ? "Personal" : view;
  return (
    <div className="pass-wallet hub-workspace">
      <nav className="hub-view-rail" aria-label="Hub views">{sections.map(section=>
        <button key={section} type="button" className="chip" aria-pressed={section===selected}
          onClick={()=>{setView(section);setLimit(8);setEnteredDesk(false);}}>{section}</button>)}</nav>
      {selected==="Personal" && <>
        <h2 className="hub-section-title eyebrow">Guest passes</h2>
        {claim && <ClaimInvite claim={claim} onClaim={spot=>{
          history.replaceState(null,"",location.pathname+location.search);
          setClaim(""); setActiveInvite(String(spot)); wallet.refresh();
          open({id:"pass-"+spot,title:"Guest pass",content:<PassDetail id={spot}/>});
        }} />}
        {!w.spots.length && <p className="hub-access-note">Your guest invitations will appear here.</p>}
        {activeInvite && !w.spots.some(s=>String(s.id)===activeInvite) && <p role="status">This guest invitation is unavailable.</p>}
        <div className="hub-tool-rail" aria-label="Your passes">
          {w.spots.slice(0,limit).map(spot=><button key={spot.id} type="button" className="hub-tool-card"
            onClick={()=>open({id:"pass-"+spot.id,title:spot.title,content:<PassDetail id={spot.id}/>})}>
            <span className="eyebrow">{stateLabels[spot.state] || spot.state}</span><strong>{spot.title}</strong>
            <span>{[spot.venue,fmtDayTime(spot.dateStart)].filter(Boolean).join(" · ")}</span>
          </button>)}
        </div>
        {w.spots.length>limit && <button className="btn-word" onClick={()=>setLimit(n=>n+8)}>More passes</button>}
      </>}
      {selected==="Hosting" && <>
        <h2 className="hub-section-title eyebrow">Assigned events</h2>
        <div className="hub-tool-rail" aria-label="Assigned events">{w.teams.slice(0,limit).map(event=>
          <button key={event.id} type="button" className="hub-tool-card" onClick={()=>open({
            id:"event-team-"+event.id,title:event.title,content:<Hosting id={event.id}/>
          })}><span className="eyebrow">Event team</span><strong>{event.title}</strong>
          <span>{[event.venue,fmtDayTime(event.dateStart)].filter(Boolean).join(" · ")}</span></button>)}</div>
        {w.teams.length>limit && <button className="btn-word" onClick={()=>setLimit(n=>n+8)}>More events</button>}
        {w.canConfigure && <Fold name="Set up a guest list"><Configure refresh={wallet.refresh}/></Fold>}
      </>}
      {selected==="Owner Desk" && w.canDesk && (enteredDesk ? <>
        <button className="btn-word" onClick={()=>{setEnteredDesk(false);setView("Personal");}}>Back to Hub</button>
        {w.teams.filter(e=>w.deskEvents.includes(e.id)).map(e=><button key={e.id} className="hub-tool-card" onClick={()=>open({id:"desk-event-"+e.id,title:e.title,content:<Hosting id={e.id}/>})}><strong>{e.title}</strong><span>Team and allowances</span></button>)}
        {w.canAdmin ? <AdminDesk/> : !w.deskEvents.length && <p>No assigned events to manage.</p>}
      </> : <section><h2 className="display">Enter the Owner Desk</h2><p>Changes here affect your event team and their guest privileges.</p>
        <button className="btn-word" onClick={()=>setEnteredDesk(true)}>Enter desk</button>
        <button className="btn-word" onClick={()=>setView("Personal")}>Back to Hub</button></section>)}
    </div>
  );
}
