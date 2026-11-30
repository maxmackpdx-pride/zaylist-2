// Tucker's supplied section marks. The dock's independent icon pack is unchanged.
const names:Record<string,string> = {glitz:"glitz-market",scenez:"scenez",needz:"needz",mizzed:"mizzed",flyerwall:"eventz",
  placez:"placez",afterz:"afterz",ridez:"ridez",outzide:"outzide",houz:"houz",zaydark:"zaydark",boardz:"boardz",gigz:"gigz"};
export default function SectionMark({name,label}:{name:string;label:string}){
  return <span className="section-title">{names[name] && <img className="section-mark" src={import.meta.env.BASE_URL+"brand/sections/"+names[name]+".svg"} alt=""/>}{label}</span>;
}
