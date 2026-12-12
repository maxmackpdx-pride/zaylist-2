/* Outzide buddy matching, delivered through the Inbox (Dec 8 build).
   (File name kept from the earlier "Hike, Please" screen; index.html loads it.)

   There is no screen of its own. Matching starts from the Outzide heart
   sheet's "Match me with Buddies" button, using the days and times saved
   with the spot. A match arrives as:
     - an Inbox notification ("You've been matched · trail · date · time"), and
     - one group chat row in Inbox Messages, listed and opened like every
       other Inbox chat (tap the row: the Inbox switches to reading that
       conversation in place; BACK TO MESSAGES returns to the list).
   No public board, no public schedules. Sample members and times only.

   Rules:
   - Saving a spot never opts anyone in. Opting in is per trail.
   - Opted-in members on the same trail and date whose windows strictly
     overlap share ONE group thread per trail+date. Back-to-back is not
     overlap. A newcomer joins only if the thread is open to new matches and
     their window overlaps the whole group's shared window.
   - Only the shared window is ever shown, never anyone's full availability.
   - Change availability keeps you in the group; Stop matching keeps the chat;
     Leave keeps the trail saved. Tapping a member opens a private DM, which
     is its own Inbox chat; the group is untouched.

   Saved times -> windows (minutes after midnight of the saved day):
     Morning    8 AM - 12 PM   (480 - 720)
     Afternoon  12 PM - 5 PM   (720 - 1020)
     Overnight  5 PM - 10 AM next day (1020 - 1440+600)
   Touching slots a member picked together are merged into one window
   (Morning + Afternoon = 8 AM - 5 PM). Back-to-back windows of two
   DIFFERENT members still do not overlap.

   API: window.OzMatch = { optIn(spotId, {days, times}), optOut(spotId),
        status(spotId), openInbox(), openChat(key), demo(state), onChange(fn),
        _engine } */
(function(){
  'use strict';
  if(window.OzMatch) return;

  /* ---------------- small helpers ---------------- */
  function esc(s){ return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];}); }
  /* 540 -> "9 AM", 630 -> "10:30 AM", 2040 -> "10 AM next day" */
  function fmt(m){
    var next=m>=1440; m=m%1440;
    var h=Math.floor(m/60), mm=m%60, ap=h>=12?'PM':'AM', h12=h%12||12;
    return h12+(mm?':'+(mm<10?'0':'')+mm:'')+' '+ap+(next?' next day':'');
  }
  function win(w){ return fmt(w.start)+'–'+fmt(w.end); }
  /* strict interval overlap: back-to-back (a.end===b.start) is NOT overlap */
  function overlaps(a,b){ return a.start<b.end && b.start<a.end; }
  function intersect(a,b){ return {start:Math.max(a.start,b.start), end:Math.min(a.end,b.end)}; }
  var DOW=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'], MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  function isoDay(d){ return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); }
  function dateLabel(iso){ var p=String(iso).split('-'), d=new Date(+p[0],+p[1]-1,+p[2]); return isNaN(d)?iso:DOW[d.getDay()]+' '+MON[d.getMonth()]+' '+d.getDate(); }
  /* the next given weekday within the heart sheet's 7 days (0 = Sun ... 6 = Sat) */
  function upcoming(dow){ var t=new Date(); for(var i=0;i<7;i++){ var d=new Date(t.getFullYear(),t.getMonth(),t.getDate()+i); if(d.getDay()===dow) return isoDay(d); } return isoDay(t); }

  var SLOTS={Morning:{start:8*60,end:12*60}, Afternoon:{start:12*60,end:17*60}, Overnight:{start:17*60,end:24*60+10*60}};
  function windowsFor(times){
    var w=(times||[]).map(function(t){return SLOTS[t];}).filter(Boolean)
      .map(function(x){return {start:x.start,end:x.end};}).sort(function(a,b){return a.start-b.start;});
    var out=[];
    w.forEach(function(x){ var l=out[out.length-1]; if(l && x.start<=l.end) l.end=Math.max(l.end,x.end); else out.push(x); });
    return out;
  }

  function spot(id){
    var list=Array.isArray(window.OzSpots)?window.OzSpots:[];
    for(var i=0;i<list.length;i++) if(list[i].id===id) return list[i];
    return {id:id, name:String(id||'').replace(/[-_]/g,' ').replace(/\b\w/g,function(c){return c.toUpperCase();})};
  }

  var MEMBERS={ me:{name:'You'}, jules:{name:'Jules'}, mo:{name:'Mo'}, rae:{name:'Rae'}, kit:{name:'Kit'}, noor:{name:'Noor'}, ash:{name:'Ash'}, dev:{name:'Dev'}, sam:{name:'Sam'} };
  function mname(id){ return (MEMBERS[id]||{name:id}).name; }
  function init(id){ return mname(id).charAt(0).toUpperCase(); }

  /* ---------------- matching engine (unchanged rules) ---------------- */
  function Engine(){ this.threads={}; this.waiting={}; this.optins={}; this.dms={}; }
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
        return {status:'joined', thread:t};
      }
      this._wait(key,entry);
      return {status:'waiting', thread:null};
    }
    var pool=this.waiting[key]||[], i;
    for(i=0;i<pool.length;i++){
      if(overlaps(pool[i].win, entry.win)){
        var first=pool.splice(i,1)[0];
        t={key:key, trail:trail, date:date, open:true, left:[],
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
  Engine.prototype.isWaiting=function(who,trail){
    var self=this;
    return Object.keys(this.waiting).some(function(k){ return k.split('|')[0]===trail && self.waiting[k].some(function(e){return e.who===who;}); });
  };
  Engine.prototype.threadsOf=function(who,trail){
    var self=this;
    return Object.keys(this.threads).map(function(k){return self.threads[k];})
      .filter(function(t){ return (!trail||t.trail===trail) && t.members.some(function(m){return m.who===who;}); });
  };
  /* change one member's window inside a group: never removes them */
  Engine.prototype.changeIn=function(t, who, w){
    var m=t.members.filter(function(x){return x.who===who;})[0]; if(!m) return 'none';
    var next={start:w.start,end:w.end}, previous=m.win;
    this.optins[who+'|'+t.trail]={trail:t.trail, date:t.date, win:next};
    m.win=next;
    var s=this.shared(t);
    if(s && s.start<s.end){
      var changed=s.start!==t.shared.start||s.end!==t.shared.end;
      t.shared=s;
      if(changed) t.msgs.push({type:'note', text:'Shared time updated.', shared:{start:s.start,end:s.end}});
      return changed?'updated':'same';
    }
    /* Keep the established group window when the proposed change doesn't fit. */
    m.win=previous;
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

  /* ---------------- app state ---------------- */
  var E, me='me', myOpt={}, chats=[], unread={}, notices=[], listeners=[];
  var reading=null, ui={menu:false, avail:false, flash:'', newIdx:-1};
  function emit(){ listeners.forEach(function(fn){ try{ fn(); }catch(e){} }); }

  function addChat(id){ var i=chats.indexOf(id); if(i>-1) chats.splice(i,1); chats.unshift(id); }
  function bump(id,n){ unread[id]=(unread[id]||0)+(n||1); }
  function notify(kind, t, text){
    notices.unshift({id:'n'+Date.now()+Math.random().toString(36).slice(2,6), kind:kind, key:t.key, text:text,
      line:spot(t.trail).name+' · '+dateLabel(t.date)+' · '+win(t.shared), unread:true});
  }
  function matched(t){ addChat('g:'+t.key); bump('g:'+t.key); notify('match', t, 'You’ve been matched'); }

  /* sample members already waiting on a trail (only ever seen once matched) */
  function seedPool(){
    var sat=upcoming(6), sun=upcoming(0), fri=upcoming(5);
    E.add('noor','trillium',sat,{start:9*60,end:13*60});
    /* Kit is 12-5 PM: a Morning-only pick (8-12) is back-to-back, so it waits */
    E.add('kit','silverfalls',sun,{start:12*60,end:17*60});
    E.add('ash','bagby',sat,{start:18*60,end:23*60});
    E.add('dev','forestpark',sun,{start:13*60,end:16*60});
    E.add('sam','skibowl',fri,{start:18*60,end:22*60});
  }
  /* the seeded match: Timberline, Saturday, with Jules and Mo, shared 9 AM-1 PM */
  function seedGroup(){
    var sat=upcoming(6);
    E.add('jules','timberline',sat,{start:9*60,end:14*60});
    myOpt.timberline={days:[sat], times:['Morning']};
    var r=E.add(me,'timberline',sat,{start:9*60,end:13*60}), t=r.thread;
    E.add('mo','timberline',sat,{start:8*60,end:13*60});
    t.msgs=t.msgs.filter(function(m){return m.type!=='join';});
    t.msgs.push({type:'msg', who:'jules', text:'Hi! Thinking the Magic Mile on snowshoes, back down by 1. Cocoa at the lodge after?'});
    t.msgs.push({type:'msg', who:'mo', text:'In. I can bring extra poles.'});
    addChat('g:'+t.key); unread['g:'+t.key]=2;
    notify('match', t, 'You’ve been matched');
  }
  function seedDefault(){ E=new Engine(); myOpt={}; chats=[]; unread={}; notices=[]; seedPool(); seedGroup(); }
  seedDefault();
  function seedKey(){ return Engine.key('timberline',upcoming(6)); }

  /* ---------------- opting in ---------------- */
  /* returns {status:'matched'|'member'|'waiting'|'none', thread, line} */
  function optIn(trail, pick){
    pick=pick||{};
    var days=(pick.days||[]).slice().sort(), wins=windowsFor(pick.times);
    if(!trail || !days.length || !wins.length) return {status:'none'};
    myOpt[trail]={days:days, times:(pick.times||[]).slice()};
    E.unwait(me,trail);
    var hit=null, member=null;
    days.forEach(function(d){
      var t=E.threads[Engine.key(trail,d)];
      if(t && t.members.some(function(m){return m.who===me;})){
        var w=wins.filter(function(x){return overlaps(x,t.shared);})[0]||wins[0];
        E.changeIn(t,me,w); member=member||t; return;
      }
      for(var i=0;i<wins.length;i++){
        var r=E.add(me,trail,d,wins[i]);
        if(r.status==='formed'||r.status==='joined'){ matched(r.thread); hit=hit||r.thread; return; }
      }
    });
    emit(); renderInbox();
    var t=hit||member;
    return {status:hit?'matched':member?'member':'waiting', thread:t||null,
      line:t?spot(t.trail).name+' · '+dateLabel(t.date)+' · '+win(t.shared):''};
  }
  function optOut(trail){
    if(!myOpt[trail]) return false;
    delete myOpt[trail];
    E.unwait(me,trail);
    delete E.optins[me+'|'+trail];
    emit(); return true;
  }
  function status(trail){
    var t=E.threadsOf(me,trail)[0];
    if(t) return {status:'matched', thread:t, line:spot(t.trail).name+' · '+dateLabel(t.date)+' · '+win(t.shared)};
    if(myOpt[trail] && E.isWaiting(me,trail)) return {status:'waiting'};
    return {status:'none'};
  }

  /* ---------------- Inbox mounts ---------------- */
  function inbox(){ return document.getElementById('inbox'); }
  function mounts(){
    var ib=inbox(); if(!ib) return null;
    var th=document.getElementById('ozMatchThreads'), no=document.getElementById('ozMatchNotices');
    if(!th){
      var items=ib.querySelector('[data-ib-pane="msg"] .dm-items');
      if(!items) return null;
      th=document.createElement('div'); th.id='ozMatchThreads'; th.className='ozm';
      items.insertBefore(th, items.firstChild);
    }
    if(!no){
      var pane=ib.querySelector('[data-ib-pane="notif"]');
      if(pane){
        no=document.createElement('div'); no.id='ozMatchNotices'; no.className='ozm';
        var sub=pane.querySelector(':scope > .dm-sub');
        if(sub && sub.nextSibling) pane.insertBefore(no, sub.nextSibling); else pane.insertBefore(no, pane.firstChild);
      }
    }
    return {th:th, no:no};
  }

  /* ---------------- Inbox rows (same markup as Demo B's .thread rows) ---------------- */
  function lastText(msgs){
    for(var i=msgs.length-1;i>=0;i--){ var m=msgs[i];
      if(m.type==='msg') return (m.who===me?'You: ':mname(m.who)+': ')+'“'+m.text+'”';
      if(m.type==='join'||m.type==='system') return m.text;
      if(m.type==='note') return m.text+' '+win(m.shared);
    }
    return '';
  }
  function row(id, av, title, preview, src, n, i){
    return '<button type="button" class="thread dm-item" style="--i:'+i+'" data-ozm-open="'+esc(id)+'">'
      +'<span class="av ozm-av">'+esc(av)+'</span>'
      +'<span><span class="t">'+esc(title)+'</span><div class="m">'+esc(preview)+'</div><div class="src">'+esc(src)+'</div></span>'
      +(n?'<span class="unread">'+n+'</span>':'')+'</button>';
  }
  function chatRow(id,i){
    if(id.indexOf('g:')===0){
      var t=E.threads[id.slice(2)]; if(!t) return '';
      var s=spot(t.trail), inG=t.members.some(function(m){return m.who===me;});
      return row(id, s.name.charAt(0), s.name+' · trail group', inG?lastText(t.msgs):'You left the group.', 'From Outzide · Trail Mate · '+dateLabel(t.date), unread[id]||0, i);
    }
    var d=E.dms[id.slice(2)]; if(!d) return '';
    var o=d.a===me?d.b:d.a;
    return row(id, init(o), mname(o)+' · private chat', lastText(d.msgs)||'Just the two of you.', 'From Outzide · Trail Mate · Private', unread[id]||0, i);
  }
  function noticeRow(n,i){
    return '<button type="button" class="thread dm-item" style="--i:'+i+'" data-ozm-notice="'+esc(n.id)+'">'
      +'<span class="av ozm-av ozm-av-n" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg></span>'
      +'<span><span class="t">'+esc(n.text)+'</span><div class="m">'+esc(n.line)+'</div><div class="src">Outzide · Trail Mate · Group chat in Messages</div></span>'
      +(n.unread?'<span class="unread">1</span>':'')+'</button>';
  }

  /* ---------------- conversation (read in place, like other Inbox chats) ---------------- */
  var IC={
    mountain:'<path d="m8 3 4 8 5-5 5 15H2L8 3z"/>',
    cal:'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    send:'<path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/>',
    lock:'<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    back:'<path d="m15 18-6-6 6-6"/>'
  };
  function ico(n){ return '<svg class="ozm-ic" viewBox="0 0 24 24" aria-hidden="true">'+IC[n]+'</svg>'; }
  function facts(t,w){
    return '<div class="ozm-facts"><span>'+ico('mountain')+'<b>'+esc(spot(t.trail).name)+'</b></span>'
      +'<span>'+ico('cal')+esc(dateLabel(t.date))+'</span>'
      +'<span>'+ico('clock')+'Shared time <b>'+esc(win(w||t.shared))+'</b></span></div>';
  }
  function msgHTML(m,t,i){
    var nw=(i===ui.newIdx)?' ozm-new':'';
    if(m.type==='system') return '<div class="ozm-sys first'+nw+'"><div class="ozm-sys-k">Outzide · Trail Mate</div><div class="ozm-sys-t">'+esc(m.text)+'</div>'+facts(t,m.shared)+'</div>';
    if(m.type==='join') return '<div class="ozm-sys join'+nw+'"><div class="ozm-sys-k">New match</div><div class="ozm-sys-s">'+esc(m.text)+'</div><div class="ozm-facts"><span>'+ico('clock')+'Shared time is now <b>'+esc(win(m.shared))+'</b></span></div></div>';
    if(m.type==='note') return '<div class="ozm-sys note'+nw+'"><div class="ozm-sys-s">'+esc(m.text)+' <b>'+esc(win(m.shared))+'</b></div></div>';
    var mine=m.who===me;
    if(t&&t.members){
      return '<article class="chat-post"><span class="chat-face">'+esc(init(m.who))+'</span><div><strong>'+esc(mine?'You':mname(m.who))+'</strong><time>'+esc(m.at||'')+'</time><p>'+esc(m.text)+'</p>'+
        '<div class="chat-reactions">'+['👍','🎉','❤️'].map((icon,j)=>'<button type="button" aria-pressed="'+!!m.reactions?.[j]+'" data-oz-react="'+i+':'+j+'">'+icon+(m.reactions?.[j]?' 1':'')+'</button>').join('')+'</div></div></article>';
    }
    return '<div class="ozm-msg'+(mine?' mine':'')+nw+'">'+(mine?'':'<span class="ozm-mav">'+esc(init(m.who))+'</span>')
      +'<div class="ozm-bub">'+(mine?'':'<span class="ozm-who">'+esc(mname(m.who))+'</span>')+'<span class="ozm-txt">'+esc(m.text)+'</span></div></div>';
  }
  function composer(ph){
    return '<form class="ozm-compose" data-ozm-send><label class="ozm-vh" for="ozmIn">Message</label>'
      +'<input id="ozmIn" class="ozm-in" type="text" autocomplete="off" maxlength="240" placeholder="'+esc(ph)+'">'
      +'<button type="submit" class="ozm-sendb" aria-label="Send">'+ico('send')+'</button></form>';
  }
  function timeOpts(sel){
    var o='';
    for(var m=5*60;m<=24*60+10*60;m+=30) o+='<option value="'+m+'"'+(m===sel?' selected':'')+'>'+esc(fmt(m))+'</option>';
    return o;
  }
  /* Item 21: the From/To pickers carry 59 half-hour options — over the
     7-option line, so each renders as a browse list: a field button
     showing the current choice, opening a scrollable list of full-size
     rows. A proxy input keeps the [data-ozm-from]/[data-ozm-to] value
     contract the save handler and the change listener read. */
  function timeField(which, sel){
    var rows='';
    for(var m=5*60;m<=24*60+10*60;m+=30){
      rows+='<button type="button" class="ozm-trow'+(m===sel?' on':'')+'" role="option" aria-selected="'+(m===sel)+'" data-ozm-trow="'+which+'" data-val="'+m+'">'+esc(fmt(m))+'</button>';
    }
    return '<div class="ozm-tfield"><span>'+(which==='from'?'From':'To')+'</span>'
      +'<button type="button" class="ozm-tbtn" data-ozm-tbtn="'+which+'" aria-haspopup="listbox" aria-expanded="false">'+esc(fmt(sel))+'</button>'
      +'<input type="text" class="ozm-tproxy" data-ozm-'+which+' value="'+sel+'" tabindex="-1" aria-hidden="true">'
      +'<div class="ozm-tlist" role="listbox" hidden>'+rows+'</div></div>';
  }
  function demoRow(){
    return '<div class="ozm-demo" role="group" aria-label="Demo states"><span class="ozm-demo-k">Demo</span>'
      +'<button type="button" data-ozm-demo="waiting">Waiting</button>'
      +'<button type="button" data-ozm-demo="join">Rae joins</button>'
      +'<button type="button" data-ozm-demo="dm">Private DM</button></div>';
  }
  function convoGroup(t){
    var id='g:'+t.key, s=spot(t.trail), inG=t.members.some(function(m){return m.who===me;});
    var mine=inG?t.members.filter(function(m){return m.who===me;})[0]:null;
    var h='<div class="ozm-convo" data-ozm-convo="'+esc(id)+'">'
      +'<div class="ozm-top"><button type="button" class="ozm-back" data-ozm-back>'+ico('back')+'Back to messages</button>'
      +(inG?'<button type="button" class="ozm-more" data-ozm-menu aria-expanded="'+ui.menu+'" aria-controls="ozmMenu">Group menu</button>':'')+'</div>'
      +'<div class="ozm-k">Outzide · Trail Mate · '+t.members.length+' in</div>'
      +'<h3 class="ozm-t">'+esc(s.name)+'</h3>'
      +'<div class="ozm-meta">'+esc(dateLabel(t.date))+' · Shared '+esc(win(t.shared))+'</div>';
    if(inG && ui.menu){
      h+='<div class="ozm-menu" id="ozmMenu">'
        +'<button type="button" data-ozm-avail>Change availability</button>'
        +(myOpt[t.trail]?'<button type="button" data-ozm-stop>Stop matching for this trail</button>':'')
        +'<button type="button" class="warn" data-ozm-leave>Leave</button></div>';
    }
    if(inG && ui.avail){
      var opt=E.optins[me+'|'+t.trail];
      var availability=opt && opt.date===t.date ? opt.win : mine.win;
      h+='<div class="ozm-avail"><div class="ozm-avail-k">Your time for '+esc(dateLabel(t.date))+' · only the shared time is shown</div>'
        +'<div class="ozm-avail-row">'+timeField('from',availability.start)+timeField('to',availability.end)+'</div>'
        +'<div class="ozm-err" data-ozm-err hidden>End time needs to be after the start.</div>'
        +'<div class="ozm-avail-btns"><button type="button" class="go" data-ozm-availsave>Save</button><button type="button" data-ozm-availx>Cancel</button></div></div>';
    }
    if(ui.flash){ var f=ui.flash; ui.flash=''; if(window.GovToast){ var ta=document.createElement('textarea'); ta.innerHTML=f; GovToast.show({desc:ta.value}); } }
    var o=t.members.map(function(m){return m.who;}).filter(function(w){return w!==me;});
    if(inG && o.length){
      h+='<div class="ozm-people"><span class="ozm-people-k">Tap a name to message privately</span>'
        +o.map(function(w){ return '<button type="button" class="ozm-person" data-ozm-dm="'+esc(w)+'"><span class="ozm-mav">'+esc(init(w))+'</span>'+esc(mname(w))+'</button>'; }).join('')+'</div>';
    }
    h+='<div class="ozm-log" aria-live="polite">';
    t.msgs.forEach(function(m,i){ h+=msgHTML(m,t,i); });
    h+='</div>';
    h+=inG?composer('Message the group'):'<p class="ozm-note">You left this group. '+esc(s.name)+' is still in your saves.</p>';
    return h+demoRow()+'</div>';
  }
  function convoDM(d){
    var id='d:'+d.key, o=d.a===me?d.b:d.a, ft=d.from&&E.threads[d.from];
    var h='<div class="ozm-convo" data-ozm-convo="'+esc(id)+'">'
      +'<div class="ozm-top"><button type="button" class="ozm-back" data-ozm-back>'+ico('back')+'Back to messages</button></div>'
      +'<div class="ozm-k">'+ico('lock')+'Private · you + '+esc(mname(o))+'</div>'
      +'<h3 class="ozm-t">'+esc(mname(o))+'</h3>';
    if(ft){
      h+='<div class="ozm-banner">From the '+esc(spot(ft.trail).name)+' group · '+esc(dateLabel(ft.date))+'. The group is unchanged: '
        +ft.members.length+' in, shared '+esc(win(ft.shared))+'.'
        +'<button type="button" data-ozm-open="g:'+esc(ft.key)+'">Back to the group</button></div>';
    }
    h+='<div class="ozm-log" aria-live="polite">';
    if(!d.msgs.length) h+='<p class="ozm-note">Just the two of you. Nobody else in the group sees this.</p>';
    d.msgs.forEach(function(m,i){ h+=msgHTML(m,null,i); });
    h+='</div>'+composer('Message privately');
    return h+demoRow()+'</div>';
  }

  /* ---------------- render ---------------- */
  function renderInbox(){
    var m=mounts(); if(!m) return;
    var ib=inbox(), live=ib.classList.contains('in');
    m.th.classList.toggle('ozm-live', live);
    if(m.no) m.no.classList.toggle('ozm-live', live);
    ib.classList.toggle('oz-reading', !!reading);
    if(reading){
      var c=null;
      if(reading.indexOf('g:')===0){ var t=E.threads[reading.slice(2)]; if(t) c=convoGroup(t); }
      else { var d=E.dms[reading.slice(2)]; if(d) c=convoDM(d); }
      if(c){ unread[reading]=0; m.th.innerHTML=c; }
      else { reading=null; ib.classList.remove('oz-reading'); }
    }
    if(!reading) m.th.innerHTML=chats.map(chatRow).join('');
    if(m.no){
      m.no.innerHTML=notices.length
        ?'<div class="sec-title">New<span class="sort">Outzide · Trail Mate</span></div><div class="dm-items">'+notices.map(noticeRow).join('')+'</div>'
        :'';
    }
  }
  function scrollPanelTop(){ var p=inbox()&&inbox().querySelector('.dm-panel'); if(p) p.scrollTop=0; }
  function openChat(id, opts){
    reading=id; ui.menu=false; ui.avail=false; ui.newIdx=(opts&&opts.newIdx!=null)?opts.newIdx:-1;
    if(opts&&opts.flash) ui.flash=opts.flash;
    if(window.ibShowTab) window.ibShowTab('msg');
    renderInbox();
    if(opts&&opts.focusNew){
      var n=document.querySelector('#ozMatchThreads .ozm-new');
      if(n) setTimeout(function(){ n.scrollIntoView({block:'center'}); },60);
    } else scrollPanelTop();
  }
  function closeChat(){ reading=null; ui.menu=false; ui.avail=false; renderInbox(); scrollPanelTop(); }
  /* open the Inbox the way the dock's mail button does (Messages tab) */
  function openInbox(){
    var ib=inbox();
    if(!(ib && ib.classList.contains('open'))){ var mb=document.getElementById('mailBtn'); if(mb) mb.click(); }
    else if(window.ibShowTab) window.ibShowTab('msg');
  }

  /* ---------------- demo states ---------------- */
  function demo(k){
    if(k==='waiting'){
      /* Silver Falls, Morning only: Kit is 12-5 PM, back-to-back, so no match */
      var sun=upcoming(0);
      if(window.OzSaves && window.OzSaves.set) window.OzSaves.set('silverfalls',{days:[sun], times:['Morning']});
      optIn('silverfalls',{days:[sun], times:['Morning']});
      if(window.OzHeart && window.OzHeart.open) window.OzHeart.open('silverfalls',{match:status('silverfalls')});
      return;
    }
    var current=reading && reading.slice(2);
    var key=reading?.startsWith('g:') ? current : E.dms[current]?.from || seedKey();
    var t=E.threads[key];
    if(!t || !t.members.some(function(m){return m.who===me;})) return;
    if(k==='join'){
      var r=E.add('rae',t.trail,t.date,{start:10*60,end:15*60});
      if(r.status==='joined'){
        notify('join', t, 'New match · Rae joined');
        openChat('g:'+key,{newIdx:t.msgs.length-1, focusNew:true});
      } else if(r.status==='waiting'){
        openChat('g:'+key,{flash:'Rae is waiting for an overlapping time.'});
      }
      emit(); return;
    }
    if(k==='dm'){
      var other=t.members.find(function(member){return member.who!==me;});
      if(!other) return;
      var d=E.openDM(me,other.who,t); if(!d.from) d.from=t.key;
      if(!d.msgs.length) d.msgs.push({type:'msg', who:other.who, text:'Want to carpool up? I’ve got room for one more and a dog.'});
      addChat('d:'+d.key);
      openChat('d:'+d.key);
      emit();
    }
  }

  /* ---------------- events ---------------- */
  document.addEventListener('click', function(e){
    var b, tg=e.target; if(!tg.closest) return;
    if(!tg.closest('#inbox .ozm')) return;
    if((b=tg.closest('[data-ozm-notice]'))){
      var n=notices.filter(function(x){return x.id===b.getAttribute('data-ozm-notice');})[0];
      if(n){ n.unread=false; openChat('g:'+n.key); }
      return;
    }
    if((b=tg.closest('[data-ozm-open]'))){ openChat(b.getAttribute('data-ozm-open')); return; }
    if(tg.closest('[data-ozm-back]')){ closeChat(); return; }
    if((b=tg.closest('[data-ozm-demo]'))){ demo(b.getAttribute('data-ozm-demo')); return; }
    var t=reading&&reading.indexOf('g:')===0?E.threads[reading.slice(2)]:null;
    if((b=tg.closest('[data-oz-react]'))&&t?.members.some(m=>m.who===me)){
      const [i,j]=b.dataset.ozReact.split(':').map(Number),m=t.msgs[i];
      const on=(m.reactions||=[])[j]=!m.reactions[j];
      b.setAttribute('aria-pressed',String(on));b.textContent=['👍','🎉','❤️'][j]+(on?' 1':'');return;
    }
    if(tg.closest('[data-ozm-menu]')){ ui.menu=!ui.menu; renderInbox(); return; }
    if(!t) return;
    if(tg.closest('[data-ozm-avail]')){ ui.menu=false; ui.avail=true; renderInbox(); return; }
    if(tg.closest('[data-ozm-availx]')){ ui.avail=false; renderInbox(); return; }
    if((b=tg.closest('[data-ozm-tbtn]'))){
      var tf=b.closest('.ozm-tfield'), tl=tf.querySelector('.ozm-tlist'), willOpen=tl.hidden;
      document.querySelectorAll('#ozMatchThreads .ozm-tlist').forEach(function(l){ l.hidden=true; });
      document.querySelectorAll('#ozMatchThreads [data-ozm-tbtn]').forEach(function(x){ x.setAttribute('aria-expanded','false'); });
      tl.hidden=!willOpen; b.setAttribute('aria-expanded',String(willOpen));
      if(willOpen){ var onRow=tl.querySelector('.ozm-trow.on'); if(onRow) onRow.scrollIntoView({block:'nearest'}); }
      return;
    }
    if((b=tg.closest('[data-ozm-trow]'))){
      var tf2=b.closest('.ozm-tfield'), which=b.getAttribute('data-ozm-trow'),
          inp=tf2.querySelector('[data-ozm-'+which+']'), tbtn=tf2.querySelector('[data-ozm-tbtn]');
      tf2.querySelectorAll('.ozm-trow').forEach(function(r){ var on=r===b; r.classList.toggle('on',on); r.setAttribute('aria-selected',String(on)); });
      tbtn.textContent=b.textContent;
      tf2.querySelector('.ozm-tlist').hidden=true; tbtn.setAttribute('aria-expanded','false');
      if(inp.value!==b.getAttribute('data-val')){ inp.value=b.getAttribute('data-val'); inp.dispatchEvent(new Event('change',{bubbles:true})); }
      return;
    }
    if(tg.closest('[data-ozm-availsave]')){
      var box=document.querySelector('#ozMatchThreads .ozm-avail');
      var st=+box.querySelector('[data-ozm-from]').value, en=+box.querySelector('[data-ozm-to]').value;
      if(en<=st){ box.querySelector('[data-ozm-err]').hidden=false; return; }
      var res=E.changeIn(t,me,{start:st,end:en});
      ui.avail=false;
      ui.flash=res==='kept'?'Saved. Your new time doesn’t overlap the group’s, so the shared time stays '+esc(win(t.shared))+'. You’re still in the group.'
        :res==='updated'?'Saved. You’re still in the group. Shared time is now '+esc(win(t.shared))+'.':'Saved. You’re still in the group.';
      emit(); renderInbox(); return;
    }
    if(tg.closest('[data-ozm-stop]')){
      optOut(t.trail); ui.menu=false;
      ui.flash='Stopped matching for '+esc(spot(t.trail).name)+'. You won’t get new matches on it. This chat stays.';
      renderInbox(); return;
    }
    if(tg.closest('[data-ozm-leave]')){
      E.leave(t,me); ui.menu=false;
      ui.flash='You left the group. '+esc(spot(t.trail).name)+' is still saved.';
      emit(); renderInbox(); return;
    }
    if((b=tg.closest('[data-ozm-dm]'))){
      var who=b.getAttribute('data-ozm-dm'), d=E.openDM(me,who,t);
      if(!d.from) d.from=t.key;
      addChat('d:'+d.key); openChat('d:'+d.key); emit(); return;
    }
  });
  document.addEventListener('submit', function(e){
    var f=e.target.closest && e.target.closest('#ozMatchThreads [data-ozm-send]'); if(!f||!reading) return;
    e.preventDefault();
    var inp=f.querySelector('.ozm-in'), txt=(inp.value||'').trim(); if(!txt) return;
    var target=reading.indexOf('g:')===0?E.threads[reading.slice(2)]:E.dms[reading.slice(2)];
    if(!target) return;
    target.msgs.push({type:'msg', who:me, text:txt,at:new Date().toLocaleTimeString([],{hour:'numeric',minute:'2-digit'})});
    addChat(reading); ui.newIdx=-1; renderInbox();
    var log=document.querySelector('#ozMatchThreads .ozm-log'); if(log&&log.lastElementChild) log.lastElementChild.scrollIntoView({block:'nearest'});
    var ni=document.querySelector('#ozMatchThreads .ozm-in'); if(ni) ni.focus({preventScroll:true});
  });
  document.addEventListener('change', function(e){
    var box=e.target.closest && e.target.closest('#ozMatchThreads .ozm-avail'); if(!box) return;
    box.querySelector('[data-ozm-err]').hidden=(+box.querySelector('[data-ozm-to]').value > +box.querySelector('[data-ozm-from]').value);
  });
  /* the dock's mail button always shows the whole list, like world-activity.js */
  function hook(){
    var mb=document.getElementById('mailBtn');
    if(mb && !mb.__ozm){ mb.__ozm=true; mb.addEventListener('click', function(){ reading=null; renderInbox(); }); }
    var ib=inbox();
    if(ib && !ib.__ozm){
      ib.__ozm=true;
      /* closing the Inbox leaves the open chat; the next open starts at the list */
      new MutationObserver(function(){
        var open=ib.classList.contains('open');
        if(!open && reading){ reading=null; renderInbox(); }
        var live=ib.classList.contains('in');
        document.querySelectorAll('#inbox .ozm').forEach(function(x){ if(!live) x.classList.remove('ozm-live'); });
      }).observe(ib,{attributes:true, attributeFilter:['class']});
    }
    renderInbox();
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', hook); else hook();

  /* ---------------- public API ---------------- */
  window.OzMatch={
    optIn:optIn, optOut:optOut, status:status, openInbox:openInbox,
    openChat:function(key){ openInbox(); openChat(key.indexOf(':')>-1?key:'g:'+key); },
    demo:demo, slots:SLOTS, windowsFor:windowsFor,
    onChange:function(fn){ if(typeof fn==='function') listeners.push(fn); },
    _engine:{ Engine:Engine, overlaps:overlaps, intersect:intersect, state:function(){ return E; } }
  };
})();
