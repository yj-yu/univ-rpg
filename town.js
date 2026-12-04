/* A fictional, local-only town demo. The rules also run in Node for regression tests. */
(function (root, factory) {
  "use strict";
  const rules = factory();
  if (typeof module === "object" && module.exports) module.exports = rules;
  if (root && root.document) { root.TownGame = rules; start(root, rules); }

  function start(window, G) {
    const document = window.document, $ = id => document.getElementById(id), KEY = "univ.town-demo.v1";
    const query = new URLSearchParams(window.location.search);
    let lang = query.get("lang");
    try { if (lang !== "en" && lang !== "ko") lang = window.localStorage.getItem("univ.lang"); } catch (_) {}
    lang = lang === "en" ? "en" : "ko";
    const L = (ko, en) => lang === "en" ? en : ko;
    const labels = {
      empty: ["빈 터", "Empty plot"], plaza: ["만남의 광장", "Town square"], pond: ["오리 연못", "Duck pond"],
      bookshop: ["동네 책방", "Bookshop"], cafe: ["골목 카페", "Café"], garden: ["함께 가꾸는 정원", "Garden"], inspect: ["둘러보기", "Inspect"]
    };
    const shortLabels = {empty: ["빈 터", "Plot"], plaza: ["광장", "Square"], pond: ["연못", "Pond"], bookshop: ["책방", "Books"], cafe: ["카페", "Café"], garden: ["정원", "Garden"]};
    let state = G.createState(), tool = "bookshop", focusedCell = 0, saveUnavailable = false, initialNotice = "";
    try {
      const saved = window.localStorage.getItem(KEY);
      if (saved) {
        const restored = G.validateState(JSON.parse(saved));
        if (restored) state = restored;
        else initialNotice = "invalid";
      }
    } catch (_) { initialNotice = "unavailable"; }
    const townName = () => state.name || L("느린빛 마을", "Little Lantern Town");
    const typeName = type => L(...labels[type]);
    const notice = text => { $("town-status").textContent = text; };
    function persist() {
      try { window.localStorage.setItem(KEY, JSON.stringify(state)); saveUnavailable = false; }
      catch (_) { saveUnavailable = true; }
      $("town-save-state").textContent = saveUnavailable
        ? L("브라우저 저장을 사용할 수 없어요. 이 탭을 닫으면 진행이 사라질 수 있어요.", "Browser storage is unavailable. Progress may be lost when you close this tab.")
        : L("진행할 때마다 이 브라우저에 저장돼요.", "Progress is saved in this browser after every action.");
    }
    function act(action) {
      const result = G.applyAction(state, action);
      if (!result.ok) {
        const messages = {
          occupied: L("이미 이웃의 장소가 있는 칸이에요. 빈 터를 골라 주세요.", "There is already a place here. Choose an empty plot."),
          supplies: L("재료가 조금 더 필요해요. 하루를 보내면 다시 모을 수 있어요.", "You need a few more supplies. Spend a day to gather some."),
          quest: L("이웃의 편지에 적힌 다음 단계를 먼저 진행해 주세요.", "Follow the next step in your neighbor’s letter first."),
          limit: L("이 체험에서 보낼 수 있는 날을 모두 채웠어요. 마을을 둘러보거나 새로 시작할 수 있어요.", "You have reached this demo’s day limit. Explore your town or start a new one."),
          invalid: L("이 행동은 지금 할 수 없어요.", "That action is not available right now.")
        };
        notice(messages[result.error] || messages.invalid); return false;
      }
      state = result.state; persist(); render();
      if (action.type === "build") notice(L(`${typeName(action.kind)}이 문을 열었어요. 이제 이곳에도 이야기가 쌓일 거예요.`, `${typeName(action.kind)} is open. New stories can begin here.`));
      if (action.type === "day") notice(L(`${state.day}일째. 재료 ${result.gain.supplies}개와 온기 ${result.gain.warmth}을 모았어요.`, `Day ${state.day}. You gathered ${result.gain.supplies} supplies and ${result.gain.warmth} warmth.`));
      if (action.type === "memory") notice(L("함께 기억할 첫 이야기를 찾았어요. 모인 기억 +1, 온기 +5", "You found your first shared story. Memories +1, warmth +5."));
      if (action.type === "celebrate") notice(L("다시 만나는 날이 마을의 새로운 추억이 되었어요. 모인 기억 +2, 온기 +8", "Your reunion became a new memory. Memories +2, warmth +8."));
      if (action.type === "name") notice(L("마을에 이름을 붙였어요.", "Your town has a name."));
      if (action.type === "note") notice(state.note ? L("한 문장을 이 브라우저에 남겼어요.", "Your sentence is kept in this browser.") : L("메모를 비웠어요.", "Your note has been cleared."));
      return true;
    }
    function buildControls() {
      const group = $("town-tools"); group.replaceChildren();
      for (const kind of ["bookshop", "cafe", "garden", "inspect"]) {
        const button = document.createElement("button"); button.type = "button"; button.className = "build-tool"; button.dataset.tool = kind;
        const title = document.createElement("b"), cost = document.createElement("small");
        title.textContent = kind === "garden" ? L("정원", "Garden") : typeName(kind);
        cost.textContent = kind === "inspect" ? L("장소의 이야기", "Local stories") : L(`재료 ${G.catalog[kind].cost}개`, `${G.catalog[kind].cost} supplies`);
        button.append(title, cost); button.setAttribute("aria-pressed", String(tool === kind));
        button.onclick = () => { tool = kind; updateTools(); notice(kind === "inspect" ? L("이야기가 궁금한 장소를 눌러 보세요.", "Select a place to hear its story.") : L(`${typeName(kind)}을 놓을 빈 터를 골라 주세요.`, `Choose an empty plot for a ${typeName(kind)}.`)); };
        group.append(button);
      }
    }
    function updateTools() { document.querySelectorAll("[data-tool]").forEach(button => button.setAttribute("aria-pressed", String(button.dataset.tool === tool))); }
    function renderBoard() {
      const board = $("town-board"), hadFocus = board.contains(document.activeElement);
      board.replaceChildren();
      for (let row = 0; row < 4; row++) {
        const rowNode = document.createElement("div"); rowNode.className = "town-row"; rowNode.setAttribute("role", "row");
        for (let col = 0; col < 4; col++) {
          const index = row * 4 + col, kind = state.tiles[index];
          const cell = document.createElement("div"); cell.className = "town-cell"; cell.setAttribute("role", "gridcell");
          const button = document.createElement("button"); button.type = "button"; button.className = "plot"; button.dataset.kind = kind; button.dataset.cell = index; button.tabIndex = index === focusedCell ? 0 : -1;
          button.setAttribute("aria-label", L(`${row + 1}행 ${col + 1}열, ${typeName(kind)}`, `Row ${row + 1}, column ${col + 1}, ${typeName(kind)}`));
          if (kind !== "empty") {
            const miniature = document.createElement("span"); miniature.className = "miniature " + kind; miniature.setAttribute("aria-hidden", "true");
            for (const part of ["walls", "roof", "sign"]) { const shape = document.createElement("span"); shape.className = part; if (part === "sign") shape.textContent = {bookshop: "▤", cafe: "☕", garden: "✿", pond: "♧", plaza: ""}[kind]; miniature.append(shape); }
            button.append(miniature);
          }
          const name = document.createElement("span"); name.className = "plot-name"; name.textContent = L(...shortLabels[kind]); button.append(name);
          button.onfocus = () => { focusedCell = index; board.querySelectorAll("button").forEach(other => { other.tabIndex = other === button ? 0 : -1; }); };
          button.onclick = () => {
            focusedCell = index;
            if (kind !== "empty" || tool === "inspect") inspect(kind);
            else act({type: "build", kind: tool, index});
          };
          button.onkeydown = event => {
            let next = index;
            if (event.key === "ArrowRight") next = row * 4 + Math.min(3, col + 1);
            else if (event.key === "ArrowLeft") next = row * 4 + Math.max(0, col - 1);
            else if (event.key === "ArrowDown") next = Math.min(3, row + 1) * 4 + col;
            else if (event.key === "ArrowUp") next = Math.max(0, row - 1) * 4 + col;
            else if (event.key === "Home") next = event.ctrlKey ? 0 : row * 4;
            else if (event.key === "End") next = event.ctrlKey ? 15 : row * 4 + 3;
            else return;
            event.preventDefault(); board.querySelector(`[data-cell="${next}"]`).focus();
          };
          cell.append(button); rowNode.append(cell);
        }
        board.append(rowNode);
      }
      if (hadFocus) board.querySelector(`[data-cell="${focusedCell}"]`).focus();
    }
    function inspect(kind) {
      const stories = {
        empty: ["아직 이름 없는 빈 터예요. 어떤 이야기를 놓아 볼까요?", "An unnamed plot. What story could begin here?"],
        plaza: ["분수 앞은 약속 장소예요. 조금 늦어도 괜찮다고 말해 주는 곳이죠.", "The fountain is where neighbors meet. A place that says it is all right to be a little late."],
        pond: ["연못가에는 아무 일정도 없는 벤치가 있어요. 잠시 쉬었다 가요.", "There is a bench by the pond with nothing on its schedule. Stay a little."],
        bookshop: ["책갈피에 누군가의 메모가 있어요. ‘다 읽으면 네 이야기도 들려줘.’ 하루마다 재료 3개, 온기 2를 모아요.", "Someone left a note in a book: ‘When you finish, tell me your story.’ Each day: 3 supplies and 2 warmth."],
        cafe: ["늘 같은 자리에 앉던 친구를 떠올려요. 언젠가 같이 와도 좋겠죠. 하루마다 재료 4개, 온기 2를 모아요.", "You remember a friend who always sat in the same seat. Perhaps you will return together. Each day: 4 supplies and 2 warmth."],
        garden: ["서로 이름을 몰라도 함께 물을 주는 사이예요. 하루마다 재료 1개, 온기 4를 모아요.", "You can water the same garden before you learn each other’s names. Each day: 1 supply and 4 warmth."]
      };
      notice(L(...stories[kind]));
    }
    function renderQuest() {
      const stage = G.quest(state), choices = $("town-choices"); choices.replaceChildren();
      const copy = {
        build: ["빈 우편함에 편지가 도착했어요. ‘우리 이야기를 보관할 작은 책방이 있으면 좋겠어.’ 동네 책방을 하나 열어 볼까요?", "A letter arrives in the empty mailbox: ‘I wish we had a little bookshop to keep our stories.’ Open a bookshop to begin."],
        day: ["책방의 불이 켜졌어요. 하루를 보내면 첫 손님이 찾아와 오래된 이야기를 들려줄 거예요.", "The bookshop lights are on. Spend a day and your first visitor will bring an old story."],
        memory: ["첫 손님이 오래된 사진 두 장을 꺼내요. ‘같이 기억하고 싶은 건 어떤 날이야?’ 마을의 첫 이야기를 골라 주세요.", "Your first visitor brings two old photos. ‘Which day would you like to remember together?’ Choose your town’s first story."],
        gather: ["‘이 이야기를 다른 이웃에게도 들려주자.’ 함께 머물 카페나 정원을 하나 만들어 주세요.", "‘Let’s tell the other neighbors.’ Add a café or a garden where everyone can spend time together."],
        tomorrow: ["모일 장소가 생겼어요. 하루를 보내며 이웃들이 찾아오기를 기다려 볼까요? 실제 시간을 기다릴 필요는 없어요.", "There is a place to gather now. Spend a day to welcome the neighbors. No real-time waiting is needed."],
        celebrate: ["책방 앞에 이웃들이 모였어요. 오늘을 어떤 추억으로 남길까요? 두 선택 모두 이야기를 완성해요.", "Neighbors gather outside the bookshop. How will you remember today? Either choice completes the story."],
        complete: ["‘이 마을에서 다시 만나자.’ 작은 약속이 새로운 추억이 되었어요. 마을을 계속 가꾸거나, 내 이야기로 다음 퀘스트를 만들어 보세요.", "‘Let’s meet in this town again.’ A small promise became a new memory. Keep growing your town, or turn your own story into the next quest."]
      };
      $("town-quest-text").textContent = L(...copy[stage]);
      const progress = ["build", "day"].includes(stage) ? 0 : stage === "memory" ? 1 : stage === "complete" ? 3 : 2;
      $("town-quest-progress").textContent = L(`${progress} / 3, 함께 만드는 이야기`, `${progress} / 3, a story we share`);
      $("town-quest-hint").textContent = state.memoryChoice
        ? (state.memoryChoice === "rain" ? L("마을의 첫 기억: 비 오는 날 함께 쓴 우산", "First memory: sharing an umbrella in the rain") : L("마을의 첫 기억: 불을 끄지 못했던 책 읽는 밤", "First memory: a night spent reading together"))
        : L("서두르지 않아도 돼요. 실패하거나 잃는 것은 없어요.", "Take your time. There is nothing to fail or lose.");
      const add = (label, action) => { const b = document.createElement("button"); b.type = "button"; b.textContent = label; b.onclick = () => { if (act(action)) { $("town-quest-text").tabIndex = -1; $("town-quest-text").focus(); } }; choices.append(b); };
      if (stage === "memory") {
        add(L("같이 우산을 쓰던 비 오는 날", "The rainy day we shared an umbrella"), {type: "memory", choice: "rain"});
        add(L("밤까지 함께 책을 읽던 날", "The night we stayed up reading"), {type: "memory", choice: "reading"});
      }
      if (stage === "celebrate") {
        add(L("아끼던 책과 이야기를 나눠요", "Share favorite books and stories"), {type: "celebrate", choice: "bookswap"});
        add(L("미래의 우리에게 엽서를 써요", "Write postcards to our future selves"), {type: "celebrate", choice: "postcards"});
      }
    }
    function render(syncInputs = false) {
      $("town-name-heading").textContent = townName();
      $("town-day").textContent = L(`${state.day}일째`, `Day ${state.day}`);
      $("town-supplies").textContent = state.supplies.toLocaleString(lang);
      $("town-warmth").textContent = state.warmth.toLocaleString(lang);
      $("town-memories").textContent = String(G.memories(state));
      const daily = G.income(state);
      $("town-income").textContent = L(`하루마다 재료 +${daily.supplies}, 온기 +${daily.warmth}`, `Each day: +${daily.supplies} supplies, +${daily.warmth} warmth`);
      $("town-next-day").disabled = state.day >= G.MAX_DAY;
      if (syncInputs) { $("town-name").value = state.name; $("town-note").value = state.note; }
      $("town-note-count").textContent = `${$("town-note").value.length} / 160`;
      renderBoard(); renderQuest(); updateTools();
    }
    function translate() {
      document.documentElement.lang = lang;
      document.title = L("기억이 자라는 마을 | 에타버스", "A town of memories | ETAVERSE");
      document.querySelectorAll("[data-ko][data-en]").forEach(el => { el.textContent = el.dataset[lang]; });
      $("town-lang").textContent = lang === "ko" ? "EN" : "한국어";
      $("town-lang").setAttribute("aria-label", L("영어로 바꾸기", "Switch to Korean"));
      $("town-name").placeholder = L("마을 이름", "Town name");
      $("town-note").placeholder = L("그 골목에는 저녁마다 빵 냄새가 났다.", "Every evening, that little lane smelled of fresh bread.");
      $("town-tools").setAttribute("aria-label", L("마을에 놓을 장소", "Places to build"));
      $("town-board").setAttribute("aria-label", L("마을 4행 4열", "Town, four rows and four columns"));
      $("town-nav").setAttribute("aria-label", L("마을 메뉴", "Town menu"));
      $("town-sidebar").setAttribute("aria-label", L("이야기와 마을 기록", "Story and town memories"));
      document.querySelectorAll("[data-local-link]").forEach(a => { const url = new URL(a.href); url.searchParams.set("lang", lang); a.href = url.href; });
      buildControls(); render();
      if (saveUnavailable) $("town-save-state").textContent = L("브라우저 저장을 사용할 수 없어요. 이 탭을 닫으면 진행이 사라질 수 있어요.", "Browser storage is unavailable. Progress may be lost when you close this tab.");
    }
    $("town-next-day").onclick = () => act({type: "day"});
    $("town-name-form").onsubmit = event => { event.preventDefault(); if (composingName) return; if (act({type: "name", value: $("town-name").value})) $("town-name").value = state.name; };
    $("town-note-form").onsubmit = event => { event.preventDefault(); if (act({type: "note", value: $("town-note").value})) { $("town-note").value = state.note; $("town-note-count").textContent = `${state.note.length} / 160`; } };
    $("town-note").oninput = () => { $("town-note-count").textContent = `${$("town-note").value.length} / 160`; };
    // Submitting an unfinished Korean composition must not rename the town.
    let composingName = false;
    $("town-name").addEventListener("compositionstart", () => { composingName = true; });
    $("town-name").addEventListener("compositionend", () => { composingName = false; });
    $("town-name").addEventListener("keydown", event => { if (event.key === "Enter" && (composingName || event.isComposing || event.keyCode === 229)) event.preventDefault(); });
    $("town-lang").onclick = () => {
      lang = lang === "ko" ? "en" : "ko";
      try { window.localStorage.setItem("univ.lang", lang); } catch (_) {}
      const url = new URL(window.location.href); url.searchParams.set("lang", lang); window.history.replaceState(null, "", url.href);
      translate(); notice(L("한국어로 바꿨어요.", "Switched to English."));
    };
    $("town-load").onclick = () => {
      try {
        const saved = G.validateState(JSON.parse(window.localStorage.getItem(KEY) || "null"));
        if (!saved) { notice(L("불러올 수 있는 저장이 없어요. 지금 마을은 그대로 둘게요.", "There is no valid saved town. Your current town is unchanged.")); return; }
        state = saved; render(true); notice(L("저장한 마을을 불러왔어요.", "Your saved town is loaded."));
      } catch (_) { notice(L("저장을 읽을 수 없어요. 지금 마을은 그대로 둘게요.", "The saved town could not be read. Your current town is unchanged.")); }
    };
    $("town-reset").onclick = () => $("town-reset-dialog").showModal();
    $("town-reset-dialog").addEventListener("close", () => {
      if ($("town-reset-dialog").returnValue !== "reset") return;
      state = G.createState(); tool = "bookshop"; focusedCell = 0; persist(); render(true); notice(L("새 마을의 첫날이에요. 어떤 이름을 붙일까요?", "It is your new town’s first day. What will you call it?")); $("town-name").focus();
      $("town-reset-dialog").returnValue = "";
    });
    translate(); render(true);
    if (initialNotice === "invalid") notice(L("이전 저장 형식을 읽을 수 없어 새 체험을 열었어요. 새 행동을 하면 저장이 갱신돼요.", "The old save format could not be read. A new demo is open; your next action replaces that save."));
    else if (initialNotice === "unavailable") { saveUnavailable = true; $("town-save-state").textContent = L("이전 저장을 읽지 못했어요. 다음 행동에서 다시 저장을 시도해요.", "The previous save could not be read. Saving will be retried after your next action."); }
    else notice(L("책방을 고른 뒤 빈 터를 눌러 첫 이야기를 시작하세요.", "Choose a bookshop, then an empty plot to begin your first story."));
  }
})(typeof window !== "undefined" ? window : null, function () {
  "use strict";
  const MAX_DAY = 9999, MAX_RESOURCE = 999999;
  const catalog = Object.freeze({bookshop: Object.freeze({cost: 8, supplies: 3, warmth: 2}), cafe: Object.freeze({cost: 10, supplies: 4, warmth: 2}), garden: Object.freeze({cost: 6, supplies: 1, warmth: 4})});
  const clean = (value, limit) => typeof value === "string" ? [...value.replace(/[\p{C}<>]/gu, "").trim()].slice(0, limit).join("") : "";
  const integer = (n, low, high) => Number.isSafeInteger(n) && n >= low && n <= high;
  function createState() { return {version: 1, name: "", day: 1, supplies: 24, warmth: 0, tiles: Array.from({length: 16}, (_, i) => i === 5 ? "plaza" : i === 10 ? "pond" : "empty"), memoryChoice: null, memoryDay: null, celebration: null, note: ""}; }
  function validateState(raw) {
    if (!raw || typeof raw !== "object" || Array.isArray(raw) || raw.version !== 1 || !integer(raw.day, 1, MAX_DAY) || !integer(raw.supplies, 0, MAX_RESOURCE) || !integer(raw.warmth, 0, MAX_RESOURCE)) return null;
    if (!Array.isArray(raw.tiles) || raw.tiles.length !== 16 || Array.from(raw.tiles).some((type, i) => i === 5 ? type !== "plaza" : i === 10 ? type !== "pond" : !["empty", "bookshop", "cafe", "garden"].includes(type))) return null;
    if (![null, "rain", "reading"].includes(raw.memoryChoice) || ![null, "bookswap", "postcards"].includes(raw.celebration)) return null;
    if (raw.memoryChoice ? !integer(raw.memoryDay, 2, raw.day) || !raw.tiles.includes("bookshop") : raw.memoryDay !== null || raw.celebration !== null) return null;
    if (raw.celebration && (raw.day <= raw.memoryDay || !raw.tiles.some(type => type === "cafe" || type === "garden"))) return null;
    return {version: 1, name: clean(raw.name, 32), day: raw.day, supplies: raw.supplies, warmth: raw.warmth, tiles: raw.tiles.slice(), memoryChoice: raw.memoryChoice, memoryDay: raw.memoryDay, celebration: raw.celebration, note: clean(raw.note, 160)};
  }
  function income(state) { return state.tiles.reduce((sum, type) => { const item = catalog[type]; if (item) { sum.supplies += item.supplies; sum.warmth += item.warmth; } return sum; }, {supplies: 3, warmth: 0}); }
  function memories(state) { return (state.memoryChoice ? 1 : 0) + (state.celebration ? 2 : 0); }
  function quest(state) {
    if (state.celebration) return "complete";
    if (!state.tiles.includes("bookshop")) return "build";
    if (state.day < 2) return "day";
    if (!state.memoryChoice) return "memory";
    if (!state.tiles.some(type => type === "cafe" || type === "garden")) return "gather";
    if (state.day <= state.memoryDay) return "tomorrow";
    return "celebrate";
  }
  function applyAction(state, action) {
    const fail = error => ({state, ok: false, error}), next = validateState(state);
    if (!next || !action || typeof action !== "object") return fail("invalid");
    if (action.type === "build") {
      if (!Object.hasOwn(catalog, action.kind) || !integer(action.index, 0, 15)) return fail("invalid");
      if (next.tiles[action.index] !== "empty") return fail("occupied");
      if (next.supplies < catalog[action.kind].cost) return fail("supplies");
      next.tiles[action.index] = action.kind; next.supplies -= catalog[action.kind].cost;
    } else if (action.type === "day") {
      if (next.day >= MAX_DAY) return fail("limit");
      const daily = income(next); next.day++; next.supplies = Math.min(MAX_RESOURCE, next.supplies + daily.supplies); next.warmth = Math.min(MAX_RESOURCE, next.warmth + daily.warmth);
      return {state: next, ok: true, gain: {supplies: next.supplies - state.supplies, warmth: next.warmth - state.warmth}};
    } else if (action.type === "memory") {
      if (quest(next) !== "memory" || !["rain", "reading"].includes(action.choice)) return fail("quest");
      next.memoryChoice = action.choice; next.memoryDay = next.day; next.warmth = Math.min(MAX_RESOURCE, next.warmth + 5);
    } else if (action.type === "celebrate") {
      if (quest(next) !== "celebrate" || !["bookswap", "postcards"].includes(action.choice)) return fail("quest");
      next.celebration = action.choice; next.warmth = Math.min(MAX_RESOURCE, next.warmth + 8);
    } else if (action.type === "name") next.name = clean(action.value, 32);
    else if (action.type === "note") next.note = clean(action.value, 160);
    else return fail("invalid");
    return {state: next, ok: true};
  }
  return {createState, validateState, applyAction, income, memories, quest, catalog, MAX_DAY};
});
