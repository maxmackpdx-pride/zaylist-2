import {randomUUID} from "node:crypto";
import {installMemberRelations} from "./members.js";

const AFTER_DUE = 30 * 60_000;

export function rideSafetyLocations(app, db, clock) {
  installMemberRelations(db);
  db.exec(`
    CREATE TABLE IF NOT EXISTS ridez_safety_locations(
      owner INTEGER NOT NULL, ride INTEGER NOT NULL, token TEXT NOT NULL UNIQUE,
      lat REAL NOT NULL, lng REAL NOT NULL, captured INTEGER NOT NULL, expires INTEGER NOT NULL,
      PRIMARY KEY(owner,ride));
    CREATE TRIGGER IF NOT EXISTS ridez_reset_location AFTER UPDATE OF due,resolved ON world_safety
      WHEN NEW.world='ridez' BEGIN
        DELETE FROM ridez_safety_locations WHERE owner=NEW.owner AND ride=NEW.target;
      END;
    CREATE TRIGGER IF NOT EXISTS ridez_clear_closed_location AFTER UPDATE OF closed ON ridez_trips
      WHEN NEW.closed=1 BEGIN
        UPDATE world_safety SET resolved=1 WHERE world='ridez' AND target=NEW.id;
      END;
    CREATE TRIGGER IF NOT EXISTS ridez_clear_withdrawn_location AFTER UPDATE OF status ON ridez_matches
      WHEN OLD.status='accepted' AND NEW.status!='accepted' BEGIN
        UPDATE world_safety SET resolved=1 WHERE world='ridez' AND target=NEW.trip AND
          (owner=NEW.guest OR NOT EXISTS(SELECT 1 FROM ridez_matches WHERE trip=NEW.trip AND status='accepted'));
      END;
    CREATE TRIGGER IF NOT EXISTS ridez_revoke_contact_on_unfollow AFTER DELETE ON ridez_follows BEGIN
      DELETE FROM ridez_watch_contacts WHERE (owner=OLD.owner AND target=OLD.target) OR (owner=OLD.target AND target=OLD.owner);
    END;
    CREATE TRIGGER IF NOT EXISTS ridez_revoke_contact_on_block AFTER INSERT ON member_blocks BEGIN
      DELETE FROM ridez_follows WHERE (owner=NEW.blocker AND target=NEW.blocked) OR (owner=NEW.blocked AND target=NEW.blocker);
    END;
    CREATE TRIGGER IF NOT EXISTS ridez_clear_unshared_location AFTER DELETE ON ridez_watch_contacts BEGIN
      DELETE FROM ridez_safety_locations WHERE owner=OLD.owner AND ride=OLD.ride AND
        NOT EXISTS(SELECT 1 FROM ridez_watch_contacts WHERE owner=OLD.owner AND ride=OLD.ride);
    END;
  `);

  const current = db.prepare(`SELECT c.due,t.expires FROM world_safety c
    JOIN ridez_trips t ON t.id=c.target AND t.closed=0 AND t.expires>@now
    WHERE c.owner=@owner AND c.target=@ride AND c.world='ridez' AND c.resolved=0
      AND EXISTS(SELECT 1 FROM ridez_matches m WHERE m.trip=t.id AND m.status='accepted' AND (t.owner=@owner OR m.guest=@owner))
      AND EXISTS(SELECT 1 FROM ridez_watch_contacts w WHERE w.owner=@owner AND w.ride=@ride)`);
  const remove = db.prepare("DELETE FROM ridez_safety_locations WHERE owner=? AND ride=?");
  const eligible = `FROM ridez_safety_locations l
    JOIN world_safety s ON s.world='ridez' AND s.owner=l.owner AND s.target=l.ride AND s.resolved=0 AND s.notified=4
    JOIN ridez_trips t ON t.id=l.ride AND t.closed=0 AND t.expires>@now
    JOIN ridez_watch_contacts w ON w.owner=l.owner AND w.ride=l.ride AND w.target=@viewer
    JOIN ridez_follows f ON f.owner=l.owner AND f.target=@viewer
    JOIN ridez_follows back ON back.owner=@viewer AND back.target=l.owner
    JOIN account_profiles p ON p.id=l.owner
    WHERE l.expires>@now AND NOT EXISTS(SELECT 1 FROM member_blocks b
      WHERE (b.blocker=l.owner AND b.blocked=@viewer) OR (b.blocker=@viewer AND b.blocked=l.owner))`;
  const alerts = db.prepare("SELECT l.token,p.handle,l.captured,l.expires " + eligible + " ORDER BY l.captured DESC");
  const open = db.prepare("SELECT l.lat,l.lng " + eligible + " AND l.token=@token");
  const saved = db.prepare("SELECT captured,expires FROM ridez_safety_locations WHERE owner=? AND ride=? AND expires>?");

  app.get("/api/worlds/ridez/safety-map/:token",(req,res)=>{
    res.set({"Cache-Control":"private, no-store","Referrer-Policy":"no-referrer"});
    const row=req.account && open.get({viewer:req.account.id,token:req.params.token,now:clock()});
    if(!row) return res.status(404).send("This location is no longer available to this account.");
    const map=new URL("https://www.google.com/maps/search/");
    map.search=new URLSearchParams({api:"1",query:row.lat+","+row.lng}).toString();
    return res.redirect(302,map.toString());
  });
  return {
    alerts:(viewer,now)=>alerts.all({viewer,now}),
    saved:(owner,ride,now)=>saved.get(owner,ride,now) || null,
    purge:db.prepare("DELETE FROM ridez_safety_locations WHERE expires<=?"),
    update(owner,ride,now,body) {
      if(body.remove===true) {remove.run(owner,ride);return {ok:true};}
      const check=current.get({owner,ride,now});
      if(!check || check.due!==body.due || check.due+AFTER_DUE<=now)
        throw Object.assign(new Error("This ride check-in has ended or has no selected contacts."),{worldStatus:409});
      if(body.shareForThisRide!==true || !Number.isFinite(body.lat) || Math.abs(body.lat)>90 ||
         !Number.isFinite(body.lng) || Math.abs(body.lng)>180)
        throw Object.assign(new Error("Choose to share a current location for this check-in."),{worldStatus:400});
      db.prepare(`INSERT INTO ridez_safety_locations(owner,ride,token,lat,lng,captured,expires)
        VALUES(?,?,?,?,?,?,?) ON CONFLICT(owner,ride) DO UPDATE SET
        token=excluded.token,lat=excluded.lat,lng=excluded.lng,captured=excluded.captured,expires=excluded.expires`)
        .run(owner,ride,randomUUID(),Number(body.lat.toFixed(4)),Number(body.lng.toFixed(4)),now,Math.min(check.expires,check.due+AFTER_DUE));
      return {ok:true};
    }
  };
}
