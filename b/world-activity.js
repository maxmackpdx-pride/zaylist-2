/* Fictional Demo B activity. Each POV sees its own inbox in this browser tab. */
(() => {
  'use strict';

  const storageKey = 'demo-b.world-activity.v1';
  const members = [
    {id: 'user', name: 'Dev', area: 'SE Portland', events: ['257', '428']},
    {id: 'guest', name: 'Sam', area: 'NE Portland', events: ['257', '259']},
    {id: 'promoter', name: 'M.', area: 'SE Portland', events: ['257', '258']},
    {id: 'talent', name: 'River', area: 'SE Portland', events: ['428']},
    {id: 'venueowner', name: 'J. + K.', area: 'SE Portland', events: []},
    {id: 'doorstaff', name: 'R.', area: 'NE Portland', events: []},
    {id: 'owner', name: 'Tucker', area: 'North Portland', events: []}
  ];
  const friendships = [
    ['user','guest'], ['user','promoter'], ['guest','talent'], ['promoter','venueowner'], ['venueowner','doorstaff']
  ];
  const friendsOf = id => friendships.filter(pair => pair.includes(id)).map(pair => pair.find(person => person !== id));
  const initialGigs = [
    {id: 'gig-zaylist', title: 'Site admins for Zaylist', owner: 'owner'},
    {id: 'gig-pdx', title: 'Site admins for PDX Pride Guide', owner: 'owner'},
    {id: 'talent-door', title: 'Door & coat check', owner: 'talent'}
  ];
  const blank = {gigs: [], rides: [], rooms: [], threads: [], notices: [], vips: {}};
  let data = blank;
  try {
    const stored = JSON.parse(sessionStorage.getItem(storageKey));
    if (stored && ['gigs','rides','rooms','threads','notices'].every(key => Array.isArray(stored[key])) && stored.vips) data = stored;
  } catch { /* The demo also works without session storage. */ }
  // Each sample tile and its Inbox request refer to the same gathering.
  const sampleRooms = [
    {id:'basement', title:'Basement Listening Room', host:'venueowner', area:'Inner SE Portland', when:'Tonight', capacity:10, occupied:10, invited:['user'], requests:{}},
    {id:'sunrise', title:'Sunrise Kitchen', host:'doorstaff', area:'NE Portland', when:'Saturday night', capacity:7, invited:[], requests:{}, reminders:['user']},
    {id:'kitchen', title:'Kitchen Table Cards', host:'promoter', area:'Inner SE Portland', when:'Tonight', capacity:10,
      occupied:6, invited:['user','guest'], requests:{user:'accepted',guest:'accepted'}, address:'Demo address · 8 Fictional Card Lane'}
  ];
  for (const sample of sampleRooms) {
    if (!data.rooms.some(r => r.id === sample.id)) data.rooms.push({atMax:'Request only', nudity:'No', sexPositive:'No', ...sample});
  }
  const findRoom = id => data.rooms.find(room => room.id === id);
  const actor = () => window.DemoFlows?.user() || document.body.dataset.pov || 'user';
  const who = id => members.find(member => member.id === id)?.name || id;
  const byId = id => document.getElementById(id);
  const uid = () => crypto.randomUUID();
  const value = (form, name) => String(form.elements[name]?.value || '').trim();
  let activeThread = null;
  let inboxContext = '';
  let replyDraft = '';

  function save() {
    try { sessionStorage.setItem(storageKey, JSON.stringify(data)); } catch {}
    render();
  }
  function element(tag, text, className) {
    const node = document.createElement(tag);
    if (text != null) node.textContent = text;
    if (className) node.className = className;
    return node;
  }
  function action(text, handler) {
    const node = element('button', text, 'activity-button');
    node.type = 'button';
    node.addEventListener('click', handler);
    return node;
  }
  function card(label, title, detail) {
    const node = element('article', null, 'activity-card');
    node.append(element('small', label), element('h3', title));
    if (detail) node.append(element('p', detail));
    return node;
  }
  function notice(to, context, title, detail, link) {
    data.notices.unshift({id: uid(), to, context, title, detail, link});
  }
  function eligible(room, id) {
    return !room.closed && (room.host === id || room.requests[id] === 'accepted');
  }
  function roomFor(thread) {
    return data.rooms.find(room => room.id === thread.room);
  }
  function canRead(thread) {
    return thread.room ? !!roomFor(thread) && eligible(roomFor(thread), actor()) : thread.people.includes(actor());
  }
  function getThread(id, context, title, people, room) {
    let thread = data.threads.find(t => t.id === id);
    if (!thread) {
      thread = {id, context, title, people, room, messages: []};
      data.threads.unshift(thread);
    }
    return thread;
  }
  function openInbox(tab, context = '', thread = null) {
    byId('mailBtn').click();
    replyDraft = '';
    activeThread = thread;
    inboxContext = context;
    window.ibShowTab(tab);
    renderInbox();
    const pane = document.querySelector('[data-ib-pane="' + tab + '"]');
    const focus = pane.querySelector('textarea, .activity-thread button, .activity-card button');
    focus?.focus({preventScroll: true});
  }
  function talk(record, context) {
    if (record.owner === actor()) { openInbox('msg', context); return; }
    const id = record.id + ':' + actor();
    const thread = getThread(id, context, record.title, [actor(), record.owner], null);
    openInbox('msg', context, thread.id);
  }
  function send(thread, text) {
    if (!canRead(thread) || !text.trim()) return;
    thread.messages.push({by: actor(), text: text.trim()});
    const room = roomFor(thread);
    const recipients = room ? [room.host, ...Object.keys(room.requests).filter(id => eligible(room, id))] : thread.people;
    [...new Set(recipients)].filter(id => id !== actor()).forEach(id => {
      notice(id, thread.context, thread.title, who(actor()) + ' sent a message.', {thread: thread.id});
    });
    if (thread.messages.length === 1 && !room) {
      notice(actor(), thread.context, thread.title, 'Your inquiry was sent.', {thread: thread.id});
    }
    replyDraft = '';
    save();
  }
  function roomChat(room) {
    if (!eligible(room, actor())) return;
    const thread = getThread('party:' + room.id, 'Afterz', room.title, [], room.id);
    openInbox('msg', 'Afterz', thread.id);
  }
  function requestSpot(room) {
    if (room.closed || room.host === actor() || !room.invited.includes(actor()) || room.requests[actor()]) return false;
    if (spaceLeft(room) === 0 && room.atMax === 'Closed') return false;
    room.requests[actor()] = 'pending';
    const link = {room: room.id, guest: actor()};
    if (!room.importedInvite) notice(room.host, 'Afterz', room.title, who(actor()) + ' requested a spot.', link);
    notice(actor(), 'Afterz', room.title, 'You requested a spot.', link);
    save();
    return true;
  }
  function spaceLeft(room) {
    if (room.importedInvite) return 0;
    return Math.max(0, room.capacity - (room.occupied || 0) - Object.values(room.requests).filter(status => status === 'accepted').length);
  }
  function decide(room, guest, accepted) {
    if (room.closed || room.host !== actor() || !['pending','waitlisted'].includes(room.requests[guest]) || (accepted && spaceLeft(room) < 1)) return false;
    room.requests[guest] = accepted ? 'accepted' : 'declined';
    if (accepted) getThread('party:' + room.id, 'Afterz', room.title, [], room.id);
    notice(guest, 'Afterz', room.title, accepted ? 'Your host confirmed your spot.' : 'Your host couldn’t offer a spot this time.', {room: room.id});
    save(); return true;
  }
  function canDiscover(room, id) {
    return id !== 'visitor' && !room.closed && (room.discovery || []).includes(id);
  }
  function inviteLimit(room, id) {
    if (room.closed || id === room.host || !room.invited.includes(id) || ['revoked','declined'].includes(room.requests[id])) return 0;
    return Math.max(
      (data.vips[room.host] || []).includes(id) ? room.vipInvites || 0 : 0,
      friendsOf(room.host).includes(id) ? room.friendInvites || 0 : 0
    );
  }
  function invite(room, guest) {
    const sender = actor();
    if (room.closed || !members.some(member => member.id === guest) || guest === room.host || guest === sender
        || room.invited.includes(guest) || room.requests[guest]) return false;
    if (sender !== room.host) {
      const used = room.invitesSent?.[sender] || 0;
      if (used >= inviteLimit(room, sender)) return false;
      room.invitesSent ||= {};
      room.invitesSent[sender] = used + 1;
    }
    room.invited.push(guest);
    if (room.inviteRequests?.[guest] === 'pending') room.inviteRequests[guest] = 'approved';
    notice(guest, 'Afterz', room.title, who(sender) + ' invited you to request a spot.', {room: room.id});
    return true;
  }
  function requestInvite(room) {
    const guest = actor();
    if (!canDiscover(room, guest) || room.invited.includes(guest) || room.inviteRequests[guest]) return false;
    room.inviteRequests[guest] = 'pending';
    notice(room.host, 'Afterz', room.title, who(guest) + ' requested an invite.', {room: room.id});
    save();
    return true;
  }
  function answerInvite(room, guest, approve) {
    if (room.closed || room.host !== actor() || room.inviteRequests?.[guest] !== 'pending') return false;
    if (approve) {
      if (!invite(room, guest)) return false;
    } else {
      room.inviteRequests[guest] = 'declined';
      notice(guest, 'Afterz', room.title, 'Your host couldn’t offer an invitation this time.', {room: room.id});
    }
    save();
    return true;
  }
  function areaKey(area) {
    return area.toLowerCase().replace(/north\s*east/g,'ne').replace(/south\s*east/g,'se')
      .replace(/north\s*west/g,'nw').replace(/south\s*west/g,'sw').replace(/\b(inner|outer|portland)\b/g,'').replace(/[^a-z0-9]/g,'');
  }
  function vipList() {
    const id=actor();
    if (id==='visitor') return [];
    const selected=new Set(Array.isArray(data.vips[id]) ? data.vips[id] : []);
    // Only public members and ordinary demo profiles belong in the VIP picker.
    let people={};
    try { people=JSON.parse(localStorage.getItem("zaylist.demo-b.flows.v1"))?.memberEvents?.people || {}; } catch {}
    const known = new Map(members.map(m=>[m.id,m.name]));
    for (const key of ["Robin","Jules","Mika",...Object.keys(people).filter(k=>k.startsWith("member-"))])
      known.set(key,people[key]?.name || key);
    return [...known].filter(([key])=>key!==id && !people[key]?.private &&
      !people[key]?.blocked?.includes(id) && !people[id]?.blocked?.includes(key))
      .map(([key,name])=>({id:key,name:people[key]?.name || name,selected:selected.has(key)}));
  }
  function setVIPs(person, selected) {
    if (actor()==='visitor' || person!==actor() || !Array.isArray(selected)) return false;
    const eligible=new Set(vipList().map(member=>member.id));
    data.vips[person]=[...new Set(selected)].filter(id=>eligible.has(id));
    save();
    return true;
  }
  function renderVIPs() {
    const list=byId('landingVips'), edit=byId('afterzEditVips');
    if (!list || !edit) return;
    list.replaceChildren();
    const visitor=actor()==='visitor';
    edit.textContent=visitor?'Sign in':'Edit VIP list';
    edit.onclick=()=>window.DemoFlows?.open('G28',{view:'vips'});
    if(visitor){list.append(element('p','Sign in to keep a VIP list.','afterz-vip-copy'));return;}
    const selected=vipList().filter(member=>member.selected);
    if (!selected.length) {
      list.append(element('p','Add people to invite whenever you host.','afterz-vip-copy'));
      return;
    }
    const top=element('div',null,'lfrow');
    top.style.marginTop='0';
    const faces=element('span',null,'faces');
    faces.setAttribute('aria-hidden','true');
    selected.slice(0,4).forEach(member=>{
      const face=element('span',member.name.charAt(0),'fav');
      face.style.background='var(--accent)';face.style.color='#0c0c0f';faces.append(face);
    });
    if(selected.length>4)faces.append(element('span','+'+(selected.length-4),'fav more'));
    top.append(faces,element('strong',selected.length+(selected.length===1?' VIP':' VIPs')));
    list.append(top,element('p',selected.map(member=>member.name).join(', '),'afterz-vip-copy'));
  }
  function addRide(room, kind) {
    if (!eligible(room, actor())) return;
    window.openForm(kind === 'offer' ? 'offerRide' : 'ride', {
      rideBoard: 'later', afterzRoom: room.id, afterzTitle: room.title, afterzArea: room.area
    });
  }
  function requestFixture(id) {
    if (!['basement','sunrise'].includes(id)) return false;
    const room = findRoom(id);
    if (room.host === actor() || room.requests[actor()]) return false;
    if (!room.invited.includes(actor())) room.invited.push(actor());
    return requestSpot(room);
  }
  function remindSunrise() {
    const room = findRoom('sunrise');
    if (!room.reminders.includes(actor())) {
      room.reminders.push(actor());
      notice(actor(), 'Afterz', room.title, 'Reminder saved for Saturday night.', {room:room.id});
      save();
    }
  }
  function kitchenRide(form) {
    const room = findRoom('kitchen');
    if (!eligible(room, actor())) return false;
    const from = form.querySelector('[data-az-ride-field="from"]');
    const seats = form.querySelector('[data-az-ride-field="seats"]');
    if (!from.value.trim() || !seats.checkValidity()) {
      const missing = !from.value.trim() ? from : seats;
      missing.focus();
      missing.reportValidity();
      return false;
    }
    const ride = {id:uid(), room:room.id, owner:actor(), kind:form.dataset.kind, when:room.when,
      seats:seats.value, title:from.value.trim() + ' → ' + room.title};
    data.rides.unshift(ride);
    const thread = getThread('party:' + room.id, 'Afterz', room.title, [], room.id);
    send(thread, (ride.kind === 'offer' ? 'Offering a ride: ' : 'Requesting a ride: ') + ride.title + ' · ' + ride.seats + ' seat(s)');
    return true;
  }
  function leaveKitchen() {
    const room = findRoom('kitchen');
    if (room.requests[actor()] !== 'accepted') return;
    room.invited = room.invited.filter(id => id !== actor());
    delete room.requests[actor()];
    data.rides = data.rides.filter(ride => ride.room !== room.id || ride.owner !== actor());
    notice(room.host, 'Afterz', room.title, who(actor()) + ' left the guest list.', {room:room.id});
    save();
  }
  function showInvitationState() {
    byId('landingNoInvites').hidden = data.rooms.some(room => room.invited.includes(actor()) || canDiscover(room, actor())) || !byId('azRoofMine').hidden;
  }
  function renderFixtureCards() {
    if (!byId('landingKitchenCard')) return;
    showInvitationState();
    const kitchen = findRoom('kitchen');
    const accepted = kitchen.requests[actor()] === 'accepted';
    const panel = byId('landingKitchenCard');
    panel.hidden = !accepted;
    byId('landingKitchenBeam').hidden = !accepted;
    byId('landingKitchenRides').replaceChildren(...(accepted ? data.rides.filter(r => r.room === kitchen.id).map(r => rideCard(r, kitchen)) : []));
    if (panel.dataset.member !== actor()) {
      panel.dataset.member = actor();
      panel.querySelector('.az-more').hidden = true;
      const rideForm = panel.querySelector('.az-ride-form');
      if (rideForm) rideForm.hidden = true;
      panel.querySelectorAll('input').forEach(input => { input.value=''; });
      panel.querySelectorAll('.uber-status').forEach(status => { status.textContent=''; });
      panel.querySelector('[data-az-expand]').textContent = 'Open your night';
      panel.querySelector('[data-az-loc]').disabled = false;
      panel.querySelector('[data-az-loc]').textContent = 'See the exact location';
      panel.querySelector('[data-az-leave]').disabled = false;
      panel.querySelector('[data-az-leave]').textContent = 'Leave this Afterz';
    }
    document.querySelectorAll('[data-demo-room]').forEach(button => {
      const room = findRoom(button.dataset.demoRoom);
      if (button.dataset.member !== actor()) {
        button.dataset.member = actor();
        delete button.dataset.armed;
        button.closest('.road-card').querySelector('.az-note').textContent = '';
      }
      const status = room.requests[actor()];
      button.disabled = room.host === actor() || !!status;
      button.textContent = room.host === actor() ? 'Your gathering'
        : {pending:'Request sent',accepted:'On the guest list',declined:'Request answered'}[status]
          || (button.dataset.armed ? 'Tap again · confirm you’re 18+ and send' : 'Get on the Zay’list');
      if (room.id === 'sunrise') {
        const reminder = button.closest('.road-card').querySelector('[data-az-remind]');
        const set = room.reminders.includes(actor());
        reminder.disabled = set;
        reminder.textContent = set ? 'Reminder set' : 'Remind me';
        byId('landingSunriseReminder').hidden = !set;
        button.closest('.road-card').querySelector('.az-spots').textContent = spaceLeft(room) + ' SPOTS LEFT';
      }
    });
  }
  function textInvite(room, status) {
    if (room.closed || room.host !== actor()) return;
    if (!room.textInviteCode) {
      room.textInviteCode = uid();
      try { sessionStorage.setItem(storageKey, JSON.stringify(data)); } catch {}
    }
    window.AfterzTextInvite?.share({
      ...room, room:room.id, code:room.textInviteCode
    }).then(result => {
      if (result === 'copied') status.textContent = 'Invite link copied.';
    });
  }
  function claimTextInvite(invite, restoring = false) {
    const person = actor();
    if (!invite || person === 'visitor') return null;
    const original = findRoom(invite.room);
    if (original && (original.closed || (invite.code !== 'sample-kitchen' && original.textInviteCode !== invite.code))) return null;
    const id = 'text-' + invite.code;
    let room = original || findRoom(id);
    if (!room) {
      room = {
        id, title:invite.title, area:invite.area, when:invite.when, description:invite.description,
        eventTitle:invite.eventTitle, planned:invite.planned, nudity:invite.nudity || 'Unspecified',
        sexPositive:invite.sexPositive || 'Unspecified', alcohol:invite.alcohol, substances:invite.substances,
        host:'text-invite-host', atMax:'Request only', importedInvite:true, requests:{}, invited:[]
      };
      data.rooms.unshift(room);
    }
    if (room.closed) return null;
    if (person !== room.host) {
      if (!restoring) window.AfterzTextInvite?.rememberInvite(person,invite);
      if (!room.invited.includes(person)) {
        room.invited.push(person);
        if (!restoring) save();
      }
    }
    return {
      id:room.id, title:room.title, when:room.when, area:room.area, description:room.description,
      admitted:eligible(room,person), status:room.requests[person], imported:room.importedInvite === true
    };
  }
  function textInviteAction(id, intent) {
    const room = findRoom(id);
    if (!room) return false;
    if (intent === 'spot') return requestSpot(room);
    if (!eligible(room,actor())) return false;
    if (intent === 'chat') roomChat(room);
    else if (intent === 'ride') addRide(room,'need');
    else return false;
    return true;
  }

  function roomCard(room, hosting) {
    const status = room.requests[actor()];
    const invited = room.invited.includes(actor());
    const inviteStatus = room.inviteRequests?.[actor()];
    const label = hosting ? 'Hosting' : ({pending: 'Request pending', accepted: 'You’re in', declined: 'Request declined'}[status] || (invited ? 'Invited' : 'Request an invite'));
    const node = card(label, room.title, [room.when, room.area, room.eventTitle].filter(Boolean).join(' · '));
    node.append(element('p', 'Nudity: ' + room.nudity + ' · Sex-positive: ' + room.sexPositive + ' · ' + (room.importedInvite ? 'Availability confirmed by the host' : spaceLeft(room) + ' spots left')));
    if (room.description) node.append(element('p', room.description));
    for (const [label, text] of [['Alcohol allowed',room.alcohol],['Other substances allowed',room.substances],['Planned',room.planned],['Please bring',room.bring],['House rules',room.rules],['Photos',room.photos],['Profiles',room.profiles]]) {
      if (text) node.append(element('p', label + ' · ' + text));
    }
    const remaining = inviteLimit(room, actor()) - (room.invitesSent?.[actor()] || 0);
    if (!room.closed && (hosting || remaining > 0)) {
      const pick = element('select');
      pick.setAttribute('aria-label', 'Member to invite');
      const options = members.filter(m => m.id !== actor() && m.id !== room.host && !room.invited.includes(m.id) && !room.requests[m.id]);
      options.forEach(m => pick.add(new Option(m.name, m.id)));
      if (!hosting) node.append(element('p', remaining + (remaining === 1 ? ' invite left' : ' invites left')));
      if (options.length) node.append(pick, action('Send invite', () => { if (invite(room, pick.value)) save(); }));
    }
    if (hosting) {
      if (!room.closed && /^[a-f0-9-]{36}$/.test(room.id)) {
        const status = element('p');
        status.setAttribute('aria-live','polite');
        node.append(action('Text an invite link', () => textInvite(room,status)),status);
      }
      node.append(element('p', room.invited.length + ' invited · ' + Object.values(room.requests).filter(s => s === 'pending').length + ' spot requests waiting'));
      for (const [guest, state] of Object.entries(room.inviteRequests || {})) {
        if (state !== 'pending') continue;
        node.append(element('p', who(guest) + ' requested an invite'),
          action('Invite ' + who(guest), () => answerInvite(room, guest, true)),
          action('Decline ' + who(guest) + '’s invite request', () => answerInvite(room, guest, false)));
      }
      node.append(action('Guest requests', () => openInbox('notif','Afterz')));
    } else if (!invited) {
      if (!inviteStatus) node.append(action('Request an invite', () => requestInvite(room)));
      else node.append(element('p', inviteStatus === 'pending' ? 'Invite requested' : 'Invite request answered'));
    } else if (!status && !room.closed && (spaceLeft(room) > 0 || room.atMax !== 'Closed')) {
      const ask = action('Request a spot', () => {
        if (!ask.dataset.armed) {
          ask.dataset.armed = '1';
          ask.textContent = 'I’m 18+ · Send request';
        } else requestSpot(room);
      });
      node.append(ask);
    }
    if (eligible(room, actor())) {
      node.append(action('Party chat', () => roomChat(room)),
        action('Offer a ride', () => addRide(room,'offer')), action('Request a ride', () => addRide(room,'need')));
      if (room.address) {
        const details = element('details', null, 'landing-details');
        details.append(element('summary','Meeting point'), element('p',room.address));
        node.append(details);
      }
      data.rides.filter(r => r.room === room.id).forEach(ride => node.append(rideCard(ride, room)));
    }
    return node;
  }
  function openRoom(room) {
    const hosting = room.host === actor();
    if (!hosting && !room.invited.includes(actor()) && !canDiscover(room, actor())) return;
    document.querySelector('#inbox button[data-dm-close="inbox"]').click();
    window.__setWorld('afterz', true);
    const acceptedKitchen = room.id === 'kitchen' && !hosting && eligible(room, actor());
    const tab = hosting ? 'host' : acceptedKitchen ? 'going' : 'invites';
    document.querySelector('[data-az-go="' + tab + '"]')?.click();
    const target = acceptedKitchen ? byId('landingKitchenCard') : byId('activity-room-' + room.id);
    target?.scrollIntoView({block:'center'});
    target?.focus({preventScroll:true});
  }
  function rideCard(ride, room) {
    const offer = ride.kind === 'offer';
    const node = card(offer ? 'Ride offered' : 'Ride needed', ride.title, ride.when + ' · ' + ride.seats + (ride.seats === '1' ? ' seat' : ' seats') + ' · ' + who(ride.owner));
    if (ride.note) node.append(element('p', ride.note));
    if (ride.owner === actor()) {
      node.append(action('Remove my ' + (offer ? 'offer' : 'request'), () => {
        if (ride.owner !== actor()) return;
        data.rides = data.rides.filter(r => r.id !== ride.id);
        save();
      }));
    } else {
      node.append(action(offer ? 'Ask about a seat' : 'Offer to drive', () => room ? roomChat(room) : talk(ride, 'Ridez')));
    }
    return node;
  }
  function restoreTextInvites() {
    const person = actor();
    if (person === 'visitor') return;
    for (const invite of window.AfterzTextInvite?.savedInvites(person) || []) claimTextInvite(invite,true);
  }

  function renderBoards() {
    restoreTextInvites();
    for (const [talent, target] of [[false,'landingGigPosts'],[true,'landingTalentPosts']]) {
      const rows = data.gigs.filter(g => g.talent === talent).map(gig => {
        const node = card(talent ? 'Talent for hire' : 'Available gig', gig.title, gig.details);
        node.append(element('p', 'Posted by ' + who(gig.owner)));
        node.append(action(gig.owner === actor() ? 'View conversations' : talent ? 'Contact talent' : 'Ask about this gig', () => talk(gig,'Gigz')));
        return node;
      });
      byId(target)?.replaceChildren(...rows);
    }
    for (const [kind, target] of [['offer','landingRideOffers'],['need','landingRideRequests']]) {
      const rows = data.rides.filter(r => r.kind === kind && !r.room).map(ride => rideCard(ride));
      if (!rows.length && kind === 'need') rows.push(element('p','No open ride requests yet.','activity-empty'));
      byId(target)?.replaceChildren(...rows);
    }
    for (const [hosting, target] of [[true,'landingHostedRooms'],[false,'landingInvitations']]) {
      const rooms = data.rooms.filter(r => hosting ? r.host === actor() : (r.invited.includes(actor()) || canDiscover(r, actor())) && !(r.id === 'kitchen' && eligible(r, actor())));
      const nodes = rooms.map(room => {
        const node = roomCard(room, hosting);
        node.id = 'activity-room-' + room.id;
        node.tabIndex = -1;
        return node;
      });
      byId(target)?.replaceChildren(...nodes);
    }
  }

  function threadPanel(thread) {
    const node = card(thread.context + ' · Messages', thread.title);
    node.classList.add('activity-thread');
    node.append(action('Back to messages', () => { activeThread = null; replyDraft = ''; renderInbox(); }));
    thread.messages.forEach(m => node.append(element('p', who(m.by) + ' · ' + m.text)));
    const form = element('form');
    const input = element('textarea');
    input.setAttribute('aria-label','Your message');
    input.placeholder = 'Write a message…'; input.required = true; input.maxLength = 1000; input.value = replyDraft;
    input.addEventListener('input', () => { replyDraft = input.value; });
    const submit = element('button','Send message','activity-button');
    submit.type = 'submit';
    form.addEventListener('submit', e => { e.preventDefault(); send(thread, input.value); byId('landingInboxThreads').querySelector('textarea')?.focus(); });
    form.append(input,submit); node.append(form);
    return node;
  }
  function notification(item) {
    const node = card(item.context, item.title, item.detail);
    const room = data.rooms.find(r => r.id === item.link.room);
    if (room && (room.host === actor() || room.invited.includes(actor()) || canDiscover(room, actor()))) {
      const guest = item.link.guest;
      if (guest && room.requests[guest]) node.append(element('p', 'Guest request · ' + room.requests[guest]));
      if (guest && room.host === actor() && room.requests[guest] === 'pending') {
        const yes = action(spaceLeft(room) ? 'Accept' : 'At capacity', () => decide(room, guest, true));
        yes.disabled = spaceLeft(room) < 1;
        node.append(yes, action('Decline', () => decide(room, guest, false)));
      }
      node.append(action('View Afterz', () => openRoom(room)));
    } else if (item.link.thread) {
      const thread = data.threads.find(t => t.id === item.link.thread);
      if (thread && canRead(thread)) node.append(action('Open conversation', () => openInbox('msg',thread.context,thread.id)));
    }
    return node;
  }
  function renderInbox() {
    const threads = byId('landingInboxThreads');
    const notices = byId('landingInboxNotices');
    const thread = data.threads.find(t => t.id === activeThread && canRead(t));
    const inbox = byId('inbox');
    inbox.dataset.activityContext = inboxContext;
    inbox.classList.toggle('activity-reading', !!thread);
    const seed = data.threads.find(t => t.id === 'seed-gig-door');
    const seedRow = byId('landingSeedGig');
    seedRow.hidden = !canRead(seed) || !!thread || !!inboxContext;
    seedRow.querySelector('.m').textContent = seed.messages.at(-1).text;
    const visibleThreads = data.threads.filter(t => t.messages.length || t.room).filter(canRead)
      .filter(t => (!inboxContext || t.context === inboxContext) && (inboxContext || t.id !== seed.id));
    const visibleNotices = data.notices.filter(n => n.to === actor() && (!inboxContext || inboxContext === n.context));
    const clear = () => { activeThread = null; inboxContext = ''; replyDraft = ''; renderInbox(); };
    function heading(target, label) {
      const row = element('div',null,'activity-context');
      row.append(element('strong',inboxContext + ' ' + label),action('All Inbox',clear));
      target.append(row);
    }
    threads.replaceChildren();
    notices.replaceChildren();
    if (inboxContext) { heading(threads,'conversations'); heading(notices,'notifications'); }
    if (thread) threads.append(threadPanel(thread));
    else {
      visibleThreads.forEach(t => threads.append(action(t.title + ' · ' + (t.messages.at(-1)?.text || 'Party chat'), () => openInbox('msg',t.context,t.id))));
      const rooftopChat = inboxContext === 'Afterz' && !byId('azRoofRoom').hidden;
      if (inboxContext && !visibleThreads.length && !rooftopChat) threads.append(element('p','No conversations yet.','activity-empty'));
    }
    visibleNotices.forEach(item => notices.append(notification(item)));
    const rooftopNotice = inboxContext === 'Afterz' && (!byId('azRoofQueue').hidden || !byId('azRoofYourAsk').hidden);
    if (inboxContext && !visibleNotices.length && !rooftopNotice) notices.append(element('p','No new activity.','activity-empty'));
  }
  function render() { renderVIPs(); renderBoards(); renderFixtureCards(); renderInbox(); }

  function posted(kind, ctx, form) {
    if (kind === 'gigzPost') {
      const talent = form.querySelector('[data-seg="gtype"] .on')?.dataset.segVal === 'Looking for work';
      data.gigs.unshift({id:uid(), owner:actor(), title:value(form,'fc-title'), details:value(form,'fc-details'), talent});
      save(); return talent ? 'Your talent listing is in Talent for hire.' : 'Your gig is on the available gigs board.';
    }
    if (ctx.rideBoard && (kind === 'ride' || kind === 'offerRide')) {
      const room = data.rooms.find(r => r.id === ctx.afterzRoom);
      if (ctx.afterzRoom && (!room || !eligible(room, actor()))) return 'You no longer have access to this Afterz.';
      const from = value(form,'fc-from') || value(form,'fc-pickup');
      const to = value(form,'fc-to');
      const ride = {id:uid(), owner: actor(), kind:kind === 'ride' ? 'need' : 'offer', title:from + ' → ' + to,
        when:ctx.rideBoard === 'now' ? 'Now' : value(form,'fc-when'), seats:value(form,'fc-seats'), note:value(form,'fc-note'), room:room?.id || null};
      data.rides.unshift(ride);
      if (room) {
        const thread = getThread('party:' + room.id,'Afterz',room.title,[],room.id);
        send(thread, (ride.kind === 'offer' ? 'Offering a ride: ' : 'Requesting a ride: ') + ride.title + ' · ' + ride.when);
      } else save();
      return room ? 'Posted to this Afterz and its party chat.' : 'Your ride is on the ' + (kind === 'ride' ? 'rides needed' : 'rides offered') + ' board.';
    }
    if (kind === 'afterzStandalone' || kind === 'afterzEvent') {
      const event = form.elements['fc-event'];
      const room = {id:uid(), host:actor(), title:value(form,'fc-title'), area:value(form,'fc-area'), address:value(form,'fc-address'),
        when:ctx.hostTiming === 'now' ? 'Now' : value(form,'fc-date') + ' · ' + value(form,'fc-time'),
        event:event.value, eventTitle:event.selectedOptions?.[0]?.textContent.split(' — ')[0] || form.querySelector('.fc-prefill small')?.textContent.split(' · ')[0] || '',
        capacity:Number(value(form,'fc-cap')), atMax:form.querySelector('[data-seg="atmax"] .on').dataset.segVal,
        nudity:form.querySelector('[data-seg="nudityset"] .on').dataset.segVal, sexPositive:form.querySelector('[data-seg="sexpos"] .on').dataset.segVal,
        description:value(form,'fc-desc'), rules:value(form,'fc-notes'), photos:value(form,'fc-photos'), profiles:value(form,'fc-showsas'),
        alcohol:form.querySelector('[data-seg="Alcohol allowed?"] .on').dataset.segVal,
        substances:form.querySelector('[data-seg="Other substances allowed?"] .on').dataset.segVal,
        planned:[...new Set([
          ...[...form.querySelectorAll('[data-chips="planned"] .on')].map(chip => chip.dataset.chip),
          ...new FormData(form).getAll('fc-planned-own').slice(0,3).map(tag => tag.trim().slice(0,28)).filter(Boolean)
        ])].join(', '),
        bring:[...form.querySelectorAll('[data-chips="bring"] .on')].map(chip => chip.dataset.chip).concat(value(form,'fc-bring-own')).filter(Boolean).join(', '),
        vipInvites:[1,2].includes(Number(value(form,'fc-vip-invites'))) ? Number(value(form,'fc-vip-invites')) : 0,
        friendInvites:[1,2].includes(Number(value(form,'fc-friend-invites'))) ? Number(value(form,'fc-friend-invites')) : 0,
        discovery:[], inviteRequests:{}, invitesSent:{},
        cohost:value(form,'fc-cohost'),
        invited:[], requests:{}};
      data.rooms.unshift(room);
      const route = value(form,'fc-delivery');
      const directFriends = friendsOf(room.host);
      const skipInviteRequest = value(form,'fc-invite-gate') === 'friends-of-friends'
        ? new Set(directFriends.concat(directFriends.flatMap(friendsOf))) : new Set(directFriends);
      for (const member of members) {
        const nearby = route === 'nearby' && areaKey(member.area) === areaKey(room.area);
        const atEvent = route === 'event' && member.events.includes(room.event);
        if (member.id === room.host) continue;
        if ((data.vips[room.host] || []).includes(member.id) || ((nearby || atEvent) && skipInviteRequest.has(member.id))) {
          invite(room, member.id);
        } else if (nearby || atEvent) {
          room.discovery.push(member.id);
        }
      }
      save();
      return room.title + ' is in Host. ' + room.invited.length + ' demo invitations sent. Guest requests arrive in Inbox notifications.';
    }
  }

  document.querySelectorAll('[data-inquiry]').forEach(button => {
    button.addEventListener('click', () => talk(initialGigs.find(g => g.id === button.dataset.inquiry), 'Gigz'));
  });
  document.querySelectorAll('[data-activity-inbox]').forEach(button => {
    button.addEventListener('click', () => openInbox(button.dataset.activityInbox, button.dataset.context));
  });
  // Entering through the dock shows the entire Inbox, regardless of the last world's shortcut.
  byId('mailBtn').addEventListener('click', () => {
    inboxContext = ''; activeThread = null; replyDraft = ''; renderInbox();
  });
  const seedId = 'seed-gig-door';
  if (!data.threads.some(t => t.id === seedId)) {
    const seed = getThread(seedId, 'Gigz', 'Door shift at Sanctuary', ['user','talent'], null);
    seed.messages.push({by: 'talent', text: 'Your door shift at Sanctuary is confirmed. Arrive 8:30.'});
    notice('user', 'Gigz', seed.title, 'Your door shift was confirmed.', {thread: seed.id});
  }
  byId('landingSeedGig').addEventListener('click', () => openInbox('msg','Gigz',seedId));
  new MutationObserver(() => { inboxContext=''; activeThread=null; replyDraft=''; render(); })
    .observe(document.body,{attributes:true,attributeFilter:['data-pov']});
  if (byId('azRoofMine')) new MutationObserver(showInvitationState).observe(byId('azRoofMine'), {attributes:true, attributeFilter:['hidden']});
  // These projections back both the installed room and its contextual request drawer.
  function roomList() {
    restoreTextInvites();
    const person=actor();
    if(person==='visitor')return [];
    return data.rooms.filter(r => r.host===person || r.invited.includes(person) ||
      Object.hasOwn(r.requests,person) || canDiscover(r, person) || r.audience==='public' || ['sunrise','basement'].includes(r.id))
      .map(r => {
        const isHost=r.host===person;
        const status=r.closed?'closed':isHost?'hosting':r.requests[person] || (r.invited.includes(person)?'invited':canDiscover(r, person)?'invite required':'available');
        return {id:r.id,title:r.title,area:r.area,when:r.when,capacity:r.capacity,left:spaceLeft(r),host:r.host,isHost,status,
          address:eligible(r,person)?r.address||'':'', requests:isHost?{...r.requests}:{}, event:r.event||'',
          hasInvitePolicy:Array.isArray(r.discovery) || r.importedInvite === true, summary:r.description||'',visibility:r.visibility||'Accepted guests'};
      });
  }
  function createRoom(values) {
    const capacity=Number(values.capacity);
    if (actor()==='visitor' || !values.title?.trim() || !values.area?.trim() || !Number.isInteger(capacity) || capacity<1 || capacity>500) return null;
    const room={id:uid(),host:actor(),title:values.title.trim(),area:values.area.trim(),when:values.when||'Tonight',
      description:values.summary||'',address:values.address||'',capacity,event:values.event||'',visibility:values.visibility,
      audience:values.audience||'invite',atMax:'Waitlist',nudity:'Unspecified',sexPositive:'Unspecified',requests:{},invited:[]};
    data.rooms.unshift(room);
    for(const m of members){
      if(values.invited?.includes(m.id) || (data.vips[actor()]||[]).includes(m.id) ||
        (room.audience==='event' && m.events.includes(room.event)) ||
        (room.audience==='nearby' && areaKey(m.area)===areaKey(room.area))) invite(room,m.id);
    }
    save();return room.id;
  }
  function roomAction(id,command,guest) {
    const room=findRoom(id), person=actor();
    if (!room || room.closed || !roomList().some(r=>r.id===id)) return false;
    const status=room.requests[person], hosting=room.host===person;
    if(command==='chat'){if(!eligible(room,person))return false;roomChat(room);return true;}
    if(command==='request'){
      if(hosting || ![undefined,'withdrawn'].includes(status))return false;
      if(!room.invited.includes(person)){
        if(room.audience!=='public' && !['sunrise','basement'].includes(id))return false;
        room.invited.push(person);
      }
      room.requests[person]=spaceLeft(room)?'pending':'waitlisted';
      notice(room.host,'Afterz',room.title,who(person)+' requested a spot.',{room:id,guest:person});
    }else if(['withdraw','leave'].includes(command)){
      if(!['accepted','pending','waitlisted'].includes(status))return false;
      room.requests[person]='withdrawn'; data.rides=data.rides.filter(r=>r.room!==id || r.owner!==person);
      notice(room.host,'Afterz',room.title,who(person)+' withdrew.',{room:id});
    }else{
      if(!hosting)return false;
      if(command==='accept'||command==='decline')return decide(room,guest,command==='accept');
      if(command==='close'){room.closed=true;Object.keys(room.requests).forEach(key=>room.requests[key]='closed');}
      else if(command==='revoke' && room.requests[guest]==='accepted'){
        room.requests[guest]='revoked'; data.rides=data.rides.filter(r=>r.room!==id || r.owner!==guest);
        notice(guest,'Afterz',room.title,'Your access was withdrawn.',{room:id});
      }else if(command==='invite' && members.some(m=>m.id===guest)){invite(room,guest);}
      else return false;
    }
    save();return true;
  }
  function inboxRows(){
    return {threads:data.threads.filter(canRead).map(t=>({id:t.id,title:t.title,context:t.context,preview:t.messages.at(-1)?.text||'Party chat'})),
      notices:data.notices.filter(n=>n.to===actor()).map(n=>({id:n.id,title:n.title,context:n.context,detail:n.detail}))};
  }
  function openInboxRow(id,isNotice){
    if(isNotice){
      const item=data.notices.find(n=>n.to===actor() && n.id===id);
      if(!item)return false;
      openInbox('notif',item.context);return true;
    }
    const t=data.threads.find(t=>t.id===id && canRead(t));
    if(!t)return false;
    openInbox('msg',t.context,t.id);return true;
  }
  window.DemoLandingActivity = {vipList,setVIPs,inboxRows,openInboxRow,roomList,createRoom,roomAction,claimTextInvite,textInviteAction,openRoomById:id=>{ const room=findRoom(id); if(room)openRoom(room); },posted, requestFixture, remindSunrise, kitchenRide, leaveKitchen,
    kitchenChat: () => roomChat(findRoom('kitchen')),
    kitchenAddress: () => eligible(findRoom('kitchen'), actor()) ? findRoom('kitchen').address : ''
  };
  render();
  document.addEventListener('DOMContentLoaded',render,{once:true});
})();
