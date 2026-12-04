"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const A = require("../activity-core.js");
const empty = {worlds: []};
const games = {
  owner: "yj-yu", hub: "univ-rpg",
  games: [{id: "sample", repo: "UOS-rpg", ko: {name: "서울시립대학교"}, en: {name: "University of Seoul"}}]
};
const hashA = "a".repeat(40), hashB = "b".repeat(40), hashC = "c".repeat(40);
const change = (sha, msg, date) => ({sha, msg, date});
const fixture = {
  generated: "2026-12-04T08:38:11Z", weekStart: "2026-11-29T15:00:00Z",
  repositories: {
    "yj-yu/uos-rpg": {stars: 3, commits: 14, week: 2, forks: 0, issues: 4, recent: [change(hashA, "최근 수정", "2026-12-04T08:00:00Z")]},
    "yj-yu/univ-rpg": {stars: 2, commits: 8, week: 3, forks: 1, issues: 0, recent: [change(hashB, "허브 수정", "2026-12-04T09:00:00Z")]},
    "other/uos-rpg": {stars: 7, commits: 5, week: 0, forks: 2, issues: 1, recent: [change(hashC, "다른 도시", "2026-12-04T07:00:00Z")]}
  },
  repos: {"UOS-rpg": {stars: 999, commits: 999}}
};
const registry = {worlds: [
  {kind: "city", title: {ko: "다른 도시", en: "Another city"}, source: {repository: "https://github.com/Other/UOS-rpg.git/"}},
  {kind: "city", title: {ko: "중복", en: "Duplicate"}, source: {repository: "https://github.com/YJ-YU/UOS-RPG/"}}
]};
const original = JSON.stringify({games, fixture, registry});
const result = A.create(games, registry, fixture);
assert.equal(result.repositories.length, 3, "case differences and clone suffixes must not double-count repositories");
assert.deepEqual(result.repositories.map(row => row.id), ["yj-yu/uos-rpg", "other/uos-rpg", "yj-yu/univ-rpg"]);
assert.equal(result.repositories[0].fullName, "yj-yu/UOS-rpg");
assert.equal(result.repositories[0].title.ko, "서울시립대학교");
assert.equal(result.repositories[0].title.en, "University of Seoul");
assert.equal(result.repositories[1].sourceUrl, "https://github.com/Other/UOS-rpg");
assert.equal(result.repositories[2].kind, "hub");
assert.deepEqual(result.commits.map(row => row.sha), [hashB, hashA, hashC], "commits from all repositories use global chronological order");
assert.equal(result.commits[1].url, "https://github.com/yj-yu/UOS-rpg/commit/" + hashA);
assert.deepEqual(result.summary.stars, {value: 12, known: 3, total: 3});
assert.deepEqual(result.summary.issues, {value: 5, known: 3, total: 3}, "issues retains GitHub's combined open issue/PR metric");
assert.equal(result.generated, "2026-12-04T08:38:11.000Z");
assert.equal(result.weekStart, "2026-11-29T15:00:00.000Z");
assert.equal(JSON.stringify({games, fixture, registry}), original, "normalization does not mutate source data");
result.repositories[0].status.recent[0].msg = "output change";
assert.equal(JSON.stringify({games, fixture, registry}), original, "returned status records do not alias the snapshot");

const legacyOnly = A.create(games, registry, {repos: {"UOS-rpg": {stars: 4, last: change("abcdef0", "옛 형식", "2026-12-04T07:00:00Z")}}});
assert.equal(legacyOnly.repositories[0].status.stars, 4);
assert.equal(legacyOnly.repositories[1].status.stars, undefined, "another owner cannot inherit the legacy name-only record");
assert.equal(legacyOnly.repositories[2].status.stars, undefined, "hub counts are not inferred from legacy campus data");
assert.deepEqual(legacyOnly.summary.stars, {value: 4, known: 1, total: 3});
assert.deepEqual(legacyOnly.summary.week, {value: null, known: 0, total: 3});
assert.equal(legacyOnly.commits.length, 1);
const explicitMissing = A.create(games, empty, {repositories: {"yj-yu/uos-rpg": null}, repos: {"UOS-rpg": {stars: 99}}});
assert.deepEqual(explicitMissing.summary.stars, {value: null, known: 0, total: 2}, "canonical missing/error data must not revive an older legacy snapshot");

const partial = A.create(games, empty, {repositories: {
  "yj-yu/uos-rpg": {stars: 0, forks: -1, commits: NaN, issues: "12", week: 1.5},
  "yj-yu/univ-rpg": {error: "commits fetch unavailable", stars: 2, forks: Infinity, issues: null}
}});
assert.deepEqual(partial.summary.stars, {value: 2, known: 2, total: 2}, "confirmed zero and successful fields survive a partial endpoint failure");
for (const metric of ["forks", "commits", "issues", "week"]) assert.deepEqual(partial.summary[metric], {value: null, known: 0, total: 2});
const overflow = A.create(games, empty, {repositories: {"yj-yu/uos-rpg": {stars: Number.MAX_SAFE_INTEGER}, "yj-yu/univ-rpg": {stars: 1}}});
assert.equal(overflow.summary.stars.value, null, "an unsafe aggregate is not presented as an exact count");

for (const url of [
  "http://github.com/a/b", "https://github.com.evil.example/a/b", "https://token@github.com/a/b",
  "https://github.com:443/a/b", "https://github.com/a/b?token=secret", "https://github.com/a/b#main",
  "https://github.com/a/b/tree/main", "https://github.com/a/../b", "https://github.com/a/%2e%2e",
  "https://github.com/a/.git", "https://github.com/a/..", "https://github.com/a/b\\c",
  " https://github.com/a/b", "https://github.com/a/b\n", "javascript:alert(1)"
]) {
  assert.equal(A.create({}, {worlds: [{source: {repository: url}}]}, {}).repositories.length, 0, "reject unsafe or non-repository source: " + url);
}
assert.equal(A.create({owner: "a/b", hub: "repo", games: [{repo: "game"}]}, empty, {}).repositories.length, 0);
assert.equal(A.create({owner: "good", hub: "../repo"}, empty, {}).repositories.length, 0);

const raw = '<img src=x onerror="alert(1)"> literal commit text';
const feed = A.create(games, empty, {repositories: {"yj-yu/uos-rpg": {recent: [
  change(hashA, raw, "2026-12-04T09:00:00+09:00"),
  change(hashA.toUpperCase(), "duplicate", "2026-12-04T00:00:00Z"),
  change(hashA.slice(0, 7), "short duplicate", "2026-12-04T00:00:00Z"),
  change(hashB, "older", "2026-12-03T23:00:00Z"),
  change("invalid-sha", "bad", "2026-12-04T02:00:00Z"),
  change(1234567, "numeric SHA", "2026-12-04T02:00:00Z"),
  change([hashC], "array SHA", "2026-12-04T02:00:00Z"),
  change(hashC, "invalid date", "2026-02-30T00:00:00Z"),
  change("d".repeat(40), "", "2026-12-04T02:00:00Z"),
  change("e".repeat(40), {html: "not a title"}, "2026-12-04T02:00:00Z")
]}}});
assert.equal(feed.commits.length, 2, "malformed SHA values are rejected without interrupting valid commits");
assert.equal(feed.commits[0].message, raw, "commit text is data; the DOM renderer must escape it rather than invent or execute it");
assert.equal(feed.commits[0].date, "2026-12-04T00:00:00.000Z");
assert.equal(feed.commits[0].sha, hashA);
assert.equal(A.create(games, empty, {generated: "2026-02-30T00:00:00Z", weekStart: "yesterday"}).generated, null);
assert.equal(A.create(games, empty, {generated: "2026-02-30T00:00:00Z", weekStart: "yesterday"}).weekStart, null);

const explained = {...games, news: [
  {id: "sample", sha: hashA, ko: "검토된 설명", en: "Reviewed explanation", date: "2099-01-01T00:00:00Z"},
  {id: "sample", sha: hashC, ko: "수집되지 않은 기록", en: "Uncollected record"},
  {id: "sample", sha: 1234567, ko: "숫자 SHA", en: "Numeric SHA"},
  {id: "sample", sha: [hashA], ko: "배열 SHA", en: "Array SHA"}
]};
const explainedResult = A.create(explained, empty, fixture);
const explanation = explainedResult.commits.find(row => row.sha === hashA);
assert.deepEqual(explanation.summary, {ko: "검토된 설명", en: "Reviewed explanation"});
assert.equal(explanation.message, "최근 수정", "a curated description must not replace the actual commit title");
assert.equal(explanation.date, "2026-12-04T08:00:00.000Z", "a curated date must not rewrite observed commit ordering");
assert.ok(!explainedResult.commits.some(row => row.sha === hashC), "curated entries alone do not create observed commits");
const shortDescription = A.create(explained, empty, {repos: {"UOS-rpg": {last: change(hashA.slice(0, 7), "short source", "2026-12-04T08:00:00Z")}}});
assert.equal(shortDescription.commits[0].summary, undefined, "descriptions require the exact full SHA, not a potentially ambiguous prefix");

const allUnknown = A.create(null, null, null);
assert.equal(allUnknown.repositories.length, 0);
assert.deepEqual(allUnknown.summary.commits, {value: null, known: 0, total: 0});
const actualGames = require("../games.json");
const actual = A.create(actualGames, require("../worlds.json"), require("../status.json"));
assert.equal(actual.repositories.filter(row => row.kind === "campus").length, actualGames.games.length, "current legacy campus data remains compatible");
assert.ok(actual.repositories.some(row => row.id === (actualGames.owner + "/" + actualGames.hub).toLowerCase()));
const context = vm.createContext({window: {}});
vm.runInContext(fs.readFileSync(require.resolve("../activity-core.js"), "utf8"), context);
assert.equal(typeof context.window.EtaverseActivity.create, "function", "the same pure model is available in the browser");
console.log("PASS activity: reviewed repository scope, owner isolation, safe source links, partial metrics, exact-SHA explanations and chronological commit records");
