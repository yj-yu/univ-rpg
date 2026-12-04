"use strict";
const assert = require("node:assert/strict"), G = require("../town.js");
const go = (state, action) => { const result = G.applyAction(state, action); assert.equal(result.ok, true, JSON.stringify(action)); return result.state; };

let state = G.createState();
assert.equal(G.quest(state), "build");
assert.equal(state.supplies, 24);
assert.deepEqual(G.income(state), {supplies: 3, warmth: 0});
assert.deepEqual(G.validateState(JSON.parse(JSON.stringify(state))), state);
const initial = JSON.stringify(state);
state = go(state, {type: "build", kind: "bookshop", index: 0});
assert.equal(state.supplies, 16);
assert.equal(G.quest(state), "day");
assert.equal(JSON.stringify(G.createState()), initial, "actions must not modify default state");
assert.deepEqual(G.income(state), {supplies: 6, warmth: 2});
for (const action of [{type: "build", kind: "cafe", index: 0}, {type: "build", kind: "garden", index: 5}, {type: "build", kind: "garden", index: 10}]) {
  const before = JSON.stringify(state), failure = G.applyAction(state, action);
  assert.equal(failure.error, "occupied"); assert.equal(JSON.stringify(state), before);
}
for (const index of [-1, 16, 0.5, NaN, "0"]) assert.equal(G.applyAction(state, {type: "build", kind: "garden", index}).ok, false);
for (const kind of ["__proto__", "toString", "castle", null]) assert.equal(G.applyAction(state, {type: "build", kind, index: 1}).ok, false);
assert.equal(G.applyAction(state, {type: "memory", choice: "rain"}).ok, false, "memory must wait for a visitor");
state = go(state, {type: "day"});
assert.equal(state.day, 2); assert.equal(state.supplies, 22); assert.equal(state.warmth, 2); assert.equal(G.quest(state), "memory");
state = go(state, {type: "memory", choice: "rain"});
assert.equal(state.warmth, 7); assert.equal(G.memories(state), 1); assert.equal(G.quest(state), "gather");
assert.equal(G.applyAction(state, {type: "memory", choice: "reading"}).ok, false, "memory reward only once");
state = go(state, {type: "build", kind: "garden", index: 15});
assert.equal(G.quest(state), "tomorrow");
assert.equal(G.applyAction(state, {type: "celebrate", choice: "postcards"}).ok, false, "reunion cannot skip its day");
state = go(state, {type: "day"});
assert.equal(G.quest(state), "celebrate");
const beforeFinish = state.warmth;
state = go(state, {type: "celebrate", choice: "postcards"});
assert.equal(G.quest(state), "complete"); assert.equal(G.memories(state), 3); assert.equal(state.warmth, beforeFinish + 8);
assert.equal(G.applyAction(state, {type: "celebrate", choice: "bookswap"}).ok, false, "completion reward only once");
state = go(state, {type: "note", value: " 저녁마다 골목에 빵 냄새가 났다. "});
state = go(state, {type: "name", value: "  느린빛 마을  "});
assert.equal(state.name, "느린빛 마을");
const restored = G.validateState(JSON.parse(JSON.stringify(state)));
assert.deepEqual(restored, state); assert.equal(G.quest(restored), "complete"); assert.equal(G.memories(restored), 3);
restored.tiles[0] = "empty"; assert.equal(state.tiles[0], "bookshop", "load must return an independent tile array");
assert.equal(G.applyAction({...G.createState(), supplies: 0}, {type: "build", kind: "garden", index: 0}).error, "supplies");
assert.equal(go({...G.createState(), supplies: 0}, {type: "day"}).supplies, 3, "an empty town can always recover supplies");
for (const invalid of [null, [], {version: 2}, {...state, version: 2}, {...state, day: Infinity}, {...state, supplies: -1}, {...state, warmth: "5"}, {...state, tiles: ["bookshop"]}, {...state, memoryDay: state.day + 1}, {...state, memoryChoice: null}, {...state, celebration: "fake"}]) assert.equal(G.validateState(invalid), null);
const sparse = G.createState(); delete sparse.tiles[1]; assert.equal(G.validateState(sparse), null, "every tile must be present");
const poisoned = G.validateState({...state, name: "<b>마을</b>\u0000", note: "🌳".repeat(200), extra: {script: true}});
assert.equal(poisoned.name.includes("<"), false); assert.equal(poisoned.name.includes("\u0000"), false); assert.equal([...poisoned.note].length, 160); assert.equal(Object.hasOwn(poisoned, "extra"), false);
assert.equal(G.applyAction({...G.createState(), day: G.MAX_DAY}, {type: "day"}).error, "limit");
const capped = go({...G.createState(), supplies: 999999, warmth: 999999}, {type: "day"}); assert.equal(capped.supplies, 999999);
// Both story branches and both gathering places can finish without spending real time or running out of supplies.
for (const memory of ["rain", "reading"]) for (const building of ["cafe", "garden"]) for (const ending of ["bookswap", "postcards"]) {
  let branch = G.createState();
  for (const action of [{type: "build", kind: "bookshop", index: 0}, {type: "day"}, {type: "memory", choice: memory}, {type: "build", kind: building, index: 1}, {type: "day"}, {type: "celebrate", choice: ending}]) branch = go(branch, action);
  assert.equal(G.quest(branch), "complete"); assert.equal(G.memories(branch), 3); assert.ok(branch.supplies >= 0); assert.ok(G.validateState(branch));
}
console.log("PASS town demo: build costs, immutable actions, occupied plots, daily income, recovery, eight quest routes, one-time rewards, save validation and limits");
