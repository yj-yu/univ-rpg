/* Reviewed virtual reconstructions of real places. Submitted code is never loaded here. */
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.EtaverseCatalog = api;
})(typeof window !== "undefined" ? window : null, function () {
  "use strict";
  const VERSION = "1.0.0";
  const KINDS = ["campus", "village", "city", "nature", "school", "company", "military", "memory", "other"];
  const MODES = ["exploration", "story", "tycoon", "mystery", "cooperative", "minigames", "roleplay", "other"];
  const TITLES = {
    campus: ["캠퍼스", "Campuses"], village: ["마을", "Towns"], city: ["도시", "Cities"],
    nature: ["자연과 여행", "Nature and travel"], school: ["학교", "Schools"], company: ["일터", "Workplaces"],
    military: ["군 관련 공개 장소", "Public military heritage"], memory: ["역사적 장소", "Historic places"],
    other: ["다른 장소", "Other places"]
  };
  const ALIASES = {town: "village"};
  const own = (object, key) => Object.prototype.hasOwnProperty.call(object, key);
  const record = value => !!value && typeof value === "object" && !Array.isArray(value) && (Object.getPrototypeOf(value) === Object.prototype || Object.getPrototypeOf(value) === null);
  const text = (value, limit) => typeof value === "string" && value.length > 0 && value.length <= limit && value.trim() === value && !/[\u0000-\u001f\u007f<>]/.test(value);
  const id = value => text(value, 64) && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value) && value.length >= 2;
  const revision = value => typeof value === "string" && /^(?:[a-f0-9]{40}|[a-f0-9]{64})$/.test(value);
  const timestamp = value => typeof value === "string" && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{3})?Z$/.test(value) && Number.isFinite(Date.parse(value)) && new Date(value).toISOString() === (value.includes(".") ? value : value.slice(0, -1) + ".000Z");
  const localImage = value => typeof value === "string" && /^screenshots\/[a-z0-9][a-z0-9_-]*\.(?:webp|png|jpe?g)$/.test(value);
  const path = value => text(value, 240) && /^[a-zA-Z0-9._/-]+$/.test(value) && value.split("/").every(part => part && part !== "." && part !== "..");

  function normalizeKind(value) {
    if (typeof value !== "string") return null;
    const normalized = own(ALIASES, value) ? ALIASES[value] : value;
    return KINDS.includes(normalized) ? normalized : null;
  }

  function publicURL(value) {
    if (typeof value !== "string" || value.length > 2048 || /[\s\\\u0000-\u001f\u007f]/.test(value)) return false;
    let url;
    try { url = new URL(value); } catch (_) { return false; }
    if (url.protocol !== "https:" || url.username || url.password || url.hash || (url.port && url.port !== "443")) return false;
    const host = url.hostname.toLowerCase();
    if (!/^(?:[a-z\d](?:[a-z\d-]{0,61}[a-z\d])?\.)+[a-z][a-z\d-]{1,62}$/i.test(host)) return false;
    if (/(?:^|\.)(?:localhost|local|internal|lan|home|corp|test|invalid|onion)$/.test(host)) return false;
    for (const key of url.searchParams.keys()) if (/(?:token|auth|password|passwd|secret|credential|session|signature|api[_-]?key|access[_-]?key|^key$|^jwt$|^sig$|^code$)/i.test(key)) return false;
    return true;
  }

  function repositoryURL(value) {
    if (!publicURL(value)) return false;
    const url = new URL(value);
    return url.origin === "https://github.com" && !url.search && /^\/[a-z\d][a-z\d-]{0,38}\/[a-z\d_.-]{1,100}$/i.test(url.pathname) && !/\/\.{1,2}$/.test(url.pathname);
  }

  function publicReferenceURL(value) {
    if (publicURL(value)) return true;
    if (typeof value !== "string" || value.length > 2048 || /[\s\\\u0000-\u001f\u007f]/.test(value)) return false;
    let url;
    try { url = new URL(value); } catch (_) { return false; }
    if (!["openstreetmap.org", "www.openstreetmap.org"].includes(url.hostname)) return false;
    const map = /^#map=(\d{1,2})\/(-?\d+(?:\.\d+)?)\/(-?\d+(?:\.\d+)?)$/.exec(url.hash);
    if (!map || Number(map[1]) > 22 || Math.abs(Number(map[2])) > 90 || Math.abs(Number(map[3])) > 180) return false;
    url.hash = "";
    return publicURL(url.href);
  }

  function pinnedSourceURL(value, repository, sha) {
    if (!publicURL(value) || !repositoryURL(repository) || !revision(sha)) return false;
    const url = new URL(value);
    if (url.search) return false;
    return value === repository + "/commit/" + sha ||
      (value.startsWith(repository + "/blob/" + sha + "/") && path(value.slice((repository + "/blob/" + sha + "/").length)));
  }

  function localized(value, limit) {
    return record(value) && Object.keys(value).length === 2 && text(value.ko, limit) && text(value.en, limit);
  }

  function validateRegistry(document) {
    const errors = [];
    const add = (where, message) => errors.push(where + ": " + message);
    const shape = (value, required, optional, where) => {
      if (!record(value)) { add(where, "expected an object"); return false; }
      for (const key of required) if (!own(value, key)) add(where + "." + key, "required");
      for (const key of Object.keys(value)) if (!required.includes(key) && !optional.includes(key)) add(where, "unexpected field");
      return true;
    };
    if (!shape(document, ["schemaVersion", "worlds"], [], "catalog")) return {valid: false, errors};
    if (document.schemaVersion !== VERSION) add("catalog.schemaVersion", "unsupported version");
    if (!Array.isArray(document.worlds) || document.worlds.length > 1000) {
      add("catalog.worlds", "expected at most 1000 reviewed entries");
      return {valid: false, errors};
    }
    const ids = new Set(), saveNamespaces = new Set(), repositories = new Set();
    document.worlds.forEach((world, index) => {
      const at = "worlds[" + index + "]";
      if (!shape(world, ["id", "kind", "basis", "geography", "title", "summary", "stage", "gameModes", "entry", "source", "review", "deployment", "capabilities", "save"], ["short", "location", "color", "screenshots"], at)) return;
      if (!id(world.id)) add(at + ".id", "invalid stable ID");
      else if (ids.has(world.id)) add(at + ".id", "duplicate stable ID");
      else ids.add(world.id);
      if (!KINDS.includes(world.kind)) add(at + ".kind", "use a canonical world kind");
      if (world.basis !== "real-place") add(at + ".basis", "the public directory accepts real places only");
      if (shape(world.geography, ["placeName", "latitude", "longitude", "referenceUrls"], [], at + ".geography")) {
        const geography = world.geography;
        if (!localized(geography.placeName, 120)) add(at + ".geography.placeName", "Korean and English names of the actual place are required");
        if (!Number.isFinite(geography.latitude) || geography.latitude < -90 || geography.latitude > 90) add(at + ".geography.latitude", "latitude must be between -90 and 90");
        if (!Number.isFinite(geography.longitude) || geography.longitude < -180 || geography.longitude > 180) add(at + ".geography.longitude", "longitude must be between -180 and 180");
        if (!Array.isArray(geography.referenceUrls) || !geography.referenceUrls.length || geography.referenceUrls.length > 12 || new Set(geography.referenceUrls).size !== geography.referenceUrls.length || geography.referenceUrls.some(url => !publicReferenceURL(url))) add(at + ".geography.referenceUrls", "public map or location evidence is required");
      }
      for (const key of ["title", "summary"]) if (!localized(world[key], key === "title" ? 120 : 600)) add(at + "." + key, "Korean and English text required");
      for (const key of ["short", "location"]) if (own(world, key) && !localized(world[key], 120)) add(at + "." + key, "invalid localized text");
      if (!["preview", "published", "archived"].includes(world.stage)) add(at + ".stage", "only reviewed real-place previews, publications and archives belong here");
      if (!Array.isArray(world.gameModes) || !world.gameModes.length || world.gameModes.length > MODES.length || new Set(world.gameModes).size !== world.gameModes.length || world.gameModes.some(mode => !MODES.includes(mode))) add(at + ".gameModes", "invalid game modes");
      if (own(world, "color") && !/^#[0-9a-f]{6}$/i.test(world.color)) add(at + ".color", "invalid color");
      if (shape(world.entry, ["url"], [], at + ".entry")) {
        if (!publicURL(world.entry.url)) add(at + ".entry.url", "an independently deployed public HTTPS place experience is required");
        else { const entry = new URL(world.entry.url); let entryPath = entry.pathname; try { entryPath = decodeURIComponent(entryPath); } catch (_) {} if (entry.hostname === "yj-yu.github.io" && /^\/univ-rpg(?:\/|$)/i.test(entryPath)) add(at + ".entry.url", "the directory hub is not a place deployment"); }
      }
      if (shape(world.source, ["repository", "revision", "integration", "license"], [], at + ".source")) {
        const source = world.source;
        if (!repositoryURL(source.repository)) add(at + ".source.repository", "expected a public GitHub repository URL");
        else if (source.repository.toLowerCase() === "https://github.com/yj-yu/univ-rpg" || source.repository.toLowerCase() === "https://github.com/yj-yu/univ-rpg.git") add(at + ".source.repository", "a place needs its own source repository, separate from the directory hub");
        else { const key = source.repository.toLowerCase().replace(/\.git$/, ""); if (repositories.has(key)) add(at + ".source.repository", "each listed place must have its own source repository"); else repositories.add(key); }
        if (!revision(source.revision)) add(at + ".source.revision", "full lowercase commit SHA required");
        if (!["original", "fork", "selective-copy", "external-link"].includes(source.integration)) add(at + ".source.integration", "invalid integration method");
        if (source.license !== null) {
          if (shape(source.license, ["identifier", "termsUrl"], [], at + ".source.license")) {
            if (!text(source.license.identifier, 100)) add(at + ".source.license.identifier", "required");
            if (!publicURL(source.license.termsUrl)) add(at + ".source.license.termsUrl", "public HTTPS permission evidence required");
          }
        } else if (["fork", "selective-copy"].includes(source.integration)) add(at + ".source.license", "copying requires reviewed permission evidence");
      }
      if (shape(world.review, ["decision", "checkedAt", "evidence"], [], at + ".review")) {
        if (!["accept", "partial"].includes(world.review.decision)) add(at + ".review.decision", "a maintainer-reviewed admission is required");
        if (!timestamp(world.review.checkedAt)) add(at + ".review.checkedAt", "UTC review time required");
        if (!Array.isArray(world.review.evidence) || !world.review.evidence.length || world.review.evidence.length > 20 || new Set(world.review.evidence).size !== world.review.evidence.length || world.review.evidence.some(url => !publicURL(url))) add(at + ".review.evidence", "bounded public review evidence required");
        else {
          if (!world.review.evidence.some(url => pinnedSourceURL(url, world.source?.repository, world.source?.revision))) add(at + ".review.evidence", "include evidence pinned to the reviewed source revision");
        }
      }
      if (shape(world.deployment, ["state", "evidenceUrl", "checkedAt", "revision"], [], at + ".deployment")) {
        const deploy = world.deployment;
        if (!["success", "pending", "failed", "unverified"].includes(deploy.state)) add(at + ".deployment.state", "invalid captured deployment state");
        if (deploy.state === "unverified") {
          if (deploy.evidenceUrl !== null || deploy.checkedAt !== null || deploy.revision !== null) add(at + ".deployment", "unverified deployment must not claim evidence or a deployed revision");
        } else {
          if (!publicURL(deploy.evidenceUrl)) add(at + ".deployment.evidenceUrl", "deployment evidence required");
          if (!timestamp(deploy.checkedAt)) add(at + ".deployment.checkedAt", "UTC observation time required");
          if (!revision(deploy.revision) || deploy.revision !== world.source?.revision) add(at + ".deployment.revision", "deployment must refer to the reviewed source revision");
        }
        if (world.stage === "published" && deploy.state !== "success") add(at + ".stage", "published entries require successful captured deployment evidence");
      }
      if (shape(world.capabilities, ["multiplayer", "editor", "passport", "saveExport"], [], at + ".capabilities")) {
        for (const value of Object.values(world.capabilities)) if (value !== null && typeof value !== "boolean") add(at + ".capabilities", "use confirmed booleans or null for unknown");
      }
      if (shape(world.save, ["namespace", "version", "migrationPolicy"], ["sharedPassportVersion"], at + ".save")) {
        if (!text(world.save.namespace, 80) || !/^[a-z0-9][a-z0-9._-]+$/.test(world.save.namespace)) add(at + ".save.namespace", "invalid save namespace");
        else if (world.save.namespace === "univ.passport.v1" || saveNamespaces.has(world.save.namespace)) add(at + ".save.namespace", "world saves must not overwrite another world or the shared passport");
        else saveNamespaces.add(world.save.namespace);
        if (!Number.isSafeInteger(world.save.version) || world.save.version < 1) add(at + ".save.version", "positive version required");
        if (world.save.migrationPolicy !== "preserve-existing") add(at + ".save.migrationPolicy", "this directory does not perform save migrations");
        if (own(world.save, "sharedPassportVersion") && !text(world.save.sharedPassportVersion, 40)) add(at + ".save.sharedPassportVersion", "invalid passport contract");
        if (world.capabilities?.passport === true && !text(world.save.sharedPassportVersion, 40)) add(at + ".save.sharedPassportVersion", "confirmed passport support needs its contract version");
      }
      if (own(world, "screenshots")) {
        if (!Array.isArray(world.screenshots) || world.screenshots.length > 12) add(at + ".screenshots", "at most 12 verified images allowed");
        else world.screenshots.forEach((shot, shotIndex) => {
          const where = at + ".screenshots[" + shotIndex + "]";
          if (!shape(shot, ["src", "source", "ko", "en", "kind"], [], where)) return;
          if (!localImage(shot.src)) add(where + ".src", "local screenshot file required");
          if (!publicURL(shot.source) || !/^https:\/\/github\.com\/[^/]+\/[^/]+\/blob\/(?:[a-f0-9]{40}|[a-f0-9]{64})\//.test(shot.source)) add(where + ".source", "immutable source URL required");
          if (!text(shot.ko, 240) || !text(shot.en, 240)) add(where, "bilingual image descriptions required");
          if (!["gameplay", "render"].includes(shot.kind)) add(where + ".kind", "describe gameplay or render evidence accurately");
        });
      }
    });
    return {valid: errors.length === 0, errors};
  }

  function failure(errors) {
    const error = new Error("Catalog metadata validation failed: " + errors.join("; "));
    error.name = "CatalogValidationError";
    error.errors = errors;
    return error;
  }

  function capturedDeployment(stat, generatedAt, repository) {
    const deploy = record(stat?.deploy) ? stat.deploy : null;
    const evidence = publicURL(deploy?.url) && deploy.url.startsWith(repository + "/actions/runs/") && /^\d+$/.test(deploy.url.slice((repository + "/actions/runs/").length)) ? deploy.url : null;
    if (!evidence || !timestamp(deploy?.date)) return {state: "unverified", evidenceUrl: null, checkedAt: generatedAt};
    let state = "unverified";
    if (deploy?.status === "completed" && deploy.conclusion === "success") state = "success";
    else if (deploy && ["queued", "requested", "waiting", "pending", "in_progress"].includes(deploy.status)) state = "pending";
    else if (deploy?.status === "completed" && ["failure", "timed_out", "cancelled", "action_required", "stale", "startup_failure"].includes(deploy.conclusion)) state = "failed";
    return {state, evidenceUrl: evidence, checkedAt: deploy.date};
  }

  function campusEntry(game, owner, status, generatedAt) {
    if (!record(game) || !id(game.id) || !text(game.repo, 100) || !/^[a-z\d_.-]+$/i.test(game.repo) || !publicURL(game.url)) throw failure(["campus catalog contains an invalid ID, repository or entry URL"]);
    if (!record(game.ko) || !record(game.en) || !text(game.ko.name, 120) || !text(game.en.name, 120) || !text(game.ko.blurb, 600) || !text(game.en.blurb, 600)) throw failure(["campus catalog needs Korean and English descriptions"]);
    const stat = record(status?.repos) && own(status.repos, game.repo) && record(status.repos[game.repo]) ? status.repos[game.repo] : {};
    const repository = "https://github.com/" + owner + "/" + game.repo;
    if (!repositoryURL(repository)) throw failure(["campus catalog contains an invalid repository"]);
    const deployment = capturedDeployment(stat, generatedAt, repository);
    const sha = revision(stat.last?.sha) ? stat.last.sha : null;
    const shots = (Array.isArray(game.screenshots) ? game.screenshots : []).filter(shot => record(shot) && localImage(shot.src) && publicURL(shot.source) && /^https:\/\/github\.com\/[^/]+\/[^/]+\/blob\/(?:[a-f0-9]{40}|[a-f0-9]{64})\//.test(shot.source) && text(shot.ko, 240) && text(shot.en, 240) && ["gameplay", "render"].includes(shot.kind)).map(shot => ({src: shot.src, source: shot.source, ko: shot.ko, en: shot.en, kind: shot.kind}));
    return {
      id: game.id, category: "campus", kind: "campus", basis: "real-place",
      geography: {placeName: {ko: game.ko.name, en: game.en.name}, latitude: Number.isFinite(game.lat) && Math.abs(game.lat) <= 90 ? game.lat : null, longitude: Number.isFinite(game.lon) && Math.abs(game.lon) <= 180 ? game.lon : null, referenceUrls: []},
      title: {ko: game.ko.name, en: game.en.name}, short: {ko: text(game.ko.short, 120) ? game.ko.short : game.ko.name, en: text(game.en.short, 120) ? game.en.short : game.en.name},
      summary: {ko: game.ko.blurb, en: game.en.blurb}, location: {ko: text(game.ko.campus, 120) ? game.ko.campus : "캠퍼스", en: text(game.en.campus, 120) ? game.en.campus : "Campus"},
      stage: !game.wip && deployment.state === "success" ? "published" : "preview",
      entryUrl: game.url, sourceUrl: sha ? repository + "/tree/" + sha : repository, revision: sha,
      gameModes: ["exploration"], screenshots: shots, color: /^#[0-9a-f]{6}$/i.test(game.color) ? game.color : "#294c56",
      legacyCampus: true, repo: game.repo, canPlay: true, canRecommend: !game.wip && deployment.state === "success",
      deployment, source: {repository, revision: sha, integration: "external-link", license: null},
      capabilities: {multiplayer: null, editor: null, passport: null, saveExport: null}, save: null
    };
  }

  function worldEntry(world) {
    const copy = JSON.parse(JSON.stringify(world));
    return {
      id: copy.id, category: copy.kind, kind: copy.kind, basis: copy.basis, geography: copy.geography,
      title: copy.title, short: copy.short || {...copy.title}, summary: copy.summary,
      location: copy.location || {...copy.geography.placeName},
      stage: copy.stage, entryUrl: copy.entry.url, sourceUrl: copy.source.repository + "/tree/" + copy.source.revision,
      revision: copy.source.revision, gameModes: copy.gameModes, screenshots: copy.screenshots || [], color: copy.color || "#294c56",
      legacyCampus: false, repo: copy.source.repository.slice(copy.source.repository.lastIndexOf("/") + 1),
      canPlay: copy.stage !== "archived", canRecommend: copy.stage === "published" && copy.deployment.state === "success",
      deployment: {state: copy.deployment.state, evidenceUrl: copy.deployment.evidenceUrl, checkedAt: copy.deployment.checkedAt},
      source: copy.source, capabilities: copy.capabilities, save: copy.save
    };
  }

  function create(gamesDocument, worldsDocument, statusDocument) {
    const registry = worldsDocument || {schemaVersion: VERSION, worlds: []};
    const validation = validateRegistry(registry);
    if (!validation.valid) throw failure(validation.errors);
    if (!record(gamesDocument) || !/^[a-z\d][a-z\d-]{0,38}$/i.test(gamesDocument.owner) || !Array.isArray(gamesDocument.games) || gamesDocument.games.length > 1000) throw failure(["campus catalog is invalid"]);
    const generatedAt = timestamp(statusDocument?.generated) ? statusDocument.generated : null;
    const entries = gamesDocument.games.map(game => campusEntry(game, gamesDocument.owner, statusDocument, generatedAt)).concat(registry.worlds.map(worldEntry));
    const ids = new Set(), repositories = new Set();
    for (const entry of entries) {
      if (ids.has(entry.id)) throw failure(["world ID collides with an existing campus or world"]); ids.add(entry.id);
      const repository = entry.source.repository.toLowerCase().replace(/\.git$/, "");
      if (repositories.has(repository)) throw failure(["source repository already belongs to a listed place"]); repositories.add(repository);
    }
    const categories = KINDS.map(kind => ({id: kind, title: {ko: TITLES[kind][0], en: TITLES[kind][1]}, count: entries.filter(entry => entry.category === kind).length}));
    return {
      schemaVersion: VERSION, entries, categories, generatedAt,
      counts: {total: entries.length, campus: entries.filter(entry => entry.legacyCampus).length, worlds: entries.filter(entry => !entry.legacyCampus).length, prototypes: 0, published: entries.filter(entry => entry.stage === "published").length, recommendable: entries.filter(entry => entry.canRecommend).length}
    };
  }
  return {create, validateRegistry, normalizeKind, publicURL, publicReferenceURL, schemaVersion: VERSION};
});
