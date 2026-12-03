#!/usr/bin/env node
// 같이 만들기 신청(collaborator 라벨 이슈) 중 관리자가 approved 라벨을 붙인 것만 모아 협업자로 초대한다.
// 기본은 미리 보기(아무것도 바꾸지 않음). 실제로 초대하려면 --go.
//   node tools/invite.mjs          # 승인된 신청과 초대할 저장소 목록만 보여 줌
//   node tools/invite.mjs --list   # 아직 처리 안 된 신청 전체 보기
//   node tools/invite.mjs --go     # 초대 보내고, 이슈에 댓글, invited 라벨, 이슈 닫기
// 필요: gh CLI 로그인(저장소 관리자 권한). 자세한 절차는 docs/COLLABORATORS.md.
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

const OWNER = "yj-yu", HUB = "univ-rpg";
const args = new Set(process.argv.slice(2));
const GO = args.has("--go"), LIST = args.has("--list");
const PERM = "push";

const gh = (a, input) => execFileSync("gh", a, { encoding: "utf8", input, stdio: ["pipe", "pipe", "inherit"] });
const api = (path) => JSON.parse(gh(["api", path]));

const games = JSON.parse(readFileSync(new URL("../games.json", import.meta.url), "utf8")).games;
const known = new Set(games.map((g) => g.repo.toLowerCase()));

function field(body, name) {
  const m = new RegExp("###\\s*" + name + "[^\\n]*\\n+([\\s\\S]*?)(?=\\n###|$)").exec(body || "");
  const v = m ? m[1].trim() : "";
  return v === "_No response_" ? "" : v;
}

function parse(issue) {
  const raw = field(issue.body, "GitHub 아이디").replace(/^@/, "").trim();
  const login = /^[A-Za-z0-9](?:[A-Za-z0-9-]{0,38})$/.test(raw) ? raw : issue.user.login;
  const picked = field(issue.body, "참여하고 싶은 캠퍼스");
  let repos = [...picked.matchAll(/([a-z0-9-]+-rpg)\b/gi)].map((m) => m[1].toLowerCase()).filter((r) => known.has(r));
  const any = /전체|Any/.test(picked);
  if (any || !repos.length) repos = []; // 전체는 관리자가 저장소를 정해야 함
  const roles = (field(issue.body, "하고 싶은 일").match(/- \[x\] [^\n]+/gi) || []).map((s) => s.replace(/- \[x\] /i, "").replace(/ \(.*\)$/, ""));
  const labels = issue.labels.map((l) => l.name);
  return { n: issue.number, url: issue.html_url, author: issue.user.login, login, repos, any, roles, labels };
}

let page = 1, all = [];
for (;;) {
  const got = api(`repos/${OWNER}/${HUB}/issues?labels=collaborator&state=open&per_page=100&page=${page}`);
  all = all.concat(got.filter((i) => !i.pull_request));
  if (got.length < 100) break;
  page++;
}
const apps = all.map(parse);

if (LIST || !apps.length) {
  console.log(`열린 신청 ${apps.length}건`);
  for (const a of apps) console.log(`#${a.n} @${a.login}${a.login !== a.author ? ` (작성 @${a.author})` : ""} [${a.labels.join(", ")}] ${a.any ? "전체" : a.repos.join(", ")} | ${a.roles.join(", ")}`);
  if (!apps.length || LIST) process.exit(0);
}

const ok = apps.filter((a) => a.labels.includes("approved") && !a.labels.includes("invited"));
if (!ok.length) { console.log("approved 라벨이 붙은 처리 대기 신청이 없습니다. 이슈에 approved 라벨을 붙이고 다시 실행하세요."); process.exit(0); }

for (const a of ok) {
  if (!a.repos.length) { console.log(`#${a.n} @${a.login}: "전체"를 골라 저장소가 정해지지 않았습니다. 이슈 본문의 캠퍼스 칸을 고치거나 손으로 초대하세요. 건너뜀.`); continue; }
  console.log(`#${a.n} @${a.login} -> ${a.repos.join(", ")} (${PERM})`);
  if (!GO) continue;
  const done = [];
  for (const r of a.repos) {
    try { gh(["api", "-X", "PUT", `repos/${OWNER}/${r}/collaborators/${a.login}`, "-f", `permission=${PERM}`]); done.push(r); }
    catch (e) { console.log(`  ${r} 초대 실패`); }
  }
  if (!done.length) continue;
  const body = `@${a.login} 협업자 초대를 보냈어요: ${done.map((r) => "`" + r + "`").join(", ")}\n` +
    `GitHub 알림이나 https://github.com/${OWNER}/${done[0]}/invitations 에서 수락해 주세요. 시작하기 전에 각 저장소의 CLAUDE.md, HANDOFF.md를 읽어 주세요.\n\n` +
    `Invitation sent for ${done.join(", ")}. Accept it from your GitHub notifications. Please read CLAUDE.md and HANDOFF.md first.`;
  gh(["api", `repos/${OWNER}/${HUB}/issues/${a.n}/comments`, "-F", "body=@-"], body);
  gh(["api", `repos/${OWNER}/${HUB}/issues/${a.n}/labels`, "-f", "labels[]=invited"]);
  gh(["api", "-X", "PATCH", `repos/${OWNER}/${HUB}/issues/${a.n}`, "-f", "state=closed", "-f", "state_reason=completed"]);
  console.log(`  완료: ${done.join(", ")}`);
}
if (!GO) console.log("\n미리 보기입니다. 실제로 초대하려면 --go 를 붙여 다시 실행하세요.");
