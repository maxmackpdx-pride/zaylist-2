(() => {
  'use strict';
  const sessionKey = 'zaylist.demo-b.flows.v1';
  const pendingKey = 'zaylist.demo-b.text-invite.';
  const route = new URL('./', document.currentScript.src);
  const intents = new Set(['spot', 'chat', 'ride']);
  const settings = {
    alcohol:'Alcohol allowed', substances:'Other substances allowed',
    nudity:'Nudity', sexPositive:'Sex-positive', planned:'What’s planned'
  };

  function publicDetails(values) {
    if (!values || !/^(sample-kitchen|[a-f0-9-]{36})$/.test(values.code || '') ||
        !/^(kitchen|[a-f0-9-]{36})$/.test(values.room || '')) return null;
    if ((values.code === 'sample-kitchen') !== (values.room === 'kitchen')) return null;
    const clean = {code:values.code, room:values.room};
    for (const [key, limit] of Object.entries({
      title:90, area:70, when:80, eventTitle:90, description:280, planned:140,
      alcohol:3, substances:3, nudity:3, sexPositive:3
    })) {
      if (typeof values[key] === 'string') clean[key] = values[key].trim().slice(0,limit);
    }
    return clean.title && clean.area && clean.when ? clean : null;
  }

  // Small, URL-safe fragments for SMS. No host object, street address or
  // attendee list is serialized. A fragment stays out of the HTTP request.
  const fields = ['title','area','when','alcohol','substances','nudity','sexPositive','eventTitle','description','planned'];
  const uuid = /^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/;
  function compact(invite) {
    if (!uuid.test(invite.code) || !uuid.test(invite.room)) return '';
    const ids = (invite.code + invite.room).replaceAll('-','').match(/../g).map(x => parseInt(x,16));
    const values = fields.map(k => invite[k] || '');
    while (values.length && !values.at(-1)) values.pop();
    const body = new TextEncoder().encode(JSON.stringify(values));
    return 'v1.' + btoa(String.fromCharCode(...ids,...body)).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'');
  }
  function unpack(token) {
    const bytes = Uint8Array.from(atob(token.replaceAll('-','+').replaceAll('_','/')), c=>c.charCodeAt(0));
    const id = start=>Array.from(bytes.slice(start,start+16), (v,i)=>
      ([4,6,8,10].includes(i)?'-':'')+v.toString(16).padStart(2,'0')).join('');
    const values = JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes.slice(32)));
    if (!Array.isArray(values)) return null;
    return publicDetails({code:id(0),room:id(16),...Object.fromEntries(fields.map((k,i)=>[k,values[i]]))});
  }

  function readHash() {
    if (location.hash.length > 6500) return null;
    if (location.hash.startsWith('#v1.')) {
      try { return unpack(location.hash.slice(4)); } catch { return null; }
    }
    try { return publicDetails(JSON.parse(new URLSearchParams(location.hash.slice(1)).get('invite') || 'null')); }
    catch { return null; }
  }

  function readPending(code) {
    try { return publicDetails(JSON.parse(sessionStorage.getItem(pendingKey + code))); }
    catch { return null; }
  }

  function savedInvites(person) {
    try {
      const list = JSON.parse(localStorage.getItem(pendingKey + 'saved.' + person));
      return Array.isArray(list) ? list.map(publicDetails).filter(Boolean) : [];
    } catch { return []; }
  }

  function rememberInvite(person, invite) {
    const saved = savedInvites(person);
    if (saved.some(item => item.code === invite.code)) return;
    try { localStorage.setItem(pendingKey + 'saved.' + person,JSON.stringify([...saved,invite])); }
    catch { /* The active demo room can still keep the invitation in this tab. */ }
  }

  function signedIn() {
    try { return Boolean(JSON.parse(localStorage.getItem(sessionKey))?.sessionUserByPov?.user); }
    catch { return false; }
  }

  function urlFor(path, invite, intent) {
    const url = new URL(path,route);
    if (intent) url.searchParams.set('inviteAction',intent);
    url.hash = compact(invite) || new URLSearchParams({invite:JSON.stringify(invite)});
    return url;
  }

  async function share(invite) {
    const preview = publicDetails(invite);
    if (!preview) return;
    const url = urlFor('afterz-invite/',preview).href;
    if (navigator.share) {
      try {
        await navigator.share({title:preview.title,text:'You’re invited to an Afterz on Zaylist.',url});
        return;
      } catch (error) { if (error.name === 'AbortError') return; }
    }
    try { await navigator.clipboard.writeText(url); return 'copied'; }
    catch { window.prompt('Copy your Afterz invite link',url); }
  }

  function showLanding(page) {
    const invite = readHash() || (new URLSearchParams(location.search).has('sample') ? {
      code:'sample-kitchen', room:'kitchen', title:'Kitchen Table Cards',
      when:'Tonight', area:'Inner SE Portland', description:'Cards and conversation around the kitchen table.',
      alcohol:'No', substances:'No', nudity:'No', sexPositive:'No', planned:'Kitchen hangs, Late-night snacks'
    } : null);
    if (!invite) {
      page.querySelector('#invite-title').textContent = 'Check your invite link';
      page.querySelector('#invite-note').textContent = 'Open the complete link from your text, or ask your host for another invite.';
      return;
    }
    if (signedIn()) {
      location.replace(urlFor('./',invite,'spot'));
      return;
    }
    document.title = invite.title + ' | Afterz on Zaylist';
    page.querySelector('#invite-title').textContent = invite.title;
    page.querySelector('#invite-meta').textContent = [invite.when,invite.area,invite.eventTitle].filter(Boolean).join(' · ');
    const description = page.querySelector('#invite-description');
    description.textContent = invite.description || '';
    description.hidden = !invite.description;
    for (const [key,label] of Object.entries(settings)) {
      if (!invite[key]) continue;
      const row = document.createElement('div');
      const term = document.createElement('dt');
      const definition = document.createElement('dd');
      term.textContent = label;
      definition.textContent = invite[key];
      row.append(term, definition);
      page.querySelector('#invite-details').append(row);
    }
    for (const [intent,text] of [['spot','Request a spot'],['chat','Join the group chat'],['ride','Request a ride']]) {
      const link = document.createElement('a');
      link.className = intent === 'spot' ? 'action primary' : 'action';
      link.href = urlFor('./',invite,intent);
      link.textContent = text;
      page.querySelector('#invite-actions').append(link);
    }
    page.querySelector('#invite-note').textContent = 'Join Zaylist or sign in to keep this invite. The host approves spots before guests can access chat, rides, or the address.';
  }

  function continueInvite() {
    const intent = new URLSearchParams(location.search).get('inviteAction');
    if (!intents.has(intent)) return;
    const invite = readHash();
    const flows = window.DemoFlows;
    if (!invite || !flows) return;
    try { sessionStorage.setItem(pendingKey + invite.code,JSON.stringify(invite)); }
    catch { /* The active account flow can still carry this invite in memory. */ }
    const params = {textInvite:invite.code, inviteAction:intent, invite};
    if (signedIn()) {
      window.__setWorld?.('afterz',true);
      flows.open('G28',params);
    } else {
      flows.open('G01',{mode:'create',textInvite:invite.code,inviteAction:intent,returnId:'G28',returnParams:params});
    }
  }

  window.AfterzTextInvite = {share, inviteUrl:invite=>urlFor('afterz-invite/', publicDetails(invite)), readPending, publicDetails, savedInvites, rememberInvite};
  const page = document.getElementById('invite-page');
  if (page) showLanding(page);
  else document.addEventListener('DOMContentLoaded',continueInvite);
})();
