// Adapted from production server/housing/{routes,store}.ts. Manager decisions
// apply only to these sandbox accounts and never establish ownership of a parcel.
export function mountHousingManagement(db,route) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS housing_manager_applications (
      id INTEGER PRIMARY KEY,account INTEGER NOT NULL,company TEXT NOT NULL,site TEXT NOT NULL,
      proof TEXT NOT NULL,license TEXT NOT NULL,note TEXT NOT NULL,status TEXT NOT NULL,
      reviewed_by INTEGER,reviewed_at TEXT,review_note TEXT NOT NULL DEFAULT '');
    CREATE UNIQUE INDEX IF NOT EXISTS housing_pending_application ON housing_manager_applications(account) WHERE status='pending';
    CREATE TABLE IF NOT EXISTS housing_managers (
      account INTEGER PRIMARY KEY,application INTEGER NOT NULL,membership TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS housing_coleads (ask INTEGER PRIMARY KEY);
    CREATE TABLE IF NOT EXISTS housing_housemates (id INTEGER PRIMARY KEY,listing INTEGER NOT NULL,
      kind TEXT NOT NULL,name TEXT NOT NULL,species TEXT NOT NULL);
  `);
  const one=(sql,...params)=>db.prepare(sql).get(...params);
  const all=(sql,...params)=>db.prepare(sql).all(...params);
  const run=(sql,...params)=>db.prepare(sql).run(...params);
  const fail=(status,message)=>{throw Object.assign(new Error(message),{listingStatus:status});};
  function signed(req){if(!req.account)fail(401,"Sign in to continue.");return req.account.id;}
  function owner(req){const id=signed(req);if(req.account.role!=="owner")fail(403,"Owner review required.");return id;}
  function field(value,max,required=false) {
    const text=typeof value==="string"?value.trim():"";
    if(text.length>max || required&&!text)fail(400,"Check the required fields and their lengths.");
    return text;
  }
  function manager(account){
    return one(`SELECT m.membership,a.company,a.site FROM housing_managers m JOIN housing_manager_applications a ON a.id=m.application WHERE m.account=? AND a.status='approved'`,account)||null;
  }
  function requirePublishing(account){const m=manager(account);if(!m || m.membership==="lapsed")fail(403,"An approved property-manager account with publishing enabled is required.");return m;}
  function sourceFor(account,input){
    const current=manager(account);
    if(!current)fail(403,"Property-manager approval required.");
    let url;try{url=new URL(field(input,500,true));}catch{fail(400,"Enter the listing URL on your rental website.");}
    const host=h=>h.replace(/^www\./,"").toLowerCase();
    const destination=host(url.hostname),registered=host(new URL(current.site).hostname);
    if(!["https:","http:"].includes(url.protocol) || url.username || url.password || !(destination===registered || destination.endsWith("."+registered)))fail(400,"Use the rental website approved for this manager.");
    return url.href;
  }
  route("get","/api/housing-manager/me",req=>{
    const id=signed(req);
    const application=one("SELECT status,company,review_note AS reviewNote FROM housing_manager_applications WHERE account=? ORDER BY id DESC LIMIT 1",id);
    return {manager:manager(id),application:application||null};
  });
  route("post","/api/housing-manager/apply",req=>{
    const id=signed(req),b=req.body||{};
    if(manager(id))fail(409,"This account is already approved.");
    const prior=one("SELECT id FROM housing_manager_applications WHERE account=? AND status='pending'",id);
    if(prior)return prior;
    const company=field(b.company,160,true),url=field(b.site,300,true);
    let site;try{site=new URL(url);}catch{fail(400,"Enter your rental website URL.");}
    if(!["https:","http:"].includes(site.protocol) || site.username || site.password || !site.hostname.includes("."))fail(400,"Enter a public rental website URL.");
    return {id:Number(run("INSERT INTO housing_manager_applications(account,company,site,proof,license,note,status) VALUES(?,?,?,?,?,?,'pending')",
      id,company,site.href,field(b.proof,500),field(b.license,200),field(b.note,1000)).lastInsertRowid)};
  });
  route("get","/api/housing-manager/review",req=>{
    owner(req);
    return {applications:all(`SELECT a.id,p.handle,a.company,a.site,a.proof,a.license,a.note FROM housing_manager_applications a
      JOIN account_profiles p ON p.id=a.account WHERE a.status='pending' ORDER BY a.id`),
      managers:all(`SELECT m.account,p.handle,a.company,m.membership FROM housing_managers m JOIN account_profiles p ON p.id=m.account
      JOIN housing_manager_applications a ON a.id=m.application ORDER BY a.company`)};
  });
  route("post","/api/housing-manager/review/:id",req=>{
    const reviewer=owner(req),b=req.body||{},id=Number(req.params.id);
    const row=one("SELECT id,account,status FROM housing_manager_applications WHERE id=?",id);
    if(!row)fail(404,"Application unavailable.");
    if(!["approved","declined"].includes(b.status))fail(400,"Choose a review decision.");
    if(row.status===b.status)return {ok:true};
    if(row.status!=="pending")fail(409,"This application was already reviewed.");
    if(b.status==="approved" && b.reviewed!==true)fail(400,"Review the submitted business details before approving.");
    run("UPDATE housing_manager_applications SET status=?,reviewed_by=?,reviewed_at=?,review_note=? WHERE id=?",b.status,reviewer,new Date().toISOString(),field(b.note,500),id);
    if(b.status==="approved")run("INSERT INTO housing_managers(account,application,membership) VALUES(?,?,'trialing')",row.account,id);
    return {ok:true};
  });
  route("post","/api/housing-manager/membership/:id",req=>{
    owner(req);const id=Number(req.params.id),status=req.body?.status,cur=manager(id);
    if(!cur)fail(404,"Manager unavailable.");
    if(status==="revoked"){
      run("UPDATE housing_manager_applications SET status='revoked' WHERE id=(SELECT application FROM housing_managers WHERE account=?)",id);
      run("DELETE FROM housing_managers WHERE account=?",id);
      run("UPDATE local_listings SET archived=1 WHERE kind='housing' AND type='MANAGED' AND owner=?",id);
    } else {
      if(!["active","lapsed","trialing"].includes(status))fail(400,"Choose a publishing status.");
      run("UPDATE housing_managers SET membership=? WHERE account=?",status,id);
      // 2 marks a publishing pause. A deliberate archive (1) stays archived on resume.
      run("UPDATE local_listings SET archived=? WHERE owner=? AND kind='housing' AND type='MANAGED' AND archived=?",status==="lapsed"?2:0,id,status==="lapsed"?0:2);
    }
    return {ok:true};
  });
  function coLead(listing,account){
    return !!account && !!one(`SELECT 1 FROM housing_coleads c JOIN listing_asks a ON a.id=c.ask WHERE a.listing=? AND a.sender=? AND a.kind='JOIN' AND a.status='ACCEPTED'`,listing,account);
  }
  function roster(record){
    const lead=one("SELECT display_name AS name FROM account_profiles WHERE id=?",record.owner);
    const members=all(`SELECT a.id,p.display_name AS name,CASE WHEN c.ask IS NULL THEN 'MEMBER' ELSE 'COLEAD' END role
      FROM listing_asks a JOIN account_profiles p ON p.id=a.sender LEFT JOIN housing_coleads c ON c.ask=a.id
      WHERE a.listing=? AND a.kind='JOIN' AND a.status='ACCEPTED' ORDER BY p.display_name,a.id`,record.id);
    return [{name:lead.name,role:"LEAD",kind:"MEMBER"},...members.map(m=>({...m,kind:"MEMBER"})),...all("SELECT id,kind,name,species,'MEMBER' AS role FROM housing_housemates WHERE listing=? ORDER BY id",record.id)];
  }
  route("post","/api/listings/housing/:id/roster",req=>{
    const uid=signed(req),b=req.body||{},id=-Number(req.params.id);
    const r=one("SELECT id,owner FROM local_listings WHERE id=? AND archived=0 AND kind='housing' AND type='FORMING'",id);
    if(!r || !(uid===r.owner || coLead(id,uid)))fail(404,"Household unavailable.");
    if(b.action==="add"){
      if(!["OFFPLATFORM","PET"].includes(b.kind))fail(400,"Choose a housemate or pet. Members join by request.");
      run("INSERT INTO housing_housemates(listing,kind,name,species) VALUES(?,?,?,?)",id,b.kind,field(b.name,60,true),b.kind==="PET"?field(b.species,40):"");
    }else if(b.action==="remove" && ["PET","OFFPLATFORM"].includes(b.kind)){
      if(!run("DELETE FROM housing_housemates WHERE id=? AND listing=? AND kind=?",b.id,id,b.kind).changes)fail(404,"Household entry unavailable.");
    }else{
      if(uid!==r.owner)fail(403,"The household lead manages member access.");
      const m=one("SELECT id FROM listing_asks WHERE id=? AND listing=? AND kind='JOIN' AND status='ACCEPTED'",Number(b.id),id);
      if(!m)fail(404,"Member unavailable.");
      if(b.action==="promote")run("INSERT OR IGNORE INTO housing_coleads(ask) VALUES(?)",m.id);
      else if(b.action==="demote"||b.action==="remove"){
        run("DELETE FROM housing_coleads WHERE ask=?",m.id);
        if(b.action==="remove"){
          run("UPDATE listing_asks SET status='WITHDRAWN',thread=NULL WHERE id=?",m.id);
          run("UPDATE local_listings SET openings=min(12,openings+1) WHERE id=?",id);
        }
      }else fail(400,"Choose a household action.");
    }
    return {ok:true};
  });
  return {requirePublishing,sourceFor,coLead,roster};
}
