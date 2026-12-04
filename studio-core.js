/* Shared request model. Runs without a browser so drafts and exports can be checked. */
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.WorldStudio = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";
  const VERSION = 1;
  const KINDS = {
    campus: ["캠퍼스", "Campus"], town: ["우리 마을", "Hometown"],
    school: ["초등학교, 중학교, 고등학교", "Primary and secondary school"],
    company: ["회사와 일터", "Workplace"], military: ["군 생활의 추억", "Military memories"],
    imaginary: ["상상 속 세계", "Imaginary world"]
  };
  const STYLES = { explore: ["산책과 발견", "Exploration"], story: ["이야기와 퀘스트", "Story quests"], tycoon: ["살아가는 타이쿤", "Life and community tycoon"], adventure: ["모험과 협동", "Cooperative adventure"] };
  const LIMITS = { title: 70, places: 500, memory: 1200, wish: 600, character: 60, goal: 140, reward: 140, credit: 32 };
  const clean = (value, max) => String(value == null ? "" : value).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "").slice(0, max).trim();
  const phrase = (pair, lang) => pair[lang === "en" ? 1 : 0];
  function normalizeDraft(input) {
    const d = input && typeof input === "object" && !Array.isArray(input) ? input : {};
    const out = { version: VERSION, mode: d.mode === "quest" ? "quest" : "world", kind: Object.hasOwn(KINDS, d.kind) ? d.kind : "town", style: Object.hasOwn(STYLES, d.style) ? d.style : "explore" };
    for (const key of Object.keys(LIMITS)) out[key] = clean(d[key], LIMITS[key]);
    // Consent is deliberately not restored or imported. It belongs to the final review.
    return out;
  }
  function readiness(input, photoCount) {
    const d = normalizeDraft(input), needsPhotos = d.mode === "world" && d.kind !== "imaginary";
    const n = Number.isSafeInteger(photoCount) && photoCount > 0 ? photoCount : 0;
    return { title: !!d.title, story: !!d.memory, places: d.mode === "quest" || !!d.places, goal: d.mode !== "quest" || !!d.goal, photos: !needsPhotos || n >= 20, count: n, required: needsPhotos ? 20 : 0 };
  }
  function buildBrief(input, photos, lang) {
    const d = normalizeDraft(input), en = lang === "en", p = (ko, english) => en ? english : ko;
    const rows = Array.isArray(photos) ? photos.slice(0, 60) : [];
    const title = d.mode === "quest" ? p("추억 퀘스트 제안", "Memory quest proposal") : p("새 세계 제작 요청", "New world request");
    const parts = ["# " + title + ": " + d.title, "", "### 세계 및 장소 / World and place", d.title,
      "", "### 종류 / Kind", phrase(KINDS[d.kind], lang), "", "### 플레이 방식 / Play style", phrase(STYLES[d.style], lang),
      "", "### 장소 / Places", d.places || p("아직 정하지 않았어요.", "To be decided."),
      "", "### 이야기 / Story", d.memory];
    if (d.mode === "quest") parts.push("", "### 등장인물 / Character", d.character || p("가상의 안내자", "A fictional guide"), "", "### 플레이어 목표 / Player goal", d.goal, "", "### 보상과 여운 / Reward and memory", d.reward || p("기억 도장과 새로운 대화", "A memory stamp and a new conversation"));
    if (d.wish) parts.push("", "### AI에게 부탁 / Request to AI", d.wish);
    parts.push("", "### 사진 자료 / Photo references", p("이 기기에서 확인한 사진 ", "Photos checked on this device: ") + rows.length,
      p("사진 원본은 GitHub 제출 화면에 직접 첨부해 주세요. 여기서 자동 업로드하지 않습니다.", "Attach the original photos on the GitHub submission page. This tool does not upload them."));
    rows.forEach((r, i) => parts.push((i + 1) + ". " + clean(r.caption, 160)));
    parts.push("", "### 공개 기여자 이름 (선택) / Credit name (optional)", d.credit || "_No response_", "", "### 구현 요청 / Implementation brief",
      p("자료에 없는 모습은 추측으로 확정하지 말고 확인할 질문을 남겨 주세요. 실제 인물은 동의한 경우만 사용하고, 우선 작은 플레이 가능한 장면을 만든 뒤 한영 UI, 모바일 조작, 저장 복구와 기존 게임 호환성을 검증해 주세요. 반영한 변경과 출처를 원본 이슈에 연결해 주세요.", "Keep unknown details open for clarification. Use real people only with consent. Start with a small playable scene, then verify Korean and English UI, touch controls, save recovery and compatibility. Link implementation evidence and sources back to this issue."));
    return parts.join("\n");
  }
  function issueURL(input, brief) {
    const d = normalizeDraft(input), prefix = d.mode === "quest" ? "[Quest request] " : "[World request] ";
    const url = new URL("https://github.com/yj-yu/univ-rpg/issues/new");
    url.searchParams.set("template", d.mode === "quest" ? "quest-request.yml" : "world-request.yml");
    url.searchParams.set("title", prefix + d.title);
    url.searchParams.set("world_name", d.title);
    if (d.credit) url.searchParams.set("credit_name", d.credit);
    url.searchParams.set("suggestion", brief);
    const complete = url.href.length <= 7800;
    if (!complete) url.searchParams.delete("suggestion");
    return { url: url.href, complete };
  }
  function questPreview(input, lang) {
    const d = normalizeDraft(input), p = (ko, en) => lang === "en" ? en : ko;
    return {
      title: d.title || p("돌아오는 길", "The way home"),
      character: d.character || p("오래된 동네의 안내자", "A guide from the old neighborhood"),
      memory: d.memory || p("해가 지면 작은 책방 앞에서 친구를 기다리곤 했어요. 그때 함께 읽던 책을 다시 찾고 싶어요.", "We used to meet outside a small bookshop at sunset. I want to find the book we read together."),
      goal: d.goal || p("책방에서 추억의 책을 찾고 친구에게 말을 걸기", "Find the remembered book and talk to a friend"),
      reward: d.reward || p("함께 읽던 저녁이라는 기억 도장", "A memory stamp: Evenings We Read Together"),
      choices: [p("기억을 따라 천천히 걸어 본다", "Take a slow walk through the memory"), p("동네 사람에게 이야기를 묻는다", "Ask a neighbor about the story")]
    };
  }
  return Object.freeze({ VERSION, KINDS, STYLES, LIMITS, normalizeDraft, readiness, buildBrief, issueURL, questPreview });
});
