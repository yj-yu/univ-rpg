#!/usr/bin/env python3
"""Batch campus screenshot capture tool for the ETAVERSE (univ-rpg) hub.

Captures 1280x720 daytime WebP screenshots (`<id>-wide.webp` and
`<id>-angled.webp`) for template-synced national/municipal university campus
RPG repositories using Playwright Chromium + SwiftShader + Pillow.

By default, skips frozen `snu` (`gwanak-rpg`) and non-template standalone
repositories (`kaist`, `postech`, `uw`) unless explicitly requested via `--ids`.

Example usage:
    flock -w 300 /tmp/teamwork_swiftshader.lock \\
        python3 tools/capture_screenshots.py

    flock -w 300 /tmp/teamwork_swiftshader.lock \\
        python3 tools/capture_screenshots.py --ids chungnam,jejunu --quality 82
"""

from __future__ import annotations

import argparse
import base64
import functools
import http.server
import io
import json
import math
import os
import re
import sys
import threading
import time
from pathlib import Path
from typing import Any

from PIL import Image
from playwright.sync_api import sync_playwright

HUB_DIR = Path(__file__).resolve().parent.parent
DEFAULT_ROOT_DIR = Path("/home/antigravity/yj-yu")
DEFAULT_SKIP_IDS = ("snu", "kaist", "postech", "uw")
VIEWPORT_W = 1280
VIEWPORT_H = 720

SWIFTSHADER_ARGS = [
    "--use-gl=angle",
    "--use-angle=swiftshader",
    "--enable-unsafe-swiftshader",
    "--ignore-gpu-blocklist",
    "--no-sandbox",
    "--disable-dev-shm-usage",
]

# Pause continuous WebGL rAF loop while positioning camera and reading back
# frames so player.js does not overwrite custom overview camera transforms.
_RAF_CONTROL_INIT_SCRIPT = """
(() => {
  const origRAF = window.requestAnimationFrame.bind(window);
  const queued = [];
  window.__capPauseRAF = false;
  window.requestAnimationFrame = (cb) => {
    if (window.__capPauseRAF) {
      queued.push(cb);
      return 0;
    }
    return origRAF(cb);
  };
  window.__capResumeRAF = () => {
    window.__capPauseRAF = false;
    while (queued.length) origRAF(queued.shift());
  };
})();
"""

_HIDE_UI_JS = """
() => {
  const styleId = '__capture_hide_ui__';
  if (!document.getElementById(styleId)) {
    const st = document.createElement('style');
    st.id = styleId;
    st.textContent = `
      body > *:not(#view):not(canvas) {
        display: none !important;
        visibility: hidden !important;
        opacity: 0 !important;
      }
      #hud, #loading, #card, #toast, #minimap, #dock, .hud, .toast, .card,
      [role="dialog"], dialog {
        display: none !important;
        visibility: hidden !important;
      }
      #view, #view canvas {
        position: fixed !important;
        inset: 0 !important;
        width: 100vw !important;
        height: 100vh !important;
        display: block !important;
        visibility: visible !important;
      }
    `;
    document.head.appendChild(st);
  }
  const K = window.KRPG || window.__g;
  if (K && typeof K.closeCard === 'function') {
    try { K.closeCard(); } catch (_) {}
  }
}
"""

_CAPTURE_SHOTS_JS = """
(mode) => {
  const K = window.KRPG || window.__g;
  if (!K || !K.camera || !K.renderer || !K.scene || !K.player) {
    throw new Error('KRPG world not initialized');
  }
  const hAt = typeof K.hAt === 'function' ? K.hAt : () => 0;
  const P = K.player;
  const px = P.pos ? P.pos.x : 0;
  const pz = P.pos ? P.pos.z : 0;
  const spawnYaw = Number.isFinite(P.yaw) ? P.yaw : 0;

  // Gather campus building centers for framing and occlusion avoidance.
  const allB = Array.isArray(K.buildings) ? K.buildings : [];
  const inB = allB.filter((b) => b && b.in && Number.isFinite(b.cx ?? b.x) && Number.isFinite(b.cz ?? b.z));
  const coreB = inB.length >= 3 ? inB : allB.filter((b) => b && Number.isFinite(b.cx ?? b.x) && Number.isFinite(b.cz ?? b.z));

  const bCoord = (b) => ({
    x: Number.isFinite(b.cx) ? b.cx : b.x,
    z: Number.isFinite(b.cz) ? b.cz : b.z,
    h: Number.isFinite(b.h) ? b.h : (Number.isFinite(b.top) ? b.top : 12),
  });

  let cx = px, cz = pz, spread = 140;
  if (coreB.length > 0) {
    let sx = 0, sz = 0;
    const pts = coreB.map(bCoord);
    for (const pt of pts) { sx += pt.x; sz += pt.z; }
    cx = sx / pts.length;
    cz = sz / pts.length;
    const dists = pts.map((pt) => Math.hypot(pt.x - cx, pt.z - cz)).sort((a, b) => a - b);
    const p75 = dists[Math.min(dists.length - 1, Math.floor(dists.length * 0.75))];
    spread = Math.max(85, Math.min(260, p75 || 140));
  }

  let camX, camY, camZ, lookX, lookY, lookZ, shadowX, shadowZ;

  if (mode === 'wide') {
    // Spawn / main approach sightline: slightly elevated behind spawn looking
    // forward along the campus's authored entrance direction.
    const fwdX = Math.sin(spawnYaw);
    const fwdZ = Math.cos(spawnYaw);
    const backDist = 24;
    const lookDist = 48;
    camX = px - fwdX * backDist;
    camZ = pz - fwdZ * backDist;
    lookX = px + fwdX * lookDist;
    lookZ = pz + fwdZ * lookDist;

    const camGround = hAt(camX, camZ);
    const lookGround = hAt(lookX, lookZ);
    camY = Math.max(camGround + 11, hAt(px, pz) + 10);
    lookY = lookGround + 6;

    // If a building sits at or between the camera and spawn, lift cleanly above it.
    if (typeof K.buildingAt === 'function') {
      for (const frac of [0, 0.25, 0.5, 0.75]) {
        const sx = camX + (px - camX) * frac;
        const sz = camZ + (pz - camZ) * frac;
        const hit = K.buildingAt(sx, sz);
        if (hit && Number.isFinite(hit.top) && camY < hit.top + 4) {
          camY = hit.top + 5;
        }
      }
    }
    shadowX = px + fwdX * 20;
    shadowZ = pz + fwdZ * 20;
  } else {
    // Elevated angled overview framing the core campus layout and landmarks.
    const az = spawnYaw + Math.PI + 0.85;
    const horizDist = Math.max(150, Math.min(290, spread * 1.45));
    const elev = Math.max(75, Math.min(145, spread * 0.68));
    camX = cx + Math.sin(az) * horizDist;
    camZ = cz + Math.cos(az) * horizDist;
    const centerGround = hAt(cx, cz);
    const camGround = hAt(camX, camZ);
    camY = Math.max(centerGround + elev, camGround + 35);
    lookX = cx;
    lookY = centerGround + 10;
    lookZ = cz;
    shadowX = cx;
    shadowZ = cz;
  }

  // Ensure daytime lighting is active and shadows cover the framed region.
  if (K.clock) {
    if (typeof K.clock.pause === 'function') K.clock.pause();
    if (typeof K.clock.setTime === 'function') K.clock.setTime(13, 0);
  }
  if (typeof K.followShadow === 'function') {
    K.followShadow(shadowX, shadowZ);
  }

  // Hide the player avatar mesh during the high angled overview so no tiny dot distracts.
  const prevVis = P.mesh ? P.mesh.visible : null;
  if (mode === 'angled' && P.mesh) P.mesh.visible = false;

  const cam = K.camera;
  cam.aspect = 1280 / 720;
  cam.updateProjectionMatrix();
  cam.position.set(camX, camY, camZ);
  cam.lookAt(lookX, lookY, lookZ);
  cam.updateMatrixWorld(true);

  if (K.renderer.shadowMap) {
    K.renderer.shadowMap.needsUpdate = true;
  }
  K.renderer.render(K.scene, cam);
  const dataUrl = K.renderer.domElement.toDataURL('image/png');

  if (mode === 'angled' && P.mesh && prevVis !== null) {
    P.mesh.visible = prevVis;
  }

  return {
    dataUrl,
    camPos: [Number(camX.toFixed(1)), Number(camY.toFixed(1)), Number(camZ.toFixed(1))],
    lookAt: [Number(lookX.toFixed(1)), Number(lookY.toFixed(1)), Number(lookZ.toFixed(1))],
    buildings: allB.length,
    clockLabel: K.clock ? K.clock.label : null,
  };
}
"""


class _QuietHTTPHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, format: str, *args: Any) -> None:  # noqa: A002
        return


class _QuietThreadingHTTPServer(http.server.ThreadingHTTPServer):
    request_queue_size = 128
    daemon_threads = True

    def handle_error(self, request: Any, client_address: Any) -> None:
        exc_type = sys.exc_info()[0]
        if exc_type in (BrokenPipeError, ConnectionResetError, ConnectionAbortedError):
            return
        super().handle_error(request, client_address)


def _start_server(root_dir: Path) -> tuple[http.server.ThreadingHTTPServer, int]:
    handler = functools.partial(_QuietHTTPHandler, directory=str(root_dir))
    httpd = _QuietThreadingHTTPServer(("127.0.0.1", 0), handler)
    port = int(httpd.server_address[1])
    thread = threading.Thread(target=httpd.serve_forever, daemon=True)
    thread.start()
    return httpd, port


def _launch_chromium(playwright_ctx: Any) -> Any:
    try:
        return playwright_ctx.chromium.launch(
            channel="chromium",
            headless=True,
            args=SWIFTSHADER_ARGS,
        )
    except Exception:
        return playwright_ctx.chromium.launch(
            headless=True,
            args=SWIFTSHADER_ARGS,
        )


def _analyze_image(img: Image.Image) -> dict[str, Any]:
    rgb = img.convert("RGB")
    w, h = rgb.size
    step_x = max(1, w // 80)
    step_y = max(1, h // 45)
    lumas: list[float] = []
    buckets: set[tuple[int, int, int]] = set()
    px = rgb.load()
    for y in range(0, h, step_y):
        for x in range(0, w, step_x):
            r, g, b = px[x, y]
            lumas.append(0.2126 * r + 0.7152 * g + 0.0722 * b)
            buckets.add((r >> 4, g >> 4, b >> 4))
    mean = sum(lumas) / len(lumas)
    std = math.sqrt(sum((v - mean) ** 2 for v in lumas) / len(lumas))
    luma_range = max(lumas) - min(lumas)
    non_blank = (std >= 3.0 or luma_range >= 18.0) and len(buckets) >= 5
    return {
        "width": w,
        "height": h,
        "lumaMean": round(mean, 2),
        "lumaStd": round(std, 2),
        "lumaRange": round(luma_range, 2),
        "buckets": len(buckets),
        "nonBlank": non_blank,
    }


def _decode_and_save_webp(data_url: str, out_path: Path, quality: int) -> dict[str, Any]:
    _, b64 = data_url.split(",", 1)
    raw_png = base64.b64decode(b64)
    with Image.open(io.BytesIO(raw_png)) as im:
        rgb = im.convert("RGB")
        if rgb.size != (VIEWPORT_W, VIEWPORT_H):
            rgb = rgb.resize((VIEWPORT_W, VIEWPORT_H), Image.Resampling.LANCZOS)
        stats = _analyze_image(rgb)
        if not stats["nonBlank"]:
            raise RuntimeError(f"Blank or single-color frame detected for {out_path.name}: {stats}")
        out_path.parent.mkdir(parents=True, exist_ok=True)
        rgb.save(out_path, format="WEBP", quality=quality, method=4)
    stats["bytes"] = out_path.stat().st_size
    return stats


def _capture_campus(
    browser: Any,
    *,
    campus_id: str,
    repo_dir: Path,
    out_dir: Path,
    quality: int,
    timeout_ms: int,
    settle_ms: int,
) -> dict[str, Any]:
    httpd, port = _start_server(repo_dir)
    errors: list[str] = []
    page = None
    try:
        page = browser.new_page(
            viewport={"width": VIEWPORT_W, "height": VIEWPORT_H},
            device_scale_factor=1,
        )
        page.add_init_script(_RAF_CONTROL_INIT_SCRIPT)
        non_local_re = re.compile(rf"^(?!http://127\.0\.0\.1:{port}/|data:|blob:)")
        page.route(non_local_re, lambda route: route.abort())
        page.on("pageerror", lambda e: errors.append(f"pageerror: {e}"))
        page.on(
            "console",
            lambda m: errors.append(f"console.error: {m.text}")
            if m.type == "error"
            else None,
        )

        url = f"http://127.0.0.1:{port}/index.html?server=off&weather=off&gfx=mid&time=13:00"
        page.goto(url, wait_until="commit", timeout=timeout_ms)
        page.wait_for_function(
            "() => !!(window.__g && window.__g.renderer && window.__g.player "
            "&& window.__g.scene && window.__g.renderer.info "
            "&& window.__g.renderer.info.render && window.__g.renderer.info.render.calls > 0)",
            polling=250,
            timeout=timeout_ms,
        )
        # Force daytime 13:00 and let campus-clock + lazy models settle.
        page.evaluate(
            """() => {
                const K = window.KRPG || window.__g;
                if (K && K.clock) {
                    K.clock.pause && K.clock.pause();
                    K.clock.setTime && K.clock.setTime(13, 0);
                }
            }"""
        )
        page.evaluate(_HIDE_UI_JS)
        page.wait_for_timeout(settle_ms)
        page.evaluate(
            "() => new Promise(r => requestAnimationFrame(r))"
        )

        # Pause rAF so custom framing cameras are not overwritten by player.js during capture.
        page.evaluate("() => { window.__capPauseRAF = true; }")
        try:
            wide_res = page.evaluate(_CAPTURE_SHOTS_JS, "wide")
            angled_res = page.evaluate(_CAPTURE_SHOTS_JS, "angled")
        finally:
            page.evaluate("() => { window.__capResumeRAF && window.__capResumeRAF(); }")

        wide_path = out_dir / f"{campus_id}-wide.webp"
        angled_path = out_dir / f"{campus_id}-angled.webp"
        wide_stats = _decode_and_save_webp(wide_res["dataUrl"], wide_path, quality)
        angled_stats = _decode_and_save_webp(angled_res["dataUrl"], angled_path, quality)

        return {
            "id": campus_id,
            "repo": repo_dir.name,
            "errors": errors,
            "wide": {**wide_stats, "camPos": wide_res["camPos"], "lookAt": wide_res["lookAt"]},
            "angled": {**angled_stats, "camPos": angled_res["camPos"], "lookAt": angled_res["lookAt"]},
            "buildings": wide_res["buildings"],
            "clockLabel": wide_res["clockLabel"],
        }
    finally:
        if page is not None:
            try:
                page.close()
            except Exception:
                pass
        try:
            httpd.shutdown()
            httpd.server_close()
        except Exception:
            pass


def _parse_csv(raw: str | None) -> list[str]:
    if not raw:
        return []
    return [part.strip() for part in raw.split(",") if part.strip()]


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(
        description="Batch-capture 1280x720 daytime WebP campus screenshots for univ-rpg."
    )
    parser.add_argument(
        "--ids",
        default=None,
        help="Comma-separated campus IDs to capture (overrides default skip list).",
    )
    parser.add_argument(
        "--skip",
        default=None,
        help=f"Comma-separated campus IDs to skip (default when --ids omitted: {','.join(DEFAULT_SKIP_IDS)}).",
    )
    parser.add_argument(
        "--quality",
        type=int,
        default=82,
        help="WebP encoding quality 1-100 (default: 82).",
    )
    parser.add_argument(
        "--root-dir",
        type=Path,
        default=DEFAULT_ROOT_DIR,
        help=f"Parent directory containing campus repositories (default: {DEFAULT_ROOT_DIR}).",
    )
    parser.add_argument(
        "--out-dir",
        type=Path,
        default=HUB_DIR / "screenshots",
        help="Output directory for captured .webp files (default: <hub>/screenshots).",
    )
    parser.add_argument(
        "--restart-every",
        type=int,
        default=10,
        help="Restart Chromium every N campuses to avoid SwiftShader memory bloat (default: 10).",
    )
    parser.add_argument(
        "--timeout-ms",
        type=int,
        default=45000,
        help="Per-campus load timeout in milliseconds (default: 45000).",
    )
    parser.add_argument(
        "--settle-ms",
        type=int,
        default=600,
        help="Wait duration in ms after world ready for lazy models/lighting (default: 600).",
    )
    args = parser.parse_args(argv)

    games_path = HUB_DIR / "games.json"
    with games_path.open("r", encoding="utf-8") as fh:
        games_data = json.load(fh)
    all_games = games_data.get("games", [])
    by_id = {g["id"]: g for g in all_games}

    requested_ids = _parse_csv(args.ids)
    extra_skips = set(_parse_csv(args.skip))

    if requested_ids:
        unknown = [cid for cid in requested_ids if cid not in by_id]
        if unknown:
            print(f"ERROR: unknown campus id(s): {', '.join(unknown)}", file=sys.stderr)
            return 2
        targets = [by_id[cid] for cid in requested_ids if cid not in extra_skips]
    else:
        skip_set = set(DEFAULT_SKIP_IDS) | extra_skips
        targets = [g for g in all_games if g["id"] not in skip_set]

    if not targets:
        print("No campuses selected for capture.")
        return 0

    print(
        f"Capturing {len(targets)} campuses ({len(targets) * 2} screenshots) "
        f"-> {args.out_dir} (quality={args.quality}, restart_every={args.restart_every})",
        flush=True,
    )

    total_errors = 0
    results: list[dict[str, Any]] = []
    started = time.monotonic()

    with sync_playwright() as p:
        browser = None
        try:
            for idx, game in enumerate(targets, start=1):
                cid = game["id"]
                repo = game["repo"]
                repo_dir = args.root_dir / repo
                if not repo_dir.is_dir():
                    print(f"[{idx:02d}/{len(targets):02d}] {cid} ({repo}): MISSING repo dir {repo_dir}", file=sys.stderr)
                    total_errors += 1
                    continue

                if browser is None or (args.restart_every > 0 and (idx - 1) % args.restart_every == 0):
                    if browser is not None:
                        try:
                            browser.close()
                        except Exception:
                            pass
                    browser = _launch_chromium(p)

                t0 = time.monotonic()
                res = None
                last_exc: Exception | None = None
                for attempt in range(1, 5):
                    try:
                        res = _capture_campus(
                            browser,
                            campus_id=cid,
                            repo_dir=repo_dir,
                            out_dir=args.out_dir,
                            quality=args.quality,
                            timeout_ms=args.timeout_ms,
                            settle_ms=args.settle_ms,
                        )
                        break
                    except Exception as exc:
                        last_exc = exc
                        print(
                            f"  [retry {attempt}/4] {cid} ({repo}) failed: {exc}; restarting browser...",
                            file=sys.stderr,
                            flush=True,
                        )
                        try:
                            browser.close()
                        except Exception:
                            pass
                        browser = _launch_chromium(p)

                elapsed = time.monotonic() - t0
                if res is None:
                    print(f"[{idx:02d}/{len(targets):02d}] {cid} ({repo}): FAILED ({last_exc})", file=sys.stderr, flush=True)
                    total_errors += 1
                    continue

                errs = res["errors"]
                total_errors += len(errs)
                results.append(res)
                w_kb = res["wide"]["bytes"] / 1024
                a_kb = res["angled"]["bytes"] / 1024
                print(
                    f"[{idx:02d}/{len(targets):02d}] {cid:10s} ({repo:14s}) "
                    f"wide={w_kb:5.1f}KB(std={res['wide']['lumaStd']:4.1f}) "
                    f"angled={a_kb:5.1f}KB(std={res['angled']['lumaStd']:4.1f}) "
                    f"bldg={res['buildings']} err={len(errs)} ({elapsed:.1f}s)",
                    flush=True,
                )
                if errs:
                    for e in errs:
                        print(f"    ERROR: {e}", file=sys.stderr, flush=True)
        finally:
            if browser is not None:
                try:
                    browser.close()
                except Exception:
                    pass

    total_time = time.monotonic() - started
    print(
        f"DONE: captured {len(results)}/{len(targets)} campuses "
        f"({len(results) * 2} webp) in {total_time:.1f}s | ERRORS: {total_errors}",
        flush=True,
    )
    return 0 if (total_errors == 0 and len(results) == len(targets)) else 1


if __name__ == "__main__":
    raise SystemExit(main())
