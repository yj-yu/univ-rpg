import assert from "node:assert/strict";
import {repositoryIdentity, parseRepositoryURL, repositoryTargets, weekStartKST, commitRecord, listCount, metadataRecord, pagesRecord, safeError, createGitHubReader, collectRepository, outsideRecord, mapLimited, statusDocument} from "../tools/status-core.mjs";

const identity = repositoryIdentity("YJ-YU", "Core-rpg");
assert.equal(identity.key, "yj-yu/core-rpg");
assert.deepEqual(parseRepositoryURL("https://github.com/YJ-YU/Core-rpg/"), identity);
assert.deepEqual(parseRepositoryURL("HTTPS://GitHub.COM/YJ-YU/Core-rpg.GIT/"), identity);
for (const bad of ["http://github.com/a/b", "https://github.com.evil.test/a/b", "https://github.com:443/a/b", "https://name@github.com/a/b", "https://github.com/a/b?token=private", "https://github.com/a/b#ref", "https://github.com/a/b/tree/main", "https://github.com/a/../b", "https://github.com/a/%2e%2e", "https://github.com/a/b%2fc", "https://github.com/a/.git", "https://github.com/a/..git", "https://github.com/a/...git", "https://github.com/a\\b/c", " https://github.com/a/b", "https://github.com/a/b\n"]) assert.throws(() => parseRepositoryURL(bad), undefined, bad);
for (const [owner, repo] of [["../yj-yu", "a"], ["yj-yu/other", "a"], ["yj-yu", "../other"], ["yj-yu", "a?x=1"], ["yj-yu", ".."], ["-owner", "a"], ["owner-", "a"]]) assert.throws(() => repositoryIdentity(owner, repo));

const targets = repositoryTargets({owner: "YJ-YU", hub: "univ-rpg", games: [{id: "uos", repo: "UOS-rpg"}, {id: "campus", repo: "shared-rpg"}]}, {worlds: [
  {id: "same-place", source: {repository: "https://GitHub.com/yj-yu/uos-rpg.git/"}},
  {id: "town", source: {repository: "https://github.com/yj-yu/town-rpg"}},
  {id: "other-owner", source: {repository: "https://github.com/another/shared-rpg"}},
  {id: "hub-link", source: {repository: "https://github.com/yj-yu/univ-rpg"}}
]});
assert.equal(targets.length, 5);
assert.deepEqual(targets[0].legacyRepos, ["UOS-rpg"]);
assert.deepEqual(targets[0].worldIds, ["uos", "same-place"]);
assert.equal(targets.find(row => row.key === "yj-yu/univ-rpg").hub, true);
assert.throws(() => repositoryTargets({owner: "yj-yu", games: []}, {worlds: [{id: "invalid", source: {repository: "https://evil.test/yj-yu/world"}}]}));
assert.equal(weekStartKST(Date.parse("2026-12-06T14:59:59Z")), "2026-11-29T15:00:00.000Z");
assert.equal(weekStartKST(Date.parse("2026-12-06T15:00:00Z")), "2026-12-06T15:00:00.000Z");

const instant = "2026-12-04T09:00:00Z", sha = "a".repeat(40);
const title = "공원 길과 학교 이름을 고쳤어요 " + "긴 원문 제목 ".repeat(28);
const commit = {sha, author: {login: "not-exported"}, commit: {message: title + "\n\nThis body is not exported", committer: {date: instant, email: "not-exported@example.test"}}};
assert.deepEqual(commitRecord(commit), {sha, msg: title, date: instant});
assert.equal(commitRecord({...commit, sha: "aaaaaaa"}), null);
assert.equal(commitRecord({...commit, sha: [sha]}), null);
for (const invalidDate of ["not-a-date", "2026-02-30T09:00:00Z", "2026-12-04", "2026-12-04T24:00:00Z", "2026-12-04T09:00:00"]) assert.equal(commitRecord({...commit, commit: {message: title, committer: {date: invalidDate}}}), null, invalidDate);
const offsetDate = "2024-02-29T09:00:00.1+09:00";
assert.equal(commitRecord({...commit, commit: {message: title, committer: {date: offsetDate}}}).date, offsetDate);
assert.equal(listCount([], "", "/repos/yj-yu/core-rpg/commits"), 0);
assert.equal(listCount([commit], '<https://api.github.com/repos/YJ-YU/Core-rpg/commits?per_page=1&page=17>; rel="last"', "/repos/yj-yu/core-rpg/commits"), 17);
assert.equal(listCount([commit], '<https://api.github.com/repositories/123/commits?per_page=1&page=17>; rel="last"', "/repos/yj-yu/core-rpg/commits", 123), 17);
assert.throws(() => listCount([commit], '<https://api.github.com/repositories/999/commits?per_page=1&page=17>; rel="last"', "/repos/yj-yu/core-rpg/commits", 123));
assert.throws(() => listCount([commit], '<https://api.github.com/repositories/123/contributors?per_page=1&page=17>; rel="last"', "/repos/yj-yu/core-rpg/commits", 123));
assert.throws(() => listCount([commit], '<https://api.github.com/repositories/123/commits?per_page=1&page=17>; rel="last"', "/repos/yj-yu/core-rpg/commits"));
assert.throws(() => listCount([], '<https://api.github.com/repositories/123/commits?per_page=1&page=17>; rel="last"', "/repos/yj-yu/core-rpg/commits", 123));
assert.throws(() => listCount([commit], '<https://evil.test/repos/yj-yu/core-rpg/commits?per_page=1&page=99>; rel="last"', "/repos/yj-yu/core-rpg/commits"));
assert.throws(() => listCount([commit], '<https://api.github.com/repos/yj-yu/other/commits?per_page=1&page=99>; rel="last"', "/repos/yj-yu/core-rpg/commits"));
assert.throws(() => listCount([commit], '<https://api.github.com/repos/yj-yu/core-rpg/commits?per_page=1&page=2>; rel="next"', "/repos/yj-yu/core-rpg/commits"));
assert.throws(() => listCount({message: "not a list"}, "", "/repos/yj-yu/core-rpg/commits"));

const metadata = {id: 123, full_name: "yj-yu/core-rpg", private: false, stargazers_count: 3, forks_count: 1, subscribers_count: 2, open_issues_count: 4, size: 19, pushed_at: instant, created_at: instant, language: "JavaScript", license: {spdx_id: "MIT"}, topics: ["rpg"], homepage: "https://yj-yu.github.io/core-rpg/", default_branch: "main"};
const pages = {name: "Publish neighborhood", path: ".github/workflows/pages.yml", html_url: "https://github.com/yj-yu/core-rpg/actions/runs/123", status: "completed", conclusion: "success", updated_at: instant, head_sha: sha};
assert.equal(pagesRecord({workflow_runs: [{...pages, name: "Unit tests", path: ".github/workflows/test.yml"}]}, identity), null);
assert.equal(pagesRecord({workflow_runs: [pages]}, identity).revision, sha);
assert.equal(Object.hasOwn(pagesRecord({workflow_runs: [{...pages, head_sha: [sha]}]}, identity), "revision"), false);
assert.throws(() => pagesRecord({workflow_runs: [{...pages, updated_at: "2026-02-30T09:00:00Z"}]}, identity));
assert.throws(() => pagesRecord({workflow_runs: [{...pages, html_url: "https://github.com/another/core-rpg/actions/runs/123"}]}, identity));
assert.throws(() => metadataRecord({...metadata, private: true}, identity));
assert.throws(() => metadataRecord({...metadata, full_name: "another/core-rpg"}, identity));
const incompleteMetadata = metadataRecord({...metadata, stargazers_count: undefined, open_issues_count: -1}, identity);
assert.equal(Object.hasOwn(incompleteMetadata.row, "stars"), false);
assert.equal(Object.hasOwn(incompleteMetadata.row, "issues"), false);
assert.equal(incompleteMetadata.row.forks, 1);
assert.deepEqual(incompleteMetadata.missing, ["stars", "issues"]);

const outsidePulls = [
  {number: 3, title: "새 길  안내", state: "open", created_at: "2026-12-03T00:00:00Z", user: {login: "Helper-1", type: "User"}, labels: []},
  {number: 2, title: "Owner work", state: "closed", merged_at: instant, user: {login: "YJ-YU", type: "User"}, labels: []},
  {number: 4, title: "Bot bump", state: "closed", merged_at: instant, user: {login: "dependabot", type: "Bot"}, labels: []},
  {number: 5, title: "Declined idea", state: "closed", merged_at: null, closed_at: instant, user: {login: "someone", type: "User"}, labels: []},
  {number: 6, title: "Squashed by hand", state: "closed", merged_at: null, closed_at: "2026-12-02T00:00:00Z", user: {login: "artist", type: "User"}, labels: [{name: "applied"}]},
  {number: 7, title: "Bad login", state: "open", created_at: instant, user: {login: "../x", type: "User"}, labels: []}
];
const outside = outsideRecord(outsidePulls, identity);
assert.deepEqual(outside, {applied: 1, open: 1, people: 2, top: {n: 6, title: "Squashed by hand", login: "artist", state: "applied", date: "2026-12-02T00:00:00Z", url: "https://github.com/yj-yu/core-rpg/pull/6"}});
assert.equal(outsideRecord([outsidePulls[1], outsidePulls[2]], identity), null);
assert.throws(() => outsideRecord({}, identity));
function fixture({fail = "", meta = metadata, workflows = [pages]} = {}) {
  const calls = [];
  const gh = async path => {
    calls.push(path);
    if (path === fail) throw new Error("HTTP 503");
    if (path === "repos/yj-yu/core-rpg") return {body: meta, link: ""};
    if (path === "repos/yj-yu/core-rpg/commits?per_page=1") return {body: [commit], link: '<https://api.github.com/repositories/123/commits?per_page=1&page=17>; rel="last"'};
    if (path === "repos/yj-yu/core-rpg/commits?per_page=3") return {body: [commit], link: ""};
    if (path.startsWith("repos/yj-yu/core-rpg/commits?per_page=1&since=")) return {body: [], link: ""};
    if (path.startsWith("repos/yj-yu/core-rpg/actions/runs?")) return {body: {workflow_runs: workflows}, link: ""};
    if (path === "repos/yj-yu/core-rpg/pulls?state=all&sort=updated&direction=desc&per_page=100") return {body: outsidePulls, link: ""};
    if (path === "repos/yj-yu/core-rpg/contributors?per_page=1&anon=1") return {body: [{login: "not-exported"}], link: ""};
    throw new Error("Unexpected mock request");
  };
  return {gh, calls};
}
const week = "2026-11-29T15:00:00.000Z", clock = () => instant;
const complete = await collectRepository(identity, fixture().gh, week, clock);
assert.equal(complete.collectionState, "complete");
assert.equal(complete.commits, 17);
assert.equal(complete.week, 0); // A successful empty list is a measured zero.
assert.equal(complete.contributors, 1);
assert.equal(complete.outside.top.login, "artist");
assert.equal(complete.last.sha.length, 40);
assert.equal(complete.last.msg, title);
assert.equal(complete.checkedAt, instant);
assert.equal(JSON.stringify(complete).includes("not-exported"), false);
assert.equal(JSON.stringify(complete).includes("This body is not exported"), false);

const missingRecent = await collectRepository(identity, fixture({fail: "repos/yj-yu/core-rpg/commits?per_page=3"}).gh, week, clock);
assert.equal(missingRecent.collectionState, "partial");
assert.equal(missingRecent.stars, 3);
assert.equal(missingRecent.commits, 17);
assert.equal(missingRecent.last.sha, sha);
assert.equal(Object.hasOwn(missingRecent, "recent"), false);
assert.equal(missingRecent.errors.recent, "HTTP 503");
assert.equal(missingRecent.deploy.conclusion, "success");

const missingCount = await collectRepository(identity, fixture({fail: "repos/yj-yu/core-rpg/commits?per_page=1"}).gh, week, clock);
assert.equal(missingCount.collectionState, "partial");
assert.equal(Object.hasOwn(missingCount, "commits"), false);
assert.equal(missingCount.recent.length, 1);
assert.equal(missingCount.last.msg, title);
const missingPages = await collectRepository(identity, fixture({workflows: [{...pages, name: "Tests", path: ".github/workflows/test.yml"}]}).gh, week, clock);
assert.equal(Object.hasOwn(missingPages, "deploy"), false);
assert.equal(missingPages.collectionState, "complete");
const missingNumber = await collectRepository(identity, fixture({meta: {...metadata, stargazers_count: undefined}}).gh, week, clock);
assert.equal(missingNumber.collectionState, "partial");
assert.equal(Object.hasOwn(missingNumber, "stars"), false);
assert.equal(missingNumber.issues, 4);

for (const setup of [{fail: "repos/yj-yu/core-rpg"}, {meta: {...metadata, private: true}}, {meta: {...metadata, full_name: "another/core-rpg"}}]) {
  const mock = fixture(setup), failed = await collectRepository(identity, mock.gh, week, clock);
  assert.equal(failed.collectionState, "failed");
  assert.equal(mock.calls.length, 1);
  for (const field of ["stars", "commits", "week", "recent", "last", "deploy"]) assert.equal(Object.hasOwn(failed, field), false);
}

const docRows = targets.map((target, i) => ({owner: target.owner, repo: target.repo, url: target.url, checkedAt: instant, collectionState: i === 0 ? "partial" : i === 1 ? "failed" : "complete", ...(i === 1 ? {error: "HTTP 404"} : {stars: i})}));
const document = statusDocument(targets, docRows, {generated: instant, weekStart: week});
assert.deepEqual(document.collection, {total: 5, complete: 3, partial: 1, failed: 1});
assert.equal(document.repos["UOS-rpg"], document.repositories["yj-yu/uos-rpg"]);
assert.equal(Object.hasOwn(document.repos, "uos-rpg"), false);
assert.equal(document.repos["shared-rpg"], document.repositories["yj-yu/shared-rpg"]);
assert.notEqual(document.repos["shared-rpg"], document.repositories["another/shared-rpg"]);
assert.equal(Object.hasOwn(document.repositories["yj-yu/shared-rpg"], "stars"), false);
assert.throws(() => statusDocument(targets, docRows.slice(1), {generated: instant, weekStart: week}));

let active = 0, peak = 0;
const mapped = await mapLimited(Array.from({length: 9}, (_, i) => i), 3, async n => {
  active++; peak = Math.max(peak, active);
  await new Promise(resolve => setTimeout(resolve, (9 - n) % 3 + 1));
  active--; return n * 2;
});
assert.equal(peak, 3);
assert.deepEqual(mapped, Array.from({length: 9}, (_, i) => i * 2));

let seenRequest;
const reader = createGitHubReader({token: "test-only-secret", fetchImpl: async (url, options) => {
  seenRequest = {url, options};
  return {ok: true, headers: {get: () => null}, json: async () => ({ok: true})};
}});
assert.deepEqual(await reader("repos/yj-yu/core-rpg"), {body: {ok: true}, link: ""});
assert.equal(seenRequest.url, "https://api.github.com/repos/yj-yu/core-rpg");
assert.equal(seenRequest.options.redirect, "error");
assert.equal(seenRequest.options.headers.authorization, "Bearer test-only-secret");
for (const path of ["https://evil.test", "//evil.test/repos/a/b", "repos/a/b/../../user", "repos/a/b#private", "repos/a\\b"]) await assert.rejects(() => reader(path));
const noisyReader = createGitHubReader({fetchImpl: async () => { throw new Error("network leaked test-only-secret"); }});
await assert.rejects(() => noisyReader("repos/yj-yu/core-rpg"), {message: "request failed"});
assert.equal(safeError(new Error("network leaked test-only-secret")), "request failed");
const slowReader = createGitHubReader({timeoutMs: 5, fetchImpl: (url, {signal}) => new Promise((resolve, reject) => signal.addEventListener("abort", () => reject(new Error("AbortError")), {once: true}))});
await assert.rejects(() => slowReader("repos/yj-yu/core-rpg"), {message: "request timed out"});

console.log("PASS public repository status: catalog scope, normalized identities, legacy aliases, unmodified commit titles, partial failures, Pages evidence, bounded concurrency and secret-safe timeouts");
