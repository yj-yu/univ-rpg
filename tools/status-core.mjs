// Public repository metadata only. Do not persist commit authors, issue bodies or photos.
const OWNER = /^[a-z\d](?:[a-z\d-]{0,37}[a-z\d])?$/i;
const REPO = /^[a-z\d_.-]{1,100}$/i;
const SHA = /^[a-f\d]{40}$/i;
const number = value => Number.isSafeInteger(value) && value >= 0;
function date(value) {
  if (typeof value !== "string") return false;
  const parts = /^(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2})(?:\.(\d{1,3}))?(Z|[+-]\d{2}:\d{2})$/.exec(value);
  if (!parts) return false;
  const local = parts[1] + "." + (parts[2] || "").padEnd(3, "0") + "Z";
  const check = new Date(local), actual = new Date(value);
  return Number.isFinite(check.getTime()) && check.toISOString() === local && Number.isFinite(actual.getTime());
}

export function repositoryIdentity(owner, repo) {
  if (typeof owner !== "string" || !OWNER.test(owner) || typeof repo !== "string" || !REPO.test(repo) || repo === "." || repo === "..") throw new Error("Invalid GitHub repository identity");
  const key = owner.toLowerCase() + "/" + repo.toLowerCase();
  return {key, owner: owner.toLowerCase(), repo: repo.toLowerCase(), url: "https://github.com/" + key};
}

export function parseRepositoryURL(value) {
  // Check original text before URL parsing can normalize traversal or encoded separators.
  const match = typeof value === "string" && /^https:\/\/github\.com\/([^/]+)\/([^/]+)\/?$/i.exec(value);
  if (!match) throw new Error("Expected a public GitHub HTTPS repository URL");
  return repositoryIdentity(match[1], match[2].replace(/\.git$/i, ""));
}

export function repositoryTargets(games, worlds = {worlds: []}) {
  if (!games || !Array.isArray(games.games) || !worlds || !Array.isArray(worlds.worlds)) throw new Error("Invalid repository catalog");
  const hub = repositoryIdentity(games.owner, games.hub || "univ-rpg"), byKey = new Map();
  function add(identity, legacyRepo, worldId, isHub = false) {
    let row = byKey.get(identity.key);
    if (!row) { row = {...identity, legacyRepos: [], worldIds: [], hub: false}; byKey.set(identity.key, row); }
    if (legacyRepo && !row.legacyRepos.includes(legacyRepo)) row.legacyRepos.push(legacyRepo);
    if (typeof worldId === "string" && !row.worldIds.includes(worldId)) row.worldIds.push(worldId);
    row.hub ||= isHub;
  }
  for (const game of games.games) add(repositoryIdentity(games.owner, game?.repo), game.repo, game.id);
  for (const world of worlds.worlds) add(parseRepositoryURL(world?.source?.repository), null, world.id);
  add(hub, null, null, true);
  return Array.from(byKey.values());
}

export function weekStartKST(now = Date.now()) {
  const local = new Date(now + 9 * 3600e3), monday = (local.getUTCDay() + 6) % 7;
  return new Date(Date.UTC(local.getUTCFullYear(), local.getUTCMonth(), local.getUTCDate() - monday) - 9 * 3600e3).toISOString();
}

export function commitRecord(commit) {
  if (!commit || typeof commit.sha !== "string" || !SHA.test(commit.sha) || !date(commit.commit?.committer?.date) || typeof commit.commit?.message !== "string") return null;
  return {sha: commit.sha, msg: commit.commit.message.split(/\r\n|\n|\r/, 1)[0], date: commit.commit.committer.date};
}

export function listCount(body, link, pathname, repositoryId) {
  if (!Array.isArray(body) || body.length > 1) throw new Error("Invalid list response");
  const links = [...String(link || "").matchAll(/<([^>]+)>;\s*rel="([^"]+)"/g)];
  const last = links.find(item => item[2].split(/\s+/).includes("last"));
  if (last) {
    const url = new URL(last[1]);
    // GitHub may use its stable numeric repository route in pagination headers.
    const endpoint = pathname.split("/").at(-1);
    const numericPath = number(repositoryId) && repositoryId > 0 ? "/repositories/" + repositoryId + "/" + endpoint : null;
    const matchesRepository = url.pathname.toLowerCase() === pathname.toLowerCase() || url.pathname === numericPath;
    if (url.origin !== "https://api.github.com" || url.username || url.password || url.hash || !matchesRepository || body.length !== 1 || url.searchParams.get("per_page") !== "1" || !/^[1-9]\d*$/.test(url.searchParams.get("page") || "")) throw new Error("Invalid pagination response");
    const count = Number(url.searchParams.get("page"));
    if (!Number.isSafeInteger(count)) throw new Error("Invalid pagination response");
    return count;
  }
  if (links.some(item => item[2].split(/\s+/).includes("next")) || /rel="last"/.test(link || "")) throw new Error("Incomplete pagination response");
  return body.length;
}

export function metadataRecord(body, identity) {
  if (!body || typeof body !== "object" || body.private !== false || String(body.full_name || "").toLowerCase() !== identity.key) throw new Error("Public repository identity not confirmed");
  const row = {}, missing = [];
  for (const [key, original] of Object.entries({stars: "stargazers_count", forks: "forks_count", watchers: "subscribers_count", issues: "open_issues_count", size: "size"})) {
    if (number(body[original])) row[key] = body[original]; else missing.push(key);
  }
  for (const [key, original] of [["pushed", "pushed_at"], ["created", "created_at"]]) if (date(body[original])) row[key] = body[original];
  if (typeof body.language === "string" || body.language === null) row.lang = body.language;
  if (body.license === null) row.license = null;
  else if (typeof body.license?.spdx_id === "string") row.license = body.license.spdx_id;
  if (Array.isArray(body.topics)) row.topics = body.topics.filter(value => typeof value === "string");
  if (typeof body.homepage === "string" || body.homepage === null) row.homepage = body.homepage;
  return {row, missing};
}

export function pagesRecord(body, identity) {
  if (!Array.isArray(body?.workflow_runs)) throw new Error("Invalid workflow response");
  const run = body.workflow_runs.find(value => /\bpages\b/i.test((value?.name || "") + " " + (value?.path || "")));
  if (!run) return null;
  const base = "https://github.com/" + identity.key + "/actions/runs/";
  if (typeof run.html_url !== "string" || !run.html_url.toLowerCase().startsWith(base) || !/^\d+$/.test(run.html_url.slice(base.length)) || !date(run.updated_at) || !["queued", "in_progress", "completed", "waiting", "pending", "requested"].includes(run.status)) throw new Error("Invalid workflow response");
  const conclusions = ["success", "failure", "neutral", "cancelled", "skipped", "timed_out", "action_required", "stale", "startup_failure"];
  if (run.conclusion !== null && !conclusions.includes(run.conclusion)) throw new Error("Invalid workflow response");
  const row = {status: run.status, conclusion: run.conclusion, date: run.updated_at, url: run.html_url};
  if (typeof run.head_sha === "string" && SHA.test(run.head_sha)) row.revision = run.head_sha;
  return row;
}

export function safeError(error) {
  // Never copy arbitrary exceptions, headers or server response bodies into public data.
  const message = String(error?.message || "");
  if (/^HTTP \d{3}$/.test(message)) return message;
  const allowed = ["request timed out", "request failed", "Invalid JSON response", "Invalid list response", "Invalid pagination response", "Incomplete pagination response", "Invalid commit response", "Invalid workflow response", "Public repository identity not confirmed", "Default branch unavailable"];
  return allowed.includes(message) ? message : "request failed";
}

export function createGitHubReader({token, fetchImpl = fetch, timeoutMs = 12000} = {}) {
  if (!Number.isFinite(timeoutMs) || timeoutMs < 1 || timeoutMs > 60000) throw new Error("Invalid request timeout");
  const headers = {accept: "application/vnd.github+json", "user-agent": "univ-rpg-status"};
  if (token) headers.authorization = "Bearer " + token;
  return async path => {
    if (typeof path !== "string" || !path.startsWith("repos/") || /[\\#\s]/.test(path)) throw new Error("Invalid API path");
    const url = new URL(path, "https://api.github.com/");
    if (url.origin !== "https://api.github.com" || url.pathname !== "/" + path.split("?")[0] || url.username || url.password) throw new Error("Invalid API path");
    const controller = new AbortController(), timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      let response;
      try { response = await fetchImpl(url.href, {headers, signal: controller.signal, redirect: "error"}); }
      catch (_) { throw new Error(controller.signal.aborted ? "request timed out" : "request failed"); }
      if (!response.ok) throw new Error("HTTP " + response.status);
      let body;
      try { body = await response.json(); } catch (_) { throw new Error(controller.signal.aborted ? "request timed out" : "Invalid JSON response"); }
      return {body, link: response.headers.get("link") || ""};
    } finally { clearTimeout(timer); }
  };
}

// Outside pull requests: credit people other than the owner and bots. Only number, title, login, state and date are kept.
const LOGIN = /^[A-Za-z0-9](?:[A-Za-z0-9]|-(?=[A-Za-z0-9])){0,38}$/;
export function outsideRecord(pulls, identity) {
  if (!Array.isArray(pulls)) throw new Error("Invalid pull list");
  const own = identity.owner.toLowerCase(), items = [];
  for (const pr of pulls) {
    const login = pr && pr.user && pr.user.login, number = pr && pr.number;
    if (typeof login !== "string" || !LOGIN.test(login) || pr.user.type !== "User" || login.toLowerCase() === own) continue;
    if (!Number.isInteger(number) || number < 1 || typeof pr.title !== "string") continue;
    const labels = Array.isArray(pr.labels) ? pr.labels.map(l => l && l.name) : [];
    const applied = !!pr.merged_at || labels.includes("applied");
    const state = applied ? "applied" : pr.state === "open" ? "open" : null;
    if (!state) continue;
    const date = applied ? (pr.merged_at || pr.closed_at) : pr.created_at;
    if (typeof date !== "string" || !Number.isFinite(Date.parse(date))) continue;
    items.push({n: number, title: pr.title.replace(/\s+/g, " ").trim().slice(0, 120), login, state, date, url: identity.url + "/pull/" + number});
  }
  items.sort((a, b) => (a.state === b.state ? 0 : a.state === "applied" ? -1 : 1) || Date.parse(b.date) - Date.parse(a.date));
  const people = new Set(items.map(i => i.login.toLowerCase()));
  return items.length ? {applied: items.filter(i => i.state === "applied").length, open: items.filter(i => i.state === "open").length, people: people.size, top: items[0]} : null;
}

export async function collectRepository(identity, gh, weekStart, now = () => new Date().toISOString()) {
  const row = {owner: identity.owner, repo: identity.repo, url: identity.url}, errors = {}, full = identity.key;
  async function attempt(key, task) { try { await task(); } catch (error) { errors[key] = safeError(error); } }
  let metadata;
  await attempt("repository", async () => {
    const response = await gh("repos/" + full);
    const result = metadataRecord(response.body, identity); metadata = response.body;
    Object.assign(row, result.row);
    if (result.missing.length) errors.metadata = "Missing fields: " + result.missing.join(", ");
  });
  // Confirm public identity before reading any further repository data.
  if (metadata) {
    await attempt("commits", async () => {
      const result = await gh("repos/" + full + "/commits?per_page=1");
      row.commits = listCount(result.body, result.link, "/repos/" + full + "/commits", metadata.id);
      if (result.body.length) { const latest = commitRecord(result.body[0]); if (!latest) throw new Error("Invalid commit response"); row.last = latest; }
    });
    await attempt("recent", async () => {
      const result = await gh("repos/" + full + "/commits?per_page=3");
      if (!Array.isArray(result.body) || result.body.length > 3) throw new Error("Invalid commit response");
      const recent = result.body.map(commitRecord);
      if (recent.some(value => !value)) throw new Error("Invalid commit response");
      row.recent = recent;
      if (recent[0]) row.last = recent[0];
    });
    await attempt("week", async () => {
      const result = await gh("repos/" + full + "/commits?per_page=1&since=" + encodeURIComponent(weekStart));
      row.week = listCount(result.body, result.link, "/repos/" + full + "/commits", metadata.id);
    });
    await attempt("deployment", async () => {
      if (typeof metadata.default_branch !== "string" || !metadata.default_branch || metadata.default_branch.length > 255) throw new Error("Default branch unavailable");
      const result = await gh("repos/" + full + "/actions/runs?per_page=10&branch=" + encodeURIComponent(metadata.default_branch));
      const deployment = pagesRecord(result.body, identity); if (deployment) row.deploy = deployment;
    });
    await attempt("outside", async () => {
      const result = await gh("repos/" + full + "/pulls?state=all&sort=updated&direction=desc&per_page=100");
      const record = outsideRecord(result.body, identity); if (record) row.outside = record;
    });
    await attempt("contributors", async () => {
      const result = await gh("repos/" + full + "/contributors?per_page=1&anon=1");
      row.contributors = listCount(result.body, result.link, "/repos/" + full + "/contributors", metadata.id);
    });
  }
  row.checkedAt = now();
  row.collectionState = !metadata ? "failed" : Object.keys(errors).length ? "partial" : "complete";
  if (Object.keys(errors).length) { row.errors = errors; row.error = Object.entries(errors).map(([key, value]) => key + ": " + value).join("; "); }
  return row;
}

export async function mapLimited(items, limit, work) {
  if (!Number.isInteger(limit) || limit < 1 || limit > 8) throw new Error("Invalid concurrency limit");
  const results = new Array(items.length); let next = 0;
  await Promise.all(Array.from({length: Math.min(limit, items.length)}, async () => {
    for (;;) { const index = next++; if (index >= items.length) return; results[index] = await work(items[index], index); }
  }));
  return results;
}

export function statusDocument(targets, rows, {generated, weekStart}) {
  if (targets.length !== rows.length) throw new Error("Missing collection results");
  const out = {generated, weekStart, repos: Object.create(null), repositories: Object.create(null), collection: {total: targets.length, complete: 0, partial: 0, failed: 0}};
  targets.forEach((target, index) => {
    const row = rows[index];
    if (!row || row.owner + "/" + row.repo !== target.key || !["complete", "partial", "failed"].includes(row.collectionState)) throw new Error("Mismatched collection result");
    out.repositories[target.key] = row;
    out.collection[row.collectionState]++;
    for (const repo of target.legacyRepos) out.repos[repo] = row;
  });
  return out;
}
