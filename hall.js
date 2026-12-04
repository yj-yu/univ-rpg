(function () {
  "use strict";
  const C = window.EtaverseCertificate, $ = id => document.getElementById(id);
  if (!C || !$("hallGrid")) return;
  const T = {
    title: ["함께 세계를 만든 사람들", "The people who built this world"], intro: ["누군가는 사진을, 누군가는 추억을, 누군가는 AI와 고친 코드를 나누었습니다. 반영된 기여와 그 뒤의 마음을 기억하는 에타버스 명예의 전당입니다.", "Some shared photographs, others memories, others code improved with AI. ETAVERSE's hall of contributors remembers implemented contributions and the care behind them."],
    certificate: ["기여 인증서", "Contribution certificate"], photos: ["사진과 장소", "Photos and places"], stories: ["이야기와 블로그", "Stories and blogs"], code: ["AI와 코드", "AI and code"], testing: ["테스트와 번역", "Testing and translation"],
    checkTitle: ["기여의 원본부터 확인합니다", "Start with the original contribution"], checkIntro: ["관리자의 반영 확인, 실제 커밋 또는 병합된 PR, 공개 이름 동의를 모두 확인한 기록만 보여 줍니다. 순위나 경쟁 없이 각자의 기여를 기념합니다.", "Only records with maintainer acknowledgement, a real commit or merged pull request, and public credit consent appear here. We celebrate contributions without ranks or competition."], loading: ["최근 기여 목록을 불러오는 중입니다.", "Loading recent contributions."], verify: ["최근 5건 확인", "Check the latest 5"], more: ["다음 5건 확인", "Check the next 5"], refresh: ["표시한 기여 5건 재확인", "Recheck up to 5 displayed records"], reload: ["목록 다시 불러오기", "Reload the list"], initial: ["아직 이름을 표시하지 않았습니다. 확인을 시작하면 원본과 연결된 기여가 나타납니다.", "No names are displayed yet. Start a check to see contributions linked to their source."],
    records: ["확인된 기여", "Verified contributions"], notChecked: ["확인 전", "Not checked yet"], emptyTitle: ["다음 이야기를 함께 써 주세요", "Help write the next story"], emptyBody: ["사진, 경험과 코드가 실제 세계에 반영되면 이곳에서 기여를 확인할 수 있습니다. 아직 확인되지 않은 이름이나 예시 기여자는 전시하지 않습니다.", "When photos, experiences and code become part of the world, their contribution can be verified here. Unverified names and fictional contributors are not displayed."],
    joinTitle: ["코드를 몰라도, 나눌 이야기는 있으니까.", "You don't need to code to have a story to share."], joinIntro: ["AI로 고친 기능, 누군가에게 도움이 된 글, 새 퀘스트가 된 추억. 당신에게 맞는 방식으로 참여하세요. 반영된 기여는 공개를 선택한 이름으로 기록합니다.", "A feature improved with AI, a helpful blog post, a memory that became a quest. Participate in your own way. Implemented contributions are credited under the public name you choose."], join: ["기여 시작하기", "Start contributing"],
    limits: ["이곳의 확인은 GitHub에 공개된 반영 기록을 확인하는 절차입니다. 실제 신원 확인이나 공인 자격 인증이 아닙니다. 동의를 철회하거나 승인이 바뀌면 다음 원본 확인에서 전시와 발급 대상에서 제외됩니다.", "Verification checks public GitHub implementation records. It does not verify real-world identity or confer an accredited qualification. If consent is withdrawn or approval changes, the next source check removes eligibility for display and issuance."], rules: ["기여 확인 기준", "How contributions are verified"],
    unavailable: ["최근 목록을 불러오지 못했습니다. 이슈 번호를 안다면 기여 인증서 화면에서 직접 확인할 수 있습니다.", "The recent list is unavailable. If you know an issue number, check it on the certificate page."], empty: ["최근 수집된 목록에 공개 이름이 있는 반영 기록이 없습니다. 오래된 기여는 이슈 번호로 직접 확인해 주세요.", "The recent collection has no implemented records with public names. Look up older contributions by issue number."], ready: ["최근 목록에서 확인할 수 있는 후보 {n}건입니다. 아직 발급 확인을 마친 기록은 아닙니다.", "There are {n} candidates in the recent list. Their eligibility has not yet been verified."], partial: ["최근 일부 기여만 수집된 목록입니다.", "The list includes only a recent subset."], checking: ["원본 확인 중: {i} / {n}", "Checking original records: {i} / {n}"], checked: ["이번 확인: {ok}건 통과, {other}건은 조건 미충족 또는 확인 불가입니다. 통과한 기록만 표시합니다.", "This check: {ok} passed; {other} did not meet the requirements or could not be verified. Only passing records are displayed."], count: ["{n}개 기여 기록", "{n} contribution records"], limited: ["GitHub 조회 한도에 도달해 확인을 멈췄습니다. 잠시 후 다시 확인해 주세요.", "The check stopped at GitHub's request limit. Please try again later."], network: ["원본 연결 오류로 확인을 멈췄습니다. 기존에 확인된 기록의 확인 시각을 함께 표시합니다.", "The check stopped because the source could not be reached. Previously verified records retain their verification timestamps."],
    source: ["원본 제안", "Original proposal"], proof: ["반영 기록", "Implementation"], checkedAt: ["확인 시각", "Verified at"], approval: ["관리자 확인", "Maintainer acknowledgement"], correction: ["정보 수정 또는 공개 철회 요청", "Request a correction or withdraw credit"]
  };
  let saved; try { saved = localStorage.getItem("univ.lang"); } catch (_) {}
  let lang = (new URLSearchParams(location.search).get("lang") || saved || navigator.language.slice(0, 2)) === "en" ? "en" : "ko";
  const t = (key, values) => { let text = T[key][lang === "en" ? 1 : 0]; for (const [name, value] of Object.entries(values || {})) text = text.replace("{" + name + "}", value); return text; };
  const records = new Map(); let config = null, candidates = [], index = 0, busy = false, loaded = false, partial = false, listState = "loading", status = "initial", progress = {}, hasChecked = false;
  function link(text, href, external = false) { const a = document.createElement("a"); a.textContent = text; a.href = href; if (external) { a.target = "_blank"; a.rel = "noopener"; } return a; }
  function page(path) { const u = new URL(path, location.href); if (lang === "en") u.searchParams.set("lang", "en"); return u.href; }
  function correction(number) { const u = new URL("https://github.com/yj-yu/univ-rpg/issues/new"); u.searchParams.set("title", "[Contribution correction]" + (number ? " #" + number : "")); u.searchParams.set("body", (number ? "https://github.com/yj-yu/univ-rpg/issues/" + number + "\n\n" : "") + (lang === "en" ? "Requested correction or public credit withdrawal:\n" : "정보 수정 또는 공개 이름 철회 요청:\n")); return u.href; }
  function renderCards() {
    $("hallGrid").replaceChildren();
    for (const record of records.values()) {
      const article = document.createElement("article"); article.className = "hall-card";
      const header = document.createElement("header"), name = document.createElement("b"), id = document.createElement("span"); name.textContent = record.name; id.textContent = "#" + record.number; header.append(name, id);
      const title = document.createElement("h3"); title.textContent = record.title || t("source") + " #" + record.number;
      const checked = document.createElement("p"); checked.textContent = t("checkedAt") + " " + new Date(record.checked).toLocaleString(lang === "en" ? "en-GB" : "ko-KR", { timeZone: "Asia/Seoul" }) + " KST";
      const certificate = link(t("certificate"), page("certificate.html?issue=" + record.number)); certificate.className = "certificate-link";
      const source = document.createElement("div"); source.className = "card-links"; source.append(link(t("source"), record.issue, true), link(t("approval"), record.approval, true), link(t("proof"), record.evidence, true), link(t("correction"), correction(record.number), true));
      article.append(header, title, checked, certificate, source); $("hallGrid").append(article);
    }
  }
  function render() {
    document.documentElement.lang = lang; document.title = (lang === "en" ? "Hall of contributors" : "명예의 전당") + " | ETAVERSE";
    document.querySelectorAll("[data-t]").forEach(el => { el.textContent = t(el.dataset.t); }); $("hallLang").textContent = lang === "en" ? "한국어" : "EN";
    $("hallSummary").textContent = t(listState, { n: candidates.length }) + (partial ? " " + t("partial") : "");
    $("hallVerify").textContent = t(index ? "more" : "verify"); $("hallVerify").disabled = busy || !loaded || index >= candidates.length;
    $("hallRefresh").hidden = records.size === 0; $("hallRefresh").disabled = busy; $("hallReload").hidden = listState !== "unavailable" && !["limited", "network"].includes(status); $("hallReload").disabled = busy;
    $("hallCheckStatus").textContent = t(status, progress); $("hallCheckStatus").dataset.kind = ["limited", "network"].includes(status) ? "error" : "info";
    $("hallCount").textContent = hasChecked ? t("count", { n: records.size }) : t("notChecked"); $("hallEmpty").hidden = records.size > 0;
    $("hallCertificateLink").href = $("hallCertificate").href = page("certificate.html"); $("hallContribute").href = page("./#contribute"); $("hallCorrection").href = correction();
    renderCards();
  }
  async function load() {
    listState = "loading"; loaded = false; render();
    const controller = new AbortController(), timeout = setTimeout(() => controller.abort(), 12000);
    try {
      const values = await Promise.all([fetch("games.json", { signal: controller.signal }).then(r => { if (!r.ok) throw new Error(); return r.json(); }), fetch("status.json", { signal: controller.signal, cache: "no-cache" }).then(r => { if (!r.ok) throw new Error(); return r.json(); })]);
      config = values[0]; if (!Array.isArray(values[1].workshop?.items)) throw new Error("No workshop collection");
      const seen = new Set(); candidates = values[1].workshop.items.filter(row => { if (!row || row.stage !== "done" || !C.issueNumber(row.number) || seen.has(row.number)) return false; seen.add(row.number); return true; }).map(row => Number(row.number));
      index = 0; partial = !!values[1].workshop.partial; loaded = true; listState = candidates.length ? "ready" : "empty";
    } catch (_) { listState = "unavailable"; }
    finally { clearTimeout(timeout); render(); }
  }
  async function check(refresh) {
    if (busy) return;
    const batch = refresh ? Array.from(records.keys()).slice(0, 5) : candidates.slice(index, index + 5);
    if (!batch.length) return;
    // Rechecks remove old records immediately, so a revoked consent is never kept as verified.
    if (refresh) batch.forEach(number => records.delete(number));
    busy = true; let passed = 0, processed = 0, fail = "";
    for (const number of batch) {
      status = "checking"; progress = { i: processed + 1, n: batch.length }; render();
      const controller = new AbortController(), timeout = setTimeout(() => controller.abort(), 18000);
      try {
        const result = await C.verify(number, path => C.fetchPublic(path, controller.signal), config); records.set(number, result); passed++;
      } catch (e) { records.delete(number); if (["limited", "network"].includes(e.code) || e.name === "AbortError") { fail = e.code === "limited" ? "limited" : "network"; break; } }
      finally { clearTimeout(timeout); }
      processed++;
    }
    if (!refresh) index += processed;
    hasChecked = true; busy = false; status = fail || "checked"; progress = { ok: passed, other: processed - passed }; render();
  }
  $("hallVerify").addEventListener("click", () => check(false)); $("hallRefresh").addEventListener("click", () => check(true)); $("hallReload").addEventListener("click", load);
  $("hallLang").addEventListener("click", () => { lang = lang === "en" ? "ko" : "en"; try { localStorage.setItem("univ.lang", lang); } catch (_) {} const u = new URL(location.href); u.searchParams.set("lang", lang); history.replaceState(null, "", u); render(); });
  render(); load();
})();
