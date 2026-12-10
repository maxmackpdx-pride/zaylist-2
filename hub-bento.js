/* Hub · Bento (Dec 9): tab switching, tile doors into Night, a live
   countdown on Up next, and the Hearted tile opening the profile hearts.
   Role tabs are gated by the POV slider ([data-pov-show]); if the active
   tab goes absent, the Hub hands back to its Hub tab. */
(function(){
  var world=document.querySelector('.world[data-world="hub"]');
  if(!world) return;
  function show(name){
    world.querySelectorAll('[data-hb-tab]').forEach(function(t){
      var on=t.getAttribute('data-hb-tab')===name;
      t.classList.toggle('on',on); t.setAttribute('aria-selected',on?'true':'false');
    });
    world.querySelectorAll('[data-hb-pane]').forEach(function(p){ p.hidden=p.getAttribute('data-hb-pane')!==name; });
  }
  world.addEventListener('click',function(e){
    var t=e.target.closest('[data-hb-tab]'); if(t){ show(t.getAttribute('data-hb-tab')); return; }
    var g=e.target.closest('[data-hb-go]'); if(g){ show(g.getAttribute('data-hb-go')); return; }
    if(e.target.closest('[data-hb-hearts]')){ var a=document.getElementById('avatarBtn'); if(a) a.click(); }
  });
  document.addEventListener('demo:afterz-pov',function(){
    var cur=world.querySelector('[data-hb-tab].on');
    if(cur && cur.style.display==='none') show('hub');
  });
  var cd=world.querySelector('[data-hb-countdown]');
  function tick(){
    if(!cd) return;
    var ms=new Date(cd.getAttribute('data-hb-countdown'))-Date.now();
    if(ms<=0){ cd.textContent='DOORS'; return; }
    var h=Math.floor(ms/3.6e6), m=Math.floor(ms%3.6e6/6e4);
    cd.textContent=h+':'+(m<10?'0':'')+m;
  }
  tick(); setInterval(tick,30000);
  window.hubShowTab=show;
})();
