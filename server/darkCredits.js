// Public actions earn account credit without publishing participation on a profile.
import {createHash} from "node:crypto";
export function installDarkCredits(db){
  db.exec(`CREATE TABLE IF NOT EXISTS dark_credits(owner INTEGER NOT NULL,receipt TEXT NOT NULL,units INTEGER NOT NULL,PRIMARY KEY(owner,receipt));
    CREATE TABLE IF NOT EXISTS dark_spent(owner INTEGER PRIMARY KEY,units INTEGER NOT NULL);`);
}
export function awardDarkCredit(db,owner,kind,ref){
  const units={event:5,outzide:5,gift:30}[kind];if(!units)throw Error("Unknown credit.");
  const receipt=createHash("sha256").update(kind+"|"+ref).digest("hex");
  return db.prepare("INSERT OR IGNORE INTO dark_credits(owner,receipt,units) VALUES(?,?,?)").run(owner,receipt,units).changes===1;
}
export function bank(db,uid){
  const total=db.prepare("SELECT coalesce(SUM(units),0) amount FROM dark_credits WHERE owner=?").get(uid).amount;
  return Math.max(0,total-(db.prepare("SELECT units FROM dark_spent WHERE owner=?").get(uid)?.units||0));
}
export function spendBanked(db,uid){
  db.prepare("INSERT INTO dark_spent VALUES(?,1) ON CONFLICT(owner) DO UPDATE SET units=dark_spent.units+1").run(uid);
}
