// tools/status.mjs: 각 게임 저장소의 오픈소스 현황을 모아 status.json 으로 쓴다.
// GitHub Actions 에서 GITHUB_TOKEN 으로 돈다(배포 때, 그리고 한 시간마다). 손으로: GITHUB_TOKEN=... node tools/status.mjs
import fs from "node:fs";
const cfg = JSON.parse(fs.readFileSync(new URL("../games.json", import.meta.url)));
const H = { "accept": "application/vnd.github+json", "user-agent": "univ-rpg-status" };
if (process.env.GITHUB_TOKEN) H.authorization = "Bearer " + process.env.GITHUB_TOKEN;
async function gh(path) {
  const r = await fetch("https://api.github.com/" + path, { headers: H });
  if (!r.ok) throw new Error(path + " " + r.status);
  return { body: await r.json(), link: r.headers.get("link") || "" };
}
const lastPage = link => { const m = /[?&]page=(\d+)>; rel="last"/.exec(link); return m ? +m[1] : null; };
// 이번 주(한국 시각 월요일 0시부터) 커밋 수: 허브의 "다 같이 목표"에 쓴다
const KST = 9 * 3600e3, now = Date.now(), d = new Date(now + KST), dow = (d.getUTCDay() + 6) % 7;
const weekStart = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() - dow) - KST).toISOString();
const out = { generated: new Date().toISOString(), weekStart, repos: {} };
for (const g of cfg.games) {
  const full = cfg.owner + "/" + g.repo, s = {};
  try {
    const { body: r } = await gh("repos/" + full);
    Object.assign(s, { stars: r.stargazers_count, forks: r.forks_count, watchers: r.subscribers_count, issues: r.open_issues_count,
      pushed: r.pushed_at, created: r.created_at, size: r.size, lang: r.language, license: r.license && r.license.spdx_id, topics: r.topics, homepage: r.homepage });
    const c = await gh("repos/" + full + "/commits?per_page=1");
    const c0 = c.body[0];
    s.commits = lastPage(c.link) || c.body.length;
    try { const wk = await gh("repos/" + full + "/commits?per_page=1&since=" + weekStart); s.week = lastPage(wk.link) || wk.body.length; } catch (e) {}
    if (c0) s.last = { sha: c0.sha.slice(0, 7), msg: (c0.commit.message || "").split("\n")[0].slice(0, 90), date: c0.commit.committer.date };
    try {
      const recent = await gh("repos/" + full + "/commits?per_page=3");
      s.recent = recent.body.filter(x => x.sha && x.commit?.committer?.date).map(x => ({
        sha: x.sha, msg: (x.commit.message || "").split("\n")[0].slice(0, 160), date: x.commit.committer.date
      }));
    } catch (e) {}
    const w = await gh("repos/" + full + "/actions/runs?per_page=10&branch=" + (r.default_branch || "main"));
    // 테스트나 별도 서버 배포 성공을 게임 Pages 배포 성공으로 집계하지 않는다.
    const run = (w.body.workflow_runs || []).find(x => /\bpages\b/i.test((x.name || "") + " " + (x.path || "")));
    if (run) s.deploy = { status: run.status, conclusion: run.conclusion, date: run.updated_at, url: run.html_url };
    try { const p = await gh("repos/" + full + "/contributors?per_page=1&anon=1"); s.contributors = lastPage(p.link) || p.body.length; } catch (e) {}
  } catch (e) { s.error = String(e.message || e); }
  out.repos[g.repo] = s;
  console.log(g.repo, JSON.stringify(s).slice(0, 160));
}
// 공개 제안 본문이나 사진은 복제하지 않는다. 관리자 라벨과 동의한 닉네임만 기록한다.
function issueField(body, heading) {
  const lines = String(body || "").split(/\r?\n/);
  const i = lines.findIndex(l => l.startsWith("### " + heading));
  if (i < 0) return "";
  for (const line of lines.slice(i+1)) {
    if (line.startsWith("### ")) return "";
    if (line.trim()) return line.trim() === "_No response_" ? "" : line.trim();
  }
  return "";
}
try {
  const items = [], full = cfg.owner + "/" + (cfg.hub || "univ-rpg");
  let partial = false;
  for (let page=1;page<=3;page++) {
    const res = await gh("repos/" + full + "/issues?state=all&sort=updated&direction=desc&per_page=100&page=" + page);
    for (const it of res.body) {
      const labels = (it.labels || []).map(l => l.name);
      if (it.pull_request || !(/^\[World update\]/i.test(it.title || "") || labels.includes("world-update"))) continue;
      const done = it.state === "closed" && it.state_reason !== "not_planned" && labels.includes("world-implemented");
      const stage = done ? "done" : it.state === "closed" ? "closed" : labels.includes("world-review") ? "review" : "received";
      const credit = done ? issueField(it.body,"공개 기여자 이름") : "";
      items.push({number:it.number,stage,title:String(it.title || "").replace(/^\[World update\]\s*/i,"").slice(0,120),campus:issueField(it.body,"학교 및 캠퍼스").slice(0,80),credit:/^[\p{L}\p{N}_-]{1,32}$/u.test(credit) ? credit : ""});
    }
    if (!res.link.includes('rel="next"')) break;
    if (page===3) partial=true;
  }
  out.workshop = {items,partial};
} catch (e) { console.log("world contribution status unavailable"); }
fs.writeFileSync(new URL("../status.json", import.meta.url), JSON.stringify(out, null, 1));
