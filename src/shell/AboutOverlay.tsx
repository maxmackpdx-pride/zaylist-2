import { useEffect, useRef, useState } from "react";
import { WHEEL_WORLDS } from "../wheel/worlds";
import type { HubName, Nav, WorldKey } from "../store";
import {IntakeForm} from "../community/MemberIntake";
import ProjectLinks from "../components/ProjectLinks";

function Roadmap({nav}: {nav:Nav}) {
  const host = useRef<HTMLDivElement>(null);
  const [attempt,retry] = useState(0);
  const [failed,setFailed] = useState(false);
  useEffect(() => {
    let live = true;
    let dispose: (() => void) | undefined;
    setFailed(false);
    import("./about/mountRoadmap").then(({mountRoadmap}) => {
      if(live && host.current) dispose = mountRoadmap(host.current, nav);
    }).catch(() => { if(live) setFailed(true); });
    return () => {live = false; dispose?.();};
  }, [nav,attempt]);
  return <><div ref={host} className="about-roadmap-host"/>{failed && <button className="btn-word" onClick={()=>retry(n=>n+1)}>Retry roadmap</button>}</>;
}

export default function AboutOverlay({nav}: {nav:Nav}) {
  const [tab,setTab] = useState<"Jump" | "More" | "Legal">("Jump");
  const [history,setHistory] = useState(false);
  function jump(key:string) {
    if(key==="gigz") nav.openGigz?.();
    else if(["hub","scenez","mizzed","needz","glitz"].includes(key)) nav.openHub(key as HubName);
    else nav.goWorld(key as WorldKey);
  }
  return <section className="about-panel" aria-label="About Zaylist">
    <header><h2 className="display">About Zaylist</h2><button aria-label="Close About" onClick={nav.closeAbout}>×</button></header>
    <div className="about-tabs" aria-label="About sections">{(["Jump","More","Legal"] as const).map(item=><button key={item} aria-pressed={tab===item} onClick={()=>setTab(item)}>{item}</button>)}</div>
    {tab==="Jump" && <nav className="jump-index" aria-label="Jump to a room">{WHEEL_WORLDS.map(w=><button key={w.key} onClick={()=>jump(w.key)} style={{color:`var(${w.token})`}}>{w.slot}<span aria-hidden="true">↗</span></button>)}</nav>}
    {tab==="More" && <div className="about-more">
      <button onClick={()=>nav.openSearch()}>Directory search</button>
      <button onClick={()=>setHistory(!history)} aria-expanded={history}>About Zaylist</button>
      {history && <Roadmap nav={nav}/>}
      <a className="btn-word" href={import.meta.env.BASE_URL+"tree-map/"}>Product tree</a>
      <IntakeForm kind="Feedback"/>
      <IntakeForm kind="Sponsor pitch"/>
      <button onClick={()=>nav.openYou("settings")}>Settings · notifications and calm mode</button>
    </div>}
    {tab==="Legal" && <ProjectLinks/>}
  </section>;
}
