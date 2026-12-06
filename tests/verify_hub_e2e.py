#!/usr/bin/env python3
"""Playwright E2E smoke test for the ETAVERSE (univ-rpg) hub.

Verifies desktop (1280x720) and mobile (390x844) viewports, expands hidden
<details> disclosures (#campusCollection, #communityDetails), confirms all 70
hub screenshots (68 campus .webp + 2 world .jpg) and all rendered <img> elements
load with naturalWidth > 0, checks initial and expanded horizontal overflow,
and asserts ERRORS: 0.

Example usage:
    flock -w 300 /tmp/teamwork_swiftshader.lock \\
        python3 tests/verify_hub_e2e.py --out-dir /tmp/m6_hub_e2e_check
"""

from __future__ import annotations

import argparse
import functools
import http.server
import json
import sys
import threading
from pathlib import Path
from typing import Any

from playwright.sync_api import sync_playwright

HUB_DIR = Path(__file__).resolve().parent.parent

SWIFTSHADER_ARGS = [
    "--use-gl=angle",
    "--use-angle=swiftshader",
    "--enable-unsafe-swiftshader",
    "--ignore-gpu-blocklist",
    "--no-sandbox",
    "--disable-dev-shm-usage",
]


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


def _collect_expected_screenshots(hub_dir: Path) -> list[str]:
    shots: list[str] = []
    with (hub_dir / "games.json").open("r", encoding="utf-8") as fh:
        games = json.load(fh).get("games", [])
    for g in games:
        for s in g.get("screenshots", []):
            src = s.get("src")
            if src:
                shots.append(src)
    with (hub_dir / "worlds.json").open("r", encoding="utf-8") as fh:
        worlds = json.load(fh).get("worlds", [])
    for w in worlds:
        for s in w.get("screenshots", []):
            src = s.get("src")
            if src:
                shots.append(src)
    return sorted(set(shots))


def _make_offline_route(port: int):
    local_prefix = f"http://127.0.0.1:{port}/"

    def handle(route) -> None:
        url = route.request.url
        if url.startswith(local_prefix) or url.startswith("data:") or url.startswith("blob:"):
            route.continue_()
            return
        if "fonts.googleapis.com" in url or url.endswith(".css"):
            route.fulfill(status=200, content_type="text/css", body="")
            return
        if "api.github.com" in url or url.endswith(".json"):
            route.fulfill(status=200, content_type="application/json", body="[]")
            return
        route.fulfill(status=200, content_type="text/plain", body="")

    return handle


def _check_horizontal_overflow(page: Any, name: str, phase: str, errors: list[str]) -> int:
    overflow = page.evaluate(
        "() => Math.max(0, document.documentElement.scrollWidth - document.documentElement.clientWidth)"
    )
    if overflow > 0:
        errors.append(f"[{name}] {phase} horizontal overflow: {overflow}px")
    return overflow


def _verify_viewport(
    browser: Any,
    *,
    port: int,
    name: str,
    width: int,
    height: int,
    expected_shots: list[str],
    out_dir: Path | None,
    timeout_ms: int,
) -> dict[str, Any]:
    errors: list[str] = []
    page = browser.new_page(viewport={"width": width, "height": height}, device_scale_factor=1)
    try:
        page.route("**/*", _make_offline_route(port))
        page.on("pageerror", lambda e: errors.append(f"[{name}] pageerror: {e}"))
        page.on(
            "console",
            lambda m: errors.append(f"[{name}] console.error: {m.text}")
            if m.type == "error"
            else None,
        )

        page.goto(f"http://127.0.0.1:{port}/index.html", wait_until="networkidle", timeout=timeout_ms)
        page.wait_for_function(
            "() => document.querySelectorAll('#worldGrid .world-card').length > 0",
            timeout=timeout_ms,
        )

        initial_overflow = _check_horizontal_overflow(page, name, "initial", errors)

        # Save initial above-the-fold screenshot before expanding disclosures.
        shot_file = None
        if out_dir is not None:
            out_dir.mkdir(parents=True, exist_ok=True)
            shot_file = out_dir / f"hub_{name}.png"
            page.screenshot(path=str(shot_file), full_page=False, animations="disabled")

        # Expand hidden <details> disclosures via real summary clicks.
        for det_id in ("campusCollection", "communityDetails"):
            det = page.locator(f"#{det_id}")
            if det.count() > 0 and not det.evaluate("el => el.open"):
                page.locator(f"#{det_id} > summary").click()

        page.wait_for_function(
            "() => document.querySelectorAll('#grid .card').length >= 34 "
            "&& document.querySelectorAll('#galleryGrid .gallery-cover').length > 0",
            timeout=timeout_ms,
        )

        # Click #worldMore until all world cards are visible.
        for _ in range(10):
            btn = page.locator("#worldMore")
            if btn.count() == 0 or not btn.is_visible():
                break
            btn.click()
            page.wait_for_timeout(150)

        # Expand #galleryMore once (it toggles between 4 items and all 34 items).
        gbtn = page.locator("#galleryMore")
        if gbtn.count() > 0 and gbtn.is_visible() and gbtn.get_attribute("aria-expanded") != "true":
            gbtn.click()
            page.wait_for_timeout(150)

        page.wait_for_function(
            "() => document.querySelectorAll('#grid .card').length >= 34 "
            "&& document.querySelectorAll('#galleryGrid .gallery-cover').length >= 34",
            timeout=timeout_ms,
        )

        # Force eager decode of every local rendered <img> in the DOM
        # (external third-party university logo URLs are stubbed offline and fall back via emblem.js).
        dom_img_report = page.evaluate(
            r"""async () => {
                const origin = window.location.origin + '/';
                const imgs = Array.from(document.querySelectorAll('img')).filter((img) => {
                    const raw = (img.getAttribute('src') || '').trim();
                    if (!raw) return false;
                    if (/^https?:\/\//i.test(raw) && !raw.startsWith(origin)) return false;
                    return true;
                });
                await Promise.all(imgs.map((img) => {
                    img.loading = 'eager';
                    if (img.complete && img.naturalWidth > 0) return Promise.resolve();
                    return new Promise((resolve) => {
                        const timer = setTimeout(resolve, 10000);
                        img.addEventListener('load', () => { clearTimeout(timer); resolve(); }, { once: true });
                        img.addEventListener('error', () => { clearTimeout(timer); resolve(); }, { once: true });
                        const s = img.getAttribute('src');
                        if (s) img.src = s;
                    });
                }));
                const broken = imgs
                    .filter((img) => !img.complete || img.naturalWidth === 0)
                    .map((img) => img.getAttribute('src'));
                return { total: imgs.length, broken };
            }"""
        )

        # Verify all 70 referenced screenshots (wide + angled + world shots) load cleanly.
        all_shots_report = page.evaluate(
            """async (shots) => {
                const results = await Promise.all(shots.map((src) => new Promise((resolve) => {
                    const im = new Image();
                    const timer = setTimeout(() => resolve({ src, ok: false, w: 0, h: 0 }), 10000);
                    im.onload = () => { clearTimeout(timer); resolve({ src, ok: im.naturalWidth > 0, w: im.naturalWidth, h: im.naturalHeight }); };
                    im.onerror = () => { clearTimeout(timer); resolve({ src, ok: false, w: 0, h: 0 }); };
                    im.src = src;
                })));
                const broken = results.filter((r) => !r.ok).map((r) => r.src);
                return { total: results.length, loaded: results.length - broken.length, broken };
            }""",
            expected_shots,
        )

        # Check horizontal overflow on mobile/desktop.
        overflow = _check_horizontal_overflow(page, name, "expanded", errors)

        if dom_img_report["broken"]:
            errors.append(f"[{name}] broken DOM images: {dom_img_report['broken'][:10]}")
        if all_shots_report["broken"]:
            errors.append(f"[{name}] broken screenshot assets: {all_shots_report['broken'][:10]}")

        return {
            "viewport": f"{width}x{height}",
            "domImages": dom_img_report["total"],
            "domBroken": len(dom_img_report["broken"]),
            "allScreenshots": all_shots_report["total"],
            "allScreenshotsLoaded": all_shots_report["loaded"],
            "initialOverflowPx": initial_overflow,
            "overflowPx": overflow,
            "screenshot": str(shot_file) if shot_file else None,
            "errors": errors,
        }
    finally:
        try:
            page.close()
        except Exception:
            pass


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Playwright E2E smoke test for univ-rpg hub.")
    parser.add_argument(
        "--out-dir",
        type=Path,
        default=None,
        help="Optional directory to save desktop & mobile hub screenshots.",
    )
    parser.add_argument(
        "--timeout-ms",
        type=int,
        default=30000,
        help="Per-step timeout in ms (default: 30000).",
    )
    args = parser.parse_args(argv)

    expected_shots = _collect_expected_screenshots(HUB_DIR)
    httpd, port = _start_server(HUB_DIR)
    all_errors: list[str] = []
    reports: list[dict[str, Any]] = []

    try:
        with sync_playwright() as p:
            browser = _launch_chromium(p)
            try:
                for name, w, h in (("desktop", 1280, 720), ("mobile", 390, 844)):
                    rep = _verify_viewport(
                        browser,
                        port=port,
                        name=name,
                        width=w,
                        height=h,
                        expected_shots=expected_shots,
                        out_dir=args.out_dir,
                        timeout_ms=args.timeout_ms,
                    )
                    reports.append(rep)
                    all_errors.extend(rep["errors"])
                    print(
                        f"[{name:7s} {rep['viewport']}] "
                        f"domImgs={rep['domImages']} (broken={rep['domBroken']}) | "
                        f"shots={rep['allScreenshotsLoaded']}/{rep['allScreenshots']} | "
                        f"overflow={rep['initialOverflowPx']}/{rep['overflowPx']}px (initial/expanded) | "
                        f"err={len(rep['errors'])}",
                        flush=True,
                    )
            finally:
                try:
                    browser.close()
                except Exception:
                    pass
    finally:
        try:
            httpd.shutdown()
            httpd.server_close()
        except Exception:
            pass

    if all_errors:
        for e in all_errors:
            print(f"ERROR: {e}", file=sys.stderr)
    print(f"ERRORS: {len(all_errors)}", flush=True)
    return 0 if not all_errors else 1


if __name__ == "__main__":
    raise SystemExit(main())
