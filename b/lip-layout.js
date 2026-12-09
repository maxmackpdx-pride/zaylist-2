/* Lip layout (Tucker, Dec 9): the bottom icon row moves up onto the drawer lip.
   Left: Home, About (info), Search. Centre: the pull bars (search opens in their
   place). Right: Ticket, Mail, avatar. The dock row is retired. */
(function(){
  var handle=document.getElementById('handle'); if(!handle) return;
  var groups=handle.querySelectorAll(':scope > .lip-group'); if(groups.length<2) return;
  var left=groups[0], right=groups[1];
  left.classList.add('lip-left'); right.classList.add('lip-right');
  var $=function(id){return document.getElementById(id);};
  ['homeBtn','aboutBtn','searchBtn'].forEach(function(id){ var b=$(id); if(b){ b.classList.add('lip-moved'); left.appendChild(b); } });
  var av=$('avatarBtn');
  ['ticketBtn','mailBtn'].forEach(function(id){ var b=$(id); if(b){ b.classList.add('lip-moved'); right.insertBefore(b,av); } });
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
