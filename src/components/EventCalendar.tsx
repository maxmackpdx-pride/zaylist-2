import { useState } from "react";
import type { EventRow } from "../api";
import { eventDate } from "../shared/pacific";

// Ported from production eventLinks. UTC instants preserve Portland wall time on
// other devices and across daylight-saving changes without an embedded timezone.
function calendarData(e:EventRow) {
  const stamp=(date:Date)=>date.toISOString().replace(/[-:]/g,"").split(".")[0]+"Z";
  const start=eventDate(e.date_start), end=eventDate(e.date_end);
  if(!Number.isFinite(start.valueOf())) return null;
  return {start:stamp(start),end:end>start?stamp(end):"",stamp:stamp(new Date()),
    location:e.address||e.venue_name||"", details:[e.description,e.ticket_url].filter(Boolean).join("\n")};
}
function escapeIcs(s:string){return s.replace(/\\/g,"\\\\").replace(/\r\n|[\r\n]/g,"\\n").replace(/,/g,"\\,").replace(/;/g,"\\;");}
function foldIcs(s:string) {
  const bytes=new TextEncoder();let out="",length=0;
  for(const char of s){const size=bytes.encode(char).length;if(length+size>75){out+="\r\n ";length=1;}out+=char;length+=size;}
  return out;
}
export default function EventCalendar({event:e}:{event:EventRow}){
  const [open,setOpen]=useState(false), data=calendarData(e);
  if(!data) return null;
  const google=new URL("https://calendar.google.com/calendar/render");
  google.search=new URLSearchParams({action:"TEMPLATE",text:e.title,dates:data.start+"/"+(data.end||data.start),details:data.details,location:data.location,ctz:"America/Los_Angeles"}).toString();
  function download(){
    if(!data) return;
    const lines=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Zaylist//EN","BEGIN:VEVENT",
      "UID:zaylist-event-"+e.id+"@zaylist.com","DTSTAMP:"+data.stamp,"DTSTART:"+data.start,
      ...(data.end?["DTEND:"+data.end]:[]),"SUMMARY:"+escapeIcs(e.title),"DESCRIPTION:"+escapeIcs(data.details),
      "LOCATION:"+escapeIcs(data.location),"END:VEVENT","END:VCALENDAR"];
    const url=URL.createObjectURL(new Blob([lines.map(foldIcs).join("\r\n")+"\r\n"],{type:"text/calendar;charset=utf-8"}));
    const link=document.createElement("a");link.href=url;link.download="zaylist-"+e.id+".ics";link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
  return <div><button className="btn-word" aria-expanded={open} onClick={()=>setOpen(!open)}>Add to calendar</button>
    {open&&<div className="inbox-actions"><a className="btn-word" href={google.href} target="_blank" rel="noreferrer">Google Calendar</a><button className="btn-word" onClick={download}>Apple / iCal</button></div>}</div>;
}
