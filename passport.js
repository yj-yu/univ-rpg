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
  function load() {
    var p = null;
    try { p = JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) {}
    if (!p || typeof p !== "object") p = {};
    if (!p.id) p.id = Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
    if (typeof p.name !== "string") p.name = "";
    if (!p.color) p.color = COLORS[Math.floor(Math.random() * COLORS.length)];
    if (!p.stamps || typeof p.stamps !== "object") p.stamps = {};
    if (!p.since) p.since = Date.now();
    if (!p.xp || typeof p.xp !== "object") p.xp = {};
    p.total = Object.keys(p.xp).reduce(function (a, k) { return a + (+p.xp[k] || 0); }, 0);
    p.level = levelOf(p.total);
    return p;
  }
  function save(p) { try { localStorage.setItem(KEY, JSON.stringify(p)); } catch (e) {} emit(p); return p; }
  var subs = [];
  function emit(p) { subs.forEach(function (f) { try { f(p); } catch (e) {} }); }
  window.addEventListener("storage", function (e) { if (e.key === KEY) emit(load()); });

  var Passport = {
    colors: COLORS,
    get: load,
    /* 이름은 12자, 화면에 그대로 찍히므로 표시할 때 꼭 이스케이프한다 */
    set: function (o) {
      var p = load();
      if (o && typeof o.name === "string") p.name = o.name.replace(/[\u0000-\u001f<>]/g, "").trim().slice(0, 12);
      if (o && typeof o.color === "string" && /^#[0-9a-f]{6}$/i.test(o.color)) p.color = o.color;
      return save(p);
    },
    /* 캠퍼스에 들어갔다는 표시. 첫 방문 시각과 횟수를 남긴다 */
    stamp: function (id) {
      if (!/^[a-z0-9-]{2,24}$/.test(id || "")) return load();
      var p = load(), s = p.stamps[id] || { first: Date.now(), n: 0 };
      s.n++; s.last = Date.now(); p.stamps[id] = s; p.at = id;
      return save(p);
    },
    /* 게임이 자기 학교 누적 XP를 적는다(더하기가 아니라 현재 값, 줄어들지 않음) */
    xp: function (id, total) {
      if (!/^[a-z0-9-]{2,24}$/.test(id || "") || !(total >= 0)) return load();
      var p = load(); p.xp[id] = Math.max(+p.xp[id] || 0, Math.floor(total));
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
