/* Lip layout (Tucker, Dec 9): the bottom icon row moves up onto the drawer lip.
   Left: Home, About (info), Search. Centre: the pull bars (search opens in their
   place). Right: Ticket, Mail, avatar. The dock row is retired. */
(function(){
  var handle=document.getElementById('handle'); if(!handle) return;
  var groups=handle.querySelectorAll(':scope > .lip-group'); if(groups.length<2) return;
  var left=groups[0], right=groups[1];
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
