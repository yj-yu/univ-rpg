/* player-photos.js: 플레이어가 게임에서 찍어 올린 사진(공용 서버 univ-world의 /photos).
   index.html에서는 #playerPhotos 띠에 최근 8장, gallery.html에서는 #ppGrid에 학교 고르기와 더 보기가 있는 전체 갤러리.
   내 사진(localStorage "univ.myphotos", 게임과 같은 출처라 공유)은 지울 수 있고, 남의 사진은 신고할 수 있다. */
(function () {
  "use strict";
  var q = new URLSearchParams(location.search), store = { get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } } };
  var lang = q.get("lang") || store.get("univ.lang") || ((navigator.language || "ko").slice(0, 2) === "ko" ? "ko" : "en");
  if (lang !== "en") lang = "ko";
  var SRV = (q.get("server") || window.UNIV_SERVER || "wss://univ-world.youngjae4yu.workers.dev/ws").replace(/^wss:/, "https:").replace(/^ws:/, "http:").replace(/\/ws\/?$/, "");
  var T = {
    title: ["플레이어 사진", "Player photos"], sub: ["게임에서 P로 찍고 📤 올리기를 누르면 여기에 올라와요.", "Press P in a game, then 📤 Share, and your shot shows up here."],
    all: ["모든 캠퍼스", "All campuses"], more: ["더 보기", "Load more"], empty: ["아직 올라온 사진이 없어요. 게임에서 첫 사진을 올려 보세요!", "No photos yet. Share the first one from a game!"],
    loading: ["사진을 불러오는 중…", "Loading photos…"], retry: ["다시 시도", "Try again"], school: ["캠퍼스 선택", "Choose a campus"],
    fail: ["사진을 불러오지 못했어요.", "Couldn't load photos."], del: ["🗑 내 사진 지우기", "🗑 Delete my photo"], report: ["🚩 신고", "🚩 Report"],
    reported: ["신고했어요. 여러 사람이 신고하면 숨겨져요.", "Reported. Photos reported by several people get hidden."], close: ["닫기", "Close"],
    play: ["이 캠퍼스 플레이", "Play this campus"], seeAll: ["사진 전체 보기 →", "See all photos →"], back: ["← 에타버스", "← ETAVERSE"],
    rules: ["얼굴이나 개인정보가 보이는 사진, 불쾌한 사진은 신고해 주세요.", "Please report photos that show faces, personal info, or anything offensive."]
  };
  function t(k) { return T[k][lang === "en" ? 1 : 0]; }
  function $(id) { return document.getElementById(id); }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function mine() { try { return JSON.parse(store.get("univ.myphotos") || "{}"); } catch (e) { return {}; } }
  var games = {}, items = [], more = false, school = q.get("school") || "";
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
    var im = el("img"); im.src = SRV + "/photos/" + p.id + ".jpg"; im.alt = p.caption || "";
    d.append(im);
    if (p.caption) d.append(el("p", "pp-cap", p.caption));
    d.append(el("p", "pp-meta", [gname(p.school), p.place, p.name, when(p.at)].filter(Boolean).join(", ")));
    var msg = el("p", "pp-msg"), row = el("div", "pp-row"), m = mine();
    function post(path, body) { return fetch(SRV + "/photos/" + p.id + "/" + path, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body || {}) }); }
    if (m[p.id]) row.append(btn(t("del"), function () { post("delete", { del: m[p.id] }).then(function (r) { if (r.ok || r.status === 404) { delete m[p.id]; try { localStorage.setItem("univ.myphotos", JSON.stringify(m)); } catch (e) {} items = items.filter(function (x) { return x.id !== p.id; }); d.close(); draw(); } }); }));
    else row.append(btn(t("report"), function () { post("report").then(function (r) { msg.textContent = r.ok ? t("reported") : t("fail"); }); }, "ghost"));
    var g = games[p.school]; if (g) { var a = el("a", "btn", t("play")); a.href = g.url + (lang === "en" ? "?lang=en" : ""); row.append(a); }
    row.append(btn(t("close"), function () { d.close(); }, "ghost"));
    d.append(msg, row); d.showModal();
  }
  function btn(text, fn, cls) { var b = el("button", "btn " + (cls || ""), text); b.type = "button"; b.onclick = fn; return b; }

  var grid, moreBtn, full, statusText, retryBtn, requestId = 0, loading = false, failed = false;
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
    retryBtn.hidden = !failed;
    retryBtn.disabled = loading;
    if (moreBtn) {
      moreBtn.hidden = !more || failed;
      moreBtn.disabled = loading;
    }
  }
  function load(reset) {
    if (!reset && loading) return;
    var token = ++requestId;
    if (reset) { items = []; more = false; }
    loading = true; failed = false;
    if (reset) draw(); else drawState();
    var u = new URLSearchParams({ limit: full ? "24" : "8" });
    if (school) u.set("school", school);
    if (!reset && items.length) u.set("before", items[items.length - 1].id);
    return fetch(SRV + "/photos?" + u).then(function (r) {
      if (!r.ok) throw new Error("photos " + r.status);
      return r.json();
    }).then(function (j) {
      if (token !== requestId) return;
      if (!j || !Array.isArray(j.photos)) throw new Error("invalid photos");
      var seen = new Set(items.map(function (p) { return p.id; }));
      var fresh = j.photos.filter(function (p) {
        if (!p || typeof p.id !== "string" || seen.has(p.id)) return false;
        seen.add(p.id); return true;
      });
      items = items.concat(fresh);
      more = !!j.more && fresh.length > 0;
      loading = false; draw();
    }).catch(function () {
      if (token !== requestId) return;
      loading = false; failed = true; drawState();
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
    document.querySelectorAll('a[data-pp="title"],a[data-pp="seeAll"],a[data-pp="back"]').forEach(function (a) {
      var u = new URL(a.href, location.href);
      u.searchParams.set("lang", lang); a.href = u.toString();
    });
    if (full) document.title = t("title") + " | " + (lang === "en" ? "ETAVERSE" : "에타버스");
    draw();
  }
  function init() {
    full = !!$("ppGrid"); grid = $("ppGrid") || $("playerPhotos"); if (!grid) return;
    var state = el("div", "pp-state");
    statusText = el("p", "pp-empty"); statusText.setAttribute("role", "status");
    retryBtn = btn(t("retry"), function () { load(!items.length); }, "ghost");
    retryBtn.hidden = true; state.append(statusText, retryBtn); grid.before(state);
    if (full) {
      document.documentElement.lang = lang;
      moreBtn = $("ppMore"); moreBtn.onclick = function () { load(false); };
      var sel = $("ppSchool");
      sel.onchange = function () { school = sel.value; var u = new URL(location.href); if (school) u.searchParams.set("school", school); else u.searchParams.delete("school"); history.replaceState(null, "", u); load(true); };
    } else if (typeof MutationObserver !== "undefined") {
      new MutationObserver(function () {
        var next = document.documentElement.lang === "en" ? "en" : "ko";
        if (next !== lang) { lang = next; translate(); }
      }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    }
    loading = true; translate();
    fetch("games.json").then(function (r) { if (!r.ok) throw new Error("games"); return r.json(); }).then(function (j) {
      (j.games || []).forEach(function (g) { games[g.id] = g; });
      translate();
    }).catch(function () {});
    load(true);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
