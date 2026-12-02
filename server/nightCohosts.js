import {sendNightInvite} from "./inbox.js";
import {darkPeerKey} from "./rooms.js";
import {darkBlocked} from "./darkSafety.js";
import {membersBlocked} from "./members.js";
import {visibleDarkObject} from "./darkProtection.js";

export function nightCohosts(db,kind){
  db.exec("CREATE TABLE IF NOT EXISTS night_cohosts(world TEXT NOT NULL,room INTEGER NOT NULL,member INTEGER NOT NULL,state TEXT NOT NULL,PRIMARY KEY(world,room))");
  const one=(q,...p)=>db.prepare(q).get(...p),run=(q,...p)=>db.prepare(q).run(...p);
  function candidates(owner,dark,time){
    if(dark){
      if(!one("SELECT 1 FROM sqlite_master WHERE name='dark_pairs'")||!one("SELECT 1 FROM dark_night WHERE owner=? AND ends>? AND mode='Profile'",owner,time))return [];
      return db.prepare(`SELECT p.owner,p.persona FROM dark_profiles p JOIN dark_night n ON n.owner=p.owner AND n.mode='Profile' AND n.ends>?
        JOIN dark_pairs m ON ((m.first=? AND m.second=p.owner) OR (m.second=? AND m.first=p.owner)) AND m.exposed=1
        JOIN dark_adult_consent_v2 c ON c.owner=p.owner ORDER BY p.persona`).all(time,owner,owner)
        .filter(p=>!darkBlocked(db,owner,p.owner) && visibleDarkObject(db,"dark-profile",darkPeerKey(db,p.owner),owner)).map(p=>({member:p.owner,key:darkPeerKey(db,p.owner),name:p.persona}));
    }
    return db.prepare(`SELECT p.id,p.handle,p.display_name AS name FROM account_profiles p JOIN member_follows f ON f.followed=p.id
      JOIN member_publications m ON m.member=p.id AND m.published=1 JOIN afterz_discovery d ON d.owner=p.id WHERE f.follower=? ORDER BY p.display_name`)
      .all(owner).filter(p=>!membersBlocked(db,owner,p.id)).map(p=>({member:p.id,key:p.handle,name:p.name}));
  }
  function offer(room,member,host){
    run("INSERT OR REPLACE INTO night_cohosts VALUES(?,?,?,'pending')",kind,room,member);
    sendNightInvite(db,member,kind,room,"cohost",host);
  }
  const get=room=>one("SELECT member,state FROM night_cohosts WHERE world=? AND room=?",kind,room);
  const clear=room=>run("DELETE FROM night_cohosts WHERE world=? AND room=?",kind,room);
  const accept=(room,uid)=>run("UPDATE night_cohosts SET state='accepted' WHERE world=? AND room=? AND member=? AND state='pending'",kind,room,uid);
  function fromForm(key,owner,dark,time,canJoin,room){
    if(!key)return;
    const person=candidates(owner,dark,time).find(p=>p.key===key);
    if(!person||!canJoin(person.member))throw Object.assign(Error("This cohost is unavailable."),{worldStatus:404});
    offer(room,person.member,owner);
  }
  return {candidates,offer,get,clear,accept,fromForm};
}
