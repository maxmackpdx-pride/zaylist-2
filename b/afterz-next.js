/* Afterz. The existing activity store owns access, requests, rides and chat.
   The host shares only the invite site's public preview, never the room object. */
(() => {
  'use strict';
  const $=(s,el=document)=>el.querySelector(s);
  const all=(s,el=document)=>[...el.querySelectorAll(s)];
  const make=(tag,cls='',txt)=>{
    const el=document.createElement(tag);
    if(cls)el.className=cls;
    if(txt!=null)el.textContent=txt;
    return el;
  };
  function fold(label,...items){
    const d=make('details','an-fold');
    d.append(make('summary','',label),...items.filter(Boolean));
    return d;
  }
  function action(text,fn,main=false){
    const b=make('button',main?'an-cta an-solid':'an-cta',text);
    b.type='button'; b.onclick=fn;
    return b;
  }
  function night(label,title,detail){
    const n=make('section','an-night');
    const art=make('i','an-orbit');
    art.setAttribute('aria-hidden','true');
    n.append(art,make('small','an-label',label),make('h2','',title),make('p','an-detail',detail));
    return n;
  }

  // The same invite URL and all three original recipient intents still work.
  function landing(page){
    if(!$('#invite-actions a',page))return;
    page.classList.add('an-landing');
    const article=$('article',page), actions=$('#invite-actions',page);
    const cover=night('Afterz  /  18+', $('#invite-title').textContent, $('#invite-meta').textContent);
    cover.querySelector('h2').replaceWith($('#invite-title'));
    cover.querySelector('p').replaceWith($('#invite-meta'));
    $('.label',article).replaceWith(cover);
    const info=$('#invite-details');
    if(info.children.length)info.replaceWith(fold('House settings',info.cloneNode(true)));
    const join=$('a.primary',actions);
    join.textContent='Join or sign in to request a spot';
    actions.before(join);
    $('#invite-note').textContent='Your invite stays saved here. Your host approves access to the address, chat and rides.';
    const more=fold('Other ways in');
    actions.before(more); more.append(actions);
    more.before($('#invite-note'));
  }

  function init(){
    const page=$('#invite-page');
    if(page){landing(page);return;}
    const w=$('.world[data-world="afterz"]'), links=window.AfterzTextInvite;
    const api=window.DemoLandingActivity;
    if(!w||!api||!links||!$('.az-tabs',w)||w.classList.contains('an-world'))return;
    w.classList.add('an-world');
    const hosted=$('#landingHostedRooms'), invitations=$('#landingInvitations');
    const tab=key=>$('[data-az-go="'+key+'"]',w);
    const bar=$('.az-tabs',w);
    w.prepend(bar);
    const stripe=$('.winline',w);
    const host=night('Afterz  /  18+','Host an Afterz','Text friends a link. You approve each spot.');
    host.dataset.azTab='host';bar.after(host);
    const clock=$('[data-az-window]',w);
    if(clock)$('small',host).append('   ·   ',clock);
    stripe.dataset.azTab='info';
    const choices=make('div','an-row');
    for(const mode of ['now','later']){
      const b=$('[data-host-timing="'+mode+'"]',w);
      b.className=mode==='now'?'an-cta an-solid':'an-cta';
      b.textContent=mode==='now'?'Host now':'Plan for later';
      choices.append(b);
    }
    host.append(choices);
    const inbox=$('.btnrow [data-open-inbox]',w);
    inbox.className='an-cta'; inbox.textContent='Inbox';
    inbox.parentElement.remove();
    $('.big-action[data-form="hostafterz"]',w)?.remove();
    const vip=$('#afterzVipCard');
    const linksRow=make('div','an-row an-tools');
    linksRow.dataset.azTab='all';
    const requests=$('[data-open-inbox][data-ib=notif]',w);
    const openRequests=action('Requests',()=>requests.click());
    const lists=action('Guest lists',()=>window.DemoFlows.open('G28'));
    linksRow.append(lists,openRequests,inbox);
    requests.hidden=true;
    w.append(linksRow);
    $('.flow-entries',w)?.setAttribute('hidden','');
    // Replace illustrative duplicate card states with the actual live counts.
    const previous=vip.nextElementSibling;
    if(previous.classList.contains('sec-title')){
      previous.nextElementSibling?.classList.add('an-replaced');
      previous.classList.add('an-replaced');
    }
    const intro=vip.previousElementSibling;
    if(intro?.classList.contains('sec-title'))intro.remove();
    vip.prepend(make('h3','an-label','VIP list  /  auto-invite'));
    host.after(hosted,vip);
    const rail=$('.rail',w);
    if(rail){
      const label=make('h3','an-label an-linked','Host after an event');
      for(const el of all('.mf-m',rail))el.textContent=el.textContent.split(' · host')[0].replace('til ','');
      label.dataset.azTab=rail.dataset.azTab='host';
      vip.after(label,rail);
    }
    const upcoming=all(':scope > .sec-title',w).find(el=>el.textContent.startsWith('Upcoming'));
    if(upcoming)upcoming.className='an-list-title';
    const oldHeaders=all(':scope > .sec-title',w);
    for(const el of oldHeaders)if(/^(Invited|Your event RSVPs)/.test(el.textContent.trim()))el.classList.add('an-replaced');
    const dynamic=make('div','an-going');dynamic.dataset.azTab='going';
    bar.after(dynamic);
    const rooftop=$('#azRoofAsk').closest('.road-card');
    const mine=$('#azRoofMine');
    mine.dataset.azTab='going';
    for(const el of all(':scope > .db-card[data-expand]',w)){
      const label=$('.ct',el)?.textContent;
      if(label==='Rooftop Wind-Down'||label==='Basement Listening Room')el.classList.add('an-replaced');
      if(label==='Sunrise Kitchen'){
        const ask=$('[data-ask]',el);
        if(ask){
          const btn=action('Request a spot',()=>{
            if(!btn.dataset.armed){btn.dataset.armed='1';btn.textContent='I’m 18+ · Send request';return;}
            if(api.requestFixture('sunrise'))tab('invites').click();
          },true);
          const remind=action('Remind me',()=>{api.remindSunrise();tab('going').click();});
          const row=make('div','an-row');row.append(btn,remind);
          ask.remove(); el.after(row); row.dataset.azTab='invites';
          el.classList.add('an-fixture');row.classList.add('an-fixture');
          row.onclick=e=>e.stopPropagation();
        }
      }
    }
    const kitchen=$('#landingKitchenCard');
    $('.road-body',kitchen).textContent='Kitchen Table Cards';
    $('.road-when',kitchen).textContent='Tonight';
    const chat=$('[data-az-chat]',kitchen);
    $('.az-more',kitchen).before(chat);
    $('button[data-az-expand]',kitchen).setAttribute('aria-label','Location, guest list and rides');
    $('.road-body',rooftop).textContent='Rooftop Wind-Down · SE Portland';
    const bottom=$('#fcBody');
    const shareOf=node=>$('.an-text',node);
    let newestId='';
    function update(){
      const rooms=api.roomList();
      const index=new Map(rooms.map(r=>[r.id,r]));
      dynamic.replaceChildren();
      for(const row of rooms){
        if(row.status!=='accepted'||row.id==='kitchen')continue;
        const head=night('You’re in',row.title,[row.when,row.area].join(' · '));
        const btns=make('div','an-row');
        btns.append(action('Party chat',()=>api.roomAction(row.id,'chat'),true),action('Details & rides',()=>api.openRoomById(row.id)));
        head.append(btns);dynamic.append(head);
      }
      if(!dynamic.children.length&&kitchen.hidden&&mine.hidden&&$('#landingSunriseReminder').hidden){
        const e=night('Going','No plans yet','See who’s hosting tonight.');
        e.append(action('See invites',()=>tab('invites').click(),true));
        dynamic.append(e);
      }
      for(const node of [...hosted.children,...invitations.children]){
        if(node.dataset.polished)continue;
        const room=index.get(node.id.slice('activity-room-'.length));
        if(!room)continue;
        node.dataset.polished='1';
        if(room.status==='closed'){
          node.replaceChildren(make('small','','Closed'),make('h3','',room.title));
          continue;
        }
        const buttons=all(':scope > button',node);
        buttons.find(b=>/^(Request a spot|Request an invite|Party chat)$/.test(b.textContent)&&!room.isHost)?.classList.add('an-main');
        const text=buttons.find(b=>b.textContent==='Text an invite link');
        const select=$('select',node), send=buttons.find(b=>b.textContent==='Send invite');
        const rides=buttons.filter(b=>/^(Offer|Request) a ride$/.test(b.textContent));
        const paras=all(':scope > p',node);
        const extras=paras.slice(1).filter(p=>p.textContent&&!/ invited · | requested an invite$| invites? left$/.test(p.textContent));
        if(extras.length){
          const meta=extras[0].textContent.split(' · ').pop();
          if(meta&&/spots left/.test(meta))$('small',node).append('  ·  '+meta);
          node.append(fold('House details',...extras));
        }
        if(text){
          text.textContent='Text an invite';text.classList.add('an-text');
          paras[0].after(text);
        }
        if(select&&send)node.append(fold('Invite a member',select,send));
        if(rides.length)node.append(fold('Rides',...rides));
        if(room.left===0&&room.capacity){
          const ask=buttons.find(b=>b.textContent==='Request a spot');
          if(ask)ask.textContent='Request if a spot opens';
        }
        if(room.isHost){
          const manage=buttons.find(b=>b.textContent==='Guest requests');
          if(manage)manage.textContent='Review requests';
        }else if(['pending','waitlisted','accepted'].includes(room.status)){
          const leave=room.status==='accepted';
          const b=action(leave?'Leave this Afterz':'Withdraw request',()=>{
            if(!b.dataset.armed){b.dataset.armed='1';b.textContent=leave?'Confirm leaving':'Confirm withdrawal';return;}
            api.roomAction(room.id,leave?'leave':'withdraw');
          });
          node.append(b);
        }else if(room.status==='withdrawn'){
          $('small',node).textContent='Withdrawn';
          node.append(action('I’m 18+ · Request again',()=>api.roomAction(room.id,'request')));
        }
      }
      for(const el of all('.an-fixture',w))el.hidden=!!$('#activity-room-sunrise');
      const count=rooms.filter(r=>!r.isHost&&r.status==='invited').length+Number(!$('#azRoofAsk').disabled&&!$('#azRoofAsk').hidden);
      const badge=$('.az-badge',bar)||make('span','az-badge');
      badge.hidden=!count;badge.textContent=String(count);tab('invites').append(badge);
    }
    const boards=new MutationObserver(update);
    for(const el of [hosted,invitations,mine])boards.observe(el,{childList:true});
    update();

    // Host cards supply a valid code on demand. Keep the original native Share
    // and clipboard fallback, plus direct Messages with editable copy.
    const share=links.share.bind(links);

    let modal;
    links.share=async raw=>{
      const data=links.publicDetails(raw);
      if(!data)return share(raw);
      if(!raw.event)delete data.eventTitle;
      for(const key of Object.keys(data))if(!data[key])delete data[key];
      const url=links.inviteUrl(data);
      modal?.close();
      const dialog=make('dialog','an-send');modal=dialog;
      dialog.setAttribute('aria-label','Text an Afterz invite');
      const head=night('Your invite  /  18+',data.title,[data.when,data.area].join(' · '));
      const field=make('textarea','an-copy');
      field.id='an-message'; field.setAttribute('aria-label','Your text message');field.maxLength=320;
      field.value='You’re invited to '+data.title+'! '+[data.when,data.area].join(' · ')+'. Get on the list here:';
      const send=make('a','an-cta an-solid','Open Messages');
      const ios=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
      function sms(){send.href='sms:'+(ios?'&':'?')+'body='+encodeURIComponent(field.value.trim()+'\n'+url.href);}
      field.oninput=sms;sms();
      const row=make('div','an-row');
      const status=make('p','an-detail','Link included. Only approved guests see the address.');
      status.setAttribute('role','status');
      row.append(action('Copy link',async()=>{
        try{await navigator.clipboard.writeText(url.href);status.textContent='Invite link copied.';}
        catch{window.prompt('Copy invite link',url.href);}
      }),action('Share',async()=>{
        if(navigator.share){
          try{await navigator.share({title:data.title,text:field.value.trim(),url:url.href});return;}
          catch(err){if(err.name==='AbortError')return;}
        }
        if(await share(data)==='copied')status.textContent='Invite link copied.';
      }));
      const label=make('label','an-label','Your text');
      label.htmlFor=field.id;
      send.autofocus=true;
      dialog.append(head,label,field,status,send,row,action('Done',()=>dialog.close()));
      document.body.append(dialog);
      dialog.onclose=()=>dialog.remove();dialog.showModal();
    };
    document.addEventListener('demo:afterz-pov',()=>modal?.close());

    // Retain the requested room in view through account creation and RSVP.
    // The 2.0 account handlers continue to own validation and the return route.
    const sheet=$('.flow-sheet .flow-scroll');
    function invitationRoute(){
      const flows=window.DemoFlows, params=flows?.params;
      if(!params?.textInvite)return;
      const info=links.publicDetails(params.invite||params.returnParams?.invite)||links.readPending(params.textInvite);
      const body=$('.flow-content',sheet);
      if(!info||!body||body.classList.contains('an-join'))return;
      const label=$('#flowTitle',sheet);
      if(flows.current==='G01'&&$('form [name="handle"]',body)){
        const form=$('form[data-mform="account"]',body);
        if(!form)return;
        body.classList.add('an-join');
        label.textContent='Join ZayList';
        const hero=night('Afterz invite',info.title,[info.when,info.area].join(' · '));
        $('h3',body)?.replaceWith(hero);
        const notes=all('.me-note',body);
        if(notes.length>1){
          notes[0].textContent='Your invite stays with you. Demo profile saved on this device.';
          notes[1].remove();
        }
        const extra=all('.me-field',form).filter(el=>!$('[name="handle"]',el));
        $('button[type=submit]',form).before(fold('Display name & demo sign-in',...extra));
        $('button[type=submit]',form).textContent='Create demo profile & continue';
      }else if(flows.current==='G28'){
        const block=$('.mo-section',body);
        const title=block&&$('h3',block);
        if(!title||!$('p',block))return;
        body.classList.add('an-join');
        const when=$('p',block);
        label.textContent='Your invite';
        const hero=night('Afterz  /  18+',title.textContent,when.textContent);
        block.before(hero);title.remove();when.remove();
        for(const el of all('p',block)){
          if(el.textContent==='Request a spot to get on the guest list.')el.remove();
          if(el.textContent==='Invite saved to your Zaylist profile on this device.')el.textContent='Invite saved on this device.';
        }
      }
    }
    if(sheet){
      new MutationObserver(invitationRoute).observe(sheet,{childList:true});
      invitationRoute();
    }

    // Compact the original host form without replacing any inputs or handlers.
    function formView(form){
      const field=k=>form.elements.namedItem('fc-'+k);
      if(!field('18host'))return;
      form.classList.add('an-form');
      const group=k=>field(k)?.closest?.('.fc-field');
      for(const [key,label] of [['direct','By invite'],['nearby','Nearby'],['event','At event']]){
        const el=$('[data-seg-val="'+key+'"]',group('delivery'));
        if(el)el.textContent=label;
      }
      const timing=group('timing');
      timing.after($('[data-fc-scheduled]',form),group('area'),group('address'),group('cap'));
      field('address').placeholder='Use a fictional address in Demo B';
      field('title').maxLength=90;field('area').maxLength=70;
      $('.fc-help',group('address')).textContent='Demo only. Shared after approval.';
      $('.fc-help',group('area')).textContent='Public area on the invite.';
      const intro=$('.fc-note',form);
      intro.textContent='18+ · Consent can be withdrawn at any time. You run the door.';
      const info=group('delivery');
      info.firstElementChild.textContent='Invite';
      $('.fc-help',info).textContent='Your VIPs are invited automatically.';
      const delivery=field('delivery');
      const event=field('event');
      const edit=group('event');
      const door=fold('Guest permissions',group('invite-gate'),group('vip-invites'),group('friend-invites'),$('[data-seg="atmax"]',form).parentNode,group('cohost'));
      const settings=fold('House rules & photos',...['nudityset','sexpos','Alcohol allowed?','Other substances allowed?'].map(x=>$('[data-seg="'+x+'"]',form).parentNode),group('notes'),...all('.fc-pick',form));
      const vibe=fold('Plans & what to bring',group('desc'),$('[data-chips="planned"]',form).parentNode,$('[data-chips="bring"]',form).parentNode,$('.fc-toggle',form));
      const about=edit&&fold('Link an event',edit);
      if(about){
        delivery.addEventListener('change',()=>{if(delivery.value==='event')about.open=true;});
        form.addEventListener('submit',()=>{if(delivery.value==='event'&&!event.value)about.open=true;},true);
      }
      const consent=$('.fc-check',form);
      consent.before(...[about,door,settings,vibe].filter(Boolean));
      consent.querySelector('span').textContent='I’m 18+. I’ll answer every request and only share the address after approval.';
      const account=field('18');
      if(account){
        account.closest('label').querySelector('span').textContent='This active account is mine.';
        all('.fc-note',form).slice(1).forEach(n=>n.hidden=true);
      }
      $('.fc-submit',form).textContent='Create Afterz & invite';
      form.addEventListener('input',e=>e.target.setCustomValidity?.(''));
      form.addEventListener('submit',()=>{
        if(form.isConnected)return;
        const done=$('#fcDone');
        if(!done)return;
        update();
        const newest=hosted.firstElementChild;
        if(!newest||!shareOf(newest))return;
        newestId=newest.id;
        const panel=night('Saved in Demo B',$('h3',newest).textContent,'Your guests can join Zaylist from your text.');
        const open=action('Text an invite',()=>{
          const room=document.getElementById(newestId);
          if(room?.parentNode===hosted)shareOf(room)?.click();
        },true);
        const view=action('Manage guest list',()=>{
          done.click();window.__setWorld('afterz',true);tab('host').click();
          document.getElementById(newestId)?.scrollIntoView({block:'center'});
        });
        panel.append(open,view);
        $('.fc-prefill',bottom).replaceWith(panel);
        done.addEventListener('click',()=>tab('host').click());
      });
    }
    new MutationObserver(()=>{
      const form=$('.fc-form',bottom);
      if(form&&!form.classList.contains('an-form'))formView(form);
    }).observe(bottom,{childList:true});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(init,0));
  else setTimeout(init,0);
})();
