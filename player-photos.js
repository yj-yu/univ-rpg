/* player-photos.js: 플레이어가 게임에서 찍어 올린 사진(공용 서버 univ-world의 /photos).
   index.html에서는 #playerPhotos 띠에 최근 8장, gallery.html에서는 #ppGrid에 학교 고르기와 더 보기가 있는 전체 갤러리.
   내 사진(localStorage "univ.myphotos", 게임과 같은 출처라 공유)은 지울 수 있고, 남의 사진은 신고할 수 있다. */
(function () {
  "use strict";
  var OFFICIAL = "https://univ-world.youngjae4yu.workers.dev";
  function photoId(value) {
    if (typeof value === "number") return Number.isSafeInteger(value) && value > 0 ? String(value) : null;
    return typeof value === "string" && /^[1-9][0-9]*$/.test(value) && Number.isSafeInteger(Number(value)) ? value : null;
  }
  function ownedPhotos(raw) {
    var result = Object.create(null), parsed;
    try { parsed = JSON.parse(raw || "{}"); } catch (e) { return result; }
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return result;
    Object.keys(parsed).forEach(function (id) {
      if (photoId(id) && typeof parsed[id] === "string" && parsed[id].length) result[id] = parsed[id];
    });
    return result;
  }
  function serverBase(value) {
    return (value || OFFICIAL).replace(/^wss:/, "https:").replace(/^ws:/, "http:").replace(/\/ws\/?$/, "").replace(/\/$/, "");
  }
  function canManage(server) { return server === OFFICIAL; }
  function freshPhotos(photos, items) {
    var seen = new Set(items.map(function (p) { return p.id; })), fresh = [];
    photos.forEach(function (p) {
      var id = p && photoId(p.id);
      if (!id || seen.has(id)) return;
      seen.add(id); fresh.push(Object.assign({}, p, { id: id }));
    });
    return fresh;
  }
  function photoGames(campuses){
   const games=Object.create(null);
   for(const g of Array.isArray(campuses)?campuses:[]){
    if(!g||typeof g.id!=="string"||!g.id||!g.ko?.short||typeof g.url!=="string")continue;
    games[g.id]=g;
   }
   // These two existing curated hub worlds are not part of the campus registry.
   games["army-rpg"]={id:"army-rpg",ko:{short:"군대 RPG"},en:{short:"ARMY RPG"},url:"https://yj-yu.github.io/army-rpg/"};
   games["wild-rpg"]={id:"wild-rpg",ko:{short:"야인시대 RPG"},en:{short:"WILD RPG"},url:"https://yj-yu.github.io/wild-rpg/"};
   return games;
  }
  async function fetchPhotoList(url, request = fetch, timeoutMs = 12000) {
    var controller = new AbortController();
    var timer = setTimeout(function () { controller.abort(); }, timeoutMs);
    try {
      var response = await request(url, { signal: controller.signal });
      if (!response.ok) throw new Error("photos " + response.status);
      return await response.json();
    } finally {
      clearTimeout(timer);
    }
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { photoId: photoId, ownedPhotos: ownedPhotos, serverBase: serverBase, canManage: canManage, freshPhotos: freshPhotos, photoGames: photoGames, fetchPhotoList: fetchPhotoList };
    return;
  }
  var q = new URLSearchParams(location.search), store = { get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } } };
  var lang = q.get("lang") || store.get("univ.lang") || ((navigator.language || "ko").slice(0, 2) === "ko" ? "ko" : "en");
  if (lang !== "en") lang = "ko";
  var SRV = serverBase(q.get("server") || window.UNIV_SERVER);
  var T = {
    title: ["플레이어 사진", "Player photos"], sub: ["게임에서 P로 찍고 📤 올리기를 누르면 여기에 올라와요.", "Press P in a game, then 📤 Share, and your shot shows up here."],
    all: ["모든 세계", "All worlds"], more: ["더 보기", "Load more"], empty: ["아직 올라온 사진이 없어요. 게임에서 첫 사진을 올려 보세요!", "No photos yet. Share the first one from a game!"],
    loading: ["사진을 불러오는 중…", "Loading photos…"], retry: ["다시 시도", "Try again"], school: ["세계 선택", "Choose a world"],
    fail: ["사진을 불러오지 못했어요.", "Couldn't load photos."], del: ["🗑 내 사진 지우기", "🗑 Delete my photo"], report: ["🚩 신고", "🚩 Report"],
    actionSending: ["처리 중…", "Sending…"], actionFail: ["처리하지 못했어요. 다시 시도해 주세요.", "Action failed. Please try again."],
    reported: ["신고했어요. 여러 사람이 신고하면 숨겨져요.", "Reported. Photos reported by several people get hidden."], close: ["닫기", "Close"],
    play: ["이 세계 플레이", "Play this world"], seeAll: ["사진 전체 보기 →", "See all photos →"], devScenes: ["오늘의 게임 장면", "Today in our worlds"], devScenesNote: ["2026.12.06 개발판에서 직접 촬영한 실제 브라우저 테스트 화면입니다.", "Actual browser QA captures from the December 6, 2026 builds."], armyMoment: ["군대 RPG — 연병장 풋살", "ARMY RPG — Futsal on the field"], armyMomentDesc: ["직접 공을 몰고 슛하는 3D 풋살 도전.", "Dribble and shoot in a 3D futsal challenge."], wildMoment: ["야인시대 RPG — 동대문시장", "WILD RPG — Dongdaemun market"], wildMomentDesc: ["시대극 속 시장 주민과 거리의 생활 콘텐츠.", "Meet residents in the fictional period market."], devEvidence: ["촬영 및 검증 출처", "Capture and QA source"], armyShots: ["군대 RPG 사진", "ARMY RPG photos"], wildShots: ["야인시대 RPG 사진", "WILD RPG photos"], back: ["← 에타버스", "← ETAVERSE"],
    rules: ["얼굴이나 개인정보가 보이는 사진, 불쾌한 사진은 신고해 주세요.", "Please report photos that show faces, personal info, or anything offensive."]
  };
  function t(k) { return T[k][lang === "en" ? 1 : 0]; }
  function $(id) { return document.getElementById(id); }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function mine() { return ownedPhotos(store.get("univ.myphotos")); }
  var games = photoGames(), items = [], more = false, school = q.get("school") || "";
  function gname(id) { var g = games[id]; return g ? ((lang === "en" && g.en) || g.ko).short : id; }
  function when(at) { return new Date(at).toLocaleString(lang === "en" ? "en-US" : "ko-KR", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" }); }

  function card(p) {
    var b = el("button", "pp-card"); b.type = "button"; b.dataset.photoId = p.id;
    var im = el("img"); im.loading = "lazy"; im.decoding = "async"; im.src = SRV + "/photos/" + p.id + ".jpg"; im.alt = p.caption || p.place || "";
    var c = el("span", "pp-copy"); c.append(el("strong", "", p.caption || p.place || gname(p.school)), el("small", "", gname(p.school) + ", " + p.name));
    b.append(im, c); b.onclick = function () { open(p); }; return b;
  }
  function open(p) {
    var d = $("ppView"); if (!d) { d = el("dialog", "pp-view"); d.id = "ppView"; document.body.append(d); d.addEventListener("click", function (e) { if (e.target === d) d.close(); }); }
    d.replaceChildren();
    d.setAttribute("aria-label", t("title") + " / " + gname(p.school));
    var im = el("img"); im.src = SRV + "/photos/" + p.id + ".jpg"; im.alt = p.caption || p.place || gname(p.school);
    d.append(im);
    if (p.caption) d.append(el("p", "pp-cap", p.caption));
    d.append(el("p", "pp-meta", [gname(p.school), p.place, p.name, when(p.at)].filter(Boolean).join(", ")));
    var msg = el("p", "pp-msg"), row = el("div", "pp-row"), m = mine(), pending = false;
    msg.setAttribute("role", "status");
    function current() { return row.isConnected && d.open; }
    function post(path, body) {
      if (path === "delete" && !canManage(SRV)) return Promise.reject(new Error("photo server"));
      var options = { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body || {}) };
      if (path === "delete") options.redirect = "error";
      return fetch(SRV + "/photos/" + p.id + "/" + path, options);
    }
    function action(button, path, body, done) {
      if (pending || button.getAttribute("aria-disabled") === "true") return;
      pending = true; button.setAttribute("aria-disabled", "true"); msg.textContent = t("actionSending");
      return Promise.resolve().then(function () { return post(path, body); }).then(function (r) {
        if (!r.ok && !(path === "delete" && r.status === 404)) throw new Error("photo action " + r.status);
        pending = false; done();
      }).catch(function () {
        pending = false; button.removeAttribute("aria-disabled");
        if (current()) msg.textContent = t("actionFail");
      });
    }
    if (canManage(SRV) && m[p.id]) {
      var del = btn(t("del"), function () { return action(del, "delete", { del: m[p.id] }, function () {
        var saved = mine();
        if (saved[p.id] === m[p.id]) {
          delete saved[p.id]; try { localStorage.setItem("univ.myphotos", JSON.stringify(saved)); } catch (e) {}
        }
        var index = items.findIndex(function (x) { return x.id === p.id; }), wasCurrent = current();
        items = items.filter(function (x) { return x.id !== p.id; });
        if (wasCurrent) d.close();
        draw();
        if (wasCurrent && document.activeElement === document.body) {
          var cards = grid.querySelectorAll("[data-photo-id]"), target = cards[Math.max(0, Math.min(index, cards.length - 1))] || $("ppSchool") || document.querySelector('a[data-pp="seeAll"]');
          if (target) target.focus();
        }
      }); });
      row.append(del);
    } else {
      var report = btn(t("report"), function () { return action(report, "report", {}, function () { if (current()) msg.textContent = t("reported"); }); }, "ghost");
      row.append(report);
    }
    var g = games[p.school]; if (g) { var a = el("a", "btn", t("play")); a.href = g.url + (lang === "en" ? "?lang=en" : ""); row.append(a); }
    var close = btn(t("close"), function () { d.close(); }, "ghost"); close.autofocus = true; row.append(close);
    d.append(msg, row); d.showModal(); close.focus();
  }
  function btn(text, fn, cls) { var b = el("button", "btn " + (cls || ""), text); b.type = "button"; b.onclick = fn; return b; }

  var grid, moreBtn, full, statusText, retryBtn, requestId = 0, loading = false, failed = false, retrying = false;
  function draw() {
    var active = document.activeElement, focusId = active && active.dataset && active.dataset.photoId;
    grid.replaceChildren();
    items.forEach(function (p) { grid.append(card(p)); });
    if (focusId && active !== document.activeElement) {
      var target = Array.from(grid.querySelectorAll("[data-photo-id]")).find(function (b) { return b.dataset.photoId === focusId; });
      if (target) target.focus({ preventScroll: true });
    }
    drawState();
  }
  function drawState() {
    grid.setAttribute("aria-busy", String(loading));
    statusText.textContent = loading ? t("loading") : failed ? t("fail") : !items.length ? t("empty") : "";
    statusText.hidden = !statusText.textContent;
    retryBtn.textContent = t("retry");
    retryBtn.hidden = !failed && !(loading && retrying);
    retryBtn.setAttribute("aria-disabled", String(loading));
    if (moreBtn) {
      moreBtn.hidden = !more || failed || (loading && retrying);
      moreBtn.setAttribute("aria-disabled", String(loading));
    }
  }
  function load(reset, trigger) {
    if (loading && (!reset || trigger)) return;
    var token = ++requestId;
    if (reset) { items = []; more = false; }
    loading = true; failed = false; retrying = trigger === retryBtn;
    if (reset) draw(); else drawState();
    var u = new URLSearchParams({ limit: full ? "24" : "8" });
    if (school) u.set("school", school);
    if (!reset && items.length) u.set("before", items[items.length - 1].id);
    return fetchPhotoList(SRV + "/photos?" + u).then(function (j) {
      if (token !== requestId) return;
      if (!j || !Array.isArray(j.photos)) throw new Error("invalid photos");
      var fresh = freshPhotos(j.photos, items);
      var shouldFocus = trigger && document.activeElement === trigger;
      var firstNew = items.length;
      items = items.concat(fresh);
      more = !!j.more && fresh.length > 0;
      loading = false; retrying = false; draw();
      if (shouldFocus) {
        var cards = grid.querySelectorAll("[data-photo-id]");
        var target = cards[firstNew] || cards[cards.length - 1] || statusText;
        target.focus();
      }
    }).catch(function () {
      if (token !== requestId) return;
      var shouldFocus = trigger && document.activeElement === trigger;
      loading = false; failed = true; retrying = false; drawState();
      if (shouldFocus) retryBtn.focus();
    });
  }
  function translate() {
    document.querySelectorAll("[data-pp]").forEach(function (n) { n.textContent = t(n.getAttribute("data-pp")); });
    var sel = $("ppSchool");
    if (sel) {
      sel.setAttribute("aria-label", t("school"));
      sel.replaceChildren(new Option(t("all"), ""));
      Object.keys(games).sort(function (a, b) { return gname(a).localeCompare(gname(b), lang); }).forEach(function (id) { sel.append(new Option(gname(id), id)); });
      sel.value = school;
    }
    document.querySelectorAll('a[data-pp="title"],a[data-pp="seeAll"],a[data-pp="back"],a[data-pp="armyShots"],a[data-pp="wildShots"]').forEach(function (a) {
      var u = new URL(a.href, location.href);
      u.searchParams.set("lang", lang); a.href = u.toString();
    });
    if (full) document.title = t("title") + " | " + (lang === "en" ? "ETAVERSE" : "에타버스");
    draw();
  }
  function init() {
    full = !!$("ppGrid"); grid = $("ppGrid") || $("playerPhotos"); if (!grid) return;
    var state = el("div", "pp-state");
    statusText = el("p", "pp-empty"); statusText.setAttribute("role", "status"); statusText.tabIndex = -1;
    retryBtn = btn(t("retry"), function () { load(!items.length, retryBtn); }, "ghost");
    retryBtn.hidden = true; state.append(statusText, retryBtn); grid.before(state);
    if (full) {
      document.documentElement.lang = lang;
      moreBtn = $("ppMore"); moreBtn.onclick = function () { load(false, moreBtn); };
      var sel = $("ppSchool");
      sel.onchange = function () { school = sel.value; var u = new URL(location.href); if (school) u.searchParams.set("school", school); else u.searchParams.delete("school"); history.replaceState(null, "", u); load(true); };
    } else if (typeof MutationObserver !== "undefined") {
      new MutationObserver(function () {
        var next = document.documentElement.lang === "en" ? "en" : "ko";
        if (next !== lang) { lang = next; translate(); }
      }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    }
    var gamesReady = window.EtaverseHubData
      ? window.EtaverseHubData.then(function (r) { return r && r[0]; }).catch(function () {
          return fetch("games.json").then(function (r) { if (!r.ok) throw new Error("games"); return r.json(); });
        })
      : fetch("games.json").then(function (r) { if (!r.ok) throw new Error("games"); return r.json(); });
    gamesReady.then(function (j) {
      if (!j) return;
      games = photoGames(j.games);
      translate();
    }).catch(function () {});
    var det = !full && grid.closest ? grid.closest("details") : null;
    if (det && !det.open) {
      loading = false; translate();
      var started = false;
      det.addEventListener("toggle", function () {
        if (started || !det.open) return;
        started = true;
        load(true);
      });
    } else {
      loading = true; translate();
      load(true);
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
