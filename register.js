/* Registration prepares a review request. It never imports or executes submitted code. */
(function (root, factory) {
  "use strict";
  const R = factory();
  if (typeof module === "object" && module.exports) module.exports = R;
  if (root && root.document) { root.WorldRegistration = R; start(root, R); }

  function start(window, R) {
    const document = window.document, $ = id => document.getElementById(id);
    const query = new URLSearchParams(window.location.search);
    let lang = query.get("lang");
    try { if (!["ko", "en"].includes(lang)) lang = window.localStorage.getItem("univ.lang"); } catch (_) {}
    lang = lang === "en" ? "en" : "ko";
    const L = (ko, en) => lang === "en" ? en : ko;
    let source = null, draft = null, request = 0, controller = null, composing = false;
    const status = (text, error = false) => { $("reg-status").textContent = text; $("reg-status").dataset.error = String(error); };
    const errorText = error => ({
      repository: L("GitHub의 공개 저장소 주소를 넣어 주세요. 예: https://github.com/owner/my-rpg", "Enter a public GitHub repository URL, such as https://github.com/owner/my-rpg."),
      unavailable: L("이 공개 저장소를 찾을 수 없어요. 주소와 공개 설정을 확인해 주세요.", "This public repository could not be found. Check its URL and visibility."),
      rate: L("GitHub의 공개 조회 한도에 도달했어요. 잠시 뒤 다시 시도하거나 오른쪽의 직접 제안 링크를 이용해 주세요.", "GitHub’s public API limit was reached. Try later, or use the direct proposal link."),
      empty: L("확인할 커밋이 아직 없어요. 코드를 올린 뒤 다시 시도해 주세요.", "There is no commit to verify yet. Add your code, then try again."),
      network: L("저장소 정보를 불러오지 못했어요. 연결을 확인하고 다시 시도해 주세요.", "Repository details could not be loaded. Check your connection and try again."),
      timeout: L("저장소 확인 시간이 길어져 중단했어요. 다시 확인할 수 있어요.", "The repository check timed out. You can try again."),
      deployment: L("게임 주소는 공개 도메인의 HTTPS 주소여야 해요. 로컬 주소, 로그인 정보, 토큰 또는 # 부분이 들어간 주소는 제외해 주세요.", "Use an HTTPS game URL on a public domain, without local addresses, login details, tokens or a # fragment."),
      verified: L("현재 입력한 저장소를 먼저 확인해 주세요. 확인한 커밋이 제안에 함께 기록돼요.", "Check the current repository first. Its verified commit will be recorded in your proposal."),
      required: L("세계 이름과 게임 소개를 입력해 주세요.", "Enter a world name and a description of the game."),
      credit: L("공개 이름은 글자, 숫자, 밑줄과 붙임표로 1~32자까지 적어 주세요. 공백은 빼 주세요.", "Use 1–32 letters, numbers, underscores or hyphens for public credit, without spaces."),
      realplace: L("실제 장소를 가상 세계로 재현하는 프로젝트만 등록할 수 있어요. 장소와 구현 범위를 확인해 주세요.", "Registration is for real-place virtual-world projects. Confirm the location and implementation scope."),
      geography: L("실제 위치명, 유효한 위도와 경도, 공개 지도 주소를 확인해 주세요. 위치 근거는 HTTPS로 한 줄에 하나씩 적어요.", "Check the place name, valid latitude and longitude, and public HTTPS map references, one per line."),
      independent: L("허브 자체가 아닌 해당 실제 장소의 독립 저장소를 입력해 주세요.", "Enter the real place’s own repository, rather than the hub repository."),
      source: L("저장소 응답 형식을 확인할 수 없어요. 잠시 뒤 다시 시도해 주세요.", "The repository response could not be validated. Please try again later.")
    }[error.code || error.message] || L("처리하지 못했어요. 입력 내용을 확인한 뒤 다시 시도해 주세요.", "This could not be completed. Check the fields and try again."));
    function invalidateDraft() { draft = null; $("registration-preview").hidden = true; $("reg-consent").checked = false; $("reg-open-issue").disabled = true; }
    function route() { return document.querySelector('[name="reg-route"]:checked').value; }
    function updateRoute() {
      const external = route() === "external";
      $("reg-deployment").required = external;
      $("reg-deployment-label").textContent = external ? L("게임 실행 주소 (HTTPS)", "Playable game URL (HTTPS)") : L("기존 게임 실행 주소 (선택, HTTPS)", "Existing game URL (optional, HTTPS)");
    }
    function showSource() {
      $("reg-source").hidden = !source;
      if (!source) return;
      $("reg-source-name").textContent = source.fullName;
      const rows = [
        [L("확인한 커밋", "Pinned commit"), source.commit],
        [L("기본 브랜치", "Default branch"), source.branch],
        [L("코드 이용 조건", "Code license"), source.license.spdx || L("미확인, 검토 필요", "Unknown, review required")],
        [L("원본 저장소", "Fork parent"), source.parentRepository || L("포크 원본 없음", "No fork parent detected")],
        [L("보관 상태", "Archived"), source.archived ? L("보관된 저장소", "Archived repository") : L("보관되지 않음", "Not archived")]
      ];
      const details = $("reg-source-details"); details.replaceChildren();
      for (const [label, value] of rows) { const dt = document.createElement("dt"), dd = document.createElement("dd"); dt.textContent = label; dd.textContent = value; details.append(dt, dd); }
    }
    async function checkRepository() {
      let repository;
      try { repository = R.repositoryURL($("reg-repository").value); } catch (error) { status(errorText(error), true); $("reg-repository").focus(); return; }
      controller?.abort(); controller = new AbortController();
      const ownRequest = ++request, abort = controller;
      source = null; invalidateDraft(); showSource();
      $("reg-check").disabled = true; $("reg-check").textContent = L("확인 중…", "Checking…");
      status(L("공개 저장소와 커밋을 확인하고 있어요.", "Checking the public repository and its commit."));
      let timedOut = false;
      const timeout = setTimeout(() => { timedOut = true; abort.abort(); }, 15000);
      try {
        const result = await R.readRepository(repository, window.fetch.bind(window), abort.signal);
        if (ownRequest !== request) return;
        source = result; $("reg-repository").value = result.repository;
        showSource();
        status(L("저장소 정보와 커밋을 기록했어요. 코드와 게임 동작은 검토 대기 상태예요.", "Repository details and the commit are recorded. Code and gameplay review are still pending."));
      } catch (error) {
        if (ownRequest !== request) return;
        status(errorText(timedOut ? {code: "timeout"} : error), true);
      } finally {
        clearTimeout(timeout);
        if (ownRequest === request) { $("reg-check").disabled = false; $("reg-check").textContent = L("저장소 확인", "Check repository"); }
      }
    }
    $("reg-check").onclick = checkRepository;
    $("reg-repository").addEventListener("input", () => { request++; controller?.abort(); controller = null; source = null; showSource(); $("reg-check").disabled = false; $("reg-check").textContent = L("저장소 확인", "Check repository"); status(L("주소가 바뀌었어요. 새 저장소를 확인해 주세요.", "The URL changed. Check the new repository.")); });
    $("registration-form").addEventListener("input", invalidateDraft);
    $("registration-form").addEventListener("compositionstart", () => { composing = true; });
    $("registration-form").addEventListener("compositionend", () => { composing = false; });
    $("registration-form").addEventListener("keydown", event => { if (event.key === "Enter" && (composing || event.isComposing || event.keyCode === 229)) event.preventDefault(); });
    document.querySelectorAll('[name="reg-route"]').forEach(input => input.addEventListener("change", () => { invalidateDraft(); updateRoute(); }));
    $("registration-form").onsubmit = event => {
      event.preventDefault();
      if (composing) return;
      try {
        const form = {name: $("reg-name").value, kind: $("reg-kind").value, summary: $("reg-summary").value, repository: $("reg-repository").value, parent: $("reg-parent").value, attribution: $("reg-attribution").value, route: route(), deployment: $("reg-deployment").value, credit: $("reg-credit").value, placeName: $("reg-place").value, latitude: $("reg-latitude").value, longitude: $("reg-longitude").value, references: $("reg-geography").value, realPlace: $("reg-real-place").checked};
        draft = R.manifest(form, source);
        $("reg-preview-text").textContent = R.proposal(draft, false, lang);
        $("reg-manifest").textContent = JSON.stringify(draft, null, 2);
        $("registration-preview").hidden = false; $("reg-consent").checked = false; $("reg-open-issue").disabled = true;
        $("reg-preview-title").tabIndex = -1; $("reg-preview-title").focus();
        $("registration-preview").scrollIntoView({behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth", block: "start"});
        status(L("초안을 만들었어요. 아직 어디에도 제출하지 않았어요.", "Your draft is ready. It has not been submitted anywhere."));
      } catch (error) { status(errorText(error), true); const code = error.code || error.message; if (code === "verified") $("reg-check").focus(); if (code === "credit") $("reg-credit").focus(); if (code === "geography") $("reg-place").focus(); if (code === "realplace") $("reg-real-place").focus(); }
    };
    $("reg-consent").onchange = () => { $("reg-open-issue").disabled = !draft || !$("reg-consent").checked; };
    $("reg-download").onclick = () => {
      if (!draft) return;
      const blob = new Blob([JSON.stringify(draft, null, 2) + "\n"], {type: "application/json"}), url = URL.createObjectURL(blob), link = document.createElement("a");
      link.href = url; link.download = "etaverse-registration.json"; document.body.append(link); link.click(); link.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000);
    };
    $("reg-copy").onclick = async () => {
      if (!draft) return;
      try { await window.navigator.clipboard.writeText(R.proposal(draft, false, lang)); status(L("제안 내용을 복사했어요.", "Proposal copied.")); }
      catch (_) { const range = document.createRange(); range.selectNodeContents($("reg-preview-text")); const selection = window.getSelection(); selection.removeAllRanges(); selection.addRange(range); status(L("복사 권한이 없어 내용을 선택했어요. 복사 메뉴를 이용해 주세요.", "Clipboard access was unavailable. The proposal is selected; use your copy command.")); }
    };
    $("reg-open-issue").onclick = () => {
      if (!draft || !$("reg-consent").checked) return;
      const invitation = R.issueURL(draft, lang);
      window.open(invitation.url, "_blank", "noopener,noreferrer");
      status(invitation.shortened ? L("긴 제안은 요약해서 넘겨요. 전체 내용은 복사하거나 등록 명세를 내려받아 GitHub 화면에 첨부해 주세요. 최종 제출은 그 화면에서 해요.", "A shorter version is passed to GitHub. Copy the full proposal or attach the downloaded manifest there, then submit on GitHub.") : L("GitHub 화면에서 내용을 확인하고 제출해야 접수돼요.", "Review and submit on GitHub to finish sending your proposal."));
    };
    function translate() {
      document.documentElement.lang = lang; document.title = L("실제 장소의 가상 세계 등록 | 에타버스", "Register a real-place virtual world | ETAVERSE");
      document.querySelectorAll("[data-ko][data-en]").forEach(node => { node.textContent = node.dataset[lang]; });
      $("registration-lang").textContent = lang === "ko" ? "EN" : "한국어";
      $("registration-lang").setAttribute("aria-label", L("영어로 바꾸기", "Switch to Korean"));
      $("registration-nav").setAttribute("aria-label", L("등록 메뉴", "Registration menu"));
      $("reg-name").placeholder = L("실제 장소의 가상 공간 프로젝트", "A virtual-world project of a real place");
      $("reg-place").placeholder = L("예: 서울 관악구 서울대학교 관악캠퍼스", "For example: Seoul National University, Gwanak, Seoul");
      $("reg-summary").placeholder = L("실제 지도와 사진을 바탕으로 우리 동네의 길과 건물을 돌아볼 수 있어요.", "Explore real neighborhood streets and buildings recreated from maps and photos.");
      $("reg-attribution").placeholder = L("원저작자, 별도 허락, 에셋과 음악의 출처를 알려 주세요.", "List original authors, additional permission, and asset or music sources.");
      document.querySelectorAll("[data-local-link]").forEach(a => { const url = new URL(a.href); url.searchParams.set("lang", lang); a.href = url.href; });
      showSource(); updateRoute();
      if (draft) $("reg-preview-text").textContent = R.proposal(draft, false, lang);
      if (controller && $("reg-check").disabled) $("reg-check").textContent = L("확인 중…", "Checking…");
    }
    $("registration-lang").onclick = () => { lang = lang === "ko" ? "en" : "ko"; try { window.localStorage.setItem("univ.lang", lang); } catch (_) {} const url = new URL(window.location.href); url.searchParams.set("lang", lang); window.history.replaceState(null, "", url.href); translate(); status(L("한국어로 바꿨어요.", "Switched to English.")); };
    if (query.has("kind")) $("reg-kind").value = R.normalizeKind(query.get("kind"));
    translate();
  }
})(typeof window !== "undefined" ? window : null, function () {
  "use strict";
  const clean = (value, limit) => typeof value === "string" ? [...value.replace(/[\p{C}<>]/gu, "").trim()].slice(0, limit).join("") : "";
  const fail = code => { const error = new Error(code); error.code = code; throw error; };
  const kinds = Object.freeze(["campus", "village", "city", "nature", "school", "company", "military", "memory", "other"]);
  function normalizeKind(value) {
    const aliases = {town: "village"};
    const kind = Object.hasOwn(aliases, value) ? aliases[value] : value;
    return kinds.includes(kind) ? kind : "other";
  }
  function repositoryURL(value) {
    let url;
    try { url = new URL(String(value || "").trim()); } catch (_) { return fail("repository"); }
    if (url.protocol !== "https:" || url.hostname !== "github.com" || url.port || url.username || url.password || url.search || url.hash) return fail("repository");
    const parts = url.pathname.replace(/\/$/, "").split("/").slice(1);
    if (parts.length !== 2) return fail("repository");
    parts[1] = parts[1].replace(/\.git$/i, "");
    if (!/^[a-z\d](?:[a-z\d-]{0,38})$/i.test(parts[0]) || !/^[a-z\d_.-]{1,100}$/i.test(parts[1]) || /^\.{1,2}$/.test(parts[1])) return fail("repository");
    return "https://github.com/" + parts.join("/");
  }
  function publicGameURL(value) {
    let url;
    try { url = new URL(String(value || "").trim()); } catch (_) { return fail("deployment"); }
    const host = url.hostname.toLowerCase();
    if (url.protocol !== "https:" || url.username || url.password || url.hash || url.href.length > 2048 || (url.port && url.port !== "443")) return fail("deployment");
    if (!/^(?:[a-z\d](?:[a-z\d-]{0,61}[a-z\d])?\.)+[a-z][a-z\d-]{1,62}$/i.test(host) || /(?:^|\.)(?:localhost|local|internal|lan|home|corp|test|invalid|onion)$/.test(host)) return fail("deployment");
    for (const key of url.searchParams.keys()) if (/(?:token|auth|password|passwd|secret|credential|session|signature|api[_-]?key|access[_-]?key|^key$|^jwt$|^sig$|^code$)/i.test(key)) return fail("deployment");
    return url.href;
  }
  function publicReferenceURL(value) {
    let url; try { url = new URL(String(value || "").trim()); } catch (_) { return fail("geography"); }
    const fragment = url.hash; url.hash = "";
    let base; try { base = publicGameURL(url.href); } catch (_) { return fail("geography"); }
    if (fragment) {
      const match = /^#map=(\d{1,2})\/(-?\d+(?:\.\d+)?)\/(-?\d+(?:\.\d+)?)$/.exec(fragment);
      if (!["openstreetmap.org", "www.openstreetmap.org"].includes(url.hostname) || !match || Number(match[1]) > 22 || Math.abs(Number(match[2])) > 90 || Math.abs(Number(match[3])) > 180) return fail("geography");
    }
    return base + fragment;
  }
  function geography(form) {
    const placeName = clean(form.placeName, 180), decimal = value => typeof value === "number" ? value : /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(String(value || "").trim()) ? Number(value) : NaN;
    const latitude = decimal(form.latitude), longitude = decimal(form.longitude);
    const values = Array.isArray(form.references) ? form.references : typeof form.references === "string" ? form.references.split(/\r?\n/) : [];
    const references = values.filter(value => typeof value === "string" && value.trim());
    if (!placeName || !Number.isFinite(latitude) || Math.abs(latitude) > 90 || !Number.isFinite(longitude) || Math.abs(longitude) > 180 || references.length < 1 || references.length > 12) return fail("geography");
    const referenceUrls = [...new Set(references.map(publicReferenceURL))];
    return {placeName, latitude, longitude, referenceUrls, verification: "unverified"};
  }
  async function readRepository(repository, fetcher, signal) {
    const normalized = repositoryURL(repository), full = normalized.slice("https://github.com/".length);
    const get = async path => {
      let response;
      try { response = await fetcher("https://api.github.com/repos/" + path, {headers: {Accept: "application/vnd.github+json"}, credentials: "omit", signal}); }
      catch (error) { if (error.name === "AbortError") throw error; return fail("network"); }
      if (response.status === 403 || response.status === 429) return fail("rate");
      if (response.status === 404) return fail("unavailable");
      if (response.status === 409) return fail("empty");
      if (!response.ok) return fail("network");
      try { return await response.json(); } catch (_) { return fail("source"); }
    };
    const metadata = await get(full);
    if (!metadata || metadata.private !== false || typeof metadata.default_branch !== "string" || !metadata.default_branch) return fail("source");
    const canonical = repositoryURL("https://github.com/" + metadata.full_name), canonicalFull = canonical.slice("https://github.com/".length);
    const commit = await get(canonicalFull + "/commits/" + encodeURIComponent(metadata.default_branch));
    if (!/^[a-f\d]{40}$/i.test(commit?.sha || "")) return fail("source");
    let license = {spdx: null, path: null, url: null, status: "unconfirmed"};
    try {
      const data = await get(canonicalFull + "/license?ref=" + commit.sha);
      if (typeof data.path === "string" && data.path && !data.path.split("/").some(part => !part || part === "." || part === "..") && !/[\u0000-\u001f\\]/.test(data.path)) {
        const spdx = clean(data.license?.spdx_id, 80);
        license = {spdx: spdx && spdx !== "NOASSERTION" ? spdx : null, path: data.path, url: canonical + "/blob/" + commit.sha + "/" + data.path.split("/").map(encodeURIComponent).join("/"), status: "metadata-only"};
      }
    } catch (error) { if (error.name === "AbortError") throw error; /* Missing license is review information, not permission to copy. */ }
    let parentRepository = null;
    if (metadata.fork && metadata.parent?.full_name) { try { parentRepository = repositoryURL("https://github.com/" + metadata.parent.full_name); } catch (_) {} }
    return {repository: canonical, fullName: canonicalFull, owner: canonicalFull.split("/")[0], branch: metadata.default_branch, commit: commit.sha.toLowerCase(), license, fork: metadata.fork === true, parentRepository, archived: metadata.archived === true, checkedAt: new Date().toISOString()};
  }
  function manifest(form, source, now = new Date().toISOString()) {
    const name = clean(form.name, 80), summary = clean(form.summary, 400), credit = clean(form.credit, 32);
    if (!name || !summary) return fail("required");
    if (credit && !/^[\p{L}\p{N}_-]{1,32}$/u.test(credit)) return fail("credit");
    if (form.realPlace !== true || ["fictional", "imaginary", "fantasy"].includes(form.kind)) return fail("realplace");
    const location = geography(form);
    const repository = repositoryURL(form.repository);
    if (repository.toLowerCase() === "https://github.com/yj-yu/univ-rpg") return fail("independent");
    if (!source || source.repository !== repository || !/^[a-f\d]{40}$/i.test(source.commit || "")) return fail("verified");
    const route = form.route === "external" ? "external" : form.route === "reviewed-fork" ? "reviewed-fork" : fail("required");
    const deployment = form.deployment?.trim() ? publicGameURL(form.deployment) : route === "external" ? fail("deployment") : null;
    const kind = normalizeKind(form.kind);
    const additionalParent = form.parent?.trim() ? repositoryURL(form.parent) : null;
    return {
      schema_version: 2, type: "etaverse-world-registration", created_at: now, title: name, kind, summary, basis: "real-place", geography: location,
      registration: {route, status: "pending-review"},
      source: {repository, commit: source.commit, default_branch: source.branch, repository_owner: source.owner, fork: source.fork, parent_repository: source.parentRepository, additional_source: additionalParent, license: {...source.license}, attribution_note: clean(form.attribution, 400), checked_at: source.checkedAt, verification: "public-metadata-only"},
      deployment: {url: deployment, verification: "not-tested"},
      credit: {name: credit || null, consent: !!credit},
      review: {decision: "pending", source: "pending", geography: "pending", rights: "pending", content: "pending", security: "pending", playability: "pending", publication: "not-approved"}
    };
  }
  function proposal(draft, compact = false, lang = "en") {
    const source = draft.source, shorten = (text, size) => compact ? [...text].slice(0, size).join("") : text, L = (ko, en) => lang === "ko" ? ko : en;
    return [
      L("세계: ", "World: ") + draft.title, L("종류: ", "Kind: ") + draft.kind, L("연결 요청: ", "Request: ") + draft.registration.route,
      L("게임 소개: ", "Summary: ") + shorten(draft.summary, 100), "",
      L("실제 장소: ", "Real place: ") + (draft.geography?.placeName || L("이전 접수: 위치 근거 추가 필요", "Legacy intake: location evidence needed")),
      L("위도, 경도: ", "Latitude, longitude: ") + (draft.geography ? draft.geography.latitude + ", " + draft.geography.longitude : L("미확인", "Unverified")),
      L("위치 근거: ", "Location references: ") + (Array.isArray(draft.geography?.referenceUrls) ? draft.geography.referenceUrls.join("\n") : L("미확인", "Unverified")),
      draft.schema_version === 2 ? L("실제 위치와 가상 공간 구현은 제작자의 설명이며 별도 검토 전입니다.", "Real-place location and virtual reconstruction are creator declarations, pending independent review.") : L("이전 형식의 접수 기록입니다. 실제 위치와 가상 공간 구현을 새 기준으로 확인해야 합니다.", "This is a legacy intake. Real location and virtual reconstruction need review under the new criteria."), "",
      L("코드 저장소: ", "Source repository: ") + source.repository, L("고정한 커밋: ", "Pinned commit: ") + source.commit,
      L("확인된 포크 원본: ", "Original fork parent: ") + (source.parent_repository || L("없음", "None detected")),
      L("추가 기반 저장소: ", "Additional source: ") + (source.additional_source || L("미작성", "Not provided")),
      L("라이선스: ", "License: ") + (source.license.spdx || L("미확인, 이용 권한 검토 필요", "Unknown; permission review required")),
      L("라이선스 출처: ", "License source: ") + (source.license.url || L("미확인", "Not confirmed")),
      L("원저작자와 권리 메모: ", "Authors / permission notes: ") + (shorten(source.attribution_note, 80) || L("미작성", "Not provided")),
      L("게임 주소: ", "Game URL: ") + (draft.deployment.url || L("아직 배포하지 않음", "Not yet deployed")),
      L("공개 기여자 이름: ", "Public credit: ") + (draft.credit.name || L("표시를 요청하지 않음", "Not requested")), "",
      L("저장소 메타데이터를 조회했으며 소스 코드를 실행하거나 감사하지 않았습니다. 플레이와 실제 배포는 아직 검증하지 않았습니다.", "Repository metadata was checked; source code was not run or audited. Gameplay and deployment are not verified."),
      L("이용 권한, 원작자 표시, 콘텐츠, 보안과 플레이를 검토해 주세요. 포크와 복제는 이용 권한 확인이 필요합니다. 일부 수용, 수정 요청 또는 거절이 가능합니다.", "Review requested: rights, original author attribution, content, security and playability. A fork or copy requires permission review. Accepting part of this proposal, requesting changes or declining it is allowed."),
      L("등록 검토를 기다리는 후보이며 공개 승인이 아닙니다. 전체 명세는 etaverse-registration.json이며 필요한 경우 별도로 첨부합니다.", "Registration is pending review and is not approval to publish. Full manifest: etaverse-registration.json (attach separately if needed).")
    ].join("\n");
  }
  function issueURL(draft, lang = "en") {
    const build = suggestion => { const url = new URL("https://github.com/yj-yu/univ-rpg/issues/new"); url.searchParams.set("template", "game-registration.yml"); url.searchParams.set("title", "[Game registration] " + draft.title); url.searchParams.set("world_name", draft.title); url.searchParams.set("suggestion", suggestion); if (draft.credit.name) url.searchParams.set("credit_name", draft.credit.name); return url.href; };
    let url = build(proposal(draft, false, lang)), shortened = false;
    if (url.length > 7600) { shortened = true; url = build(proposal(draft, true, lang)); }
    if (url.length > 7600) url = build(["Source: " + draft.source.repository, "Commit: " + draft.source.commit, "Request: " + draft.registration.route, "Pending review. Please paste the full copied proposal or attach etaverse-registration.json before submitting. Metadata lookup does not verify code safety or gameplay."].join("\n"));
    return {url, shortened};
  }
  return {kinds, normalizeKind, repositoryURL, publicGameURL, publicReferenceURL, geography, readRepository, manifest, proposal, issueURL};
});
