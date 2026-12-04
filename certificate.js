/* Community acknowledgement. Every download is backed by a fresh public issue check. */
(function (root) {
  "use strict";
  const HUB = "yj-yu/univ-rpg", ORIGIN = "https://api.github.com", SITE = "https://yj-yu.github.io/univ-rpg/";
  const CREDIT = /^[\p{L}\p{N}_-]{1,32}$/u;
  const MAINTAINERS = new Set(["OWNER", "MEMBER", "COLLABORATOR"]);
  const T = {
    title: ["당신이 남긴 이야기가\n이 세계의 일부가 되었습니다.", "Your story became\npart of this world."],
    intro: ["사진 한 장, 기억 한 조각, 더 편한 플레이를 위한 수정까지. 실제로 반영된 기여를 확인하고, 함께 만든 기록을 간직하세요.", "A photograph, a memory, a fix that makes play easier. Verify an implemented contribution and keep a record of the world we made together."],
    lookup: ["내 기여 찾아보기", "Find your contribution"], recent: ["최근 반영된 공개 기여", "Recently implemented public contributions"],
    loading: ["기여 기록을 불러오는 중입니다.", "Loading contribution records."], number: ["또는 제안 이슈 번호", "Or enter a proposal issue number"], verify: ["기여 확인하기", "Verify contribution"],
    lookupHelp: ["이름은 공개 표기에 동의한 제안에서 가져옵니다. 관리자 확인, 반영 기록과 공개 동의를 확인한 뒤 저장할 수 있습니다.", "The name comes from a proposal with public credit consent. Downloads become available after maintainer approval, implementation evidence and consent are checked."],
    sampleStatus: ["아래는 디자인 미리보기입니다. 아직 발급된 인증서가 아닙니다.", "This is a design preview, not an issued certificate."],
    print: ["인쇄 또는 PDF 저장", "Print or save PDF"], download: ["SVG 이미지 저장", "Download SVG"], sample: ["미리보기 보기", "Show preview"],
    proof: ["원본으로 확인할 수 있는 기여", "A contribution you can trace to its source"], issueSource: ["제안과 공개 이름 동의", "Proposal and credit consent"], approvalSource: ["관리자의 반영 확인", "Maintainer acknowledgement"], evidenceSource: ["반영된 코드", "Implementation evidence"], correction: ["정보 수정 또는 공개 철회 요청", "Request a correction or withdraw credit"],
    guide: ["어떤 기여든 첫걸음이 될 수 있어요", "There is more than one way to contribute"], photosTitle: ["장소와 사진", "Places and photographs"], photosBody: ["내 동네의 산책길, 오래된 가게와 계절의 모습. 기억할 장소를 소개해 주세요.", "A neighborhood path, a familiar shop, the changing seasons. Share a place worth remembering."], storyTitle: ["추억과 퀘스트", "Memories and quests"], storyBody: ["잊지 못할 하루를 작은 모험으로 바꿔 보세요. 대사, 이야기와 번역도 기여입니다.", "Turn an unforgettable day into a small adventure. Dialogue, stories and translations are contributions too."], playTitle: ["플레이와 코드", "Play and code"], playBody: ["불편한 점을 알려 주거나 AI와 함께 고쳐 주세요. 재현 가능한 버그 제보도 출발점이 됩니다.", "Tell us what gets in your way or fix it with AI. A reproducible bug report can be the first step."], contribute: ["함께 만들기", "Help build a world"],
    scope: ["이 인증서는 에타버스 커뮤니티의 기여 기록입니다. 학위나 공인 자격이 아니며, 저장한 이미지의 진위와 현재 상태는 연결된 원본 제안에서 확인할 수 있습니다.", "This certificate records an ETAVERSE community contribution. It is not a degree or accredited qualification. Check the linked original proposal to verify a saved image and its current status."],
    empty: ["최근 목록에 공개 이름이 있는 반영 기록이 없습니다.", "No recent implemented records with public names are listed."], unavailable: ["기여 목록을 불러오지 못했습니다. 알고 있는 이슈 번호로 확인할 수 있습니다.", "The recent list is unavailable. You can look up a known issue number."], choose: ["기여 기록을 선택하세요", "Choose a contribution"], candidate: ["기여 원본 확인", "Check original contribution"],
    checking: ["공개 제안과 관리자의 반영 근거를 확인하고 있습니다.", "Checking the public proposal and maintainer implementation evidence."], verified: ["확인되었습니다. 원본 기록을 확인하고 인증서를 저장할 수 있습니다.", "Verified. Review the original records and save your certificate."],
    invalid: ["올바른 제안 이슈 번호를 입력해 주세요.", "Enter a valid proposal issue number."], notReady: ["아직 발급 조건을 충족하지 않았습니다. 반영 완료 상태와 공개 이름 동의가 필요합니다.", "This proposal is not eligible yet. It needs confirmed implementation and public credit consent."], noEvidence: ["관리자의 인증서용 반영 확인을 찾지 못했습니다. 원본 제안에 관리자 확인과 실제 커밋 또는 병합된 PR 연결이 필요합니다.", "No certificate acknowledgement from a maintainer was found. The original proposal needs a maintainer approval marker and a real commit or merged pull request."],
    missing: ["공개 제안을 찾지 못했습니다. 이슈 번호를 확인해 주세요.", "The public proposal was not found. Check the issue number."], limited: ["GitHub 조회 한도에 도달했습니다. 잠시 후 다시 확인해 주세요. 인증서는 발급하지 않았습니다.", "GitHub's request limit was reached. Please retry later. No certificate was issued."], network: ["공개 기록을 확인하지 못했습니다. 연결을 확인하고 다시 시도해 주세요. 인증서는 발급하지 않았습니다.", "The public records could not be verified. Check your connection and retry. No certificate was issued."],
    checked: ["마지막 확인", "Last verified"], artwork: ["기여 인증서", "Contribution certificate"], preview: ["디자인 미리보기", "Design preview"], acknowledge: ["기여해 주신", "Presented to"], sampleName: ["함께 만드는 사람", "A fellow world builder"], certTitle: ["함께 만든 세계의 기록", "A world we made together"], sampleWork: ["나의 추억이 새로운 퀘스트가 되는 순간", "The moment a memory becomes a new quest"], dedication: ["당신의 기여로 우리의 세계가 조금 더 풍성해졌습니다.", "Your contribution added something irreplaceable to our world."], dedication2: ["에타버스는 사진, 이야기와 코드를 나눈 마음을 기억합니다.", "ETAVERSE remembers the care shared through photos, stories and code."], implemented: ["반영 확인일", "Implementation confirmed"], record: ["기여 기록", "Contribution record"], verifyAt: ["원본 제안에서 확인", "Verify at the original proposal"], community: ["에타버스 커뮤니티 기여 기록", "An ETAVERSE community acknowledgement"], sampleOnly: ["발급되지 않은 디자인 예시입니다", "Design sample, not an issued certificate"]
  };
  const tr = (key, lang) => T[key][lang === "en" ? 1 : 0];
  const clean = (value, length) => Array.from(String(value || "").replace(/[\p{C}]/gu, " ").trim()).slice(0, length).join("");
  const escape = value => String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&apos;"}[c]));
  function field(body, heading) {
    const lines = String(body || "").split(/\r?\n/), values = [];
    // A pasted brief can repeat a form heading. Conflicting copies cannot create consent.
    for (let i = 0; i < lines.length; i++) {
      if (!lines[i].startsWith("### " + heading)) continue;
      let value = "";
      for (const line of lines.slice(i + 1)) { if (line.startsWith("### ")) break; if (line.trim()) { value = line.trim() === "_No response_" ? "" : line.trim(); break; } }
      values.push(value);
    }
    return values.length && values.every(value => value === values[0]) ? values[0] : "";
  }
  function issueNumber(value) { return /^[1-9]\d{0,11}$/.test(String(value)) && Number.isSafeInteger(Number(value)) ? Number(value) : null; }
  function eligible(issue) {
    const labels = (Array.isArray(issue && issue.labels) ? issue.labels : []).map(l => typeof l === "string" ? l : l && l.name);
    const credit = field(issue && issue.body, "공개 기여자 이름");
    return !!(issue && !issue.pull_request && issueNumber(issue.number) && issue.state === "closed" && issue.state_reason !== "not_planned" && Number.isFinite(Date.parse(issue.closed_at)) && labels.includes("world-implemented") && !labels.some(l => ["world-rejected", "contribution-rejected", "credit-revoked"].includes(l)) && CREDIT.test(credit) && (/^\[(World update|World request|Quest request|Contribution|Game registration)\]/i.test(issue.title || "") || labels.some(l => ["world-update", "world-request", "quest-request", "contribution", "game-registration"].includes(l))));
  }
  function approvals(item, number, repositories) {
    if (!item || !MAINTAINERS.has(item.author_association)) return [];
    const name = /^ETAVERSE-CREDIT-NAME: ([^\r\n]+)$/m.exec(String(item.body || ""))?.[1]?.trim();
    if (!CREDIT.test(name || "")) return [];
    const title = clean(/^ETAVERSE-CREDIT-TITLE: ([^\r\n]+)$/m.exec(String(item.body || ""))?.[1] || "", 120);
    const results = [], pattern = new RegExp("^ETAVERSE-IMPLEMENTED #" + number + ": (https://github\\.com/[^\\s]+)\\s*$", "gm");
    for (const match of String(item.body || "").matchAll(pattern)) {
      const m = /^https:\/\/github\.com\/(yj-yu\/[A-Za-z0-9_.-]+)\/(commit|pull)\/([a-f0-9]{7,40}|[1-9]\d*)$/i.exec(match[1]);
      if (!m || !repositories.has(m[1].toLowerCase()) || (m[2].toLowerCase() === "commit" && !/^[a-f0-9]{7,40}$/i.test(m[3])) || (m[2].toLowerCase() === "pull" && !issueNumber(m[3]))) continue;
      const source = String(item.html_url || "");
      if (!new RegExp("^https://github\\.com/yj-yu/univ-rpg/issues/" + number + "(?:#issuecomment-\\d+)?$").test(source)) continue;
      results.push({ repository: m[1], kind: m[2].toLowerCase(), ref: m[3], source, name, title });
    }
    return results;
  }
  function error(code) { const e = new Error(code); e.code = code; return e; }
  async function fetchPublic(path, signal) {
    if (!/^\/repos\/yj-yu\/[A-Za-z0-9_.-]+\/(?:issues|commits|pulls)\//.test(path)) throw error("invalid");
    let response;
    try { response = await fetch(ORIGIN + path, { headers: { Accept: "application/vnd.github+json" }, cache: "no-store", signal }); }
    catch (e) { if (e.name === "AbortError") throw e; throw error("network"); }
    if (response.status === 429) throw error("limited");
    if (response.status === 403) {
      let payload; try { payload = await response.json(); } catch (_) {}
      if (response.headers.get("x-ratelimit-remaining") === "0" || response.headers.get("retry-after") || /rate limit|secondary.*limit|abuse/i.test(payload?.message || "")) throw error("limited");
      throw error("network");
    }
    if (response.status === 404) throw error("missing"); if (!response.ok) throw error("network");
    try { return await response.json(); } catch (_) { throw error("network"); }
  }
  async function verify(number, request, config) {
    number = issueNumber(number); if (!number) throw error("invalid");
    const issue = await request("/repos/" + HUB + "/issues/" + number);
    if (!eligible(issue) || issue.number !== number) throw error("notReady");
    const repositories = new Set([HUB, "yj-yu/univ-rpg-template"]);
    if (config && config.owner === "yj-yu" && Array.isArray(config.games)) config.games.forEach(g => { if (/^[A-Za-z0-9_.-]+$/.test(g.repo || "")) repositories.add("yj-yu/" + g.repo.toLowerCase()); });
    const approvedName = field(issue.body, "공개 기여자 이름");
    const candidates = approvals(issue, number, repositories).filter(c => c.name === approvedName);
    // Bounded lookup: 300 comments covers the current workshop window without an API request loop.
    if (!candidates.length) {
      for (let page = 1; page <= 3; page++) {
        const comments = await request("/repos/" + HUB + "/issues/" + number + "/comments?per_page=100&page=" + page);
        if (!Array.isArray(comments)) throw error("network");
        comments.forEach(comment => candidates.push(...approvals(comment, number, repositories).filter(c => c.name === approvedName)));
        if (candidates.length || comments.length < 100) break;
      }
    }
    for (const candidate of candidates.slice(0, 5)) {
      let evidence;
      try { evidence = await request("/repos/" + candidate.repository + (candidate.kind === "commit" ? "/commits/" : "/pulls/") + candidate.ref); }
      catch (e) { if (e.code === "missing") continue; throw e; }
      const isCommit = candidate.kind === "commit";
      if (isCommit ? !/^[a-f0-9]{40}$/i.test(evidence && evidence.sha || "") || !evidence.sha.toLowerCase().startsWith(candidate.ref.toLowerCase()) : !evidence || !evidence.merged_at || !evidence.merge_commit_sha || evidence.number !== Number(candidate.ref) || evidence.base?.repo?.full_name?.toLowerCase() !== candidate.repository.toLowerCase()) continue;
      const link = "https://github.com/" + candidate.repository + (isCommit ? "/commit/" + evidence.sha : "/pull/" + candidate.ref);
      return Object.freeze({ verified: true, number, id: "ETV-UNIV-RPG-" + number, name: candidate.name, title: candidate.title, date: issue.closed_at.slice(0, 10), issue: "https://github.com/" + HUB + "/issues/" + number, verifyUrl: SITE + "certificate.html?issue=" + number, approval: candidate.source, evidence: link, checked: new Date().toISOString() });
    }
    throw error("noEvidence");
  }
  function wrap(value, max, maxLines) {
    const lines = []; let line = "", width = 0;
    for (const c of Array.from(clean(value, 180))) { const w = /[\u0000-\u00ff]/.test(c) ? .55 : 1; if (width + w > max) { lines.push(line); line = ""; width = 0; } line += c; width += w; }
    if (line) lines.push(line); if (lines.length > maxLines) { lines.length = maxLines; lines[maxLines - 1] = lines[maxLines - 1].slice(0, -1) + "…"; } return lines;
  }
  function svg(record, lang) {
    const valid = !!(record && record.verified === true && issueNumber(record.number) && CREDIT.test(record.name));
    const name = valid ? record.name : tr("sampleName", lang), title = valid ? record.title || tr("record", lang) + " #" + record.number : tr("sampleWork", lang);
    const text = (x, y, value, size, fill, extra) => '<text x="' + x + '" y="' + y + '" font-size="' + size + '" fill="' + fill + '" ' + (extra || "") + '>' + escape(value) + '</text>';
    const titleLines = wrap(title, 35, 2);
    const watermark = valid ? "" : '<g opacity=".15" transform="rotate(-18 600 430)">' + text(600, 470, "SAMPLE", 136, "#216d68", 'text-anchor="middle" font-weight="800"') + '</g>';
    return '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="850" viewBox="0 0 1200 850" role="img" aria-label="' + escape(tr(valid ? "artwork" : "preview", lang)) + '"><title>' + escape(tr(valid ? "artwork" : "preview", lang)) + '</title><rect width="1200" height="850" fill="#fbfcfa"/><path d="M0 0H1200V24H0Z M0 826H1200V850H0Z" fill="#142938"/><rect x="37" y="48" width="1126" height="754" rx="2" fill="none" stroke="#b0bdc3"/><path d="M64 126V75H115 M1085 75H1136V126 M64 724V775H115 M1085 775H1136V724" fill="none" stroke="#a07f39" stroke-width="2"/><g font-family="Noto Sans KR,Apple SD Gothic Neo,Malgun Gothic,Arial,sans-serif">' + text(84, 110, "ETAVERSE", 21, "#142938", 'font-weight="800" letter-spacing="5"') + text(1114, 110, valid ? record.id : "DESIGN PREVIEW", 15, "#4d6574", 'text-anchor="end" letter-spacing="1"') + '<path d="M600 147 620 159v24l-20 12-20-12v-24Z M580 159l20 12 20-12 M600 171v24" fill="none" stroke="#216d68" stroke-width="2"/>' + text(600, 245, tr("artwork", lang), 38, "#142938", 'text-anchor="middle" font-weight="700"') + text(600, 281, "CERTIFICATE OF CONTRIBUTION", 14, "#6b7168", 'text-anchor="middle" letter-spacing="4"') + text(600, 334, tr("acknowledge", lang), 18, "#4d6574", 'text-anchor="middle"') + text(600, 390, name, name.length > 22 ? 30 : 43, "#216d68", 'text-anchor="middle" font-weight="700"') + '<path d="M390 415H810" stroke="#c4cdbf"/>' + titleLines.map((line, i) => text(600, 461 + i * 30, line, 23, "#142938", 'text-anchor="middle" font-weight="600"')).join("") + text(600, 542, tr("dedication", lang), 19, "#4d6574", 'text-anchor="middle"') + text(600, 575, tr("dedication2", lang), 18, "#4d6574", 'text-anchor="middle"') + '<path d="M84 626H1116" stroke="#d2dce0"/>' + text(84, 665, tr(valid ? "implemented" : "preview", lang), 15, "#4d6574") + text(84, 695, valid ? record.date : tr("sampleOnly", lang), valid ? 21 : 17, "#142938", 'font-weight="600"') + text(1116, 665, tr("community", lang), 16, "#142938", 'text-anchor="end" font-weight="600"') + text(1116, 695, valid ? tr("record", lang) + " #" + record.number : "SAMPLE / NOT ISSUED", 17, "#216d68", 'text-anchor="end"') + text(600, 742, valid ? SITE + "certificate.html?issue=" + record.number : SITE + "certificate.html", 15, "#4d6574", 'text-anchor="middle"') + text(600, 768, valid ? record.evidence : tr("sampleOnly", lang), 11, "#4d6574", 'text-anchor="middle"') + (valid ? text(600, 787, tr("verifyAt", lang) + ": " + record.issue, 11, "#4d6574", 'text-anchor="middle"') : "") + watermark + '</g></svg>';
  }
  const api = { issueNumber, field, eligible, approvals, verify, fetchPublic, svg, wrap };
  if (typeof module !== "undefined" && module.exports) { module.exports = api; return; }
  root.EtaverseCertificate = api;
  if (typeof document === "undefined" || !document.getElementById("certificateFrame")) return;
  const $ = id => document.getElementById(id), query = new URLSearchParams(location.search);
  let savedLang; try { savedLang = localStorage.getItem("univ.lang"); } catch (_) {}
  let lang = (query.get("lang") || savedLang || navigator.language.slice(0, 2)) === "en" ? "en" : "ko";
  let record = null, rows = [], listState = "loading", state = "sampleStatus", serial = 0, controller = null, config = null;
  function render() {
    document.documentElement.lang = lang; document.title = tr("artwork", lang) + " | ETAVERSE";
    document.querySelectorAll("[data-t]").forEach(el => { el.textContent = tr(el.dataset.t, lang); });
    $("certificateLang").textContent = lang === "en" ? "한국어" : "EN";
    $("certificateStatus").textContent = tr(state, lang); $("certificateStatus").dataset.kind = state === "verified" ? "verified" : ["sampleStatus", "checking"].includes(state) ? "info" : "error";
    $("certificateFrame").innerHTML = svg(record, lang); $("certificateFrame").setAttribute("aria-label", tr(record ? "artwork" : "preview", lang));
    $("certificatePrint").disabled = $("certificateDownload").disabled = !record; $("certificateProof").hidden = !record;
    $("certificateRecent").replaceChildren();
    const first = document.createElement("option"); first.value = ""; first.textContent = tr(rows.length ? "choose" : listState, lang); $("certificateRecent").append(first);
    for (const row of rows) { const option = document.createElement("option"); option.value = row.number; option.textContent = "#" + row.number + " " + tr("candidate", lang); $("certificateRecent").append(option); }
    $("certificateRecent").disabled = !rows.length || state === "checking"; $("certificateVerify").disabled = state === "checking";
    if (record) {
      $("certificateIssueLink").href = record.issue; $("certificateApprovalLink").href = record.approval; $("certificateEvidenceLink").href = record.evidence;
      const correction = new URL("https://github.com/yj-yu/univ-rpg/issues/new"); correction.searchParams.set("title", "[Contribution correction] #" + record.number); correction.searchParams.set("body", (lang === "en" ? "Original contribution: " : "원본 기여: ") + record.issue + "\n\n" + (lang === "en" ? "Requested correction or public credit withdrawal:\n" : "정보 수정 또는 공개 이름 철회 요청:\n")); $("certificateCorrection").href = correction.href;
      $("certificateChecked").textContent = tr("checked", lang) + ": " + new Date(record.checked).toLocaleString(lang === "en" ? "en-GB" : "ko-KR", { timeZone: "Asia/Seoul" }) + " KST";
    }
    const home = new URL("./", location.href); if (lang === "en") home.searchParams.set("lang", "en"); home.hash = "contribute"; $("certificateContribute").href = home.href;
  }
  async function lookup(number) {
    const current = ++serial; if (controller) controller.abort(); const activeController = new AbortController(); controller = activeController;
    record = null; state = "checking"; render();
    const timeout = setTimeout(() => activeController.abort(), 18000);
    try {
      const result = await verify(number, path => fetchPublic(path, activeController.signal), config);
      if (current !== serial) return; record = result; state = "verified";
      const url = new URL(location.href); url.searchParams.set("issue", result.number); history.replaceState(null, "", url);
    } catch (e) { if (current !== serial) return; state = Object.hasOwn(T, e.code) ? e.code : "network"; }
    finally { clearTimeout(timeout); if (current === serial) { render(); $("certificateStatus").scrollIntoView({ block: "nearest", behavior: "instant" }); } }
  }
  $("certificateLookup").addEventListener("submit", event => { event.preventDefault(); lookup($("certificateIssue").value.trim()); });
  $("certificateRecent").addEventListener("change", event => { if (event.target.value) { $("certificateIssue").value = event.target.value; lookup(event.target.value); } });
  $("certificateLang").addEventListener("click", () => { lang = lang === "en" ? "ko" : "en"; try { localStorage.setItem("univ.lang", lang); } catch (_) {} const url = new URL(location.href); url.searchParams.set("lang", lang); history.replaceState(null, "", url); render(); });
  $("certificateSample").addEventListener("click", () => { serial++; if (controller) controller.abort(); record = null; state = "sampleStatus"; const url = new URL(location.href); url.searchParams.delete("issue"); history.replaceState(null, "", url); render(); });
  $("certificatePrint").addEventListener("click", () => { if (record) window.print(); });
  $("certificateDownload").addEventListener("click", () => { if (!record) return; const blob = new Blob([svg(record, lang)], { type: "image/svg+xml;charset=utf-8" }), url = URL.createObjectURL(blob), link = document.createElement("a"); link.href = url; link.download = record.id.toLowerCase() + "-" + lang + ".svg"; document.body.append(link); link.click(); link.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000); });
  render();
  Promise.allSettled([fetch("games.json").then(r => { if (!r.ok) throw error("network"); return r.json(); }), fetch("status.json", { cache: "no-cache" }).then(r => { if (!r.ok) throw error("network"); return r.json(); })]).then(results => {
    if (results[0].status === "fulfilled") config = results[0].value;
    if (results[1].status === "fulfilled" && Array.isArray(results[1].value.workshop?.items)) {
      rows = results[1].value.workshop.items.filter(r => r && r.stage === "done" && issueNumber(r.number)); listState = rows.length ? "choose" : "empty";
    } else listState = "unavailable";
    render(); if (query.has("issue")) { $("certificateIssue").value = query.get("issue"); lookup(query.get("issue")); }
  });
})(typeof window !== "undefined" ? window : globalThis);
