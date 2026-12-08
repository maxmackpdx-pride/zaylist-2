/* Demo B only. This is a fictional, single-tab state machine, not authentication.
 * Keep it out of production. Never put real locations or member data here. */
(function(root,factory){
  var api=factory();
  if(typeof module==="object" && module.exports) module.exports=api;
  else root.DemoAfterz=api;
})(typeof globalThis!=="undefined"?globalThis:this,function(){
  'use strict';
  var id='afterz:rooftop-omen', host='m', names={dev:'Dev',sam:'Sam',m:'M.'};
  var key=(g,a)=>g+'/'+a;
  var isGuest=a=>a==='dev'||a==='sam';
  var blank=()=>({version:1,requests:{},messages:[],rides:[]});
  function open(storage,capacity=12,alreadyIn=7){
    var slot='zaylist.demoB.fictional-rooftop.v1', data=blank();
    try{var state=JSON.parse(storage.getItem(slot));if(state && state.version===1 && state.requests && Array.isArray(state.messages)&&Array.isArray(state.rides))data=state;}catch{}
    function save(){try{storage.setItem(slot,JSON.stringify(data));}catch{}}
    function req(a){return data.requests[key(id,a)]||null;}
    function admitted(a){return a===host || (isGuest(a) && req(a)?.status==='accepted');}
    function left(){return Math.max(0,capacity-alreadyIn-['dev','sam'].filter(a=>req(a)?.status==='accepted').length);}
    function ask(a){if(!isGuest(a)||req(a))return false;data.requests[key(id,a)]={g:id,a,status:'pending'};save();return true;}
    function decide(who,a,result,note){
      if(who!==host || !isGuest(a)||req(a)?.status!=='pending'||!['accepted','declined'].includes(result)||(result==='accepted'&&left()<1))return false;
      req(a).status=result;
      if(result==='declined')req(a).note=String(note||"Thanks for asking — this one's not the right fit. Have a good night out there.").trim().slice(0,300);
      save();return true;
    }
    function view(a){
      var mine=isGuest(a)?req(a):null, inside=admitted(a);
      return {actor:a,label:names[a]||'Visitor',host:a===host,left:left(),capacity,area:'SE Portland',
        mine:mine?{...mine}:null,
        queue:a===host?['dev','sam'].map(req).filter(Boolean).map(x=>({...x})):[],
        private:inside?{address:'Demo address: 42 Fictional Rooftop Lane, Unit B (not a real location)',
          roster:['M. (host)',...['dev','sam'].filter(x=>req(x)?.status==='accepted').map(x=>names[x])],
          messages:data.messages.map(x=>({...x})),rides:data.rides.map(x=>({...x}))}:null};
    }
    function say(a,s){if(!admitted(a)||!String(s||'').trim())return false;data.messages.push({by:names[a],body:String(s).trim().slice(0,300)});save();return true;}
    function ride(a,kind,way){if(!admitted(a)||!['offer','need'].includes(kind)||!['there','home'].includes(way))return false;
      if(!data.rides.some(x=>x.by===names[a]&&x.kind===kind&&x.way===way))data.rides.push({by:names[a],kind,way});save();return true;}
    return {view,ask,decide,say,ride};
  }
  return {open,id,actor:pov=>({user:'dev',guest:'sam',promoter:host})[pov]||'visitor'};
});
/* Mount on marked seams only; the existing drawer, wheel and visual shell still own layout. */
(function(){
 'use strict';
 const id=s=>document.getElementById(s), get=(s,c=document)=>c.querySelector(s);
 if(typeof document==='undefined'||!id('azRoofAsk') || !window.DemoAfterz)return;
 let storage;try{storage=window.sessionStorage;}catch{}
 const db=window.DemoAfterz.open(storage);
 let reveal=false,room=false,rides=false,armed=false,declining='',lastRole='';
 const who=()=>window.DemoAfterz.actor(document.body.dataset.pov||'user');
 const clear=n=>{n.replaceChildren();return n;};
 function add(n,tag,cl,txt){const v=document.createElement(tag);if(cl)v.className=cl;if(txt!=null)v.textContent=txt;n.appendChild(v);return v;}
 function btn(n,txt,key,act){const b=add(n,'button','share-btn alt',txt);b.type='button';b.dataset.roof=key;b.addEventListener('click',act);return b;}
 function set(n,on){n.hidden=!on;n.style.display=on?'':'none';}
 const roles={dev:'Dev',sam:'Sam',m:'M.'};
 function render(){
  const a=who(),s=db.view(a), st=s.mine?.status;
  if(a!==lastRole){armed=false;room=false;reveal=false;rides=false;declining='';lastRole=a;}
  const req=id('azRoofAsk');set(req,a==='dev'||a==='sam');req.disabled=!!st;
  req.textContent=st?({pending:'Request sent',accepted:"You're on Zay’list",declined:'Request answered'})[st]:(armed?'Tap again — confirm you’re 18+ and send':"Get on the Zay’list");
  id('azRoofNote').textContent=st==='declined'?s.mine.note:st==='pending'?'Sent. M. decides. Your beam marks the area only.':armed?'Afterz is 18+. One more tap sends the request.':'';
  id('azRoofSpots').textContent=s.left+' SPOT'+(s.left===1?'':'S')+' LEFT';
  const beam=id('azRoofBeam');set(beam,!!st&&st!=='declined'||s.host);beam.textContent=s.private?'ROOFTOP WIND-DOWN · YOUR BEAM CAN LAND ON THE BUILDING':'ROOFTOP WIND-DOWN · SE PORTLAND — YOUR REQUEST IS IN; THE BEAM MARKS THE AREA ONLY';
  const ask=id('azRoofYourAsk');set(ask,!!st);get('.tag',ask).textContent=st?({pending:'Pending',accepted:'Accepted',declined:'Declined'})[st]:'';
  get('.m',ask).textContent=st==='declined'?s.mine.note:st==='accepted'?'Afterz · M. said yes. Open your night in Afterz.':"Afterz · Sent tonight · You'll get an answer either way";
  const my=clear(id('azRoofMine'));set(my,!!st||s.host);
  if(st||s.host){
   add(my,'div','road-kind',s.host?'Hosting':({pending:'Pending',accepted:'Accepted',declined:'Declined'})[st]);add(my,'b','road-body','Rooftop Wind-Down');
   if(!s.private)add(my,'div','road-meta',st==='declined'?s.mine.note:'SE Portland · Request sent. M. decides.');
   else{
    add(my,'div','road-meta',"WHO’S COMING — "+s.private.roster.join(' · '));
    btn(my,reveal?'Hide exact location':'See the exact location','loc',()=>{reveal=!reveal;render();});
    if(reveal)add(my,'div','road-body',s.private.address);
    btn(my,'Party chat','chat',()=>{if(!db.view(who()).private)return;id('mailBtn').click();if(window.ibShowTab)window.ibShowTab('msg');room=true;render();get('[data-roof=room]',id('azRoofRoom')).focus();});
    btn(my,rides?'Close rides':'Rides · there and home','rides',()=>{rides=!rides;render();});
    if(rides){for(const way of ['there','home']){add(my,'div','road-meta',way==='there'?'TO THE PARTY':'HOME AFTER');for(const k of ['offer','need'])btn(my,k==='offer'?'Offer a ride':'Need a ride',k+'-'+way,()=>{db.ride(who(),k,way);render();});}
     if(!s.private.rides.length)add(my,'div','road-meta','No rides posted yet.');
     for(const r of s.private.rides)add(my,'div','road-body',r.by+' · '+(r.kind==='offer'?'Offering':'Needs')+' a ride '+r.way);
    }
   }
  }
  const q=clear(id('azRoofQueue'));set(q,s.host&&s.queue.length>0);
  for(const r of s.queue){const c=add(q,'div','road-card dec-card'+(r.status==='pending'?'':' settled'));
   add(c,'div','road-kind','Afterz · Your door');add(c,'div','road-body',roles[r.a]+' · Rooftop Wind-Down');
   if(r.status==='pending'){
    const yes=btn(c,'Accept','yes-'+r.a,()=>{db.decide(who(),r.a,'accepted');render();});yes.disabled=!s.left;
    btn(c,'Decline','no-'+r.a,()=>{declining=r.a;render();});
    if(!s.left)add(c,'div','road-meta','Full · no spots left');
    if(declining===r.a){const t=add(c,'textarea','fc-input');t.maxLength=300;t.setAttribute('aria-label','Kind decline');t.value="Thanks for asking — this one's not the right fit. Have a good night out there.";btn(c,'Send the no','sendno-'+r.a,()=>{db.decide(who(),r.a,'declined',t.value);declining='';render();});}
   }else add(c,'div','road-meta',r.status==='accepted'?'Accepted':'Declined · '+r.note);
  }
  const tr=clear(id('azRoofRoom'));set(tr,!!s.private);
  if(s.private){
   btn(tr,'Rooftop Wind-Down · Party chat','room',()=>{room=!room;render();});
   if(room){add(tr,'div','road-meta','PRIVATE PARTY CHAT · HOST AND ACCEPTED GUESTS');
    if(!s.private.messages.length)add(tr,'div','road-body','No messages yet.');
    for(const m of s.private.messages)add(tr,'div','road-body',m.by+': '+m.body);
    const f=add(tr,'form','');const t=add(f,'input','fc-input');t.placeholder='Demo message · no personal details';t.maxLength=300;t.setAttribute('aria-label','Message Rooftop Wind-Down');const send=add(f,'button','share-btn','Send');send.type='submit';send.dataset.roof='send';
    f.onsubmit=e=>{e.preventDefault();if(db.say(who(),t.value))render();};
   }
  }
  const n=document.querySelectorAll('.dec-card:not(.settled)').length;id('nyaCount').textContent=n?n+' waiting':'All settled';
 }
 id('azRoofAsk').addEventListener('click',()=>{const a=who();if(a!=='dev'&&a!=='sam')return;if(armed){db.ask(a);armed=false;}else armed=true;render();});
 document.addEventListener('demo:afterz-pov',render);
 render();
})();

