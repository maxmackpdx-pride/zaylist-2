/* Public Outzide outings shared with Eventz in the current Demo B tab. */
(() => {
  'use strict';

  const storageKey = 'zaylist.demo-b.outings.v1';
  let records = [];
  try {
    const saved = JSON.parse(sessionStorage.getItem(storageKey));
    if (Array.isArray(saved)) records = saved;
  } catch { /* A tab without storage still supports the demo in memory. */ }

  function publicRecord(record) {
    if (!record || record.visibility !== 'public') return null;
    const {id, title, spot, spotName, date, time, description, difficulty, nudity, meeting, capacity, visibility} = record;
    return {status: record.status === 'Cancelled' ? 'Cancelled' : 'Scheduled', id, title, spot, spotName, date, time, description, difficulty, nudity, meeting, capacity, visibility};
  }

  function calendarDate(clock) {
    const month = String(clock.getMonth() + 1).padStart(2, '0');
    const day = String(clock.getDate()).padStart(2, '0');
    return clock.getFullYear() + '-' + month + '-' + day;
  }

  function minimumDate() {
    return calendarDate(new Date(window.demoCalendarNow()));
  }

  function validOuting(form) {
    const {elements} = form;
    for (const [name, message] of [['fc-title', 'Name the outing.'], ['fc-meet', 'Enter a private meeting point.'], ['fc-public-area', 'Enter a general meeting area.']]) {
      const input = elements[name];
      input.setCustomValidity(input.value.trim() ? '' : message);
    }
    const date = elements['fc-date'];
    const time = elements['fc-time'];
    const now = new Date(window.demoCalendarNow());
    date.min = calendarDate(now);
    time.setCustomValidity('');
    if (date.value === date.min && time.value && new Date(date.value + 'T' + time.value) < now) {
      time.setCustomValidity('Choose a start time that is still ahead on the Demo B calendar.');
    }
    return form.reportValidity();
  }

  function mine(item){
    return item.host===(window.DemoFlows?.user?.() || document.body.dataset.pov || 'user');
  }
  function persist(){
    try {sessionStorage.setItem(storageKey, JSON.stringify(records))} catch {}
  }
  function save(form, spot, privateId) {
    if (!validOuting(form) || !Object.hasOwn(window.SPOTS || {}, spot)) return null;
    const fields = new FormData(form);
    const read = name => String(fields.get(name) || '').trim();
    const visibility = read('fc-visibility');
    if (!['private', 'public'].includes(visibility)) return null;
    const record = {
      id: 'outing-' + crypto.randomUUID(),
      visibility,
      spot,
      spotName: window.SPOTS[spot].name,
      title: read('fc-title'),
      date: read('fc-date'),
      time: read('fc-time'),
      difficulty: form.querySelector('[data-seg="difficulty"] .on')?.dataset.segVal || 'Easy',
      nudity: read('fc-nudity'),
      meeting: read('fc-public-area') || window.SPOTS[spot].name,
      description: read('fc-plan'),
      capacity: Number(read('fc-cap')),
      host: window.DemoFlows?.user?.() || document.body.dataset.pov || 'user',
      privateMeeting: read('fc-meet')
    };
    if(privateId){
      const index=records.findIndex(o=>o.id===privateId&&o.visibility==='private'&&mine(o));
      if(index===-1)return null;
      record.guests=records[index].guests;
      records.splice(index,1);
    }
    records.unshift(record);
    persist();
    document.dispatchEvent(new Event('demo:outings-changed'));
    return visibility === 'public'
      ? 'Your outing is public in Outzide, on the Eventz schedule, and on the Flyer Wall.'
      : 'Private plan saved in this tab. Use Share invite in Trip planner to message friends.';
  }

  function canCancel(id) {
    const actor = window.DemoFlows?.user?.() || document.body.dataset.pov || 'user';
    const record = records.find(item => item.id === id);
    return !!record && record.host === actor && record.status !== 'Cancelled';
  }

  function cancel(id) {
    if (!canCancel(id)) return false;
    records.find(item => item.id === id).status = 'Cancelled';
    persist();
    document.dispatchEvent(new Event('demo:outings-changed'));
    return true;
  }
  window.DemoOutings = Object.freeze({
    privatePlans:()=>records.filter(o=>o.visibility==='private'&&mine(o)).map(o=>({...o,guests:(o.guests||[]).map(g=>({...g}))})),
    hostedPlans:()=>records.filter(o=>o.visibility==='public'&&o.status!=='Cancelled'&&mine(o)&&o.guests?.length)
      .map(o=>({...publicRecord(o),guests:o.guests.map(g=>({...g}))})),
    saveGuests(id,guests){
      const item=records.find(o=>o.id===id&&mine(o));
      if(item){item.guests=guests;persist()}
    },
    canCancel,
    cancel,
    all: () => records.map(publicRecord).filter(Boolean),
    get: id => publicRecord(records.find(record => record?.id === id)),
    minimumDate,
    save
  });
  document.dispatchEvent(new Event('demo:outings-changed'));
})();
