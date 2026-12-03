#!/usr/bin/env python3
"""배포 때(GitHub Actions) 학교 로고를 받아 여백을 잘라 내고 같은 크기로 맞춘다.

원본마다 여백이 달라서 카드에서 어떤 로고는 점처럼 작게 보였다. 여기서
  1) games.json 의 logo.url 을 내려받고(SVG 는 PNG 로 그림)
  2) 투명하거나 흰 여백을 잘라 내고 가장자리에 조금만 여유를 둔 뒤
  3) 긴 변 360px 이하 PNG 로 _site/logos/<id>.png 에 저장하고
  4) _site/games.json 의 logo.url 을 그 사본으로 바꾼다(원본 주소는 logo.orig 에 남김).
받기에 실패한 학교는 원래 주소를 그대로 둔다. 비율과 색은 바꾸지 않는다.
쓰는 법: python3 tools/logos.py _site
"""
import hashlib, io, json, os, sys, time, urllib.error, urllib.request

from PIL import Image, ImageChops

try:
    import cairosvg
except Exception:  # SVG 를 못 그리면 그 학교만 원래 주소를 쓴다
    cairosvg = None

UA = "univ-rpg-hub-logo-build/0.1 (https://github.com/yj-yu/univ-rpg)"
MAX = 360


def fetch(url, base):
    if not url.startswith("http"):
        with open(os.path.join(base, url), "rb") as f:
            return f.read()
    # 위키미디어가 연달아 받으면 429를 주므로, 받은 원본은 .logo-cache 에 두고(Actions 캐시) 다시 받지 않는다
    cache = os.path.join(".logo-cache", hashlib.sha1(url.encode()).hexdigest())
    if os.path.exists(cache):
        return open(cache, "rb").read()
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    for i in range(5):
        try:
            with urllib.request.urlopen(req, timeout=30) as r:
                data = r.read()
            os.makedirs(".logo-cache", exist_ok=True)
            open(cache, "wb").write(data)
            time.sleep(1.5 if "wikimedia" in url else 0.2)
            return data
        except urllib.error.HTTPError as e:
            if e.code != 429 or i == 4:
                raise
            time.sleep(8 * (i + 1))


def to_image(data, url):
    head = data[:400].lstrip().lower()
    if url.lower().split("?")[0].endswith(".svg") or head.startswith(b"<svg") or b"<svg" in head:
        if not cairosvg:
            raise RuntimeError("no svg renderer")
        data = cairosvg.svg2png(bytestring=data, output_width=1200)
    im = Image.open(io.BytesIO(data))
    im.load()
    return im.convert("RGBA")


def trim(im):
    # 투명 여백
    box = im.getchannel("A").point(lambda a: 255 if a > 12 else 0).getbbox()
    if box:
        im = im.crop(box)
    # 흰 바탕 여백(불투명 JPG, PNG)
    rgb = Image.new("RGB", im.size, (255, 255, 255))
    rgb.paste(im, mask=im.getchannel("A"))
    diff = ImageChops.difference(rgb, Image.new("RGB", im.size, (255, 255, 255))).convert("L").point(lambda v: 255 if v > 24 else 0)
    box = diff.getbbox()
    if box:
        im = im.crop(box)
    pad = max(2, round(max(im.size) * 0.03))
    out = Image.new("RGBA", (im.width + pad * 2, im.height + pad * 2), (0, 0, 0, 0))
    out.paste(im, (pad, pad))
    return out


def main(site):
    path = os.path.join(site, "games.json")
    cfg = json.load(open(path, encoding="utf-8"))
    os.makedirs(os.path.join(site, "logos"), exist_ok=True)
    ok = bad = 0
    for g in cfg["games"]:
        logo = g.get("logo")
        if not logo or not logo.get("url"):
            continue
        try:
            im = trim(to_image(fetch(logo["url"], site), logo["url"]))
            im.thumbnail((MAX, MAX), Image.LANCZOS)
            name = "logos/%s.png" % g["id"]
            im.save(os.path.join(site, name), optimize=True)
            logo["orig"] = logo["url"]
            logo["url"] = name
            logo["w"], logo["h"] = im.size
            ok += 1
        except Exception as e:
            bad += 1
            print("logo skip", g["id"], str(e)[:120])
    json.dump(cfg, open(path, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print("logos", ok, "ok,", bad, "kept remote")


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else "_site")
