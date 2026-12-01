import {useState} from "react";
import {useDropIns} from "../components/dropins/DropIns";

const roleNames = {
  guest: "Guest", talent: "Talent", staff: "Staff", promoter: "Promoter", full: "Full access", owner: "Owner",
};
type Role = keyof typeof roleNames;
const guest = [["Personal pass", "Invitation, event instructions and admission status"]];
const crew = [["Door and bar", "Check a pass against this event’s guest list"], ["Event chat", "Talk to the assigned event team"], ["My assignments", "View tasks and operating procedures for this event"]];
const editor = [["Guest messages", "Manage general and talent instructions"], ["Guest list", "Update the guests assigned to your list"]];
const manager = [["Team and allowances", "Assign guest-list spots and drink privileges"], ["Guest list settings", "Configure the guest capacity and draw"]];
const owner = [["Party operations", "Assign tasks, save party templates and preview team views"], ["Owner Desk", "Review sandbox registrations, counts and moderation"]];
const talent = [["Talent instructions", "Read the event’s talent note when you hold its pass"]];

function sampleEntries(role: Role) {
  const entries = [...guest];
  if (role !== "guest") entries.push(...crew);
  if (role === "talent") entries.push(...talent);
  if (role === "promoter" || role === "full" || role === "owner") entries.push(...editor);
  if (role === "full" || role === "owner") entries.push(...manager);
  if (role === "owner") entries.push(...owner);
  return entries;
}

export default function HubPreview() {
  const [role,setRole] = useState<Role>("guest");
  const {open} = useDropIns();
  return <section className="hub-workspace">
    <label className="hub-role-label">Preview role
      <select value={role} onChange={e=>setRole(e.target.value as Role)}>
        {Object.entries(roleNames).map(([key,label])=><option key={key} value={key}>{label}</option>)}
      </select>
    </label>
    <p className="hub-access-note">Read-only example. Your account and event assignments determine the tools in the connected Hub.</p>
    <div className="hub-tool-rail" aria-label={roleNames[role]+" example tools"}>
      {sampleEntries(role).map(([title,detail])=><button key={title} className="hub-tool-card"
        onClick={()=>open({id:"sample-hub-"+role+"-"+title,title,content:<section className="hub-preview-detail">
          <span className="eyebrow">Role preview · {roleNames[role]}</span><h3>{title}</h3><p>{detail}.</p>
          <p className="hub-access-note">This example contains no member records.</p>
        </section>})}>
        <span className="eyebrow">{roleNames[role]}</span><strong>{title}</strong><span>{detail}</span>
      </button>)}
    </div>
  </section>;
}
