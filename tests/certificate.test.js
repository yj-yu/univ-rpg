// Trust boundary regressions: user input must never produce an issued certificate.
const assert = require("node:assert/strict");
const C = require("../certificate.js");
const sha = "a".repeat(40), config = { owner: "yj-yu", games: [{ repo: "kaist-rpg" }] };
const issue = () => ({ number: 123, title: "[World update] 도서관 추억 퀘스트", body: "### 공개 기여자 이름 (선택) / Credit name (optional)\n\n다온\n\n### 학교 및 캠퍼스 / Campus\n\nKAIST", state: "closed", state_reason: "completed", closed_at: "2026-12-04T04:00:00Z", labels: [{ name: "world-update" }, { name: "world-implemented" }], author_association: "NONE", html_url: "https://github.com/yj-yu/univ-rpg/issues/123" });
const approval = (extra = {}) => ({ author_association: "OWNER", html_url: "https://github.com/yj-yu/univ-rpg/issues/123#issuecomment-456", ...extra, body: "ETAVERSE-CREDIT-NAME: 다온\nETAVERSE-CREDIT-TITLE: 도서관 추억 퀘스트\n" + (extra.body || "ETAVERSE-IMPLEMENTED #123: https://github.com/yj-yu/kaist-rpg/commit/" + sha) });
function requests(it = issue(), comments = [approval()], evidence = { sha }) {
  const calls = [];
  const request = async path => {
    calls.push(path);
    if (path === "/repos/yj-yu/univ-rpg/issues/123") return it;
    if (path.includes("/comments?")) return comments;
    if (path.includes("/commits/") || path.includes("/pulls/")) return evidence;
    throw new Error("Unexpected path: " + path);
  };
  return { request, calls };
}
(async () => {
  assert.equal(C.issueNumber("123"), 123);
  for (const n of ["0", "-1", "01", "1e2", "123/../../", "1?x=1", "9999999999999"]) assert.equal(C.issueNumber(n), null);
  const { request, calls } = requests();
  const result = await C.verify(123, request, config);
  assert.equal(result.verified, true); assert.equal(result.name, "다온"); assert.equal(result.id, "ETV-UNIV-RPG-123"); assert.equal(result.evidence, "https://github.com/yj-yu/kaist-rpg/commit/" + sha); assert.equal(calls.length, 3); assert.equal(result.verifyUrl, "https://yj-yu.github.io/univ-rpg/certificate.html?issue=123");
  for (const invalid of [{ state: "open" }, { state_reason: "not_planned" }, { closed_at: null }, { labels: [{ name: "world-update" }] }, { labels: [...issue().labels, { name: "credit-revoked" }] }, { body: "### 공개 기여자 이름\n\n_No response_" }, { body: "### 공개 기여자 이름\n\n<script>alert(1)</script>" }, { pull_request: {} }]) {
    const mock = requests({ ...issue(), ...invalid });
    await assert.rejects(() => C.verify(123, mock.request, config), { code: "notReady" });
    assert.equal(mock.calls.length, 1, "Ineligible issue must stop before comments and proof");
  }
  for (const bad of [approval({ author_association: "CONTRIBUTOR" }), approval({ body: "Implemented: https://github.com/yj-yu/kaist-rpg/commit/" + sha }), approval({ body: "ETAVERSE-IMPLEMENTED #124: https://github.com/yj-yu/kaist-rpg/commit/" + sha }), approval({ body: "ETAVERSE-IMPLEMENTED #123: https://github.com/attacker/fake/commit/" + sha }), approval({ body: "ETAVERSE-IMPLEMENTED #123: https://github.com/yj-yu/unlisted/commit/" + sha }), approval({ html_url: "javascript:alert(1)" }), approval({ html_url: "https://github.com/yj-yu/univ-rpg/issues/124#issuecomment-456" })]) {
    const mock = requests(issue(), [bad]);
    await assert.rejects(() => C.verify(123, mock.request, config), { code: "noEvidence" });
    assert.equal(mock.calls.length, 2);
  }
  const pr = approval({ body: "ETAVERSE-IMPLEMENTED #123: https://github.com/yj-yu/kaist-rpg/pull/27" });
  await assert.rejects(() => C.verify(123, requests(issue(), [pr], { number: 27, merged_at: null }).request, config), { code: "noEvidence" });
  const merged = { number: 27, merged_at: "2026-12-04T03:00:00Z", merge_commit_sha: sha, base: { repo: { full_name: "yj-yu/kaist-rpg" } } };
  assert.equal((await C.verify(123, requests(issue(), [pr], merged).request, config)).evidence, "https://github.com/yj-yu/kaist-rpg/pull/27");
  await assert.rejects(() => C.verify(123, requests(issue(), [approval()], { sha: "b".repeat(40) }).request, config), { code: "noEvidence" });
  const changedName = { ...issue(), body: issue().body.replace("다온", "다른사람") };
  await assert.rejects(() => C.verify(123, requests(changedName).request, config), { code: "noEvidence" });
  assert.equal(C.field(issue().body + "\n\n### 공개 기여자 이름 (선택) / Credit name (optional)\n\n다온", "공개 기여자 이름"), "다온");
  assert.equal(C.eligible({ ...issue(), body: issue().body + "\n\n### 공개 기여자 이름 (선택) / Credit name (optional)\n\n_No response_" }), false);
  const missingName = { ...approval(), body: approval().body.replace("ETAVERSE-CREDIT-NAME: 다온\n", "") };
  await assert.rejects(() => C.verify(123, requests(issue(), [missingName]).request, config), { code: "noEvidence" });
  const changedTitle = { ...issue(), title: "[World update] Unreviewed changed title" };
  assert.equal((await C.verify(123, requests(changedTitle).request, config)).title, "도서관 추억 퀘스트");
  assert.equal(C.eligible({ ...issue(), title: "[Contribution] AI code and blog" }), true);
  await assert.rejects(() => C.verify(123, async () => { const e = new Error("Rate limit"); e.code = "limited"; throw e; }, config), { code: "limited" });
  assert.match(C.svg(null, "ko"), /SAMPLE/);
  assert.doesNotMatch(C.svg(result, "en"), /SAMPLE/);
  const evil = C.svg({ ...result, title: "<script>alert(1)</script>&\"", issue: "https://github.com/yj-yu/univ-rpg/issues/123" }, "en");
  assert.doesNotMatch(evil, /<script>/); assert.match(evil, /&lt;script&gt;/); assert.match(evil, /&amp;/); assert.match(evil, /&quot;/);
  assert.equal(C.wrap("한".repeat(160), 35, 2).length, 2);
  console.log("certificate verification: all trust-boundary and export checks passed");
})().catch(e => { console.error(e); process.exitCode = 1; });
