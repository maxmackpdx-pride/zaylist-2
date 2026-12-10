/* ZayDark entry (Tucker, Dec 9 rev 2).
   How you show: Masked / Unmasked.
   Ghost = look around, not seen, no timer.
   Masked = anonymous: Your line (stats: gender, sexuality, height, body, stats, all
             self-described and optional, plus what you're open to) -> How long.
   Unmasked = on the map, the grid and swipe: Your profile, only if none is saved
             (photos, name, pronouns, gender, sexuality, height, body, stats, looking for
             (required), tags, about, one line; That's me; saved = skipped) -> How long.
   Then visible, the timer starts, the drawer rises one stop and the tabs appear
   (Looking, Grid, Chat, Host, Swipe) with none selected.
   Coming back while visible skips the flow and restarts the timer.
   Looking carries Masked / Unmask / Check in / Turn off. Nights filter at full open. */
(function(){
  var world=document.querySelector('.world[data-world="zaydark"]'); if(!world) return;
  var main=document.getElementById('zdMain'), setup=document.getElementById('zdSetup');
  if(!main||!setup) return;
  var KEY='zd.profile.saved', st={}, liveUntil=0, hours='4';
  var store={get:function(k){try{return localStorage.getItem(k);}catch(e){return null;}},set:function(k,v){try{localStorage.setItem(k,v);}catch(e){}}};
  var WHERE={masked:[['map','Map'],['grid','Grid']],unmasked:[['map','Map'],['grid','Grid'],['swipes','Swipes'],['all','All']]};
  var NAME={ghost:'Ghost',masked:'Masked',unmasked:'Unmasked',anon:'Anonymous',map:'Map',grid:'Grid',swipes:'Swipes',all:'Map, grid & swipe','1':'1 hr','2':'2 hrs','4':'4 hrs','6am':'Til 6 AM'};

  function trail(){ var t=document.getElementById('zdTrail'); if(t) t.textContent=['show','where','time'].filter(function(k){return st[k];}).map(function(k){return NAME[st[k]];}).join('  ·  '); }
  function selectNone(){
    world.querySelectorAll('[data-zd-view]').forEach(function(x){ x.classList.remove('on'); });
    world.querySelectorAll('[data-zd-pane]').forEach(function(p){ p.hidden=true; });
  }
  function step(name){ setup.querySelectorAll('[data-zd-step]').forEach(function(s){ s.hidden=s.getAttribute('data-zd-step')!==name; }); }
  function rise(){
    var cur=window.__stageName&&window.__stageName();
    var up={peek:'browse',hidden:'browse',browse:'tall',tall:'high',high:'high',full:'full'}[cur]||'high';
    if(window.__snapTo) window.__snapTo(up);
  }
  function endsAt(h){
    if(h==='6am'){ var d=new Date(); d.setHours(6,0,0,0); if(d<=new Date()) d.setDate(d.getDate()+1); return d.getTime(); }
    return Date.now()+parseFloat(h)*3600000;
  }
  function paintLive(){
    var box=document.getElementById('zdLive'), hc=document.getElementById('zdHiddenCard'), pres=document.getElementById('zdPresence');
    var on=liveUntil&&Date.now()<liveUntil, ghost=!on;
    if(box) box.hidden=false;           /* one control strip, live or ghost */
    if(hc) hc.hidden=true;              /* the old boxed hidden card is retired */
    if(box) box.classList.toggle('is-ghost',ghost);
    if(pres) pres.hidden=true; /* the old long presence card is replaced by the four controls */
    if(!box) return;
    if(ghost){
      box.querySelector('[data-zd-live-mode]').textContent='Ghost';
      box.querySelector('[data-zd-live-where]').textContent='Not seen';
      box.querySelectorAll('[data-zd-ctl]').forEach(function(b){ b.classList.remove('on'); });
      return;
    }
    box.querySelector('[data-zd-live-mode]').textContent=NAME[st.show||'masked'];
    box.querySelector('[data-zd-live-where]').textContent=NAME[st.show==='unmasked'?'all':'anon'];
    box.querySelectorAll('[data-zd-ctl]').forEach(function(b){
      var c=b.getAttribute('data-zd-ctl');
      b.classList.toggle('on',(c==='masked'&&st.show!=='unmasked')||(c==='unmask'&&st.show==='unmasked'));
    });
    tick();
  }
  function tick(){
    var el=document.querySelector('#zdLive [data-zd-live-left]'); if(!el) return;
    var ms=liveUntil-Date.now();
    if(ms<=0){ liveUntil=0; paintLive(); return; }
    var h=Math.floor(ms/3600000), m=Math.floor(ms%3600000/60000), s=Math.floor(ms%60000/1000);
    el.textContent=h+':'+(m<10?'0':'')+m+':'+(s<10?'0':'')+s;
  }
  setInterval(tick,1000);
  function goLive(){ liveUntil=endsAt(hours); paintLive(); }
  function reveal(){ main.classList.remove('zd-pre'); selectNone(); setTimeout(rise,120); }
  function reset(){
    st={}; trail(); main.classList.add('zd-pre'); selectNone(); step('show');
    setup.querySelectorAll('.on').forEach(function(b){ b.classList.remove('on'); });
  }
  function enter(){
    if(liveUntil && Date.now()<liveUntil){ liveUntil=endsAt(hours); paintLive(); main.classList.remove('zd-pre'); return; }
    reset();
  }
  function afterWhere(){
    if(st.show==='unmasked' && store.get(KEY)) { step('time'); return; }
    var un=st.show==='unmasked';
    setup.querySelectorAll('[data-zd-unmasked-only]').forEach(function(x){ x.hidden=!un; });
    setup.querySelectorAll('[data-zd-masked-only]').forEach(function(x){ x.hidden=un; });
    var tt=setup.querySelector('[data-zd-step="line"] .zd-step-t'); if(tt) tt.textContent=un?'Your profile':'Your line';
    var n=setup.querySelector('[data-zd-line-note]'); if(n) n.textContent=un?'Fill it once. It\'s here every night you come unmasked. Gender and sexuality in your own words.':"Your stats and what you're open to. Gender and sexuality in your own words. Skip anything.";
    /* masked stats come back prefilled from last time */
    if(!un) setup.querySelectorAll('[data-zd-masked-only] [data-zd-field]').forEach(function(f){ var v=store.get('zd.masked.'+f.getAttribute('data-zd-field')); if(v&&!f.value) f.value=v; });
    step('line');
  }

  world.addEventListener('click',function(e){
    var p=e.target.closest('[data-zd-pick]');
    if(p){
      var k=p.getAttribute('data-zd-pick'), v=p.getAttribute('data-val');
      p.parentNode.querySelectorAll('button').forEach(function(b){ b.classList.toggle('on',b===p); });
      st[k]=v; trail();
      setTimeout(function(){
        if(k==='show'){
          if(v==='ghost'){ liveUntil=0; paintLive(); reveal(); return; } /* ghost: look around, not seen */
          st.where = v==='unmasked' ? 'all' : 'anon'; trail(); afterWhere();
        }
        else if(k==='time'){ hours=v; goLive(); reveal(); }
      },240);
      return;
    }
    var lf=e.target.closest('[data-zd-lookfor] button');
    if(lf){ lf.classList.toggle('on'); return; }
    if(e.target.closest('[data-zd-save-line]')){
      if(st.show==='unmasked'){
        /* a profile goes live with what they're looking for picked */
        if(!setup.querySelector('[data-zd-lookfor] button.on')){
          var box=setup.querySelector('[data-zd-lookfor]'); box.classList.add('need');
          setTimeout(function(){ box.classList.remove('need'); },1400); return;
        }
        store.set(KEY,'1');
      }
      else setup.querySelectorAll('[data-zd-masked-only] [data-zd-field]').forEach(function(f){ store.set('zd.masked.'+f.getAttribute('data-zd-field'),f.value.trim()); });
      step('time'); return;
    }
    var c=e.target.closest('[data-zd-ctl]');
    if(c){
      var a=c.getAttribute('data-zd-ctl');
      var live=liveUntil&&Date.now()<liveUntil;
      if((a==='masked'||a==='unmask') && !live){   /* from ghost: step in, starting at your line */
        st={show:a==='masked'?'masked':'unmasked'}; st.where=st.show==='unmasked'?'all':'anon';
        main.classList.add('zd-pre'); selectNone(); trail(); afterWhere(); return;
      }
      if(a==='masked'){ st.show='masked'; st.where='anon'; paintLive(); }
      else if(a==='unmask'){ st.show='unmasked'; st.where='all'; paintLive(); }
      else if(a==='checkin'){ var ci=world.querySelector('[data-zd-checkin]'); if(ci) ci.click(); }
      else if(a==='off'){ liveUntil=0; paintLive(); } /* turn off = ghost */
      return;
    }
    var f=e.target.closest('[data-zd-nights]');
    if(f){
      var want=f.getAttribute('data-zd-nights');
      f.parentNode.querySelectorAll('button').forEach(function(b){ b.classList.toggle('on',b===f); });
      world.querySelectorAll('[data-zd-night]').forEach(function(r){ r.hidden=!(want==='all'||r.getAttribute('data-zd-night')===want); });
    }
  });

  var was=false;
  new MutationObserver(function(){ var on=world.classList.contains('active'); if(on&&!was) enter(); was=on; })
    .observe(world,{attributes:true,attributeFilter:['class']});
  reset();
  if(world.classList.contains('active')) was=true;
})();

/* photo slots show what you picked */
document.addEventListener('change',function(e){
  var f=e.target; if(!f.matches||!f.matches('[data-zd-photo]')||!f.files||!f.files[0]) return;
  var slot=f.closest('.zd-photo'); var url=URL.createObjectURL(f.files[0]);
  slot.style.backgroundImage='url('+url+')'; slot.classList.add('has');
});
