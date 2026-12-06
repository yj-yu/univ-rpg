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
