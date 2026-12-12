import { useState } from "react";
import { createRoot } from "react-dom/client";
import { flushSync } from "react-dom";
import { CalendarDays, Check, ChevronRight, MapPin, Moon, Send, Share2, Star, UserPlus } from "lucide-react";

type Person = {
  name: string; handle?: string; hometown?: string; bio?: string; private?: boolean;
  instagram?: string; bluesky?: string; website?: string; following: string[]; blocked: string[];
};
type PublicEvent = {
  id: string; host: string; title: string; start: string; venue: string;
  private?: boolean; is_private?: boolean; is_public?: boolean; visibility?: string;
  audience?: string; status?: string; published?: boolean; cancelled?: boolean;
};
type Params = Record<string, unknown>;
type Context = {
  root: HTMLElement; role: string; go(id: string, params?: Params): void; refresh(): void;
  shareUrl(id: string, params: Params): string; save(): boolean; notify(message: string): void;
};
type Input = {
  ctx: Context; user: string; member: string; owner: boolean; self: Person; profile: Person;
  s: { reports: { by: string; target: string; time: string }[]; posts: { by: string; audience: string; text: string }[] };
  events: PublicEvent[]; contacts: string[]; person(id: string): Person; photo: string; cover: string;
};
type Vip = { id: string; name: string; selected: boolean };
type Dark = { alias: string; interests: string[]; line: string; until: number };
type Invite = Dark & { from: string; to: string };
const app = window as unknown as Window & {
  DemoFlows: { user(): string; role(): string; open(id: string, params: Params): void };
  DemoLandingActivity?: { vipList(): Vip[]; setVIPs(id: string, selected: string[]): boolean };
  ZLDarkShare?: () => Dark | null;
};
const invites = new Map<string, Invite>();
const fixtures = new Map([
  ["user", ["SE Portland", ""]], ["guest", ["NE Portland", "artist"]],
  ["promoter", ["SE Portland", "dj"]], ["talent", ["SE Portland", "artist"]],
  ["doorstaff", ["NE Portland", "stage"]], ["venueowner", ["SE Portland", "stage"]],
  ["owner", ["North Portland", ""]], ["Robin", ["", "artist"]],
  ["Jules", ["", "dj"]], ["Mika", ["", "camera"]],
]);

function socials(p: Person) {
  const links: [string, string][] = [];
  if (p.instagram && /^[\w.]{1,30}$/.test(p.instagram)) links.push(["Instagram", "https://www.instagram.com/" + p.instagram]);
  if (p.bluesky && /^[\w.-]+$/.test(p.bluesky)) links.push(["Bluesky", "https://bsky.app/profile/" + p.bluesky]);
  if (p.website && /^https?:\/\//i.test(p.website)) links.push(["Website", p.website]);
  return links;
}

function hosted(e: PublicEvent, member: string) {
  return e.host === member && !e.is_private && !e.private && e.is_public !== false && !e.cancelled &&
    e.published !== false && (!e.visibility || e.visibility.toLowerCase() === "public") &&
    (!e.audience || e.audience.toLowerCase() === "public") &&
    (!e.status || /^(published|live|public|accepted|approved)$/i.test(e.status));
}

function ProfileCard(props: Input & { commit: (action:"follow"|"block"|"report")=>void }) {
  const { ctx, user, self, member, owner, profile, events, contacts, person, s } = props;
  const [panel, setPanel] = useState<"send" | "dark" | "copy" | null>(null);
  const [feedback, setFeedback] = useState("");
  const [area, image] = fixtures.get(member) || [];
  const photo = props.photo || (image ? "./gigz-" + image + ".webp" : "");
  const links = socials(profile);
  const url = ctx.shareUrl("G03", { member });
  const following = self.following.includes(member);
  const publicEvents = events.filter(e => hosted(e, member)).sort((a,b) => a.start.localeCompare(b.start));
  const vip = app.DemoLandingActivity?.vipList().find(m => m.id === member);
  const posts = s.posts.filter(p => p.by === member && p.audience === "Public");
  const top = profile.following.filter(id=>contacts.includes(id) && !self.blocked.includes(id)
    && !person(id).private && !person(id).blocked.includes(user)).slice(0,8);
  const others = [...new Set([...self.following, ...contacts])].filter(id => {
    if (id === member || id === user || self.blocked.includes(id)) return false;
    const contact = person(id);
    return !contact.private && !contact.blocked.includes(user);
  });
  const permitted = () => {
    if (user !== app.DemoFlows.user()) return false;
    if (ctx.role !== "visitor") return true;
    ctx.go("G01", {returnId:"G03",returnParams:{member}});
    return false;
  };

  function follow() {
    if (!permitted()) return;
    props.commit("follow");
  }
  function toggleVIP() {
    if (!permitted()) return;
    const activity = app.DemoLandingActivity;
    if (!activity || !vip) return;
    const current = activity.vipList().filter(v=>v.selected && v.id!==member).map(v=>v.id);
    if (!vip.selected) current.push(member);
    if (activity.setVIPs(user,current)) ctx.refresh();
  }
  function dm(to: string, options: Params = {}) {
    if (!permitted() || self.blocked.includes(to) || person(to).blocked.includes(user) || person(to).private) return;
    ctx.go("G05", {
      thread: "dm-" + [user,to].sort().join(":"), title: person(to).name, participants: [user,to],
      source: {id:"G03", params:{member:to}}, ...options,
    });
  }
  function shareDark() {
    if (!permitted()) return;
    const live = app.ZLDarkShare?.();
    if (!live) return setFeedback("Go live unmasked in ZayDark and confirm you’re 18+ first.");
    const darkPass = crypto.randomUUID();
    invites.set(darkPass, { ...live, from:user, to:member });
    dm(member, {darkPass, shareTo:member, draft:"A private ZayDark profile invite · 18+"});
  }
  async function share() {
    if (profile.private) return;
    try {
      if (navigator.share) return await navigator.share({title:profile.name, url});
      await navigator.clipboard.writeText(url);
      setFeedback("Profile link copied.");
    } catch (err) {
      if (!(err instanceof Error && err.name==="AbortError")) setPanel("copy");
    }
  }
  return <article className="zl-profile">
    <div className="zp-cover">{props.cover && <img alt="" src={props.cover} />}</div>
    <div className="zp-body">
      <div className="zp-photo">{photo ? <img src={photo} alt="" /> : profile.name.slice(0,1)}</div>
      <h2>{profile.name}</h2>
      <div className="zp-meta">
        <span>@{profile.handle || member}</span>
        {(profile.hometown || area) && <span><MapPin size={14}/>{profile.hometown || area}</span>}
      </div>
      {profile.bio && <p>{profile.bio}</p>}
      {links.length > 0 && <nav aria-label="Social links">{links.map(([label,href]) =>
        <a key={label} target="_blank" rel="noopener noreferrer" href={href}>{label}</a>)}</nav>}
      {owner && <div className="zp-main">
        <button onClick={()=>ctx.go("G08",{view:"schedule"})}>My schedule</button>
        <button onClick={()=>ctx.go("G02")}>Edit profile</button>
      </div>}
      {user !== member && <div className="zp-main">
        <button onClick={()=>dm(member)}>Message</button>
        <button aria-pressed={following} onClick={follow}>{following ? <Check size={17}/> : <UserPlus size={17}/>}{following ? "Following" : "Follow"}</button>
      </div>}
      <div className="zp-actions">
        {vip && <button aria-pressed={vip.selected} onClick={toggleVIP}><Star/>{vip.selected ? "On Afterz VIP list" : "Add to Afterz VIP"}</button>}
        {user !== member && <button aria-expanded={panel==="dark"} onClick={()=>permitted() && setPanel(panel==="dark"?null:"dark")}><Moon/>Share my ZayDark</button>}
        {!profile.private && <>
          <button aria-expanded={panel==="send"} onClick={()=>permitted() && setPanel(panel==="send"?null:"send")}><Send/>Send to a friend</button>
          <button onClick={share}><Share2/>Share profile</button>
        </>}
      </div>
      {panel==="dark" && <div className="zp-panel">
        <p>Share your ZayDark alias, headline and interests with {profile.name} until your timer expires? They must confirm they’re 18+ to open it. Review the invite in Messages before sending.</p>
        <button onClick={shareDark}>I’m 18+ · Review invite</button>
      </div>}
      {panel==="send" && <div className="zp-panel">
        <p>Choose a friend to review the message before sending.</p>
        {others.map(id=><button key={id} onClick={()=>dm(id,{sharedMember:member,shareTo:id,draft:profile.name+" · "+url})}>{person(id).name}<ChevronRight size={16}/></button>)}
        {!others.length && <p>No available contacts.</p>}
      </div>}
      {panel==="copy" && <input readOnly aria-label="Profile link" onFocus={e=>e.target.select()} value={url}/>}
      {feedback && <p role="status">{feedback}</p>}
      {profile.private && <p>This profile is private.</p>}
      <section className="zp-hosted">
        <h3>Public events</h3>
        {publicEvents.length === 0 && <p>No public events listed.</p>}
        {publicEvents.map(event=><button key={event.id} onClick={()=>ctx.go("G07",{event:event.id})}>
          <CalendarDays size={20}/><span>{event.title}<small>{event.start.slice(0,10)} · {event.venue}</small></span><ChevronRight size={15}/>
        </button>)}
      </section>
      {top.length > 0 && <details><summary>Top 8</summary>{top.map(id=>
        <button key={id} data-profile-member={id}>{person(id).name}</button>)}</details>}
      {posts.length > 0 && <details><summary>Public posts</summary>{posts.map((p,i)=><p key={i}>{p.text}</p>)}</details>}
      {user !== member && <details><summary>Safety</summary>
        <button onClick={()=>{if(permitted() && confirm("Block "+profile.name+"?")) {props.commit("block");}}}>Block</button>
        <button onClick={()=>{
          if (!permitted()) return;
          if (!s.reports.some(r=>r.by===user && r.target===member)) {
            props.commit("report");
          }
          setFeedback("Profile report recorded in this demo.");
        }}>Report</button>
      </details>}
    </div>
  </article>;
}

function DarkInvite({ read, close }: { read: () => Invite | null; close: () => void }) {
  const [accepted, setAccepted] = useState(false);
  const entry = accepted ? read() : null;
  return <>
    <small>ZayDark · 18+</small>
    {entry ? <>
      <h2>@{entry.alias}</h2>
      {entry.line && <p>{entry.line}</p>}
      <p>{entry.interests.join(" · ")}</p>
      <small>Shared until {new Date(entry.until).toLocaleTimeString([], {hour:"numeric",minute:"2-digit"})}</small>
    </> : accepted ? <p>This invitation has expired.</p> : <>
      <h2>Private profile</h2>
      <p>Open this member’s ZayDark profile? Only adults can view this invitation.</p>
      <button onClick={()=>setAccepted(true)}>I’m 18+ and want to view it</button>
    </>}
    <button onClick={close}>{accepted ? "Close" : "Decline"}</button>
  </>;
}

export function installProfile() {
  const render = (props: Input) => {
    // The drawer removes its content on close. Keep React's tree inside its own host.
    const host = document.createElement("div");
    props.ctx.root.append(host);
    const root = createRoot(host);
    const commit = (action:"follow"|"block"|"report") => {
      const {ctx,user,member,self,s}=props;
      if(user!==app.DemoFlows.user() || ctx.role==="visitor")return;
      if(action==="follow")self.following=self.following.includes(member)
        ? self.following.filter(id=>id!==member) : [...self.following,member];
      if(action==="block")self.blocked.push(member);
      if(action==="report")s.reports.push({by:user,target:member,time:new Date().toISOString()});
      ctx.save();
      if(action!=="report")ctx.refresh();
    };
    flushSync(()=>root.render(<ProfileCard {...props} commit={commit}/>));
    const observer = new MutationObserver(()=>{
      if (host.isConnected) return;
      observer.disconnect();
      root.unmount();
    });
    observer.observe(props.ctx.root, {childList:true});
    observer.observe(props.ctx.root.parentElement!, {childList:true});
  };
  const revoke = (actor: string) => {
    for (const [key,value] of invites) if (value.from===actor) invites.delete(key);
  };
  const valid = (token: string, recipient: string) => {
    const entry = invites.get(token), live=app.ZLDarkShare?.();
    return !!entry && entry.from===app.DemoFlows.user() && entry.to===recipient &&
      entry.until>Date.now() && live?.alias===entry.alias;
  };
  const reveal = (token: string, sender: string) => {
    const read = () => {
      const entry=invites.get(token);
      return entry && entry.from===sender && entry.to===app.DemoFlows.user() &&
        entry.until>Date.now() && app.DemoFlows.role()!=="visitor" ? entry : null;
    };
    const entry=read();
    if (!entry) return alert("This invitation has expired.");
    const dialog=document.createElement("dialog");
    dialog.className="zp-dark-invite";
    dialog.setAttribute("aria-label","Private invitation");
    document.body.append(dialog);
    const root=createRoot(dialog);
    const close=()=>dialog.close();
    flushSync(()=>root.render(<DarkInvite read={read} close={close}/>));
    const expiry=window.setTimeout(close,entry.until-Date.now());
    document.addEventListener("demo:afterz-pov",close);
    dialog.addEventListener("close",()=>{
      clearTimeout(expiry);
      document.removeEventListener("demo:afterz-pov",close);
      root.unmount();
      dialog.remove();
    },{once:true});
    dialog.showModal();
  };
  Object.assign(window, { ZLProfile: { render, valid, reveal, revoke } });
  document.addEventListener("click",event=>{
    const target=event.target instanceof Element ? event.target.closest<HTMLElement>("[data-profile-member]") : null;
    if (target?.dataset.profileMember) app.DemoFlows.open("G03",{member:target.dataset.profileMember});
  });
}
