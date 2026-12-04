"use strict";
const assert = require("node:assert/strict");
const C = require("../catalog-core.js"), games = require("../games.json"), registry = require("../worlds.json"), status = require("../status.json");
const clone = value => JSON.parse(JSON.stringify(value));
const empty = {schemaVersion: "1.0.0", worlds: []};
const original = JSON.stringify({games, registry, status});
const catalog = C.create(games, registry, status);
assert.deepEqual(catalog.entries.filter(entry => entry.legacyCampus).map(entry => entry.id), games.games.map(game => game.id), "stable campus IDs preserve passport and existing social contracts");
assert.equal(catalog.counts.campus, games.games.length);
assert.equal(catalog.counts.total, games.games.length + registry.worlds.length);
assert.equal(catalog.counts.worlds, registry.worlds.length);
assert.equal(catalog.counts.prototypes, 0);
assert.equal(catalog.categories.reduce((sum, category) => sum + category.count, 0), catalog.counts.total);
assert.equal(catalog.categories.find(category => category.id === "campus").count, games.games.length);
assert.ok(catalog.entries.every(entry => entry.basis === "real-place" && entry.kind !== "fictional"));
assert.ok(!catalog.categories.some(category => category.id === "fictional"));
for (const retired of ["town-memories", "harbor-lantern", "cloud-post"]) assert.ok(!catalog.entries.some(entry => entry.id === retired), "retired fictional demos are not public places");
assert.equal(JSON.stringify({games, registry, status}), original, "normalization must not mutate existing data");
for (const game of games.games) {
  const entry = catalog.entries.find(row => row.id === game.id);
  assert.equal(entry.geography.latitude, game.lat); assert.equal(entry.geography.longitude, game.lon);
  assert.deepEqual(entry.geography.referenceUrls, [], "do not invent geographic evidence for legacy records");
}
const photographed = catalog.entries.find(entry => entry.screenshots.length);
assert.ok(photographed);
assert.deepEqual(photographed.screenshots, games.games.find(game => game.id === photographed.id).screenshots);
photographed.screenshots[0].ko = "changed output";
assert.equal(JSON.stringify({games, registry, status}), original, "output image changes must not mutate source records");
const withoutStatus = C.create(games, registry, null);
assert.ok(withoutStatus.entries.filter(entry => entry.legacyCampus).every(entry => entry.stage === "preview" && entry.deployment.state === "unverified" && !entry.canRecommend));
assert.ok(withoutStatus.entries.filter(entry => entry.legacyCampus).every(entry => entry.revision === null && entry.save === null && entry.capabilities.passport === null));

const sampleGame = clone(games.games[0]), sampleGames = {owner: games.owner, games: [sampleGame]};
const sampleRun = "https://github.com/" + games.owner + "/" + sampleGame.repo + "/actions/runs/123";
const observation = (state, conclusion, url = sampleRun) => ({generated: "2026-12-04T05:00:00Z", repos: {[sampleGame.repo]: {last: {sha: "abc1234"}, deploy: {status: state, conclusion, date: "2026-12-04T04:59:00Z", url}}}});
const observed = value => C.create(sampleGames, empty, value).entries[0];
assert.equal(observed(observation("completed", "success")).stage, "published");
assert.equal(observed(observation("completed", "success")).revision, null, "an abbreviated latest commit is not a reviewed source pin");
assert.equal(observed(observation("in_progress", null)).deployment.state, "pending");
assert.equal(observed(observation("completed", "failure")).deployment.state, "failed");
assert.equal(observed(observation("completed", "success", "https://github.com/someone/other-game/actions/runs/123")).deployment.state, "unverified");
assert.equal(observed(observation("completed", "success", "javascript:alert(1)")).canRecommend, false);
sampleGame.wip = true;
assert.equal(observed(observation("completed", "success")).stage, "preview"); assert.equal(observed(observation("completed", "success")).canRecommend, false);
delete sampleGame.wip;
const unsafeImages = clone(sampleGames);
unsafeImages.games[0].screenshots = [{src: "https://unreviewed.example/image.jpg", source: "https://github.com/a/b/blob/main/image.jpg", ko: "예시", en: "Example", kind: "render"}];
assert.equal(C.create(unsafeImages, empty, null).entries[0].screenshots.length, 0);

assert.equal(C.normalizeKind("town"), "village");
for (const invalid of ["fictional", "imaginary", "fantasy", "__proto__", "constructor", "toString", "not-a-kind", null]) assert.equal(C.normalizeKind(invalid), null);

// Synthetic validation fixture only. It is never written to the public directory.
const sha = "a".repeat(40), repo = "https://github.com/example/real-place-rpg";
const fixture = {
  id: "test-real-place", kind: "village", basis: "real-place",
  geography: {placeName: {ko: "검사용 장소", en: "Validation fixture place"}, latitude: 37.45, longitude: 126.95, referenceUrls: ["https://www.openstreetmap.org/#map=15/37.45/126.95"]},
  title: {ko: "검사용 가상 장소", en: "Virtual-place validation fixture"}, summary: {ko: "공개 목록에는 넣지 않는 형식 검사 자료", en: "Format validation data that is not part of the public directory."},
  stage: "preview", gameModes: ["exploration"], entry: {url: "https://games.example.com/real-place/"},
  source: {repository: repo, revision: sha, integration: "external-link", license: null},
  review: {decision: "accept", checkedAt: "2026-12-04T05:00:00Z", evidence: [repo + "/commit/" + sha]},
  deployment: {state: "unverified", evidenceUrl: null, checkedAt: null, revision: null},
  capabilities: {multiplayer: null, editor: null, passport: false, saveExport: null},
  save: {namespace: "test.real-place.v1", version: 1, migrationPolicy: "preserve-existing"}, screenshots: []
};
assert.equal(C.validateRegistry({schemaVersion: "1.0.0", worlds: [fixture]}).valid, true);
const rejected = (change, expected) => {
  const candidate = {schemaVersion: "1.0.0", worlds: [clone(fixture)]}; change(candidate.worlds[0], candidate);
  const result = C.validateRegistry(candidate);
  assert.equal(result.valid, false, expected || "invalid fixture must fail");
  if (expected) assert.ok(result.errors.some(error => error.includes(expected)), result.errors.join("; "));
  assert.throws(() => C.create(games, candidate, status), {name: "CatalogValidationError"});
};
rejected((world, document) => { document.schemaVersion = "9.0.0"; }, "unsupported version");
rejected((world, document) => { document.worlds.push(clone(world)); }, "duplicate stable ID");
for (const kind of ["fictional", "imaginary", "fantasy"]) rejected(world => { world.kind = kind; }, "canonical");
for (const basis of ["fictional", "remembered-place"]) rejected(world => { world.basis = basis; }, "real places only");
for (const stage of ["prototype", "proposed"]) rejected(world => { world.stage = stage; }, "reviewed real-place");
rejected(world => { delete world.geography; }, "geography");
rejected(world => { world.geography.latitude = 91; }, "latitude");
rejected(world => { world.geography.longitude = -181; }, "longitude");
rejected(world => { world.geography.latitude = NaN; }, "latitude");
rejected(world => { world.geography.latitude = "37.45"; }, "latitude");
rejected(world => { world.geography.referenceUrls = []; }, "location evidence");
rejected(world => { world.geography.referenceUrls.push(world.geography.referenceUrls[0]); }, "location evidence");
rejected(world => { delete world.geography.placeName.en; }, "actual place");
rejected(world => { world.review.decision = "pending"; }, "maintainer-reviewed");
rejected(world => { world.stage = "published"; }, "successful captured deployment");
rejected(world => { world.source.revision = "main"; }, "commit SHA");
rejected(world => { world.source.revision = "b".repeat(40); }, "pinned");
rejected(world => { world.review.evidence = []; }, "review evidence");
rejected(world => { world.review.checkedAt = "2026-02-30T00:00:00Z"; }, "review time");
rejected(world => { world.source.repository = "https://github.com/a/b/tree/main"; }, "repository URL");
rejected(world => { world.source.repository = "https://github.com/yj-yu/univ-rpg"; }, "own source repository");
rejected(world => { world.entry.url = "https://yj-yu.github.io/univ-rpg/town.html"; }, "directory hub");
rejected(world => { world.entry.url = "https://yj-yu.github.io/%75niv-rpg/play.html"; }, "directory hub");
rejected(world => { world.source.pack = "world-packs/test-real-place.json"; }, "unexpected field");
rejected(world => { world.kind = "town"; }, "canonical");
rejected(world => { world.gameModes = ["exploration", "exploration"]; }, "game modes");
rejected(world => { world.color = "url(https://unreviewed.example/image)"; }, "color");
rejected(world => { world.title.ko = "<img src=x>"; }, "text required");
rejected(world => { world.script = "https://unreviewed.example/game.js"; }, "unexpected field");
rejected(world => { world.capabilities.passport = true; }, "contract version");
rejected(world => { world.save.namespace = "univ.passport.v1"; }, "shared passport");
rejected(world => { world.save.migrationPolicy = "clear-existing"; }, "save migrations");
rejected(world => { world.deployment = {state: "success", evidenceUrl: sampleRun, checkedAt: "2026-12-04T05:00:00Z", revision: "b".repeat(40)}; }, "reviewed source revision");
rejected(world => { world.deployment.evidenceUrl = sampleRun; }, "unverified deployment");
for (const url of ["javascript:alert(1)", "data:text/html,hello", "//evil.example/game", "town.html", "play.html?world=harbor-lantern", "../town.html", "https://localhost/game", "https://foo.local/game", "https://127.1/game", "https://0x7f000001/game", "https://[::1]/game", "https://10.0.0.1/game", "https://user:password@games.example.com/", "https://games.example.com:8443/", "https://games.example.com/#token=x", "https://games.example.com/?api_key=x", "https://games.example.com/?%61uth=x", "https://games.example.com/?session_id=x", "https://games.example.com/?code=x", "https:\n//games.example.com/"]) {
  assert.equal(C.publicURL(url), false, url);
  rejected(world => { world.entry.url = url; }, "entry.url");
}
assert.equal(C.publicURL("https://games.example.com/world/?lang=en"), true);
for (const url of ["https://www.openstreetmap.org/#map=15/37.45/126.95", "https://openstreetmap.org/#map=0/-90/180", "https://maps.google.com/?q=37.45,126.95"]) assert.equal(C.publicReferenceURL(url), true, url);
for (const url of ["https://www.openstreetmap.org/#map=23/37/126", "https://www.openstreetmap.org/#map=15/91/126", "https://www.openstreetmap.org/#map=15/37/181", "https://www.openstreetmap.org/#token=secret", "https://www.openstreetmap.org/?api_key=secret#map=15/37/126", "https://evil.example/#map=15/37/126", "http://www.openstreetmap.org/#map=15/37/126"]) {
  assert.equal(C.publicReferenceURL(url), false, url);
  rejected(world => { world.geography.referenceUrls = [url]; }, "location evidence");
}
const copied = clone(fixture); copied.source.integration = "fork";
assert.equal(C.validateRegistry({schemaVersion: "1.0.0", worlds: [copied]}).valid, false, "copying requires explicit permission evidence");
copied.source.license = {identifier: "MIT", termsUrl: repo + "/blob/" + sha + "/LICENSE"};
assert.equal(C.validateRegistry({schemaVersion: "1.0.0", worlds: [copied]}).valid, true);
const collision = {schemaVersion: "1.0.0", worlds: [clone(fixture)]}; collision.worlds[0].id = games.games[0].id;
assert.throws(() => C.create(games, collision, status), /collides/);
const duplicateSave = clone(fixture); duplicateSave.id = "different-place";
assert.equal(C.validateRegistry({schemaVersion: "1.0.0", worlds: [fixture, duplicateSave]}).valid, false);
const duplicateRepository = clone(fixture); duplicateRepository.id = "another-place"; duplicateRepository.save.namespace = "test.another-place.v1";
assert.equal(C.validateRegistry({schemaVersion: "1.0.0", worlds: [fixture, duplicateRepository]}).valid, false, "one source repository must not become multiple supposed independent places");
const existingRepository = clone(fixture); existingRepository.source.repository = "https://github.com/" + games.owner + "/" + games.games[0].repo; existingRepository.review.evidence = [existingRepository.source.repository + "/commit/" + sha];
assert.throws(() => C.create(games, {schemaVersion: "1.0.0", worlds: [existingRepository]}, status), /source repository already belongs/);
assert.equal(C.validateRegistry(empty).valid, true);
assert.equal(C.create(games, empty, status).counts.total, games.games.length);
assert.equal(C.validateRegistry({schema_version: 2, type: "etaverse-world-registration", worlds: []}).valid, false);
for (const malformed of [null, [], 4, {}, {schemaVersion: "1.0.0", worlds: [null]}]) assert.equal(C.validateRegistry(malformed).valid, false);
const schema = require("../catalog.schema.json");
assert.equal(schema.properties.schemaVersion.const, C.schemaVersion);
assert.deepEqual(schema.$defs.kind.enum, catalog.categories.map(category => category.id));
console.log("PASS real-place catalog: campus compatibility, image provenance, actual geography, independent source requirements, rejected fictional and local demos, deployment evidence, URL policy and protected saves");
