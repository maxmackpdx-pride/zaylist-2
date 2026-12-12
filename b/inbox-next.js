/* The Inbox is a projection over the app's own member, activity and trail
   conversations. Never duplicate a chat or copy its contents between stores. */
(()=>{
  'use strict';
  const api=window.DemoFlows, inbox=document.querySelector('#inbox');
  if(!api||!inbox)return;
  const worlds={
    gigz:['Gigz','#c097ff'],ridez:['Ridez','#ff953d'],afterz:['Afterz','#ffdd00'],
    zaydark:['ZayDark','#ff565c'],scenez:['Scenez','#859fff'],mizzed:['Mizzed','#ff619e'],
    outzide:['Outzide','#ff8b3e'],houz:['Our Haüz','#59eeff'],placez:['Placez','#8cc3ff'],
    glitz:['Glitz','#fadc8b'],eventz:['Eventz','#fdff73'],hub:['Hub','#fff']
  };
  const sources={G07:'eventz',G08:'eventz',G13:'placez',G14:'placez',G15:'scenez',
    G17:'mizzed',G18:'glitz',G19:'glitz',G20:'gigz',G21:'houz',G22:'houz',
    G23:'outzide',G24:'outzide',G25:'outzide',G27:'ridez',G28:'afterz'};
  const worldOf=t=>t.key.startsWith('zd-')?'zaydark':sources[t.source?.id]||t.world||'hub';
  const keyPart=s=>encodeURIComponent(String(s));
  const prefix=w=>w==='zaydark'?'zd-':w+':';
  const actor=()=>api.user();
  const toast=title=>window.GovToast?.show({title});
  const signIn=()=>api.open('G01',{mode:'signin',fromInbox:'msg'});
  const formatWorld=t=>worlds[worldOf(t)]||worlds.hub;
  const isDark=t=>worldOf(t)==='zaydark';
  const isDM=t=>t.key.startsWith('zd-dm:');
  const showWarning=callback=>{
    const box=document.createElement('dialog');
    box.className='wi-warning';
    box.setAttribute('aria-label','Shared profiles');
    box.innerHTML='<h2>They know your profile</h2><p>You’ve chatted as profiles before. This opens that conversation with your identity visible.</p><form method="dialog"><button value="cancel" autofocus>Cancel</button><button value="go">Continue in chat</button></form>';
    document.body.append(box);
    const user=actor();
    box.onclose=()=>{
      box.remove();
      if(box.returnValue==='go'&&actor()===user)callback();
    };
    box.showModal();
  };
  function open({world,id,title,peer,group=false,known=false,confirmed=false,anonymous=false,topic='',draft='',source}){
    if(api.role()==='visitor')return signIn();
    if(!Object.hasOwn(worlds,world)||!id||!title)return;
    const user=actor(),dark=world==='zaydark';
    // City is intentionally never created in member chat.
    if(dark&&group&&/^city(?:$|[-_ ]?chat)/i.test(String(id)))return;
    if(dark&&!group&&!peer)return;
    const pair=keyPart(user)+':'+keyPart(peer||id);
    const key=dark&&group&&id==='after-hours'?'zd-chat:forum:after-hours':
      dark?(group?'zd-chat:'+keyPart(user)+':'+keyPart(id):'zd-dm:'+pair):
      prefix(world)+keyPart(id)+':'+pair;
    const t=threadByKey(key);
    if(dark&&blocked(key,user))return toast('This chat is unavailable.');
    const openOriginal=()=>api.open('G05',{
      thread:key,title:String(title),world,topic,anonymous:!group&&anonymous&&!known,
      draft:t?.messages?.length?'':draft,
      participants:group||dark?[user]:[user,String(peer||id)],source,
      joinForum:dark&&group&&id==='after-hours'
    });
    if(dark&&!group&&anonymous&&!confirmed&&(known||(t&&!t.anon)))return showWarning(openOriginal);
    openOriginal();
  }
  function list(world){
    if(api.role()==='visitor')return signIn();
    api.open('G05',Object.hasOwn(worlds,world)?{worldFilter:world}:{});
  }
  function block(world,peer,enabled=true,allWorlds=false){
    if(world!=='zaydark'||!peer||api.role()==='visitor')return;
    const user=actor(),key='zd-dm:'+keyPart(user)+':'+keyPart(peer);
    const entries=blockList(user);
    if(enabled)entries.add(key);else entries.delete(key);
    try{localStorage.setItem('demo.b.dark.blocks.'+keyPart(user),JSON.stringify([...entries]));}catch{}
    if(allWorlds||!enabled){
      const host=document.createElement('div');
      api.openInline('PrivateProfileBlock',{peer,enabled},host);
      api.closeInline(host);
    }
    if(api.current==='G05')api.refresh();
    project();
  }
  const memory=new Map();
  function blockList(user){
    if(!memory.has(user)){
      let keys=[];
      try{keys=JSON.parse(localStorage.getItem('demo.b.dark.blocks.'+keyPart(user)))||[];}catch{}
      memory.set(user,new Set(Array.isArray(keys)?keys:[]));
    }
    return memory.get(user);
  }
  const blocked=(key,user)=>key.startsWith('zd-dm:')&&blockList(user).has(key);
  let currentThreads;
  function threadByKey(key){
    if(currentThreads?.[key])return currentThreads[key];
    try{return JSON.parse(localStorage.getItem('zaylist.demo-b.flows.v1'))?.memberEvents?.threads?.[key];}catch{}
  }
  const memberChats=inbox.querySelector('#memberChats');
  const mount=document.createElement('div');
  mount.id='wiRecent';
  const items=memberChats.parentNode;
  items.prepend(memberChats,mount);
  memberChats.innerHTML='<span class="t">All conversations</span><span class="tag">Search &amp; filter</span>';
  memberChats.onclick=()=>list();
  function project(){
    if(api.role()==='visitor'||!inbox.classList.contains('open')||inbox.classList.contains('is-you')){
      api.closeInline(mount);
      return;
    }
    api.openInline('G05',{inboxPreview:true},mount);
  }
  new MutationObserver(project).observe(inbox,{attributes:true,attributeFilter:['class']});
  document.addEventListener('demo:afterz-pov',project);
  window.addEventListener('storage',e=>{
    if(e.key?.startsWith('demo.b.dark.blocks.'))memory.clear();
    if(e.key==='zaylist.demo-b.flows.v1'||e.key?.startsWith('demo.b.dark.blocks.'))project();
  });
  // Keep historical sample cards callable without creating duplicate threads.
  const examples=[...items.querySelectorAll(':scope > .thread:not([id])')].slice(0,3).map((b,i)=>({
    node:b,key:['sample:mizzed','sample:ridez','sample:houz'][i],
    title:b.querySelector('.t').textContent,
    preview:b.querySelector('.m').textContent.replace(/^"|"$/g,''),
    world:['mizzed','ridez','houz'][i]
  }));
  function seed(s,user){
    currentThreads=s.threads;
    if(user!=='user')return;
    for(const x of examples){
      if(!Object.hasOwn(s.threads,x.key)){
        s.threads[x.key]={key:x.key,title:x.title,world:x.world,participants:['user','guest'],
          source:null,anon:x.world==='mizzed',consent:{},archived:[],read:{},created:'2026-12-01T20:00:00Z',
          messages:[{id:x.key+'-intro',by:'guest',at:'2026-12-01T20:00:00Z',text:x.preview,likes:[]}]};
      }
    }
  }
  examples.forEach(x=>x.node.hidden=true);
  function preview(t,user,h,scoped=false,s){
    const [world,color]=formatWorld(t);
    const masked=isDark(t)&&!scoped;
    const dmName=t.key.startsWith('dm-')?s?.people?.[t.participants.find(id=>id!==user)]?.name:'';
    const label=masked?(isDM(t)?'Private message':'Private room'):t.anon?(isDark(t)?'Masked chat':'Anonymous conversation'):dmName||t.title;
    const last=t.messages.at(-1),unread=Math.max(0,t.messages.length-(t.read[user]||0));
    const text=masked?'Open to view':last?(last.by===user?'You · ':'')+(last.text||'Photo'):'Start the conversation';
    return '<button class="wi-row" type="button" data-mcmd="thread" data-key="'+h(t.key)+'" style="--wi:'+color+'">'+
      '<span class="wi-mark" aria-hidden="true">'+h(world[0])+'</span><span class="wi-copy"><small>'+h(world)+'</small><strong>'+h(label)+'</strong><span>'+h(text)+'</span></span>'+
      (unread?'<b aria-label="'+unread+' unread">'+unread+'</b>':'<i aria-hidden="true">›</i>')+'</button>';
  }
  const sheet=document.querySelector('.flow-sheet');
  sheet.addEventListener('close', project);
  function decorate(){
    if(api.current!=='G05')return;
    const target=sheet.querySelector('.flow-content');
    if(!target||target.dataset.wi)return;
    target.dataset.wi='true';
    const chat=target.querySelector('.chat-window');
    const record=api.params?.thread&&threadByKey(api.params.thread);
    if(chat||api.params?.worldFilter){
      const [world,color]=(record&&formatWorld(record))||worlds[api.params?.worldFilter]||worlds.hub;
      sheet.querySelector('[data-flow-world]').textContent=world+' · Inbox';
      sheet.style.setProperty('--flow-accent',color);
    }
    if(chat){
      const textarea=chat.querySelector('textarea');
      const scroller=sheet.querySelector('.flow-scroll');
      const input=chat.querySelector('[name=attachment]');
      const attachment=document.createElement('button');
      attachment.type='button';attachment.className='wi-attached';attachment.hidden=true;
      input.onchange=()=>{
        const name=input.files?.[0]?.name;
        attachment.hidden=!name;
        attachment.textContent='Remove photo · '+(name||'');
      };
      attachment.onclick=()=>{input.value='';attachment.hidden=true;};
      input.closest('form').before(attachment);
      if(textarea)requestAnimationFrame(()=>{if(target.isConnected)scroller.scrollTop=scroller.scrollHeight;});
      return;
    }
    const rows=target.querySelectorAll('.wi-row,[data-mcmd="native"]');
    if(!rows.length)return;
    const search=document.createElement('input');
    search.type='search';search.className='wi-find';search.setAttribute('aria-label','Search conversations');search.placeholder='Search conversations';
    const empty=document.createElement('p');empty.hidden=true;empty.textContent='No conversations found.';
    search.oninput=()=>{
      let visible=0;
      for(const row of rows){
        const node=row.closest('.me-row')||row;
        node.hidden=!node.textContent.toLowerCase().includes(search.value.trim().toLowerCase());
        if(!node.hidden)visible++;
      }
      empty.hidden=visible>0;
    };
    const first=rows[0].closest('.me-row')||rows[0];
    first.before(search,empty);
  }
  new MutationObserver(decorate).observe(sheet.querySelector('.flow-scroll'),{childList:true});
  // Let the existing membership view decide whether the club room is open.
  function sceneRoom(id){
    api.open('G15',{id});
    if(api.current!=='G15')return;
    const door=[...sheet.querySelectorAll('.cm-screen button')].find(b=>b.textContent.trim()==='Club chat');
    door?.click();
  }
  document.querySelectorAll('#szViewRooms .sz-board .sz-post').forEach((post,i)=>{
    const id=['yes-coach','pdx-pah'][i];
    if(!id)return;
    const b=document.createElement('button');
    b.className='sz-chatrow';b.type='button';
    b.textContent=post.querySelector('b').textContent+'  ›';
    b.onclick=()=>sceneRoom(id);
    post.replaceWith(b);
  });
  document.addEventListener('click',e=>{
    if(e.target.closest('#pzrDetail [data-pzr-ask]')){
      const title=document.getElementById('pzrDName')?.textContent;
      if(!title)return;
      e.preventDefault();e.stopImmediatePropagation();
      open({world:'placez',id:title,title,peer:'placezowner',source:{id:'G14',params:{id:title}},draft:'Hi, I have a question about '+title+'. '});
    }
    if(e.target.closest('.world[data-world=houz] .pf-card [data-open-inbox]')){
      const title=e.target.closest('.pf-card').querySelector('.t')?.textContent;
      if(!title)return;
      e.preventDefault();e.stopImmediatePropagation();
      open({world:'houz',id:title,title,peer:'propmanager',draft:'Is this room still available?'});
    }
    const housing=e.target.closest('.world[data-world=houz] [data-open-inbox]');
    if(housing&&housing.textContent.trim()==='Open the group chat'){
      e.preventDefault();e.stopImmediatePropagation();
      if(actor()==='user')api.open('G05',{thread:'sample:houz'});
      else list('houz');
    }
    if(e.target.closest('#szScenePage [data-sz-chat]')){
      const id=document.querySelector('#szScenePage [data-sz-heart]')?.dataset.szHeart;
      if(!id)return;
      e.preventDefault();e.stopImmediatePropagation();
      sceneRoom(id);
    }
  },true);
  const isBlocked=peer=>blocked('zd-dm:'+keyPart(actor())+':'+keyPart(peer),actor());
  window.WorldInbox={open,list,block,blocked,isBlocked,seed,preview,worldOf,isDark};
  project();decorate();
})();
