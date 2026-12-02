import {IntakeForm,IntakeHistory} from "../community/MemberIntake";
const pages = [
  ["Legal", "legal"],
  ["Access and safety", "access"],
  ["Sponsors", "sponsors"],

];

export default function ProjectLinks() {
  return <nav className="project-links" aria-label="Zaylist information">
    {pages.map(([name,path]) => <a key={path} className="btn-word"
      href={`https://www.zaylist.com/${path}`} target="_blank" rel="noopener noreferrer">{name}</a>)}
    <IntakeForm kind="Contact"/><IntakeForm kind="Report a problem"/><IntakeHistory/>
  </nav>;
}
