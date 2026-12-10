/* Lip layout (Tucker, Dec 9): the bottom icon row moves up onto the drawer lip.
   Dec 9, 23:56: home and info (About) leave the lip. Left: avatar, Search.
   Centre: the pull bars (search opens in their place). Right: Ticket, Mail.
   Home is a double-tap on the centre of the world slider (bottom of this
   file); About is the top row of the You menu. The dock row is retired. */
(function(){
  var handle=document.getElementById('handle'); if(!handle) return;
  var groups=handle.querySelectorAll(':scope > .lip-group'); if(groups.length<2) return;
  var left=groups[0], right=groups[1];
  left.classList.add('lip-left'); right.classList.add('lip-right');
  var $=function(id){return document.getElementById(id);};
  var av=$('avatarBtn');
  if(av) left.appendChild(av);
  ['searchBtn'].forEach(function(id){ var b=$(id); if(b){ b.classList.add('lip-moved'); left.appendChild(b); } });
  ['ticketBtn','mailBtn'].forEach(function(id){ var b=$(id); if(b){ b.classList.add('lip-moved'); right.appendChild(b); } });
  /* search opens where the pull bars sit, results drop under the lip */
  var grip=$('topGrip'), rs=$('railSearch'), rr=$('railResults');
  if(grip&&rs) grip.insertAdjacentElement('afterend',rs);
  if(rr) handle.appendChild(rr);
  document.body.classList.add('lip-v2');
})();
/* results drop below the lip, or rise above it when the drawer sits low */
(function(){
  var handle=document.getElementById('handle'), sb=document.getElementById('searchBtn'), rr=document.getElementById('railResults');
  if(!handle||!sb||!rr) return;
  function place(){ var r=handle.getBoundingClientRect(); handle.classList.toggle('results-up', r.top > window.innerHeight*0.5); }
  sb.addEventListener('click', function(){ setTimeout(place,0); });
  document.addEventListener('input', function(e){ if(e.target&&e.target.id==='railSearchInput') place(); });
})();
/* Dec 9, 14:57: the search window bounces open across the whole lip and pushes
   the icons off both sides; closing fades it and the icons slide back. Its own
   X closes it (the Search button is off screen while it is open). */
(function(){
  var rs=document.getElementById('railSearch'), sb=document.getElementById('searchBtn');
  if(!rs||!sb) return;
  var bar=rs.querySelector('.searchbar'); if(!bar||bar.querySelector('.lip-search-close')) return;
  var x=document.createElement('button');
  x.type='button'; x.className='lip-search-close'; x.setAttribute('aria-label','Close search');
  x.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';
  x.addEventListener('click',function(){ sb.click(); });
  bar.appendChild(x);
  document.addEventListener('keydown',function(e){ if(e.key==='Escape'&&document.body.classList.contains('rail-searching')) sb.click(); });
})();
/* Dec 9, 15:05: an empty search box goes away when you leave it, and the pull
   bars come back */
(function(){
  var inp=document.getElementById('railSearchInput'), sb=document.getElementById('searchBtn');
  if(!inp||!sb) return;
  inp.addEventListener('blur',function(){
    setTimeout(function(){
      if(document.body.classList.contains('rail-searching') && !inp.value.trim() && document.activeElement!==inp) sb.click();
    },180);
  });
})();
/* taps elsewhere don't always blur on this page (the sheet keeps the pointer),
   so a tap outside an empty search box closes it too */
(function(){
  var rs=document.getElementById('railSearch'), rr=document.getElementById('railResults'), inp=document.getElementById('railSearchInput'), sb=document.getElementById('searchBtn');
  if(!rs||!inp||!sb) return;
  document.addEventListener('pointerdown',function(e){
    if(!document.body.classList.contains('rail-searching')) return;
    if(rs.contains(e.target)||(rr&&rr.contains(e.target))||sb.contains(e.target)) return;
    if(!inp.value.trim()) sb.click();
  },true);
})();
/* Dec 9, 23:56 (Tucker): double-tap the CENTRE of the world slider goes
   home to the Hub — it replaces the removed lip home button. Input only:
   the gel's motion, lag, stretch and settle are untouched. A tap counts
   only if the pointer barely moved (a drag or swipe across the centre
   never fires it), and both taps must land in the slider's middle third
   within 350ms of each other. The switch itself is deferred ~250ms past
   the second tap's pointerup: the gel's own tap handling resolves first
   (its end-of-drag re-targets the stop the tap began on), and only then
   does the Hub switch run, so the two never fight over the wheel. A new
   press on the slider inside that window cancels the pending switch. */
(function(){
  var slider=document.getElementById('slider'); if(!slider) return;
  var down=null, lastTap=null, pendingHub=null;
  slider.addEventListener('pointerdown',function(e){
    if(pendingHub){ clearTimeout(pendingHub); pendingHub=null; }
    down={x:e.clientX,y:e.clientY};
  },true);
  slider.addEventListener('pointercancel',function(){ down=null; lastTap=null; },true);
  slider.addEventListener('pointerup',function(e){
    if(!down) return;
    var moved=Math.hypot(e.clientX-down.x, e.clientY-down.y);
    down=null;
    if(moved>10){ lastTap=null; return; }
    var r=slider.getBoundingClientRect();
    var cx=r.left+r.width/2;
    if(Math.abs(e.clientX-cx)>r.width/6){ lastTap=null; return; }
    var now=Date.now();
    if(lastTap && now-lastTap.t<350 && Math.abs(e.clientX-lastTap.x)<=28){
      lastTap=null;
      pendingHub=setTimeout(function(){
        pendingHub=null;
        if(window.__setWorld) window.__setWorld('hub', true);
      },250);
    } else {
      lastTap={x:e.clientX,t:now};
    }
  },true);
})();
