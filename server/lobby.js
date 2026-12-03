/* server/lobby.js: 캠퍼스 사이 로비(뼈대). 저장 없이 메모리만 쓴다.
   허브와 각 캠퍼스 게임이 같은 여권 id로 붙어서 "지금 어느 캠퍼스에 몇 명" 과 "친구가 어디 있나" 를 주고받는다.
   메시지(JSON, 2000자 이하)
     → {t:"hello", pid, name, color, at}   at = "hub" 또는 games.json 의 id
     → {t:"at", at}                         캠퍼스를 옮겼을 때
     → {t:"follow", pids:[...]}             친구 여권 id(최대 20)의 위치를 받아 보기
     ← {t:"counts", c:{snu:3,...}}          캠퍼스별 접속자 수(5초마다, 바뀐 때만)
     ← {t:"where", p:[[pid,name,color,at],...]}  follow 한 친구들
   캠퍼스 안의 실시간 위치는 각 게임 서버(net.js)가 맡고, 여기서는 캠퍼스 단위만 다룬다(전송량을 작게). */

const ID = /^[a-z0-9-]{2,24}$/;
const clean = s => String(s || "").replace(/[\u0000-\u001f<>]/g, "").trim().slice(0, 12);
export class Lobby {
  constructor(now = () => Date.now()) { this.c = new Set(); this.now = now; this.last = ""; }
  open(conn) { const c = { conn, pid: "", name: "", color: "#888888", at: "hub", follow: [] }; this.c.add(c); return c; }
  close(c) { this.c.delete(c); }
  msg(c, raw) {
    if (typeof raw !== "string" || raw.length > 2000) return;
    let m; try { m = JSON.parse(raw); } catch (e) { return; }
    if (!m || typeof m !== "object") return;
    if (m.t === "hello") {
      c.pid = /^[a-z0-9]{6,24}$/.test(m.pid) ? m.pid : ""; c.name = clean(m.name);
      c.color = /^#[0-9a-f]{6}$/i.test(m.color) ? m.color : c.color; c.at = ID.test(m.at) ? m.at : "hub";
      c.conn.send(JSON.stringify({ t: "counts", c: this.counts() }));
    } else if (m.t === "at" && ID.test(m.at)) c.at = m.at;
    else if (m.t === "follow" && Array.isArray(m.pids)) { c.follow = m.pids.filter(p => typeof p === "string").slice(0, 20); this.where(c); }
  }
  counts() { const o = {}; for (const c of this.c) if (c.at !== "hub") o[c.at] = (o[c.at] || 0) + 1; return o; }
  where(c) {
    const want = new Set(c.follow), p = [];
    for (const o of this.c) if (o.pid && want.has(o.pid)) p.push([o.pid, o.name, o.color, o.at]);
    c.conn.send(JSON.stringify({ t: "where", p }));
  }
  /* 5초마다 부른다 */
  tick() {
    const j = JSON.stringify({ t: "counts", c: this.counts() });
    if (j !== this.last) { this.last = j; for (const c of this.c) c.conn.send(j); }
    for (const c of this.c) if (c.follow.length) this.where(c);
  }
}

