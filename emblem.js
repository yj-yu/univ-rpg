/* emblem.js: 학교 엠블럼(도장 모양 문장)을 SVG 글자로 만든다. 실제 학교 로고는 상표라 쓰지 않고,
   학교 색과 그 캠퍼스의 명물을 본뜬 그림으로 새로 그린다. games.json 의 emblem: {motif, since}.
   Emblem.svg({color, motif, since, ring, initials}, size) → "<svg ...>" , Emblem.motifs → 고를 수 있는 그림 목록 */
(function () {
  "use strict";
  /* 24x24 칸 안의 그림. W 는 흰 면, K 는 학교 색(바탕색으로 파낸 부분) */
  var M = {
    mountain: { ko: "산", en: "Mountain", d: '<path d="M1.5 19.5 8.6 7.4l3.6 5.6 2.6-3.6 7.7 10.1z" fill="W"/><path d="M8.6 7.4 6.4 11.1l1.5-.6 1 1.2 1.2-1.4z" fill="K" opacity=".55"/><path d="M5 19.5c2.4-2.4 5.2-3.3 8.4-2.6 2.2.5 4.3.4 6.6-.3" stroke="K" stroke-width="1" fill="none" opacity=".5"/>' },
    duck: { ko: "거위", en: "Goose", d: '<path d="M4 15.2c0-3.3 3.4-5.5 7.6-5.5h1.2c.2-2.4 1.9-4.1 4.1-4.1 1.7 0 3 1 3.5 2.4l2.3.8-2.3.8c-.3 1.2-1.1 2.1-2.1 2.6 1.1 1 1.6 2.3 1.6 3.6 0 2.9-3.3 4.7-8.6 4.7S4 18.3 4 15.2z" fill="W"/><circle cx="17.2" cy="8" r=".9" fill="K"/><path d="M7.5 15.3c2.1 1.4 5 1.6 7.4.4" stroke="K" stroke-width="1.1" fill="none" stroke-linecap="round"/>' },
    hall: { ko: "벽돌 건물", en: "Brick hall", d: '<path d="M2.5 20V10.5L12 4l9.5 6.5V20z" fill="W"/><path d="M6 12.5h2.4v3H6zm4.8 0h2.4v3h-2.4zm4.8 0H18v3h-2.4zM10.2 20v-2.6a1.8 1.8 0 0 1 3.6 0V20zM12 6.8l1.4 1.9h-2.8z" fill="K"/>' },
    pond: { ko: "연못", en: "Pond", d: '<ellipse cx="12" cy="15.6" rx="10.2" ry="4.6" fill="W"/><ellipse cx="12" cy="15.6" rx="6.8" ry="2.8" fill="none" stroke="K" stroke-width="1"/><ellipse cx="12" cy="15.6" rx="3.2" ry="1.2" fill="K"/><path d="M12 9.6V4.2M8.6 9.8 7 6.2m8.4 3.6L17 6.2" stroke="W" stroke-width="1.6" stroke-linecap="round"/>' },
    seaside: { ko: "산과 바다", en: "Hill and sea", d: '<path d="M2 15.5 8.8 6l3.4 4.6L14.8 7.5 22 15.5z" fill="W"/><path d="M2 18.2c1.7-1.4 3.3-1.4 5 0s3.3 1.4 5 0 3.3-1.4 5 0 3.3 1.4 5 0" stroke="W" stroke-width="1.8" fill="none" stroke-linecap="round"/><path d="M2 21.4c1.7-1.2 3.3-1.2 5 0s3.3 1.2 5 0 3.3-1.2 5 0 3.3 1.2 5 0" stroke="W" stroke-width="1.4" fill="none" stroke-linecap="round" opacity=".7"/>' },
    gate: { ko: "정문", en: "Gate", d: '<path d="M2 8.2 12 3.5l10 4.7v1.9H2z" fill="W"/><path d="M4 11.4h3V20H4zm13 0h3V20h-3zM9.4 11.4h5.2v2.3H9.4z" fill="W"/><path d="M2 20.4h20" stroke="W" stroke-width="1.6" stroke-linecap="round"/>' },
    hanok: { ko: "한옥 지붕", en: "Hanok roof", d: '<path d="M1.5 10.8c2.6.6 4.2-.6 5.6-2.6L12 3.6l4.9 4.6c1.4 2 3 3.2 5.6 2.6-1 1.4-2.6 2.1-4.6 2H6.1c-2 .1-3.6-.6-4.6-2z" fill="W"/><path d="M5.5 13.3h13V20h-13z" fill="W"/><path d="M8 14.8h2.6V20H8zm5.4 0H16v2.6h-2.6z" fill="K"/>' },
    leaf: { ko: "은행잎", en: "Ginkgo leaf", d: '<path d="M12 21v-5.4" stroke="W" stroke-width="1.8" stroke-linecap="round"/><path d="M12 15.8C5.2 16 2.4 9.8 3.6 4.2c2.6 1.6 5.6 2.1 7.6 1L12 8.2l.8-3c2 1.1 5 .6 7.6-1 1.2 5.6-1.6 11.8-8.4 11.6z" fill="W"/>' },
    blossom: { ko: "벚꽃", en: "Cherry blossom", d: '<g fill="W"><circle cx="12" cy="6.4" r="3.6"/><circle cx="17.6" cy="10.5" r="3.6"/><circle cx="15.5" cy="17.1" r="3.6"/><circle cx="8.5" cy="17.1" r="3.6"/><circle cx="6.4" cy="10.5" r="3.6"/></g><circle cx="12" cy="12" r="2.3" fill="K"/><path d="M12 3.2v1.6" stroke="K" stroke-width="1.1" stroke-linecap="round"/>' },
    sprout: { ko: "새싹", en: "Sprout", d: '<path d="M12 21V11" stroke="W" stroke-width="1.9" stroke-linecap="round"/><path d="M12 12.4C11.8 7.6 8.6 5 3.6 5.2c-.1 4.7 3.2 7.4 8.4 7.2zM12 10.2c.3-4.5 3.4-7 8.4-6.8.1 4.5-3.2 7-8.4 6.8z" fill="W"/><path d="M5.5 21h13" stroke="W" stroke-width="1.6" stroke-linecap="round"/>' },
    book: { ko: "책", en: "Book", d: '<path d="M2 5.6c3.6-.9 7-.4 10 1.5v13.4c-3-1.9-6.4-2.4-10-1.5zm20 0c-3.6-.9-7-.4-10 1.5v13.4c3-1.9 6.4-2.4 10-1.5z" fill="W"/><path d="M4.4 9.2c1.8-.3 3.6 0 5.2.8M4.4 12.2c1.8-.3 3.6 0 5.2.8m4.8-3.8c1.6-.8 3.4-1.1 5.2-.8m-5.2 3.8c1.6-.8 3.4-1.1 5.2-.8" stroke="K" stroke-width=".9" stroke-linecap="round" opacity=".6"/>' },
    tangerine: { ko: "귤", en: "Tangerine", d: '<circle cx="12" cy="13.6" r="7.6" fill="W"/><path d="M12 6.4c0-1.8.8-3 2.2-3.6" stroke="W" stroke-width="1.5" stroke-linecap="round" fill="none"/><path d="M13.4 5.8c1.6-2.4 4.4-3 6.6-2-.8 2.4-3.6 3.6-6.6 2z" fill="W"/><circle cx="9.4" cy="11.4" r=".7" fill="K" opacity=".45"/><circle cx="14.6" cy="15.6" r=".7" fill="K" opacity=".45"/><circle cx="11.2" cy="17" r=".6" fill="K" opacity=".45"/>' },
    star: { ko: "별", en: "Star", d: '<path d="m12 2.8 2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3-4.6-4.4 6.3-.9z" fill="W"/>' },
    tower: { ko: "시계탑", en: "Clock tower", d: '<path d="M9 21V8.5L12 3l3 5.5V21z" fill="W"/><path d="M5 21v-6h4m10 6v-6h-4" fill="none" stroke="W" stroke-width="1.8"/><circle cx="12" cy="11" r="1.9" fill="K"/><path d="M12 10v1.1l.8.5" stroke="W" stroke-width=".7" stroke-linecap="round"/>' }
  };
  function shade(hex, f) {
    var n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    var m = function (c) { return Math.round(f < 0 ? c * (1 + f) : c + (255 - c) * f); };
    return "#" + ((1 << 24) + (m(r) << 16) + (m(g) << 8) + m(b)).toString(16).slice(1);
  }
  var uid = 0;
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  /* o: {color, motif, ring(영문 학교 이름), since, initials} */
  function svg(o, size) {
    var c = /^#[0-9a-f]{6}$/i.test(o.color || "") ? o.color : "#1e3a5f", dark = shade(c, -0.35), light = shade(c, 0.86);
    var m = M[o.motif] || M.star, id = "em" + (++uid);
    var ring = String(o.ring || "").toUpperCase().slice(0, 34);
    var since = o.since ? "SINCE " + o.since : "", big = (size || 64) >= 84;
    if (!big) { ring = ""; since = ""; }
    var fit = ring.length > 18 ? ' textLength="104" lengthAdjust="spacingAndGlyphs"' : "";
    var glyph = m.d.replace(/"W"/g, '"#fff"').replace(/"K"/g, '"' + c + '"');
    return '<svg class="emblem" viewBox="0 0 100 100" width="' + (size || 64) + '" height="' + (size || 64) + '" role="img" aria-label="' + esc(ring || "emblem") + '">' +
      '<defs><path id="' + id + 't" d="M14.5 50a35.5 35.5 0 0 1 71 0"/>' +
      '<path id="' + id + 'b" d="M50 50m-38.6 0a38.6 38.6 0 0 0 77.2 0"/>' +
      '<radialGradient id="' + id + 'g" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="' + shade(c, 0.16) + '"/><stop offset="1" stop-color="' + dark + '"/></radialGradient></defs>' +
      '<circle cx="50" cy="50" r="48" fill="' + light + '" stroke="' + c + '" stroke-width="2.4"/>' +
      '<circle cx="50" cy="50" r="43.2" fill="none" stroke="' + c + '" stroke-width=".8" stroke-dasharray="1.2 2.2"/>' +
      '<text font-family="IBM Plex Mono, ui-monospace, monospace" font-weight="600" font-size="7.2" letter-spacing="1.2" fill="' + dark + '"><textPath href="#' + id + 't" startOffset="50%" text-anchor="middle"' + fit + '>' + esc(ring) + '</textPath></text>' +
      (since ? '<text font-family="IBM Plex Mono, ui-monospace, monospace" font-weight="600" font-size="6.2" letter-spacing="1.4" fill="' + dark + '"><textPath href="#' + id + 'b" startOffset="50%" text-anchor="middle" dominant-baseline="hanging">' + esc(since) + '</textPath></text>' : "") +
      '<circle cx="50" cy="50" r="29" fill="url(#' + id + 'g)"/>' +
      '<circle cx="50" cy="50" r="29" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="1"/>' +
      '<g transform="translate(32.5 30) scale(1.46)">' + glyph + '</g>' +
      (o.initials ? '<text x="50" y="73.5" text-anchor="middle" font-family="IBM Plex Mono, ui-monospace, monospace" font-weight="600" font-size="6.6" letter-spacing="1" fill="#fff" fill-opacity=".9">' + esc(String(o.initials).toUpperCase().slice(0, 6)) + '</text>' : "") +
      '<circle cx="14" cy="50" r="1.6" fill="' + c + '"/><circle cx="86" cy="50" r="1.6" fill="' + c + '"/></svg>';
  }
  /* 큰 배경 무늬로 쓰는 그림 하나(흰 선) */
  function glyph(motif, color) {
    var m = M[motif] || M.star;
    return '<svg viewBox="0 0 24 24" aria-hidden="true">' + m.d.replace(/"W"/g, '"currentColor"').replace(/"K"/g, '"' + (color || "#000") + '"') + "</svg>";
  }
  window.Emblem = { svg: svg, glyph: glyph, motifs: M, shade: shade };
})();
