/* Read-only activity data for the reviewed directory. No source code is loaded. */
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.EtaverseActivity = api;
})(typeof window !== "undefined" ? window : null, function () {
  "use strict";
  const own = (object, key) => Object.prototype.hasOwnProperty.call(object, key);
  const record = value => !!value && typeof value === "object" && !Array.isArray(value);
  const kinds = new Set(["campus", "village", "city", "nature", "school", "company", "military", "memory", "other"]);
  const metrics = ["commits", "week", "stars", "forks", "issues"];

  function text(value, fallback) {
    return typeof value === "string" && value.trim() ? value : fallback;
  }

  function timestamp(value) {
    if (typeof value !== "string") return null;
    const parts = /^(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2})(?:\.(\d{1,3}))?(Z|[+-]\d{2}:\d{2})$/.exec(value);
    if (!parts) return null;
    const local = parts[1] + "." + (parts[2] || "").padEnd(3, "0") + "Z";
    const check = new Date(local), actual = new Date(value);
    // Date.parse accepts some impossible calendar dates by rolling them forward.
    if (!Number.isFinite(check.getTime()) || check.toISOString() !== local || !Number.isFinite(actual.getTime())) return null;
    return actual.toISOString();
  }

  function repository(value) {
    if (typeof value !== "string") return null;
    const match = /^https:\/\/github\.com\/([a-z\d](?:[a-z\d-]{0,37}[a-z\d])?)\/([a-z\d_.-]{1,100})\/?$/i.exec(value);
    if (!match) return null;
    const owner = match[1], repo = match[2].replace(/\.git$/i, "");
    if (!repo || repo === "." || repo === "..") return null;
    const fullName = owner + "/" + repo;
    return {id: fullName.toLowerCase(), fullName, owner, repo, sourceUrl: "https://github.com/" + fullName};
  }

  function copy(value) {
    if (Array.isArray(value)) return value.map(copy);
    if (record(value)) return Object.fromEntries(Object.keys(value).map(key => [key, copy(value[key])]));
    return typeof value === "function" ? undefined : value;
  }

  function create(gamesDoc, worldsDoc, statusDoc) {
    const cfg = record(gamesDoc) ? gamesDoc : {}, document = record(statusDoc) ? statusDoc : {};
    const games = Array.isArray(cfg.games) ? cfg.games : [], worlds = record(worldsDoc) && Array.isArray(worldsDoc.worlds) ? worldsDoc.worlds : [];
    const canonical = record(document.repositories) ? document.repositories : {}, legacy = record(document.repos) ? document.repos : {};
    const repositories = [], indexed = new Map(), gameRepositories = new Map();

    function add(parts, title, kind, legacyRepo) {
      if (!parts) return null;
      if (indexed.has(parts.id)) return indexed.get(parts.id);
      // An explicit new-format error or empty record must not revive old data.
      let observed = own(canonical, parts.id) ? canonical[parts.id] : legacyRepo && own(legacy, legacyRepo) ? legacy[legacyRepo] : null;
      const row = {...parts, title: {ko: text(title.ko, parts.fullName), en: text(title.en, parts.fullName)}, kind, status: record(observed) ? copy(observed) : {}};
      repositories.push(row); indexed.set(row.id, row);
      return row;
    }

    games.forEach(game => {
      if (!record(game) || typeof cfg.owner !== "string" || typeof game.repo !== "string") return;
      const parts = repository("https://github.com/" + cfg.owner + "/" + game.repo);
      const row = add(parts, {ko: game.ko?.name || game.name, en: game.en?.name}, "campus", game.repo);
      if (row && typeof game.id === "string" && !gameRepositories.has(game.id)) gameRepositories.set(game.id, row);
    });
    worlds.forEach(world => {
      if (!record(world)) return;
      const parts = repository(world.source?.repository);
      add(parts, record(world.title) ? world.title : {}, kinds.has(world.kind) ? world.kind : "other", null);
    });
    if (typeof cfg.owner === "string" && typeof cfg.hub === "string") {
      add(repository("https://github.com/" + cfg.owner + "/" + cfg.hub), {ko: "에타버스 허브", en: "ETAVERSE Hub"}, "hub", null);
    }

    const descriptions = new Map();
    (Array.isArray(cfg.news) ? cfg.news : []).forEach(item => {
      if (!record(item) || typeof item.sha !== "string" || !/^[a-f\d]{40}$/i.test(item.sha) || !text(item.ko, null) || !text(item.en, null)) return;
      const source = gameRepositories.get(item.id);
      if (source) descriptions.set(source.id + ":" + item.sha.toLowerCase(), {ko: item.ko, en: item.en});
    });

    const commits = [];
    repositories.forEach(source => {
      const observed = source.status;
      const rows = Array.isArray(observed.recent) ? observed.recent : observed.last ? [observed.last] : [];
      const unique = new Map();
      rows.forEach(item => {
        if (!record(item) || typeof item.sha !== "string" || !/^[a-f\d]{7,40}$/i.test(item.sha) || typeof item.msg !== "string" || !item.msg.trim()) return;
        const date = timestamp(item.date);
        if (!date) return;
        const sha = item.sha.toLowerCase(), key = source.id + ":" + sha;
        if (unique.has(sha)) return;
        const commit = {key, repositoryId: source.id, fullName: source.fullName, sha, message: item.msg, date, url: source.sourceUrl + "/commit/" + sha};
        if (sha.length === 40 && descriptions.has(key)) commit.summary = {...descriptions.get(key)};
        unique.set(sha, commit);
      });
      // The old snapshot used short SHAs. Prefer its full form when both exist.
      for (const [sha, commit] of unique) {
        if (sha.length < 40 && Array.from(unique.keys()).some(other => other.length > sha.length && other.startsWith(sha))) continue;
        commits.push(commit);
      }
    });
    commits.sort((a, b) => Date.parse(b.date) - Date.parse(a.date) || a.repositoryId.localeCompare(b.repositoryId) || a.sha.localeCompare(b.sha));

    const summary = {repositoryCount: repositories.length};
    metrics.forEach(metric => {
      let value = 0, known = 0, overflow = false;
      repositories.forEach(source => {
        const amount = source.status[metric];
        if (!Number.isSafeInteger(amount) || amount < 0) return;
        known++;
        if (value > Number.MAX_SAFE_INTEGER - amount) overflow = true;
        else value += amount;
      });
      summary[metric] = {value: known && !overflow ? value : null, known, total: repositories.length};
    });
    return {repositories, commits, summary, generated: timestamp(document.generated), weekStart: timestamp(document.weekStart)};
  }

  return {create};
});
