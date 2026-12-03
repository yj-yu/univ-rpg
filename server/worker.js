/* Cloudflare Worker + Durable Object 하나("lobby"). wss://<worker>/ws 접속, /health 상태.
   배포: Cloudflare 대시보드 Workers > Import a repository > 이 저장소, 루트 폴더 server/.
   주소가 생기면 index.html 앞에 window.UNIV_LOBBY = "wss://.../ws" 를 넣거나 허브 주소에 ?lobby= 를 붙인다. */
import { DurableObject } from "cloudflare:workers";
import { Lobby } from "./lobby.js";

export class LobbyDO extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.lobby = new Lobby(); this.ws = new Map();
    ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair("ping", "pong"));
    for (const ws of ctx.getWebSockets()) this.adopt(ws);
  }
  adopt(ws) { const conn = { send: s => { try { ws.send(s); } catch (e) {} } }; const c = this.lobby.open(conn); this.ws.set(ws, c); return c; }
  async fetch(req) {
    if (new URL(req.url).pathname === "/health") return Response.json({ ok: true, players: this.ws.size, counts: this.lobby.counts() }, { headers: { "access-control-allow-origin": "*" } });
    if (req.headers.get("Upgrade") !== "websocket") return new Response("websocket only", { status: 426 });
    if (this.ws.size >= 2000) return new Response("full", { status: 503 });
    const pair = new WebSocketPair(); this.ctx.acceptWebSocket(pair[1]); this.adopt(pair[1]);
    if (!(await this.ctx.storage.getAlarm())) await this.ctx.storage.setAlarm(Date.now() + 5000);
    return new Response(null, { status: 101, webSocket: pair[0] });
  }
  async alarm() { this.lobby.tick(); if (this.ws.size) await this.ctx.storage.setAlarm(Date.now() + 5000); }
  webSocketMessage(ws, msg) { const c = this.ws.get(ws) || this.adopt(ws); if (typeof msg === "string") this.lobby.msg(c, msg); }
  webSocketClose(ws) { const c = this.ws.get(ws); if (c) { this.lobby.close(c); this.ws.delete(ws); } }
  webSocketError(ws) { this.webSocketClose(ws); }
}

const allowed = (origin, env) => {
  const list = String(env.ALLOWED_ORIGINS || "*").split(",").map(s => s.trim()).filter(Boolean);
  return !origin || list.some(p => p === "*" || new RegExp("^" + p.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*") + "$").test(origin));
};
export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (url.pathname !== "/ws" && url.pathname !== "/health") return new Response("Univ RPG lobby", { status: 200 });
    if (url.pathname === "/ws" && !allowed(req.headers.get("Origin"), env)) return new Response("origin not allowed", { status: 403 });
    return env.LOBBY.get(env.LOBBY.idFromName("lobby")).fetch(req);
  }
};
