/* ZayDark entry flow (Tucker, Dec 9).
   Enter ZayDark: one question, "Looking?", Yes / No in handwriting, nothing selected.
   Yes: Anonymous or Yourself, then map / grid / both, then the profile (Yourself, only
   if it isn't saved yet) or a few basics (Anonymous), then time online. The drawer then
   rises one stop and the views appear: Looking, Grid, Chat, Host, Swipe, none selected.
   No: the views appear and you browse hidden.
   Coming back while still live skips the question and restarts the timer. */
(function(){
  var world=document.querySelector('.world[data-world="zaydark"]'); if(!world) return;
  var main=document.getElementById('zdMain'), intro=document.getElementById('zdIntro'), setup=document.getElementById('zdSetup');
  if(!main||!intro||!setup) return;
  var KEY='zd.profile.saved', st={}, liveUntil=0, hours=4;
  var store={get:function(k){try{return localStorage.getItem(k);}catch(e){return null;}},set:function(k,v){try{localStorage.setItem(k,v);}catch(e){}}};

  function selectNone(){
    world.querySelectorAll('[data-zd-view]').forEach(function(x){ x.classList.remove('on'); });
    world.querySelectorAll('[data-zd-pane]').forEach(function(p){ p.hidden=true; });
  }
  var LABEL={as:{anon:'Anonymous',self:'As me'},where:{map:'Map',grid:'Grid',both:'Map and grid'},time:{'1':'1 hr','2':'2 hrs','4':'4 hrs','6am':'Til 6 AM'}};
  function trail(){
    var t=document.getElementById('zdTrail'); if(!t) return;
    t.textContent=['as','where','time'].filter(function(k){return st[k];}).map(function(k){return LABEL[k][st[k]];}).join('  ·  ');
  }
  function step(name){
    setup.hidden=false;
    setup.querySelectorAll('[data-zd-step]').forEach(function(s){ s.hidden=s.getAttribute('data-zd-step')!==name; });
  }
  function rise(){
    var cur=window.__stageName&&window.__stageName();
    var up={peek:'browse',hidden:'browse',browse:'tall',tall:'high',high:'high',full:'full'}[cur]||'high'; /* a little more, never all the way: full open is where the events live */
    if(window.__snapTo) window.__snapTo(up);
  }
  function endsAt(h){
    if(h==='6am'){ var d=new Date(); d.setHours(6,0,0,0); if(d<=new Date()) d.setDate(d.getDate()+1); return d.getTime(); }
    return Date.now()+parseFloat(h)*3600000;
  }
  function goLive(){
    liveUntil=endsAt(hours);
    var hc=document.getElementById('zdHiddenCard'), pres=document.getElementById('zdPresence');
    if(hc) hc.hidden=true;
    if(pres){ pres.hidden=false; var t=pres.querySelector('[data-zd-timer]'); if(t) t._end=liveUntil; }
  }
  function reveal(){
    main.classList.remove('zd-pre');
    selectNone();
    setTimeout(rise,120);
  }
  function reset(){
    st={}; trail(); intro.classList.remove('answered'); main.classList.add('zd-pre'); setup.hidden=true; selectNone();
    setup.querySelectorAll('.on').forEach(function(b){ b.classList.remove('on'); });
  }
  function enter(){
    if(liveUntil && Date.now()<liveUntil){ goLive(); main.classList.remove('zd-pre'); return; } /* back in while live: timer restarts */
    reset();
  }

  world.addEventListener('click',function(e){
    var a=e.target.closest('[data-zd-answer]');
    if(a){
      intro.classList.add('answered');
      if(a.getAttribute('data-zd-answer')==='no'){ liveUntil=0; reveal(); }
      else step('as');
      return;
    }
    var p=e.target.closest('[data-zd-pick]');
    if(p){
      var k=p.getAttribute('data-zd-pick'), v=p.getAttribute('data-val');
      p.parentNode.querySelectorAll('button').forEach(function(b){ b.classList.toggle('on',b===p); });
      st[k]=v; trail();
      setTimeout(function(){
        if(k==='as') step('where');
        else if(k==='where'){
          if(st.as==='self' && store.get(KEY)) step('time');
          else{
            var self=st.as==='self';
            setup.querySelectorAll('[data-zd-self-only]').forEach(function(x){ x.hidden=!self; });
            var t=setup.querySelector('[data-zd-profile-title]'), n=setup.querySelector('[data-zd-profile-note]');
            if(t) t.textContent=self?'Who they meet':'Leave a line';
            if(n) n.textContent=self?'Saved once. Used every night you come as you.':'Nothing here leads back to you.';
            step('profile');
          }
        }
        else if(k==='time'){ hours=v; goLive(); setup.hidden=true; reveal(); }
      },260);
      return;
    }
    var m=e.target.closest('.zd-multi button');
    if(m){ m.classList.toggle('on'); return; }
    if(e.target.closest('[data-zd-save-profile]')){
      if(st.as==='self') store.set(KEY,'1');
      step('time');
    }
  });

  /* every arrival in ZayDark re-runs the entry */
  var was=false;
  new MutationObserver(function(){
    var on=world.classList.contains('active');
    if(on && !was) enter();
    was=on;
  }).observe(world,{attributes:true,attributeFilter:['class']});
  reset();
  if(world.classList.contains('active')){ was=true; }
})();
