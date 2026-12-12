'use client'

import { useState, useLayoutEffect, useRef } from 'react'
import { createRoot } from 'react-dom/client'
import { flushSync } from 'react-dom'
import { Card, CardContent } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { CalendarDays, Users, Route, ChevronRight } from 'lucide-react'

const sections = [
  { title:'Plan', icon:Route, hint:'Name the outing and choose who can see it.' },
  { title:'Timing', icon:CalendarDays, hint:'Set the meet time in Portland and describe the route.' },
  { title:'Guests', icon:Users, hint:'The exact meeting point stays off public listings.' }
]

interface Props {
  form: HTMLFormElement
  groups: HTMLElement[][]
  submit: HTMLButtonElement
}

// Keep the original inputs mounted. The existing form owns draft values,
// discard confirmation, validation and the public/private save operation.
export default function InputModal({form, groups, submit}:Props) {
  const [active,setActive]=useState(0)
  const body=useRef<HTMLDivElement>(null)
  const go=(index:number)=>{
    setActive(index)
    form.parentElement!.scrollTop=0
  }
  useLayoutEffect(()=>{
    const panels=body.current!.querySelectorAll('[data-fields]')
    groups.forEach((nodes,i)=>panels[i].append(...nodes))
    const invalid=(event:Event)=>{
      if(event.target!==form.querySelector(':invalid'))return
      const index=groups.findIndex(group=>group.some(n=>n.contains(event.target as Node)))
      if(index>=0)flushSync(()=>go(index))
    }
    const refresh=()=>{
      submit.textContent=form.elements['fc-visibility'].value==='private'?'Save private plan':'Post public outing'
    }
    form.addEventListener('invalid',invalid,true)
    form.addEventListener('change',refresh)
    refresh()
    return ()=>{
      form.removeEventListener('invalid',invalid,true)
      form.removeEventListener('change',refresh)
    }
  },[form,groups,submit])
  useLayoutEffect(()=>{submit.hidden=active!==2},[active,submit])
  return <Card className="outing-modal rounded-3xl">
    <CardContent ref={body} className="p-3 sm:p-5">
      <Tabs value={String(active)} onValueChange={v=>go(Number(v))}>
        <TabsList aria-label="Outing details" className="grid grid-cols-3 w-full rounded-xl p-1">
          {sections.map(({title,icon:Icon},i)=>
            <TabsTrigger key={title} value={String(i)} className="flex items-center justify-center gap-1 rounded-lg">
              <Icon size={16} aria-hidden/>{title}
            </TabsTrigger>)}
        </TabsList>
        {sections.map(({title,hint},i)=>
          <TabsContent key={title} value={String(i)} forceMount hidden={i!==active}>
            <p className="my-4 text-sm">{hint}</p>
            <div data-fields={i}/>
          </TabsContent>)}
      </Tabs>
      {active<2 && <Button type="button" className="flex w-full items-center justify-center gap-2 rounded-xl" onClick={()=>{
        const bad=groups[active].flatMap(n=>Array.from(n.querySelectorAll<HTMLInputElement>(':invalid')))[0]
        if(bad)bad.reportValidity()
        else {go(active+1);body.current?.querySelectorAll<HTMLElement>('[role=tab]')[active+1].focus()}
      }}>Next · {sections[active+1].title}<ChevronRight size={18}/></Button>}
    </CardContent>
  </Card>
}

export function mountOuting(form:HTMLFormElement){
  const submit=form.querySelector<HTMLButtonElement>('.fc-submit')!
  const groups:HTMLElement[][]=[[],[],[]]
  for(const node of Array.from(form.children) as HTMLElement[]){
    if(node===submit)continue
    const field=node.querySelector<HTMLInputElement>('[name]')?.name
    const step=['fc-cap','fc-nudity','fc-public-area','fc-meet'].includes(field)?2:
      node.querySelector('[data-seg="difficulty"]')||['fc-date','fc-time','fc-plan'].includes(field)?1:0
    groups[step].push(node)
  }
  const host=document.createElement('div')
  form.prepend(host)
  const root=createRoot(host)
  flushSync(()=>root.render(<InputModal {...{form,groups,submit}}/>))
  return ()=>root.unmount()
}
