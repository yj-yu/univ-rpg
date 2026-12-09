const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const source = fs.readFileSync(path.join(__dirname, '../passport.js'), 'utf8');
const KEY = 'univ.passport.v1';
function setup(raw) {
  let value = raw, writes = 0, denied = false, handler;
  const storage = {
    getItem(key) { assert.equal(key, KEY); if (denied) throw Error('denied'); return value; },
    setItem(key, next) { assert.equal(key, KEY); if (denied) throw Error('denied'); value = next; writes++; }
  };
  const window = { addEventListener(type, fn) { assert.equal(type, 'storage'); handler = fn; } };
  const location = { href: 'https://example.com/hub/' };
  vm.runInNewContext(source, { window, localStorage: storage, location, URL });
  return { p: window.Passport, location, raw: () => value, writes: () => writes,
    replace: next => { value = next; }, deny: () => { denied = true; },
    event: (key, area = storage) => handler({ key, storageArea: area }) };
}
const good = { id: 'legacy-id', name: 'Traveler', color: '#abc123', since: 100, at: 'kaist',
  stamps: { kaist: { first: 100, last: 200, n: 3 } }, xp: { kaist: 150 }, extra: 'preserve' };
const legacy = setup(JSON.stringify(good));
let p = legacy.p.get();
assert.equal(p.id, good.id); assert.equal(p.name, good.name); assert.equal(p.color, good.color);
assert.equal(p.since, 100); assert.equal(p.at, 'kaist'); assert.equal(p.extra, 'preserve');
assert.equal(p.stamps.kaist.n, 3); assert.equal(p.total, 150); assert.equal(p.level, 2);
assert.equal(legacy.writes(), 0);
let observed; legacy.p.onChange(next => { observed = next; });
p = legacy.p.xp('kaist', 200); assert.equal(p.total, 200); assert.equal(p.level, 3); assert.equal(observed.total, 200);
assert.equal(legacy.p.xp('kaist', 100).total, 200);
p = legacy.p.stamp('kaist'); assert.equal(p.stamps.kaist.first, 100); assert.equal(p.stamps.kaist.n, 4);
legacy.p.travel('snu', 'https://example.com/snu/?keep=1');
assert.equal(new URL(legacy.location.href).searchParams.get('from'), 'kaist');
assert.equal(new URL(legacy.location.href).searchParams.get('keep'), '1');
assert.equal(legacy.p.count(), 2); assert.equal(legacy.p.get().at, 'snu');
const brokenRaw = '{"id":{},"name":"<x>\\u0000","color":{},"since":-3,"at":{},"stamps":{"kaist":true,"snu":null,"uw":{"first":100,"n":null,"last":20},"mmu":{"last":220,"n":2},"pnu":{"n":9},"constructor":{"first":100}},"xp":{"kaist":"Infinity","snu":-10,"uw":"150","mmu":true,"pnu":null,"constructor":10}}';
const broken = setup(brokenRaw); p = broken.p.get();
assert.equal(typeof p.id, 'string'); assert.equal(p.name, 'x'); assert.match(p.color, /^#[0-9a-f]{6}$/i);
assert.ok(p.since > 0); assert.equal(p.at, undefined); assert.equal(p.total, 150);
assert.equal(broken.p.count(), 2); assert.equal(p.stamps.uw.n, 1); assert.equal(p.stamps.uw.last, 100);
assert.equal(p.stamps.mmu.first, 220); assert.equal(p.stamps.mmu.n, 2);
assert.equal(p.stamps.kaist, undefined); assert.equal(p.stamps.pnu, undefined);
assert.equal(broken.raw(), brokenRaw); assert.equal(broken.writes(), 0);
p = broken.p.stamp('kaist'); assert.equal(p.stamps.kaist.n, 1); assert.equal(p.stamps.uw.first, 100);
assert.equal(p.total, 150); assert.equal(broken.p.count(), 3);
const writes = broken.writes();
for (const id of ['constructor', '__proto__', [], ['kaist'], null]) { broken.p.stamp(id); broken.p.xp(id, 10); }
for (const n of [Infinity, NaN, -1, null, true, '', [], {}]) broken.p.xp('kaist', n);
assert.equal(broken.writes(), writes); assert.equal(Object.prototype.n, undefined);
for (const raw of ['[]', 'null', 'false', '{', '{"stamps":[],"xp":[]}']) {
  const bad = setup(raw); assert.equal(bad.p.count(), 0); assert.equal(bad.writes(), 0);
  bad.p.stamp('kaist'); assert.equal(bad.p.count(), 1); assert.equal(bad.p.get().stamps.kaist.n, 1);
}
const huge = setup(JSON.stringify({ xp: { kaist: Number.MAX_SAFE_INTEGER, snu: Number.MAX_SAFE_INTEGER }, stamps: { kaist: { first: 1, n: Number.MAX_SAFE_INTEGER } } }));
assert.equal(huge.p.get().total, Number.MAX_SAFE_INTEGER);
assert.equal(huge.p.stamp('kaist').stamps.kaist.n, Number.MAX_SAFE_INTEGER);
let events = 0; legacy.p.onChange(next => { events++; observed = next; });
legacy.replace(null); legacy.event(null, {}); assert.equal(events, 0);
legacy.event('unrelated'); assert.equal(events, 0);
legacy.event(null); assert.equal(events, 1); assert.equal(Object.keys(observed.stamps).length, 0);
legacy.replace(JSON.stringify(good)); legacy.event(KEY); assert.equal(events, 2); assert.equal(observed.stamps.kaist.n, 3);
legacy.deny(); assert.equal(legacy.p.count(), 0); assert.equal(legacy.p.stamp('snu').stamps.snu.n, 1);
console.log('PASS passport: corrupt records, preserved identity and valid stamps, bounded XP, travel, storage clear and blocked storage');
