import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { Script, createContext } from 'node:vm';

const root = new URL('../', import.meta.url);
const source = name => readFile(new URL(name, root), 'utf8');

async function workerHarness() {
  const listeners = new Map(), stores = new Map();
  let online = true;
  const cache = name => {
    if (!stores.has(name)) stores.set(name, new Map());
    const entries = stores.get(name);
    return {
      async match(key) { return entries.get(String(key))?.clone(); },
      async put(key, response) { entries.set(String(key), response.clone()); },
      async addAll(requests) {
        for (const request of requests) {
          const response = await fetchFile(request);
          assert.equal(response.ok, true, request.url);
          entries.set(request.url, response);
        }
      },
    };
  };
  async function fetchFile(request) {
    if (!online) throw Error('Offline');
    const url = new URL(request.url), path = url.pathname.replace(/^\/zaylist-2\//, '');
    try {
      return new Response(await readFile(new URL(path.endsWith('/') ? path + 'index.html' : path, root)));
    } catch { return new Response('Missing', { status: 404 }); }
  }
  const context = createContext({
    URL, Request, Response, fetch: fetchFile,
    caches: { open: async name => cache(name), keys: async () => [...stores.keys()], delete: async name => stores.delete(name) },
    self: {
      location: { href: 'https://example.test/zaylist-2/b/demo-worker.js' },
      addEventListener: (name, fn) => listeners.set(name, fn),
      clients: { claim: async () => {} }, skipWaiting() {},
    },
  });
  new Script(await source('b/demo-worker.js')).runInContext(context);
  let installation;
  listeners.get('install')({ waitUntil(promise) { installation = promise; } });
  await installation;
  const [edition] = stores.keys();
  return {
    context, stores, edition, offline() { online = false; },
    async request(path, method = 'GET', mode = 'cors') {
      let response;
      const pending = [];
      listeners.get('fetch')({
        request: { url: new URL(path, 'https://example.test/zaylist-2/b/').href, method, mode },
        respondWith(promise) { response = promise; }, waitUntil(promise) { pending.push(promise); },
      });
      const result = await response;
      await Promise.all(pending);
      return result;
    },
    async activate() {
      let result;
      listeners.get('activate')({ waitUntil(promise) { result = promise; } });
      await result;
    },
  };
}

test('offline install covers every current shell script, stylesheet and local font', async () => {
  const worker = await workerHarness();
  const cached = worker.stores.get(worker.edition);
  const html = await source('b/index.html');
  const refs = [...html.matchAll(/<(?:script|link)\b[^>]*?(?:src|href)="([^"?]+)(?:\?[^\"]*)?"/g)]
    .map(match => match[1]).filter(path => path.startsWith('./'));
  for (const ref of refs) {
    const url = new URL(ref, 'https://example.test/zaylist-2/b/');
    assert.ok(cached.has(url.href), 'Not precached: ' + ref);
    if (ref.endsWith('.css')) {
      for (const match of (await source('b/' + ref)).matchAll(/url\("([^\"]+\.woff2)"\)/g))
        assert.ok(cached.has(new URL(match[1], url).href), 'Not precached: ' + match[1]);
    }
  }
  worker.offline();
  assert.match(await (await worker.request('./?flow=G07&event=locker', 'GET', 'navigate')).text(), /Zaylist · Demo B/);
  assert.match(await (await worker.request('./index.html?flow=G02', 'GET', 'navigate')).text(), /Zaylist · Demo B/);
  assert.match(await (await worker.request('./mobility-ops.js?v=old')).text(), /p\.rail/);
  assert.match(await (await worker.request('./map-engine/v1.0.40-80a3886/scene.html')).text(), /mountPlatformMap/);
});

test('online navigation replaces a stale offline shell and keeps the new edition offline', async () => {
  const worker = await workerHarness();
  const shell = 'https://example.test/zaylist-2/b/';
  const cache = worker.stores.get(worker.edition);
  cache.set(shell, new Response('<html>old edition without cloth script</html>'));
  const current = await worker.request('./?flow=G07', 'GET', 'navigate');
  assert.match(await current.text(), /(?:cloth-works(?:-blank)?|flyer-webgl|flyer-scroll)\.js/);
  assert.match(await cache.get(shell).clone().text(), /(?:cloth-works(?:-blank)?|flyer-webgl|flyer-scroll)\.js/);
  worker.offline();
  assert.match(await (await worker.request('./index.html', 'GET', 'navigate')).text(), /(?:cloth-works(?:-blank)?|flyer-webgl|flyer-scroll)\.js/);
});

test('offline cache retains opened artwork and never handles API, external, or write requests', async () => {
  const worker = await workerHarness();
  assert.equal((await worker.request('./directory-logos/eagleportland-white.svg?v=1')).ok, true);
  worker.offline();
  assert.equal((await worker.request('./directory-logos/eagleportland-white.svg?v=2')).ok, true);
  assert.equal(await worker.request('/api/member/profile'), undefined);
  assert.equal(await worker.request('https://external.test/photo.jpg'), undefined);
  assert.equal(await worker.request('./drawer-flows.js', 'POST'), undefined);
  assert.equal((await worker.request('./directory-logos/not-present.svg')).type, 'error');
  worker.stores.set('zaylist-demo-b-old', new Map());
  worker.stores.set('another-app', new Map());
  await worker.activate();
  assert.equal(worker.stores.has('zaylist-demo-b-old'), false);
  assert.equal(worker.stores.has(worker.edition), true);
  assert.equal(worker.stores.has('another-app'), true);
});

class Page {
  listeners = new Map();
  isConnected = true;
  addEventListener(name, fn) {
    if (!this.listeners.has(name)) this.listeners.set(name, []);
    this.listeners.get(name).push(fn);
  }
  closest() { return null; }
  setAttribute(name, value) { this[name] = value; }
}
async function searchHarness(q, fixtures = {}) {
  const routes = new Map(), opened = [], data = {
    memberEvents: { people: { hidden: { private: true }, blocked: { blocked: ['user'] } } },
  };
  let searchClosed = false;
  const dom = { closest() { return null; }, replaceChildren(page) { this.page = page; page.parentNode = this; } };
  const window = { DemoFlows: {
    register: (id, route) => routes.set(id, route), role: () => 'user', user: () => 'user',
    open: (...args) => opened.push(args),
  } };
  const context = createContext({
    window, document: { createElement: () => new Page(), getElementById: () => ({ click() { searchClosed = true; } }) },
    fetch: async path => ({ ok: true, json: async () => fixtures[path] ?? (path.includes('needz') ? { resources: [] } : []) }),
    setTimeout, clearTimeout, URL,
  });
  new Script(await source('b/mobility-ops.js')).runInContext(context);
  const ctx = { root: dom, params: { rail: true, q }, data, role: 'user', user: 'user', refresh() {} };
  const render = () => routes.get('G30').render(ctx);
  render();
  await new Promise(resolve => setImmediate(resolve));
  render();
  return { dom, opened, ctx, render, get searchClosed() { return searchClosed; } };
}

test('visible search ranks name matches before descriptions and excludes nonpublic records', async () => {
  const search = await searchHarness('Locker Room', {
    '../data/events.json': [
      { id: 1, title: 'Description match', description: 'A locker room', is_public: true, status: 'LIVE' },
      { id: 2, title: 'Private Locker Room', is_public: true, is_private: true, status: 'LIVE' },
      { id: 3, title: 'House Locker Room', is_public: true, is_house_party: true, status: 'LIVE' },
    ],
    '../data/businesses.json': [{ id: 4, name: 'Locker Room shop', active: true }],
  });
  const html = search.dom.page.innerHTML;
  assert.ok(html.indexOf('The Locker Room') < html.indexOf('Description match'));
  assert.match(html, /Locker Room shop/);
  assert.doesNotMatch(html, /Private Locker Room|House Locker Room/);
  const action = /data-mo-action="(\d+)"><span><span class="st">The Locker Room/.exec(html)[1];
  search.dom.page.listeners.get('click')[0]({ target: { closest: () => ({ dataset: { moAction: action } }) } });
  assert.equal(search.searchClosed, true);
  assert.equal(search.opened[0][0], 'G30');
  assert.equal(search.opened[0][1].record, 'demo-locker');
});

test('search renders unmatched input as text, keeps private people hidden, and offers full results', async () => {
  const search = await searchHarness('<img src=x onerror=alert(1)>');
  assert.doesNotMatch(search.dom.page.innerHTML, /<img/);
  assert.match(search.dom.page.innerHTML, /&lt;img/);
  search.ctx.params.q = 'hidden'; search.render();
  assert.doesNotMatch(search.dom.page.innerHTML, /Member profile/);
  search.ctx.params.q = 'blocked'; search.render();
  assert.doesNotMatch(search.dom.page.innerHTML, /Member profile/);
  const many = await searchHarness('place', {
    '../data/businesses.json': Array.from({ length: 45 }, (_, id) => ({ id, active: true, name: 'Place ' + id })),
  });
  assert.match(many.dom.page.innerHTML, /See all 45 matches/);
});

async function draftHarness() {
  const region = new Page(), discard = new Page(), storage = new Map(), observers = [];
  const form = {
    elements: [], isConnected: true, closest: () => form,
    dispatchEvent(event) { this.restored = event.type === 'change'; },
  };
  region.querySelectorAll = () => [form];
  const control = {
    name: 'kind', localName: 'input', type: 'text', value: 'Forming',
    closest(selector) { return selector === 'form' ? form : selector === '.cm-choice' ? this.choice : null; },
    focus() {},
    choice: { __xcSet(value) { control.value = value; this.visibleChoice = value; } },
  };
  form.elements = [control];
  const api = { current: 'G21', params: {}, user: () => 'member', open() {} };
  const document = {
    querySelector(selector) { return selector === '.flow-scroll' ? region : selector === '[data-flow-discard]' ? discard : { after() {} }; },
    getElementById: () => ({ textContent: 'Housing' }), createElement: () => new Page(),
  };
  const context = createContext({
    window: { DemoFlows: api, addEventListener() {} }, document, navigator: { onLine: false }, Event,
    localStorage: { getItem: key => storage.get(key) ?? null, setItem: (key, value) => storage.set(key, value) },
    MutationObserver: class { constructor(callback) { observers.push(callback); } observe() {} },
    queueMicrotask,
  });
  new Script(await source('b/offline-drafts.js')).runInContext(context);
  const emit = (name, target) => region.listeners.get(name).forEach(fn => fn({ target }));
  const saved = () => JSON.parse(storage.get('demo-b.offline-draft.member') || '{}');
  return { api, form, control, storage, observers, saved, emit,
    capture() { emit('change', control); },
    resume() {
      const nodes = [], root = { append: node => nodes.push(node) };
      api.offlineDrafts(root);
      nodes.find(node => node.onclick).onclick();
    },
  };
}

test('offline drafts survive a rejected submit and clear after a successful form replacement', async () => {
  const draft = await draftHarness();
  draft.capture();
  assert.equal(Object.keys(draft.saved()).length, 1);
  draft.emit('submit', draft.form);
  await new Promise(resolve => queueMicrotask(resolve));
  assert.equal(Object.keys(draft.saved()).length, 1, 'Rejected form must keep its draft');
  draft.emit('submit', draft.form);
  draft.form.isConnected = false;
  await new Promise(resolve => queueMicrotask(resolve));
  assert.equal(Object.keys(draft.saved()).length, 0, 'Successful replacement clears the submitted draft');
});

test('offline resume restores the visible choice and marks the restored form as edited', async () => {
  const draft = await draftHarness();
  draft.capture();
  draft.control.value = 'Offering';
  draft.resume();
  assert.equal(draft.control.value, 'Forming');
  assert.equal(draft.control.choice.visibleChoice, 'Forming');
  assert.equal(draft.form.restored, true);
});

test('an identity switch during submit does not remove the other identity’s offline draft', async () => {
  const draft = await draftHarness();
  draft.capture();
  draft.emit('submit', draft.form);
  draft.form.isConnected = false;
  draft.api.user = () => 'another-member';
  await new Promise(resolve => queueMicrotask(resolve));
  assert.equal(Object.keys(draft.saved()).length, 1);
});

test('catalogue search includes destinations and board records without resurrecting hidden local listings', async () => {
  const search = await searchHarness('river', {
    '../data/destinations.json': { featured: [{ id: 'river', name: 'River beach', region: 'Portland' }], directory: [{ id: 'river', name: 'River beach' }] },
    '../data/gigs.json': [{ id: 1, title: 'River guide', status: 'LIVE' }],
    '../data/housing.json': [{ id: 1, headline: 'River house', status: 'ACTIVE' }, { id: 2, headline: 'Hidden river house', status: 'ACTIVE', hidden: 1 }],
    '../data/mizzed.json': [{ id: 1, body: 'River hello' }, { id: 2, body: 'Expired river hello', expired: true }],
  });
  assert.equal((search.dom.page.innerHTML.match(/class="st">River beach/g) || []).length, 1);
  assert.match(search.dom.page.innerHTML, /River guide|River house|River hello/);
  assert.doesNotMatch(search.dom.page.innerHTML, /Hidden river house|Expired river hello/);
  search.ctx.data.community = { posts: [{ id: 'housing-1', flow: 'G21', title: 'River house', status: 'Closed' }] };
  search.render();
  assert.doesNotMatch(search.dom.page.innerHTML, /River house/);
});
