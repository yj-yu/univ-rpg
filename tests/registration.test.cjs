"use strict";
const assert = require("node:assert/strict"), R = require("../register.js");
const sha = "a".repeat(40), repo = "https://github.com/example/memory-rpg";
const rejected = (fn, code) => assert.throws(fn, error => error.code === code);
assert.equal(R.repositoryURL(repo + ".git/"), repo);
for (const url of ["http://github.com/a/b", "https://evil.example/github.com/a/b", "https://github.com/a/b/tree/main", "https://user:pass@github.com/a/b", "https://github.com/a/b?token=secret", "https://github.com/a/b#readme", "javascript:alert(1)", "https://github.com/a", "https://github.com/a/b/extra"]) rejected(() => R.repositoryURL(url), "repository");
assert.equal(R.publicGameURL("https://games.example.com/town/?lang=en"), "https://games.example.com/town/?lang=en");
for (const url of ["http://games.example.com", "https://localhost/game", "https://foo.local/game", "https://10.0.0.1/game", "https://127.1/game", "https://0x7f000001/game", "https://[::1]/game", "https://192.168.1.1", "https://100.64.0.1", "https://user:password@games.example.com", "https://games.example.com:8443/", "https://games.example.com/#access_token=x", "https://games.example.com/?api_key=x", "https://games.example.com/?%61uth=x", "https://games.example.com/?session_id=x", "https://games.example.com/?code=x", "data:text/html,hello"]) rejected(() => R.publicGameURL(url), "deployment");

(async () => {
  const calls = [];
  const fetcher = async (url, options) => {
    calls.push({url, options});
    if (url.endsWith("/example/memory-rpg")) return {ok: true, json: async () => ({private: false, full_name: "example/memory-rpg", default_branch: "release/next", fork: true, parent: {full_name: "original/engine"}, archived: false})};
    if (url.endsWith("/commits/release%2Fnext")) return {ok: true, json: async () => ({sha})};
    if (url.endsWith("/license?ref=" + sha)) return {ok: true, json: async () => ({path: "LICENSE.md", license: {spdx_id: "MIT"}})};
    throw Error("unexpected URL " + url);
  };
  const source = await R.readRepository(repo, fetcher);
  assert.equal(source.commit, sha); assert.equal(source.parentRepository, "https://github.com/original/engine");
  assert.equal(source.license.url, repo + "/blob/" + sha + "/LICENSE.md");
  assert.equal(calls.length, 3);
  for (const call of calls) { assert.ok(call.url.startsWith("https://api.github.com/repos/")); assert.equal(call.options.credentials, "omit"); assert.equal(Object.hasOwn(call.options.headers, "Authorization"), false); }
  const form = {name: "우리 마을", kind: "town", summary: "이웃과 책을 나누는 게임", repository: repo, parent: "https://github.com/additional/tools", attribution: "Original authors retained; asset rights still need review.", route: "external", deployment: "https://games.example.com/town/", credit: "친구", realPlace: true, placeName: "공개된 실제 장소", latitude: "37.4599", longitude: "126.9519", references: "https://www.openstreetmap.org/#map=17/37.4599/126.9519"};
  const draft = R.manifest(form, source, "2026-12-04T00:00:00.000Z");
  assert.equal(draft.kind, "village");
  assert.equal(draft.schema_version, 2); assert.equal(draft.basis, "real-place"); assert.equal(draft.dimension, undefined);
  assert.equal(draft.geography.latitude, 37.4599); assert.equal(draft.geography.verification, "unverified"); assert.equal(draft.review.geography, "pending"); assert.equal(draft.review.dimension, undefined);
  for (const kind of ["fictional", "fantasy", "imaginary"]) rejected(() => R.manifest({...form, kind}, source), "realplace");
  rejected(() => R.manifest({...form, realPlace: false}, source), "realplace");
  for (const patch of [{placeName: ""}, {latitude: ""}, {latitude: "91"}, {longitude: "181"}, {latitude: "Infinity"}, {references: ""}, {references: "http://maps.example.com"}, {references: "https://maps.example.com/#token=abc"}, {references: "https://www.openstreetmap.org/#map=23/37/127"}, {references: "https://www.openstreetmap.org/#map=17/91/127"}, {references: "https://localhost/map"}]) rejected(() => R.manifest({...form, ...patch}, source), "geography");
  const zero = R.manifest({...form, latitude: 0, longitude: 0}, source); assert.equal(zero.geography.latitude, 0);
  rejected(() => R.manifest({...form, repository: "https://github.com/yj-yu/univ-rpg"}, {...source, repository: "https://github.com/yj-yu/univ-rpg"}), "independent");
  const legacy = {...draft, schema_version: 1}; delete legacy.geography; delete legacy.basis; delete legacy.dimension;
  assert.ok(R.proposal(legacy).includes("legacy intake")); assert.equal(legacy.geography, undefined, "legacy receipts must not be silently upgraded");
  for (const [input, expected] of [["town", "village"], ["city", "city"], ["nature", "nature"], ["memory", "memory"], ["__proto__", "other"]]) {
    assert.equal(R.normalizeKind(input), expected);
    assert.equal(R.manifest({...form, kind: input}, source).kind, expected);
  }
  assert.equal(draft.source.commit, sha); assert.equal(draft.source.parent_repository, source.parentRepository); assert.equal(draft.source.additional_source, form.parent); assert.equal(draft.source.license.spdx, "MIT");
  assert.equal(draft.source.verification, "public-metadata-only"); assert.equal(draft.deployment.verification, "not-tested"); assert.equal(draft.review.publication, "not-approved"); assert.equal(draft.registration.status, "pending-review");
  assert.ok(R.proposal(draft).includes("Original authors retained")); assert.ok(R.proposal(draft).includes("code was not run or audited"));
  assert.ok(R.proposal(draft, false, "ko").includes("확인된 포크 원본"));
  assert.ok(R.proposal(draft, false, "ko").includes("소스 코드를 실행하거나 감사하지 않았습니다"));
  assert.ok(new URL(R.issueURL(draft, "ko").url).searchParams.get("suggestion").includes("세계: 우리 마을"));
  const issue = R.issueURL(draft), parsed = new URL(issue.url);
  assert.equal(parsed.origin, "https://github.com"); assert.equal(parsed.pathname, "/yj-yu/univ-rpg/issues/new"); assert.equal(parsed.searchParams.get("template"), "game-registration.yml"); assert.equal(parsed.searchParams.get("world_name"), form.name); assert.equal(parsed.searchParams.get("credit_name"), "친구"); assert.ok(parsed.searchParams.get("suggestion").includes(sha));
  assert.equal(parsed.searchParams.get("title"), "[Game registration] " + form.name);
  const {contributionRecord} = await import("../tools/contributions.mjs");
  assert.equal(contributionRecord({number: 321, title: parsed.searchParams.get("title"), state: "open", labels: []}).type, "game", "registration proposals must appear in the activity feed without requiring an extra label");
  rejected(() => R.manifest({...form, repository: "https://github.com/other/game"}, source), "verified");
  for (const credit of ["A B", "@friend", "친구!", "name@example.com"]) rejected(() => R.manifest({...form, credit}, source), "credit");
  assert.equal(R.manifest({...form, credit: "이웃_1-함께"}, source).credit.name, "이웃_1-함께");
  rejected(() => R.manifest(form, null), "verified"); rejected(() => R.manifest({...form, deployment: ""}, source), "deployment"); rejected(() => R.manifest({...form, name: " "}, source), "required");
  const candidate = R.manifest({...form, route: "reviewed-fork", deployment: "", credit: ""}, {...source, license: {spdx: null, path: null, url: null, status: "unconfirmed"}});
  assert.equal(candidate.deployment.url, null); assert.equal(candidate.source.license.spdx, null); assert.equal(candidate.review.rights, "pending"); assert.equal(candidate.credit.consent, false);
  const long = R.manifest({...form, name: "가".repeat(80), summary: "나".repeat(400), attribution: "다".repeat(400)}, source);
  assert.ok(R.issueURL(long).url.length <= 7600); assert.ok(R.issueURL(long).shortened);
  const unknownLicense = await R.readRepository(repo, async (url, options) => url.includes("/license?") ? {status: 404, ok: false} : fetcher(url, options));
  assert.equal(unknownLicense.license.status, "unconfirmed"); assert.equal(unknownLicense.license.spdx, null);
  for (const [status, code] of [[404, "unavailable"], [403, "rate"], [429, "rate"], [409, "empty"], [500, "network"]]) await assert.rejects(R.readRepository(repo, async () => ({status, ok: false})), error => error.code === code);
  await assert.rejects(R.readRepository(repo, async () => ({ok: true, json: async () => ({private: true, default_branch: "main"})})), error => error.code === "source");
  const badCommit = async (url, options) => url.includes("/commits/") ? {ok: true, json: async () => ({sha: "not-a-commit"})} : fetcher(url, options);
  await assert.rejects(R.readRepository(repo, badCommit), error => error.code === "source");
  console.log("PASS registration: real-place declarations, actual geography references, safe legacy receipts, public URL constraints, fixed GitHub API requests, pinned provenance, license unknown handling, pending review, stale source rejection and bounded issue links");
})().catch(error => { console.error(error); process.exitCode = 1; });
