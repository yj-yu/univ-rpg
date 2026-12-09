/* passport.js: 캠퍼스 여권. 모든 캠퍼스 RPG가 같은 출처(https://yj-yu.github.io)에 있어서
   localStorage 하나로 이름, 색, 방문 도장을 같이 쓴다. 게임 쪽에서는
     <script src="https://yj-yu.github.io/univ-rpg/passport.js"></script>
   한 줄을 넣고 Passport.stamp("kaist") 처럼 부르면 허브 화면에 도장이 찍힌다.
   멀티플레이 방문(다른 캠퍼스 서버로 같은 이름과 색을 들고 가기)은 docs/MULTIPLAYER.md 참고. */
(function () {
  "use strict";
  var KEY = "univ.passport.v1";
  var COLORS = ["#c8432b", "#1f6f8b", "#3d7a3a", "#7a4fa3", "#c48a12", "#2b2f3a", "#d0607a", "#0f8a7a"];
  /* 레벨은 학교별 XP 합계로 정한다. 게임마다 레벨 공식이 달라도 여권 레벨은 하나 */
  function levelOf(xp) { return 1 + Math.floor(Math.sqrt(Math.max(0, xp) / 50)); }
  function isRecord(v) { return !!v && typeof v === "object" && !Array.isArray(v); }
  function validId(id) { return typeof id === "string" && /^[a-z0-9-]{2,24}$/.test(id) && id !== "constructor"; }
  function validColor(c) { return typeof c === "string" && /^#[0-9a-f]{6}$/i.test(c); }
  function cleanName(name) { return typeof name === "string" ? name.replace(/[\u0000-\u001f<>]/g, "").trim().slice(0, 12) : ""; }
  function positiveInt(v) { return Number.isSafeInteger(v) && v > 0; }
  function xpValue(v) {
    if (typeof v !== "number" && (typeof v !== "string" || !v.trim())) return null;
    var n = Number(v);
    return Number.isFinite(n) && n >= 0 && n <= Number.MAX_SAFE_INTEGER ? Math.floor(n) : null;
  }
  function recalculate(p) {
    p.total = Object.keys(p.xp).reduce(function (a, k) { return Math.min(Number.MAX_SAFE_INTEGER, a + p.xp[k]); }, 0);
    p.level = levelOf(p.total);
    return p;
  }
  function load() {
    var p = null;
    try { p = JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) {}
    if (!isRecord(p)) p = {};
    if (typeof p.id !== "string" || !p.id) p.id = Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
    p.name = cleanName(p.name);
    if (!validColor(p.color)) p.color = COLORS[Math.floor(Math.random() * COLORS.length)];
    if (!positiveInt(p.since)) p.since = Date.now();
    if (!validId(p.at)) delete p.at;
    var stamps = {}, xp = {};
    if (isRecord(p.stamps)) Object.keys(p.stamps).forEach(function (id) {
      var s = p.stamps[id];
      if (!validId(id) || !isRecord(s)) return;
      var first = positiveInt(s.first) ? s.first : positiveInt(s.last) ? s.last : 0;
      if (!first) return; // 방문 근거가 없는 손상 항목은 도장으로 표시하지 않는다.
      s.first = first;
      s.last = positiveInt(s.last) && s.last >= first ? s.last : first;
      s.n = positiveInt(s.n) ? s.n : 1;
      stamps[id] = s;
    });
    if (isRecord(p.xp)) Object.keys(p.xp).forEach(function (id) {
      var n = xpValue(p.xp[id]);
      if (validId(id) && n !== null) xp[id] = n;
    });
    p.stamps = stamps; p.xp = xp;
    return recalculate(p);
  }
  function save(p) { recalculate(p); try { localStorage.setItem(KEY, JSON.stringify(p)); } catch (e) {} emit(p); return p; }
  var subs = [];
  function emit(p) { subs.forEach(function (f) { try { f(p); } catch (e) {} }); }
  window.addEventListener("storage", function (e) {
    if (e.key !== KEY && e.key !== null) return;
    try { if (e.storageArea && e.storageArea !== localStorage) return; } catch (err) { return; }
    emit(load());
  });

  var Passport = {
    colors: COLORS,
    get: load,
    /* 이름은 12자, 화면에 그대로 찍히므로 표시할 때 꼭 이스케이프한다 */
    set: function (o) {
      var p = load();
      if (o && typeof o.name === "string") p.name = cleanName(o.name);
      if (o && validColor(o.color)) p.color = o.color;
      return save(p);
    },
    /* 캠퍼스에 들어갔다는 표시. 첫 방문 시각과 횟수를 남긴다 */
    stamp: function (id) {
      if (!validId(id)) return load();
      var p = load(), s = p.stamps[id] || { first: Date.now(), n: 0 };
      s.n = Math.min(Number.MAX_SAFE_INTEGER, s.n + 1); s.last = Math.max(s.first, s.last || 0, Date.now()); p.stamps[id] = s; p.at = id;
      return save(p);
    },
    /* 게임이 자기 학교 누적 XP를 적는다(더하기가 아니라 현재 값, 줄어들지 않음) */
    xp: function (id, total) {
      var n = xpValue(total);
      if (!validId(id) || n === null) return load();
      var p = load(); p.xp[id] = Math.max(p.xp[id] || 0, n);
      return save(p);
    },
    levelOf: levelOf,
    count: function () { return Object.keys(load().stamps).length; },
    /* 다른 캠퍼스로 이동. 게임은 ?from= 을 보고 "어디서 왔는지" 인사를 할 수 있다 */
    travel: function (id, url) {
      var p = load(), from = p.at || "hub";
      Passport.stamp(id);
      var u = new URL(url, location.href);
      u.searchParams.set("from", from);
      location.href = u.toString();
    },
    onChange: function (f) { subs.push(f); }
  };
  window.Passport = Passport;
})();
