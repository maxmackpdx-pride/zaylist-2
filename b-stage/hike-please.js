/* Hike, Please: drawer flows and sample matching (Dec 8 build).
   Everything opens inside the Outzide drawer, in Demo B's own #openLayer
   (same slide-in as the boards, same Back). Sample members and times only.

   Rules (spec sections 5-8):
   - Saving a spot never opts anyone in. Opting in is per trail, with a date
     and a time window.
   - Opted-in members on the same trail and date whose windows strictly
     overlap share ONE group thread per trail+date. Back-to-back is not
     overlap. A newcomer joins only if the thread is open to new matches and
     their window overlaps the whole group's shared window.
   - Only the shared window is ever shown, never anyone's full availability.
   - Change availability keeps you in the group; Stop matching keeps the chat;
     Leave keeps the trail saved. Any two members can DM without touching the
     group.

   API: window.HikePlease = { open(spotId?), optIn(spotId, win?), optOut(spotId),
        isOptedIn(spotId), onChange(fn) }  (+ _engine for tests) */
(function(){
  'use strict';
  if(window.HikePlease) return;

  /* ---------------- small helpers ---------------- */
  function esc(s){ return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];}); }
  function fmt(m){ var h=Math.floor(m/60), mm=m%60, ap=h>=12&&h<24?'PM':'AM'; var h12=h%12||12; return h12+':'+(mm<10?'0':'')+mm+' '+ap; }
  function win(w){ return fmt(w.start)+' – '+fmt(w.end); }
  /* strict interval overlap: back-to-back (a.end===b.start) is NOT overlap */
  function overlaps(a,b){ return a.start<b.end && b.start<a.end; }
  function intersect(a,b){ return {start:Math.max(a.start,b.start), end:Math.min(a.end,b.end)}; }
  function hash(s){ var h=0; for(var i=0;i<s.length;i++){ h=(h*31+s.charCodeAt(i))|0; } return Math.abs(h); }

  var ICON={
    back:'<path d="m15 18-6-6 6-6"/>',
    mountain:'<path d="m8 3 4 8 5-5 5 15H2L8 3z"/>',
    clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    cal:'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    msg:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    lock:'<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    send:'<path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/>',
    pencil:'<path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z"/>',
    off:'<path d="M13.73 21a2 2 0 0 1-3.46 0M18.63 13A17.89 17.89 0 0 1 18 8M6.26 6.26A5.86 5.86 0 0 0 6 8c0 7-3 9-3 9h14M18 8a6 6 0 0 0-9.33-5M1 1l22 22"/>',
    out:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
    heart:'<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7z"/>',
    spark:'<path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/>'
  };
  function ico(n,cls){ return '<svg class="hp-ico'+(cls?' '+cls:'')+'" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+ICON[n]+'</svg>'; }

  /* ---------------- sample data ---------------- */
  var DATES=[
    {id:'2026-12-12', label:'Sat Dec 12'},
    {id:'2026-12-13', label:'Sun Dec 13'},
    {id:'2026-12-19', label:'Sat Dec 19'},
    {id:'2026-12-20', label:'Sun Dec 20'}
  ];
  function dateLabel(id){ for(var i=0;i<DATES.length;i++) if(DATES[i].id===id) return DATES[i].label; return id; }

  var FALLBACK_SPOTS=[
    {id:'timberline', name:'Timberline Trail', area:'Mt. Hood National Forest', activity:'Hiking'},
    {id:'trillium', name:'Trillium Lake', area:'Mt. Hood National Forest', activity:'Swim & paddle'},
    {id:'silverfalls', name:'Silver Falls', area:'Trail of Ten Falls', activity:'Hiking'},
    {id:'sauvie', name:'Sauvie Island', area:'Collins Beach', activity:'River day'}
  ];
  var FALLBACK_SAVED=['timberline','silverfalls','trillium'];

  function spots(){ var s=window.OzSpots; return (Array.isArray(s)&&s.length)?s:FALLBACK_SPOTS; }
  function spot(id){
    var list=spots(), i;
    for(i=0;i<list.length;i++) if(list[i].id===id) return list[i];
    for(i=0;i<FALLBACK_SPOTS.length;i++) if(FALLBACK_SPOTS[i].id===id) return FALLBACK_SPOTS[i];
    return id?{id:id, name:String(id).replace(/[-_]/g,' ').replace(/\b\w/g,function(c){return c.toUpperCase();}), area:'Outzide', activity:''}:null;
  }
  /* read-only view of the private saves; saving never opts in */
  function savedIds(){
    var S=window.OzSaves, out=[];
    if(S && typeof S.all==='function'){
      try{
        var a=S.all();
        if(Array.isArray(a)) a.forEach(function(x){ var id=typeof x==='string'?x:(x&&(x.id||x.spotId)); if(id) out.push(id); });
        else if(a && typeof a==='object') out=Object.keys(a);
      }catch(e){}
      return out;
    }
    return FALLBACK_SAVED.slice();
  }
  function savedCount(id){ return 6+hash(id)%19; }

  var MEMBERS={
    me:{name:'You', init:'Y'},
    jules:{name:'Jules', init:'J'},
    rae:{name:'Rae', init:'R'},
    kit:{name:'Kit', init:'K'},
    noor:{name:'Noor', init:'N'},
    dev:{name:'Dev', init:'D'}
  };
  function mname(id){ return (MEMBERS[id]||{name:id}).name; }

  /* ---------------- matching engine ---------------- */
  function Engine(){ this.threads={}; this.waiting={}; this.optins={}; this.dms={}; this.log=[]; }
  Engine.key=function(trail,date){ return trail+'|'+date; };
  Engine.prototype.shared=function(t){
    var w=null;
    t.members.forEach(function(m){ w=w?intersect(w,m.win):{start:m.win.start,end:m.win.end}; });
    return w;
  };
  /* add one opted-in member's availability; returns {status, thread} */
  Engine.prototype.add=function(who, trail, date, w){
    var key=Engine.key(trail,date), t=this.threads[key];
    var entry={who:who, win:{start:w.start,end:w.end}};
    this.optins[who+'|'+trail]={trail:trail, date:date, win:entry.win};
    if(t){
      if(t.members.some(function(m){return m.who===who;})) return {status:'member', thread:t};
      if(t.left.indexOf(who)>-1){ this._wait(key,entry); return {status:'waiting', thread:null}; }
      if(t.open && overlaps(t.shared, entry.win)){
        t.members.push(entry);
        t.shared=intersect(t.shared, entry.win);
        t.msgs.push({type:'join', who:who, text:mname(who)+' joined the group.', shared:{start:t.shared.start,end:t.shared.end}});
        t.unread++;
        return {status:'joined', thread:t};
      }
      this._wait(key,entry);
      return {status:'waiting', thread:null};
    }
    var pool=this.waiting[key]||[], i;
    for(i=0;i<pool.length;i++){
      if(overlaps(pool[i].win, entry.win)){
        var first=pool.splice(i,1)[0];
        t={key:key, trail:trail, date:date, open:true, left:[], unread:1,
           members:[first, entry], shared:intersect(first.win, entry.win), msgs:[]};
        this.threads[key]=t;
        /* anyone else already waiting joins only if they overlap the whole group */
        for(var j=0;j<pool.length;){
          if(overlaps(t.shared,pool[j].win)){ var e=pool.splice(j,1)[0]; t.members.push(e); t.shared=intersect(t.shared,e.win); }
          else j++;
        }
        /* first message, visible before anyone writes */
        t.msgs.push({type:'system', text:'Same trail. Same time. Cute.', shared:{start:t.shared.start,end:t.shared.end}});
        return {status:'formed', thread:t};
      }
    }
    this._wait(key,entry);
    return {status:'waiting', thread:null};
  };
  Engine.prototype._wait=function(key,entry){
    var pool=this.waiting[key]=this.waiting[key]||[];
    for(var i=0;i<pool.length;i++) if(pool[i].who===entry.who){ pool[i]=entry; return; }
    pool.push(entry);
  };
  Engine.prototype.unwait=function(who,trail){
    var self=this;
    Object.keys(this.waiting).forEach(function(k){
      if(k.split('|')[0]!==trail) return;
      self.waiting[k]=self.waiting[k].filter(function(e){return e.who!==who;});
    });
  };
  Engine.prototype.threadFor=function(who,trail){
    var ks=Object.keys(this.threads);
    for(var i=0;i<ks.length;i++){ var t=this.threads[ks[i]]; if(t.trail===trail && t.members.some(function(m){return m.who===who;})) return t; }
    return null;
  };
  Engine.prototype.threadsOf=function(who){
    var self=this;
    return Object.keys(this.threads).map(function(k){return self.threads[k];}).filter(function(t){ return t.members.some(function(m){return m.who===who;}); });
  };
  /* change one member's window inside a group: never removes them */
  Engine.prototype.changeIn=function(t, who, w){
    var m=t.members.filter(function(x){return x.who===who;})[0]; if(!m) return 'none';
    var old=m.win; m.win={start:w.start,end:w.end};
    this.optins[who+'|'+t.trail]={trail:t.trail, date:t.date, win:m.win};
    var s=this.shared(t);
    if(s && s.start<s.end){
      var changed=s.start!==t.shared.start||s.end!==t.shared.end;
      t.shared=s;
      if(changed) t.msgs.push({type:'note', text:'Shared time updated.', shared:{start:s.start,end:s.end}});
      return changed?'updated':'same';
    }
    /* no common time with the new window: stay in the chat, keep the group's time */
    return 'kept';
  };
  Engine.prototype.leave=function(t, who){
    t.members=t.members.filter(function(m){return m.who!==who;});
    if(t.left.indexOf(who)<0) t.left.push(who);
    if(t.members.length) t.shared=this.shared(t)||t.shared;
  };
  Engine.prototype.dmKey=function(a,b){ return [a,b].sort().join('+'); };
  Engine.prototype.openDM=function(a,b,fromThread){
    var k=this.dmKey(a,b);
    if(!this.dms[k]) this.dms[k]={key:k, a:a, b:b, from:fromThread?fromThread.key:null, msgs:[]};
    return this.dms[k];
  };
  window.__HikeEngine=Engine;

  /* ---------------- app state ---------------- */
  var E, me='me', myOpt={}, view={name:'home'}, flash='', listeners=[];
  function emit(){ listeners.forEach(function(fn){ try{ fn(); }catch(e){} }); try{ document.dispatchEvent(new CustomEvent('hikeplease:change')); }catch(e){} }

  function seedBase(){ E=new Engine(); myOpt={}; flash=''; }
  function optMe(trail,date,w){
    var prev=myOpt[trail];
    if(prev && prev.date!==date){ E.unwait(me,trail); }
    myOpt[trail]={date:date, win:{start:w.start,end:w.end}};
    var t=E.threadFor(me,trail);
    if(t && t.date===date){ return {status:E.changeIn(t,me,w), thread:t}; }
    E.unwait(me,trail);
    return E.add(me,trail,date,w);
  }
  function seedWaiting(){
    /* Kit is back-to-back with you on Silver Falls: not overlap, so you wait */
    E.add('kit','silverfalls','2026-12-13',{start:11*60,end:14*60});
    optMe('silverfalls','2026-12-13',{start:8*60,end:11*60});
    /* Noor waits on Trillium, Sat Dec 19, so opting in there matches live */
    E.add('noor','trillium','2026-12-19',{start:7*60,end:10*60});
  }
  function seedGroup(){
    E.add('jules','timberline','2026-12-12',{start:9*60,end:14*60});
    var r=optMe('timberline','2026-12-12',{start:8*60,end:13*60});
    if(r.thread) r.thread.msgs.push({type:'msg', who:'jules', text:'Hi! Thinking the Paradise Park side, turning back by 2. Coffee in Government Camp after?'});
  }
  function seedDefault(){ seedBase(); seedWaiting(); seedGroup(); }
  function raeJoins(){
    var r=E.add('rae','timberline','2026-12-12',{start:10*60,end:15*60});
    return r;
  }
  seedDefault();

  /* ---------------- the layer ---------------- */
  var lastSpot=null;
  document.addEventListener('click', function(e){
    var s=e.target.closest && e.target.closest('[data-open-spot]'); if(s) lastSpot=s.getAttribute('data-open-spot');
  }, true);

  function layer(){ return document.getElementById('openLayer'); }
  function body(){ return document.getElementById('openLayerBody'); }
  function root(){ var b=body(); return b && b.querySelector(':scope > .hp-root'); }
  function showing(){ var l=layer(); return !!(l && l.classList.contains('open') && root()); }

  function closeSpotcard(){
    var sc=document.getElementById('spotcard');
    if(sc && sc.classList.contains('open')){
      var x=sc.querySelector('[data-close="spotcard"]'); if(x) x.click(); else sc.classList.remove('open');
    }
  }
  function mount(){
    var l=layer(), b=body(); if(!l||!b) return false;
    closeSpotcard();
    if(!root()){
      b.innerHTML='';
      /* the hidden nav marker keeps the generic "My Boardz" entry row out of this page */
      b.insertAdjacentHTML('beforeend','<div class="hp-root" data-hike-root></div><div class="flow-entries" hidden aria-hidden="true"></div>');
    }
    if(!l.classList.contains('open')){
      l.className='openlayer open anim-grow';
      l.setAttribute('aria-hidden','false');
    }
    return true;
  }
  function go(v){ view=v; render(true); }
  function render(toTop){
    if(!mount()) return;
    var r=root();
    var html = view.name==='avail' ? vAvail()
             : view.name==='thread' ? vThread()
             : view.name==='dm' ? vDM()
             : vHome();
    r.innerHTML='<div class="hp-view hp-v-'+view.name+'">'+html+'</div>';
    if(toTop){ var l=layer(); if(l) l.scrollTop=0; }
    if(view.focusNew){ var n=r.querySelector('.hp-new'); if(n) setTimeout(function(){ n.scrollIntoView({block:'center'}); },30); view.focusNew=false; }
  }

  /* ---------------- views ---------------- */
  function demoBar(){
    var st=view.demo||'';
    function b(k,l){ return '<button type="button" class="hp-demo-b'+(st===k?' on':'')+'" data-hp-demo="'+k+'" aria-pressed="'+(st===k)+'">'+l+'</button>'; }
    return '<div class="hp-demo" role="group" aria-label="Demo states">'
      +'<span class="hp-demo-k">Demo states</span>'
      +'<div class="hp-demo-row">'+b('waiting','Waiting')+b('join','New match joins')+b('dm','Private DM')+'</div></div>';
  }
  function avatars(list){
    return '<span class="hp-avs">'+list.slice(0,3).map(function(w,i){ return '<span class="hp-av'+(i%2?' alt':'')+'">'+esc((MEMBERS[w]||{init:'?'}).init)+'</span>'; }).join('')+'</span>';
  }
  function others(t){ return t.members.map(function(m){return m.who;}).filter(function(w){return w!==me;}); }
  function lastText(msgs){
    for(var i=msgs.length-1;i>=0;i--){ var m=msgs[i]; if(m.type==='msg') return (m.who===me?'You: ':mname(m.who)+': ')+m.text; if(m.type==='join') return m.text; if(m.type==='system') return m.text; }
    return '';
  }
  function vHome(){
    var h='<button class="ol-back" data-ol-close>'+ico('back')+'Back</button>'
      +'<div class="hp-kicker">Outzide · Hike, Please</div>'
      +'<div class="ol-title">Hike, Please</div>'
      +'<div class="ol-sub">Same trail, same time. Opt in per trail and pick when you’d go. You only ever see the time you share.</div>'
      +demoBar();
    if(flash) h+='<div class="hp-flash" role="status">'+flash+'</div>';
    flash='';

    var mine=E.threadsOf(me);
    h+='<div class="hp-sec">Matches <span class="hp-sort">'+mine.length+' group'+(mine.length===1?'':'s')+'</span></div>';
    if(!mine.length) h+='<p class="hp-empty">No matches yet. When someone opted in on your trail overlaps your time, a group chat opens here.</p>';
    mine.forEach(function(t){
      var s=spot(t.trail), o=others(t);
      h+='<button type="button" class="hp-row" data-hp-thread="'+esc(t.key)+'">'+avatars(o)
        +'<span class="hp-row-main"><span class="t">'+esc(s.name)+'</span>'
        +'<span class="m">'+esc(lastText(t.msgs))+'</span>'
        +'<span class="src">'+esc(dateLabel(t.date))+' · Shared '+esc(win(t.shared))+' · '+t.members.length+' in group</span></span>'
        +(t.unread?'<span class="hp-unread">'+t.unread+'</span>':'')+'</button>';
    });

    var dms=Object.keys(E.dms).map(function(k){return E.dms[k];}).filter(function(d){return d.a===me||d.b===me;});
    if(dms.length){
      h+='<div class="hp-sec">Private messages <span class="hp-sort">Just the two of you</span></div>';
      dms.forEach(function(d){
        var other=d.a===me?d.b:d.a, ft=d.from&&E.threads[d.from];
        h+='<button type="button" class="hp-row" data-hp-dm="'+esc(other)+'">'+avatars([other])
          +'<span class="hp-row-main"><span class="t">'+esc(mname(other))+'</span>'
          +'<span class="m">'+esc(lastText(d.msgs)||'Private chat opened.')+'</span>'
          +'<span class="src">'+ico('lock','sm')+' Private'+(ft?' · from '+esc(spot(ft.trail).name):'')+'</span></span></button>';
      });
    }

    var opted=Object.keys(myOpt);
    h+='<div class="hp-sec">Matching on <span class="hp-sort">Your times stay private</span></div>';
    if(!opted.length) h+='<p class="hp-empty">You’re not matching on any trail. Saving a trail never opts you in.</p>';
    opted.forEach(function(id){
      var s=spot(id), o=myOpt[id], t=E.threadFor(me,id);
      var hl=view.spot===id?' hl':'';
      h+='<div class="hp-card'+hl+'" data-hp-card="'+esc(id)+'">'
        +'<div class="hp-card-top"><span class="t">'+esc(s.name)+'</span>'
        +(t?'<span class="hp-pill on">'+ico('users','sm')+'Matched</span>':'<span class="hp-pill wait"><i class="hp-pulse"></i>Waiting for a match</span>')+'</div>'
        +'<div class="hp-meta">'+ico('cal','sm')+esc(dateLabel(o.date))+' <span class="hp-dot">·</span> '+ico('clock','sm')+esc(win(o.win))+' <span class="hp-priv">only you see this</span></div>'
        +(t?'':'<p class="hp-note">We’ll open one group chat here when someone opted in on '+esc(s.name)+' overlaps your time. Back-to-back times don’t count.</p>')
        +'<div class="hp-btns">'
        +(t?'<button type="button" class="hp-btn go" data-hp-thread="'+esc(t.key)+'">'+ico('msg')+'Open group</button>':'')
        +'<button type="button" class="hp-btn" data-hp-avail="'+esc(id)+'">'+ico('pencil')+'Edit availability</button>'
        +'<button type="button" class="hp-btn" data-hp-stop="'+esc(id)+'">'+ico('off')+'Stop matching</button>'
        +'</div></div>';
    });

    var saved=savedIds().filter(function(id){ return !myOpt[id]; });
    if(view.spot && !myOpt[view.spot] && saved.indexOf(view.spot)<0) saved.unshift(view.spot);
    if(saved.length){
      h+='<div class="hp-sec">Your saved trails <span class="hp-sort">Private · not matching</span></div>';
      saved.forEach(function(id){
        var s=spot(id), hl=view.spot===id?' hl':'';
        h+='<div class="hp-card quiet'+hl+'" data-hp-card="'+esc(id)+'">'
          +'<div class="hp-card-top"><span class="t">'+esc(s.name)+'</span><span class="hp-count">'+ico('heart','sm heart')+savedCount(id)+' saved</span></div>'
          +'<div class="hp-meta">'+esc([s.area,s.activity].filter(Boolean).join(' · '))+'</div>'
          +'<div class="hp-btns"><button type="button" class="hp-btn go" data-hp-avail="'+esc(id)+'">'+ico('users')+'Match me on this trail</button></div></div>';
      });
    }
    h+='<p class="hp-foot">'+ico('lock','sm')+'No public match board. No public schedules. Saving a trail is private and never opts you in.</p>';
    return h;
  }

  function timeOpts(sel, min, max){
    var o='';
    for(var m=min;m<=max;m+=30) o+='<option value="'+m+'"'+(m===sel?' selected':'')+'>'+fmt(m)+'</option>';
    return o;
  }
  function vAvail(){
    var id=view.spot, s=spot(id), cur=myOpt[id], t=E.threadFor(me,id);
    var d=view.date||(t?t.date:(cur?cur.date:DATES[0].id));
    var st=view.start!=null?view.start:(cur?cur.win.start:9*60);
    var en=view.end!=null?view.end:(cur?cur.win.end:12*60);
    var h='<button class="ol-back hp-back" data-hp-back="'+(view.from||'home')+'">'+ico('back')+(String(view.from).indexOf('thread:')===0?'Group':'Hike, Please')+'</button>'
      +'<div class="hp-kicker">'+(cur?'Edit availability':'Match me on this trail')+'</div>'
      +'<div class="ol-title">'+esc(s.name)+'</div>'
      +'<div class="ol-sub">Pick a date and the window you could go. Matches only ever see the time you all share, never your full window.</div>';
    h+='<div class="hp-sec">Date</div>';
    if(t){
      h+='<div class="hp-meta">'+ico('cal','sm')+esc(dateLabel(t.date))+' <span class="hp-priv">the group’s date</span></div>'
        +'<p class="hp-note">Changing your time doesn’t take you out of the group.</p>';
    } else {
      h+='<div class="hp-chips" role="radiogroup" aria-label="Date">'+DATES.map(function(x){ return '<button type="button" role="radio" aria-checked="'+(x.id===d)+'" class="hp-chip'+(x.id===d?' on':'')+'" data-hp-date="'+x.id+'">'+x.label+'</button>'; }).join('')+'</div>';
    }
    h+='<div class="hp-sec">Time window</div>'
      +'<div class="hp-times"><label class="hp-field"><span class="k">From</span><select class="hp-sel" data-hp-from>'+timeOpts(st,5*60,20*60)+'</select></label>'
      +'<label class="hp-field"><span class="k">To</span><select class="hp-sel" data-hp-to>'+timeOpts(en,6*60,21*60)+'</select></label></div>'
      +'<div class="hp-err" data-hp-err hidden>End time needs to be after the start.</div>'
      +'<div class="hp-btns col"><button type="button" class="hp-btn go big" data-hp-save="'+esc(id)+'" data-hp-d="'+esc(d)+'">'+(cur?'Save availability':'Save and match me')+'</button>'
      +'<button type="button" class="hp-btn" data-hp-back="'+(view.from||'home')+'">Cancel</button></div>'
      +'<p class="hp-foot">'+ico('lock','sm')+'Opting in is per trail. Saving a trail never does this for you.</p>';
    return h;
  }

  function sharedBlock(t, w){
    var s=spot(t.trail);
    return '<div class="hp-facts">'
      +'<span>'+ico('mountain','sm')+'<b>'+esc(s.name)+'</b></span>'
      +'<span>'+ico('cal','sm')+esc(dateLabel(t.date))+'</span>'
      +'<span>'+ico('clock','sm')+'Shared time <b>'+esc(win(w||t.shared))+'</b></span></div>';
  }
  function msgHTML(m, t, i, newIdx){
    var isNew=(i===newIdx)?' hp-new':'';
    if(m.type==='system') return '<div class="hp-sys first'+isNew+'"><div class="hp-sys-k">'+ico('spark','sm')+'Hike, Please</div><div class="hp-sys-t">'+esc(m.text)+'</div>'+sharedBlock(t, m.shared)+'</div>';
    if(m.type==='join') return '<div class="hp-sys join'+isNew+'"><div class="hp-sys-k">'+ico('users','sm')+'New match</div><div class="hp-sys-t sm">'+esc(m.text)+'</div><div class="hp-facts"><span>'+ico('clock','sm')+'Shared time is now <b>'+esc(win(m.shared))+'</b></span></div></div>';
    if(m.type==='note') return '<div class="hp-sys note'+isNew+'"><div class="hp-sys-t sm">'+esc(m.text)+(m.shared?' Shared time: <b>'+esc(win(m.shared))+'</b>':'')+'</div></div>';
    var mine=m.who===me;
    return '<div class="hp-msg'+(mine?' mine':'')+isNew+'">'+(mine?'':avatars([m.who]))
      +'<div class="hp-bub">'+(mine?'':'<span class="hp-who">'+esc(mname(m.who))+'</span>')+'<span class="hp-txt">'+esc(m.text)+'</span></div></div>';
  }
  function composer(kind){
    return '<form class="hp-compose" data-hp-send="'+kind+'"><label class="hp-vh" for="hpIn">Message</label>'
      +'<input id="hpIn" class="hp-in" type="text" autocomplete="off" placeholder="'+(kind==='dm'?'Message privately':'Message the group')+'" maxlength="240">'
      +'<button type="submit" class="hp-send" aria-label="Send">'+ico('send')+'</button></form>';
  }
  function vThread(){
    var t=E.threads[view.key]; if(!t){ view={name:'home'}; return vHome(); }
    t.unread=0;
    var s=spot(t.trail), inGroup=t.members.some(function(m){return m.who===me;});
    var h='<button class="ol-back hp-back" data-hp-back="home">'+ico('back')+'Hike, Please</button>'
      +'<div class="hp-kicker">Group · '+t.members.length+' in · '+(t.open?'Open to new matches':'Closed to new matches')+'</div>'
      +'<div class="ol-title">'+esc(s.name)+'</div>'
      +'<div class="hp-meta">'+ico('cal','sm')+esc(dateLabel(t.date))+' <span class="hp-dot">·</span> '+ico('clock','sm')+'Shared '+esc(win(t.shared))+'</div>';
    if(view.note) { h+='<div class="hp-flash" role="status">'+view.note+'</div>'; view.note=''; }
    var o=others(t);
    if(o.length && inGroup){
      h+='<div class="hp-sec">Message someone privately <span class="hp-sort">Group stays as is</span></div><div class="hp-people">'
        +o.map(function(w){ return '<button type="button" class="hp-person" data-hp-dmopen="'+esc(w)+'">'+avatars([w])+'<span>'+esc(mname(w))+'</span>'+ico('msg','sm')+'</button>'; }).join('')+'</div>';
    }
    h+='<div class="hp-sec">Chat</div><div class="hp-log" aria-live="polite">';
    var newIdx=view.newIdx!=null?view.newIdx:-1;
    t.msgs.forEach(function(m,i){ h+=msgHTML(m,t,i,newIdx); });
    h+='</div>';
    if(inGroup){
      h+=composer('thread')
        +'<div class="hp-sec">Group controls</div><div class="hp-ctl">'
        +'<button type="button" class="hp-btn" data-hp-avail="'+esc(t.trail)+'" data-hp-ctx="thread">'+ico('pencil')+'Change availability</button>'
        +(myOpt[t.trail]?'<button type="button" class="hp-btn" data-hp-stop="'+esc(t.trail)+'" data-hp-ctx="thread">'+ico('off')+'Stop matching for this trail</button>':'')
        +'<button type="button" class="hp-btn warn" data-hp-leave="'+esc(t.key)+'">'+ico('out')+'Leave group</button></div>'
        +'<p class="hp-foot">Changing your time keeps you in. Stopping matching keeps this chat. Leaving keeps the trail saved.</p>';
    } else {
      h+='<p class="hp-note">You left this group. '+esc(s.name)+' is still in your saves.</p>';
    }
    return h+demoBar();
  }
  function vDM(){
    var d=E.openDM(me, view.who, null), other=view.who, ft=d.from&&E.threads[d.from];
    var h='<button class="ol-back hp-back" data-hp-back="'+(ft?'thread:'+ft.key:'home')+'">'+ico('back')+(ft?'Group':'Hike, Please')+'</button>'
      +'<div class="hp-kicker">'+ico('lock','sm')+'Private · you + '+esc(mname(other))+'</div>'
      +'<div class="ol-title">'+esc(mname(other))+'</div>';
    if(ft){
      h+='<div class="hp-banner">Opened from the '+esc(spot(ft.trail).name)+' group, '+esc(dateLabel(ft.date))+'. The group is unchanged: '+ft.members.length+' members, shared '+esc(win(ft.shared))+', '+(ft.open?'still open':'closed')+' to new matches.'
        +'<button type="button" class="hp-btn sm" data-hp-thread="'+esc(ft.key)+'">'+ico('users')+'Back to the group</button></div>';
    }
    h+='<div class="hp-log" aria-live="polite">';
    if(!d.msgs.length) h+='<p class="hp-empty">Just the two of you. Nobody else in the group sees this.</p>';
    d.msgs.forEach(function(m,i){ h+=msgHTML(m,null,i,-1); });
    h+='</div>'+composer('dm');
    return h+demoBar();
  }

  /* ---------------- actions ---------------- */
  function openThread(key, extra){ var v={name:'thread', key:key}; if(extra) for(var k in extra) v[k]=extra[k]; go(v); }
  function openDMWith(who){
    var t=E.threads[view.key]||null;
    var d=E.openDM(me, who, t);
    if(!d.from && t) d.from=t.key;
    go({name:'dm', who:who});
  }
  function setDemo(k){
    if(k==='waiting'){
      seedBase(); seedWaiting();
      go({name:'home', demo:'waiting', spot:'silverfalls'});
      return;
    }
    seedDefault();
    var r=raeJoins(), t=r.thread;
    if(k==='join'){
      openThread(t.key,{demo:'join', newIdx:t.msgs.length-1, focusNew:true});
      return;
    }
    t.unread=0;
    var d=E.openDM(me,'jules',t);
    d.msgs.push({type:'msg', who:'jules', text:'Want to carpool up? I’ve got room for one more and a dog.'});
    go({name:'dm', who:'jules', demo:'dm'});
  }

  document.addEventListener('click', function(e){
    var b;
    if((b=e.target.closest('[data-hike-open]'))){
      var sid=b.getAttribute('data-hike-open')||(b.closest('#openLayerBody')?lastSpot:null);
      api.open(sid||undefined); return;
    }
    if(!e.target.closest('[data-hike-root]')) return;
    if((b=e.target.closest('[data-hp-demo]'))){ setDemo(b.getAttribute('data-hp-demo')); return; }
    if((b=e.target.closest('[data-hp-thread]'))){ openThread(b.getAttribute('data-hp-thread')); return; }
    if((b=e.target.closest('[data-hp-dmopen]'))){ openDMWith(b.getAttribute('data-hp-dmopen')); return; }
    if((b=e.target.closest('[data-hp-dm]'))){ go({name:'dm', who:b.getAttribute('data-hp-dm')}); return; }
    if((b=e.target.closest('[data-hp-avail]'))){
      var from=b.getAttribute('data-hp-ctx')||'home';
      go({name:'avail', spot:b.getAttribute('data-hp-avail'), from:from==='thread'?'thread:'+view.key:'home', threadKey:view.key}); return;
    }
    if((b=e.target.closest('[data-hp-date]'))){
      var r=root();
      view.date=b.getAttribute('data-hp-date');
      view.start=+r.querySelector('[data-hp-from]').value; view.end=+r.querySelector('[data-hp-to]').value;
      render(false); return;
    }
    if((b=e.target.closest('[data-hp-back]'))){
      var to=b.getAttribute('data-hp-back');
      if(to.indexOf('thread:')===0) openThread(to.slice(7)); else go({name:'home'});
      return;
    }
    if((b=e.target.closest('[data-hp-save]'))){
      var rr=root(), id=b.getAttribute('data-hp-save'), date=b.getAttribute('data-hp-d');
      var st=+rr.querySelector('[data-hp-from]').value, en=+rr.querySelector('[data-hp-to]').value;
      if(en<=st){ rr.querySelector('[data-hp-err]').hidden=false; return; }
      var res=optMe(id,date,{start:st,end:en}), nm=spot(id).name;
      emit();
      if(res.status==='formed'){ openThread(res.thread.key,{note:'<b>Matched.</b> Someone opted in on '+esc(nm)+' overlaps your time. Here’s your group.'}); return; }
      if(res.status==='updated'||res.status==='same'){ openThread(res.thread.key,{note:'<b>Saved.</b> You’re still in the group'+(res.status==='updated'?' and the shared time changed.':'.')}); return; }
      if(res.status==='kept'){ openThread(res.thread.key,{note:'<b>Saved.</b> Your new time doesn’t overlap the group’s, so the shared time stays '+esc(win(res.thread.shared))+'. You’re still in the group.'}); return; }
      flash='<b>You’re matching on '+esc(nm)+'.</b> Waiting for someone whose time overlaps yours.';
      go({name:'home', spot:id}); return;
    }
    if((b=e.target.closest('[data-hp-stop]'))){
      var sid2=b.getAttribute('data-hp-stop'), fromT=b.getAttribute('data-hp-ctx')==='thread';
      api.optOut(sid2);
      if(fromT){ openThread(view.key,{note:'<b>Stopped matching for '+esc(spot(sid2).name)+'.</b> You won’t be matched again on it. This chat stays.'}); return; }
      flash='<b>Stopped matching for '+esc(spot(sid2).name)+'.</b> It’s still saved. Any group chat you’re in stays.';
      go({name:'home'}); return;
    }
    if((b=e.target.closest('[data-hp-leave]'))){
      var t=E.threads[b.getAttribute('data-hp-leave')];
      if(t){ E.leave(t,me); emit(); flash='<b>You left the '+esc(spot(t.trail).name)+' group.</b> The trail is still saved, and the group carries on without you.'; }
      go({name:'home'}); return;
    }
  });
  document.addEventListener('submit', function(e){
    var f=e.target.closest && e.target.closest('[data-hp-send]'); if(!f) return;
    e.preventDefault();
    var inp=f.querySelector('.hp-in'), txt=(inp.value||'').trim(); if(!txt) return;
    var kind=f.getAttribute('data-hp-send');
    if(kind==='thread'){ var t=E.threads[view.key]; if(t) t.msgs.push({type:'msg', who:me, text:txt}); }
    else { var d=E.openDM(me,view.who,null); d.msgs.push({type:'msg', who:me, text:txt}); }
    view.newIdx=null; render(false);
    var log=root().querySelector('.hp-log'); if(log && log.lastElementChild) log.lastElementChild.scrollIntoView({block:'nearest'});
    var ni=root().querySelector('.hp-in'); if(ni) ni.focus({preventScroll:true});
  });
  document.addEventListener('change', function(e){
    if(e.target.closest && e.target.closest('[data-hike-root]') && (e.target.matches('[data-hp-from]')||e.target.matches('[data-hp-to]'))){
      var r=root(), er=r.querySelector('[data-hp-err]');
      if(er) er.hidden=(+r.querySelector('[data-hp-to]').value > +r.querySelector('[data-hp-from]').value);
    }
  });

  /* re-draw the home list when the private saves change (never opts in) */
  function hookSaves(){
    var S=window.OzSaves;
    if(S && typeof S.onChange==='function' && !S.__hpHooked){
      S.__hpHooked=true;
      try{ S.onChange(function(){ if(showing() && view.name==='home') render(false); }); }catch(e){}
    }
  }
  hookSaves();
  document.addEventListener('DOMContentLoaded', hookSaves);
  window.addEventListener('load', hookSaves);

  /* ---------------- public API ---------------- */
  var api={
    open:function(spotId){
      hookSaves();
      var v={name:'home'};
      if(spotId){ v.spot=spotId; }
      view=v; render(true);
      if(spotId){ var c=root()&&root().querySelector('[data-hp-card="'+(window.CSS&&CSS.escape?CSS.escape(spotId):spotId)+'"]'); if(c) setTimeout(function(){ c.scrollIntoView({block:'center'}); },40); }
    },
    /* opt in with an optional {date,start,end}; defaults to the next Saturday morning.
       Does not save the spot and does not open the drawer. */
    optIn:function(spotId, w){
      if(!spotId) return false;
      w=w||{};
      var cur=myOpt[spotId];
      var date=w.date||(cur&&cur.date)||DATES[0].id;
      var st=w.start!=null?w.start:(cur?cur.win.start:9*60), en=w.end!=null?w.end:(cur?cur.win.end:12*60);
      var r=optMe(spotId,date,{start:st,end:en});
      emit();
      if(showing()) render(false);
      return r.status;
    },
    /* stop matching on a trail: leaves any group chat as is, never unsaves */
    optOut:function(spotId){
      if(!myOpt[spotId]) return false;
      delete myOpt[spotId];
      E.unwait(me,spotId);
      delete E.optins[me+'|'+spotId];
      emit();
      if(showing() && view.name==='home') render(false);
      return true;
    },
    isOptedIn:function(spotId){ return !!myOpt[spotId]; },
    onChange:function(fn){ if(typeof fn==='function') listeners.push(fn); },
    demo:function(k){ setDemo(k); },
    _engine:{ Engine:Engine, overlaps:overlaps, intersect:intersect, state:function(){ return E; } }
  };
  window.HikePlease=api;
})();
