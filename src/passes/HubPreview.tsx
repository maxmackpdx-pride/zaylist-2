import { openAccount, useAccount } from "../you/account";
import { useState, type FormEvent } from "react";
import qr from "qrcode-generator";
import { useDropIns } from "../components/dropins/DropIns";
import FormCard from "../components/dropins/FormCard";
import { RoomChat } from "../inbox/RoomChat";
import { setPreviewRoom } from "../inbox/previewRooms";

const roles = {
  guest: "Guest",
  talent: "Talent",
  staff: "Staff",
  promoter: "Promoter",
  full: "Full Access",
  owner: "Owner",
};
type Role = keyof typeof roles;
type State = "invited" | "accepted" | "declined" | "transferred";
const stateLabels: Record<State, string> = {
  invited: "Invitation",
  accepted: "On the list",
  declined: "Declined",
  transferred: "Transferred",
};
const store = "zaylist-2:preview:pass";
function read(): State {
  const s = localStorage.getItem(store);
  return s && Object.hasOwn(stateLabels, s) ? (s as State) : "invited";
}
const eventName = "YES COACH · Anniversary";
const eventId = "hub-preview-yes-coach";
const poster = import.meta.env.BASE_URL + "board-posters/yes-coach-anniversary.webp";
function save(s: State) {
  localStorage.setItem(store, s);
  setPreviewRoom("event", eventId, eventName, s === "accepted");
  window.dispatchEvent(new Event("sample-pass-changed"));
}
function TicketCode() {
  const code = qr(0, "M");
  code.addData("ZAYLIST-DEMO:NOT-VALID-FOR-ADMISSION");
  code.make();
  return (
    <figure className="pass-code">
      <img src={code.createDataURL(6, 16)} width="180" height="180" alt="Demo guest pass QR code" />
      <figcaption>Sample pass · No door admission</figcaption>
    </figure>
  );
}
function Ticket({ preview = false }: { preview?: boolean }) {
  const [status, setStatus] = useState<State>(read),
    [gift, setGift] = useState(false);
  const drop = useDropIns();
  function change(next: State) {
    save(next);
    setStatus(next);
  }
  function transfer(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    change("transferred");
    setGift(false);
  }
  return (
    <article className="hub-ticket">
      <img className="hub-ticket-art" src={poster} alt="YES COACH anniversary flyer" />
      <div className="hub-ticket-stub">
        <span className="eyebrow">Personal guest pass · Demo</span>
        <h3>{eventName}</h3>
        <dl>
          <dt>Admission</dt>
          <dd>Guest list</dd>
          <dt>Status</dt>
          <dd>{stateLabels[status]}</dd>
        </dl>
        {!preview &&
          (status === "invited" ? (
            <div className="pass-actions">
              <button className="btn-word" onClick={() => change("accepted")}>
                Accept pass
              </button>
              <button className="btn-word" onClick={() => change("declined")}>
                Decline
              </button>
            </div>
          ) : status === "accepted" ? (
            <>
              <div className="pass-actions">
                <button
                  className="btn-word"
                  onClick={() =>
                    drop.open({
                      id: "sample-qr",
                      title: "Your pass",
                      presentation: "float",
                      content: (
                        <>
                          <TicketCode />
                          <button className="btn-word" onClick={() => drop.close("sample-qr")}>
                            Done
                          </button>
                        </>
                      ),
                    })
                  }
                >
                  Show pass QR
                </button>
                <button className="btn-word" onClick={() => setGift(true)}>
                  Transfer pass
                </button>
              </div>
              <details>
                <summary>Instructions</summary>
                <p>Open your QR at the door. The pass belongs to its current holder.</p>
              </details>
              <details>
                <summary>Event chat</summary>
                <RoomChat kind="event" refId={eventId} title={eventName} />
              </details>
            </>
          ) : (
            <button className="btn-word" onClick={() => change("invited")}>
              Reset demo invitation
            </button>
          ))}
      </div>
      {gift && (
        <FormCard title="Transfer sample pass" initiallyOpen onClose={() => setGift(false)}>
          <form className="pass-form" onSubmit={transfer}>
            <label>
              Recipient handle
              <input required pattern="@?[A-Za-z0-9_]{3,32}" name="handle" placeholder="@handle" />
            </label>
            <p>Transferring closes your sample pass on this device.</p>
            <button className="btn-word">Confirm transfer</button>
          </form>
        </FormCard>
      )}
    </article>
  );
}
function RoleView({ role }: { role: Role }) {
  const management = role === "owner" || role === "full";
  return (
    <section className="hub-role-preview">
      <p className="eyebrow">Read-only · Viewing as {roles[role]}</p>
      <details open>
        <summary>Personal</summary>
        <p>Your passes and invitations</p>
      </details>
      {role !== "guest" && (
        <details open>
          <summary>Hosting · {eventName}</summary>
          <ul>
            <li>Event Mode · Door scanner and team chat</li>
            <li>{role === "promoter" ? "Your guest list" : "Guest list"}</li>
            <li>{management ? "Allocate comps" : "Allocate within your allowance"}</li>
            {role !== "talent" && <li>Assigned tasks</li>}
            {(management || role === "promoter") && <li>Guest and talent messages</li>}
            <li>Event update · Account tier limits</li>
          </ul>
        </details>
      )}
      {management && (
        <details>
          <summary>Owner Desk</summary>
          <ul>
            <li>Team allowances</li>
            <li>Grant or revoke drink privileges</li>
            {role === "owner" && (
              <>
                <li>Comp pool and cap</li>
                <li>Run the draw</li>
                <li>Moderation queue</li>
              </>
            )}
          </ul>
        </details>
      )}
    </section>
  );
}
export default function HubPreview() {
  const { open } = useDropIns(),
    [role, setRole] = useState<Role | null>(null);
  const account = useAccount();
  if (!account)
    return (
      <section className="hub-workspace">
        <h2 className="eyebrow">Personal</h2>
        <p>Your passes and invitations live here.</p>
        <button className="btn-word" onClick={openAccount}>
          Enter demo profile
        </button>
      </section>
    );
  return (
    <section className="hub-workspace">
      {role ? (
        <>
          <label className="hub-role-label">
            See it as
            <select value={role} onChange={(e) => setRole(e.target.value as Role)}>
              {Object.entries(roles).map(([k, v]) => (
                <option value={k} key={k}>
                  {v}
                </option>
              ))}
            </select>
          </label>
          <RoleView role={role} />
          <button className="btn-word" onClick={() => setRole(null)}>
            Back to my Hub
          </button>
        </>
      ) : (
        <>
          <h2 className="eyebrow">Personal</h2>
          <button
            className="hub-pass-front"
            onClick={() => open({ id: "sample-guest-pass", title: "Guest pass", content: <Ticket /> })}
          >
            <img src={poster} alt="" />
            <span>
              <small className="eyebrow">Sample guest pass</small>
              <strong>{eventName}</strong>
              <small>Open pass</small>
            </span>
          </button>
          <button className="chip hub-see-as" onClick={() => setRole("guest")}>
            See it as · Role preview
          </button>
        </>
      )}
    </section>
  );
}
