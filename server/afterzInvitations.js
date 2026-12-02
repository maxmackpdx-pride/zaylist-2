import {sendNightInvite} from "./inbox.js";
import {membersBlocked} from "./members.js";
import {darkBlocked} from "./darkSafety.js";

const unavailable=()=>{throw Object.assign(Error("Invitation unavailable."),{worldStatus:404});};

export function afterzInvitations(db,route,{room,spec,visible,seatsLeft,catalogue}){
  db.exec(`CREATE TABLE IF NOT EXISTS afterz_bans(member INTEGER PRIMARY KEY);
    CREATE TABLE IF NOT EXISTS afterz_always(host INTEGER NOT NULL,guest INTEGER NOT NULL,PRIMARY KEY(host,guest));
    CREATE TABLE IF NOT EXISTS afterz_invites(room INTEGER NOT NULL,member INTEGER NOT NULL,source TEXT NOT NULL,state TEXT NOT NULL DEFAULT 'pending',PRIMARY KEY(room,member));`);
  const one=(q,...p)=>db.prepare(q).get(...p),all=(q,...p)=>db.prepare(q).all(...p),run=(q,...p)=>db.prepare(q).run(...p);
  function banned(uid,now){
    return !!one("SELECT 1 FROM afterz_bans WHERE member=?",uid) || !!(one("SELECT 1 FROM sqlite_master WHERE name='account_restrictions'")&&one("SELECT 1 FROM account_restrictions WHERE account_id=? AND (until_at IS NULL OR until_at>?)",uid,now));
  }
  function mayInvite(r,uid,now){
    const prior=one("SELECT status FROM afterz_guests WHERE room=? AND guest=?",r.id,uid);
    return r.host!==uid && !banned(uid,now) && !banned(r.host,now) && visible(r,uid,now) && !!one("SELECT 1 FROM afterz_discovery WHERE owner=?",uid)
      && !["accepted","declined","revoked"].includes(prior?.status) && (spec(r).profileMode!=="ZayDark" || !!one("SELECT 1 FROM dark_profiles WHERE owner=?",uid));
  }
  function send(r,uid,source,now){
    if(!mayInvite(r,uid,now))return;
    const existing=one("SELECT 1 FROM afterz_invites WHERE room=? AND member=?",r.id,uid);
    run("INSERT INTO afterz_invites(room,member,source) VALUES(?,?,?) ON CONFLICT(room,member) DO UPDATE SET source=excluded.source WHERE excluded.source='always' AND afterz_invites.state='pending'",r.id,uid,source);
    if(!existing)sendNightInvite(db,uid,"afterz",r.id,"invite",r.host);
  }
  function defaults(r,now){for(const g of all("SELECT guest FROM afterz_always WHERE host=?",r.host))send(r,g.guest,"always",now);}
  function people(host,now){
    return all(`SELECT p.id,p.display_name AS name,p.handle FROM account_profiles p JOIN member_publications pub ON pub.member=p.id AND pub.published=1
       WHERE p.id<>? AND (EXISTS(SELECT 1 FROM member_follows WHERE follower=? AND followed=p.id) OR EXISTS(SELECT 1 FROM afterz_always WHERE host=? AND guest=p.id))
       ORDER BY p.display_name`,host,host,host).filter(p=>!membersBlocked(db,host,p.id))
       .map(p=>({name:p.name,handle:p.handle,always:!!one("SELECT 1 FROM afterz_always WHERE host=? AND guest=?",host,p.id)}));
  }
  route("get","/afterz/people",(req,now)=>({people:people(req.account.id,now)}));
  route("post","/afterz/always",(req,now)=>{
    const uid=req.account.id,handle=String(req.body?.handle||"");
    const person=people(uid,now).find(p=>p.handle===handle);
    if(!person||typeof req.body.always!=="boolean")unavailable();
    const guest=one("SELECT id FROM account_profiles WHERE handle=?",handle).id;
    if(req.body.always)run("INSERT OR IGNORE INTO afterz_always VALUES(?,?)",uid,guest);
    else run("DELETE FROM afterz_always WHERE host=? AND guest=?",uid,guest);
    return {ok:true};
  });
  route("post","/afterz/moderation",(req)=>{
    if(req.account.role!=="owner" || typeof req.body?.ban!=="boolean")unavailable();
    const target=one("SELECT id FROM account_profiles WHERE handle=? COLLATE NOCASE",String(req.body.handle||"").replace(/^@/,""));
    if(!target||target.id===req.account.id)unavailable();
    if(req.body.ban){run("INSERT OR IGNORE INTO afterz_bans VALUES(?)",target.id);run("DELETE FROM afterz_invites WHERE member=?",target.id);}
    else run("DELETE FROM afterz_bans WHERE member=?",target.id);
    return {ok:true};
  });
  route("post","/afterz/:id/invite",(req,now)=>{
    const uid=req.account.id,r=room(req.params.id,now),s=spec(r);if(r.host!==uid)unavailable();
    if(req.body?.source==="event"){
      const e=catalogue.get(s.eventId??-1,now);
      if(!e || !s.eventId || e.occurrence!==s.occurrence)unavailable();
      const members=new Set(all("SELECT member FROM afterz_event_attendees WHERE event=? AND occurrence=? AND expires>?",e.id,e.occurrence,now).map(p=>p.member));
      if(one("SELECT 1 FROM sqlite_master WHERE name='pass_receipts'")){
        for(const p of all("SELECT s.member FROM pass_receipts r JOIN pass_spots s ON s.id=r.spot WHERE s.event=? AND r.kind='entry' AND (unixepoch(r.at)*1000) BETWEEN ? AND ?",e.id,e.starts-1800000,e.ends+1800000))members.add(p.member);
      }
      for(const guest of members)send(r,guest,"event",now);
    }else if(req.body?.source==="direct"){
      // Never expose which people opted into the audience or are banned.
      const handle=String(req.body.handle||"");
      const g=one("SELECT p.id FROM account_profiles p JOIN member_follows f ON f.followed=p.id AND f.follower=? JOIN member_publications m ON m.member=p.id AND m.published=1 WHERE p.handle=?",uid,handle);
      if(g)send(r,g.id,"direct",now);
    }else unavailable();
    return {ok:true};
  });
  route("post","/afterz/:id/rsvp",(req,now)=>{
    const uid=req.account.id,r=room(req.params.id,now),invite=one("SELECT * FROM afterz_invites WHERE room=? AND member=?",r.id,uid);
    if(!invite||invite.state!=="pending"||!mayInvite(r,uid,now)||!["accept","decline"].includes(req.body?.action))unavailable();
    if(req.body.action==="accept"){
      const state=invite.source==="always"||seatsLeft(r)>0?"accepted":"waitlist";
      run("INSERT INTO afterz_guests(room,guest,status) VALUES(?,?,?) ON CONFLICT(room,guest) DO UPDATE SET status=excluded.status",r.id,uid,state);
    }
    run("UPDATE afterz_invites SET state=? WHERE room=? AND member=?",req.body.action,r.id,uid);
    return {ok:true};
  });
  return {defaults,banned,source:(id,uid)=>one("SELECT source FROM afterz_invites WHERE room=? AND member=? AND state='pending'",id,uid)?.source,
    blocked:(r,uid)=>spec(r).profileMode==="ZayDark"?darkBlocked(db,r.host,uid):membersBlocked(db,r.host,uid)};
}
