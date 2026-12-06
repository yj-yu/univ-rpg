const assert = require("node:assert/strict");
const P = require("../player-photos.js");
const official = "https://univ-world.youngjae4yu.workers.dev";
for (const id of [1, 123, Number.MAX_SAFE_INTEGER]) {
  assert.equal(P.photoId(id), String(id));
  assert.equal(P.photoId(String(id)), String(id));
}
for (const bad of [null, undefined, false, 0, -1, 1.5, Infinity, NaN, Number.MAX_SAFE_INTEGER + 1, "0", "01", "1/2", "../2", "1?x", "1.5", " 1", "1e2", "9007199254740992", "__proto__", {}, []]) assert.equal(P.photoId(bad), null);
const first = P.freshPhotos([{ id: 7, caption: "a" }, { id: "7" }, { id: "6" }, { id: "../5" }, null], []);
assert.deepEqual(first, [{ id: "7", caption: "a" }, { id: "6" }]);
assert.deepEqual(P.freshPhotos([{ id: 6 }, { id: 5 }], first), [{ id: "5" }]);
for (const raw of [null, "null", "[]", "1", '"token"', "{broken", '{"7":null,"8":[],"9":{}}']) assert.deepEqual(Object.keys(P.ownedPhotos(raw)), []);
assert.deepEqual({...P.ownedPhotos('{"7":"one","8":"two","9":false,"__proto__":"bad","01":"bad"}')}, {"7":"one","8":"two"});
for (const src of [null, official, official + "/", "wss://univ-world.youngjae4yu.workers.dev/ws", official + "/ws/"]) assert.equal(P.canManage(P.serverBase(src)), true);
for (const src of ["https://example.invalid", "https://univ-world.youngjae4yu.workers.dev.example.invalid", "https://example.invalid@univ-world.youngjae4yu.workers.dev", "http://univ-world.youngjae4yu.workers.dev", official + "/other", official + "?x=1"]) assert.equal(P.canManage(P.serverBase(src)), false);
console.log("PASS player photos: numeric IDs, deduplication, invalid paths, damaged ownership records and official-server boundary");

const campus={id:"snu",ko:{short:"서울대"},en:{short:"SNU"},url:"https://yj-yu.github.io/gwanak-rpg/"};
const worlds=P.photoGames([campus,null,{id:"bad"},{id:"army-rpg",ko:{short:"Fake"},url:"https://example.invalid"}]);
assert.equal(Object.getPrototypeOf(worlds),null);
assert.equal(worlds.snu,campus);
assert.equal(worlds["army-rpg"].ko.short,"군대 RPG");
assert.equal(worlds["army-rpg"].url,"https://yj-yu.github.io/army-rpg/");
assert.equal(worlds["wild-rpg"].en.short,"WILD RPG");
assert.equal(worlds["wild-rpg"].url,"https://yj-yu.github.io/wild-rpg/");
assert.equal(Object.keys(P.photoGames()).length,2);
assert.equal(worlds.bad,undefined);
console.log("PASS gallery world registry: existing campuses, ARMY/WILD, missing campus document and fixed links");

(async () => {
  const url = "https://example.invalid/photos?limit=8";
  let signal;
  assert.deepEqual(await P.fetchPhotoList(url, async (u, o) => {
    assert.equal(u, url); signal = o.signal;
    return { ok: true, json: async () => ({ photos: [], more: false }) };
  }, 5), { photos: [], more: false });
  await new Promise(r => setTimeout(r, 15));
  assert.equal(signal.aborted, false);
  await assert.rejects(P.fetchPhotoList(url, async () => ({ ok: false, status: 503 }), 5), /photos 503/);
  await assert.rejects(P.fetchPhotoList(url, async () => ({ ok: true, json: async () => { throw Error("bad json"); } }), 5), /bad json/);
  const stalled = (_u, { signal }) => new Promise((_, reject) => signal.addEventListener("abort", () => reject(Error("aborted")), { once: true }));
  await assert.rejects(P.fetchPhotoList(url, stalled, 5), /aborted/);
  await assert.rejects(P.fetchPhotoList(url, async (u, o) => ({ ok: true, json: () => stalled(u, o) }), 5), /aborted/);
  console.log("PASS photo list request timeout, recovery and timer cleanup");
})().catch(e => { console.error(e); process.exitCode = 1; });

// Actual developer QA thumbnails are kept separate from player uploads.
{
 const fs=require("node:fs"),path=require("node:path"),crypto=require("node:crypto");
 const root=path.resolve(__dirname,".."),html=fs.readFileSync(path.join(root,"index.html"),"utf8");
 assert(html.indexOf('id="development-scenes"')<html.indexOf('id="worlds"'));
 for(const [file,sha,run] of [["army-futsal-20261206.webp","e52193e249da9085c65fd048ba38b4da089b5065","47615738277"],["wild-market-20261206.webp","e6bd41106b2f4d9329a5e0fafaee088f999859bb","47620953385"]]){
  const data=fs.readFileSync(path.join(root,"screenshots",file));
  assert.equal(crypto.createHash("sha1").update("blob "+data.length+"\\0".replace("\\0","\0")).update(data).digest("hex"),sha);
  assert(html.includes('screenshots/'+file)&&html.includes('/actions/runs/'+run));
 }
}
