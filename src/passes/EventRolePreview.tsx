import { AccessMessage } from "../community/Controls";
import { useResource } from "../community/client";

const roles = {full:"Full Zay'list Access",promoter:"Promoter",staff:"Staff",talent:"Talent",guest:"Guest"} as const;
export type PreviewRole = keyof typeof roles;
type View = {
  title:string;
  team:boolean;
  sections:string[];
  procedures:{id:number;title:string;body:string}[];
};

export function RolePicker({value,onChange}:{value:PreviewRole|null;onChange:(role:PreviewRole|null)=>void}) {
  return <label>See it as
    <select value={value ?? "owner"} onChange={e=>onChange(e.target.value==="owner" ? null : e.target.value as PreviewRole)}>
      <option value="owner">Owner</option>
      {Object.entries(roles).map(([role,label])=><option key={role} value={role}>{label}</option>)}
    </select>
  </label>;
}

export function EventRolePreview({id,role,exit}:{id:number;role:PreviewRole;exit:()=>void}) {
  const result = useResource<View>(`/api/passes/team/${id}/operations/preview/${role}`,true);
  return <section aria-label="Read-only event preview">
    <p role="status">Read-only preview · {roles[role]}</p>
    <button className="btn-word" type="button" onClick={exit}>Exit preview</button>
    {result.data ? <>
      <h3>{result.data.title}</h3>
      {result.data.team ? <>
        <h4>Hosting</h4>
        <ul>{result.data.sections.map(section=><li key={section}>{section}</li>)}</ul>
        <h4>Operating procedures</h4>
        {!result.data.procedures.length && <p>No procedures available.</p>}
        {result.data.procedures.map(p=><details key={p.id}><summary>{p.title}</summary><p style={{whiteSpace:"pre-wrap"}}>{p.body}</p></details>)}
      </> : <><h4>Personal</h4><p>Guests open their own invitation or pass here.</p></>}
    </> : <AccessMessage error={result.error} retry={result.refresh}/>}
  </section>;
}
