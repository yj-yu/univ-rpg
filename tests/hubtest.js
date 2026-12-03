// node tests/hubtest.js <허브 주소> <출력 폴더>: 허브가 오류 없이 12개 카드와 지도 점을 그리는지, 도장이 찍히는지 본다.
const { chromium } = require("playwright"), fs = require("fs");
const [url = "http://localhost:8000/", out = "/tmp/hub"] = process.argv.slice(2);
(async () => {
  fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch(), errs = [];
  for (const [n, vp] of [["desk", { width: 1400, height: 1000 }], ["phone", { width: 390, height: 844 }]]) {
    const p = await b.newPage({ viewport: vp }); p.on("pageerror", e => errs.push(n + ": " + e.message));
    await p.goto(url, { waitUntil: "networkidle" });
    await p.waitForFunction(() => !!window.UnivHub);
    if (await p.locator("#sortSel").inputValue() !== "issues") errs.push(n + ": incorrect default sort");
    for (const width of [1440, 1280, 1200, 1024, 768, 760, 480, 390, 320]) {
      await p.setViewportSize({width,height:vp.height});
      for (const language of ["ko","en"]) {
        if (await p.evaluate(() => document.documentElement.lang) !== language) await p.locator("#langBtn").click();
        const toggle=p.locator("#headerMenuBtn");
        if (await toggle.isVisible()) {
          if (await p.locator("#headerNav").isVisible()) await toggle.click();
          await toggle.click();
        }
        const layout=await p.evaluate(() => {
          const h=document.querySelector(".site-header"), links=Array.from(h.querySelectorAll("#headerNav .navlink"));
          return { count:links.length, bad:links.filter(el=>{
            const rect=el.getBoundingClientRect(), range=document.createRange();range.selectNodeContents(el);
            const textRects=Array.from(range.getClientRects()).filter(r=>r.width>0);
            const tops=new Set(textRects.map(r=>Math.round(r.top)));
            return getComputedStyle(el).whiteSpace!=="nowrap" || tops.size>1 || rect.width===0 || rect.left < -1 || rect.right > innerWidth+1 || el.scrollWidth>el.clientWidth+2;
          }).map(el=>el.textContent.trim()), overflow:h.scrollWidth>h.clientWidth+2 };
        });
        if (layout.count<8 || layout.bad.length || layout.overflow) errs.push(n+": header "+width+" "+language+" "+JSON.stringify(layout));
        if (await toggle.isVisible()) {
          await p.keyboard.press("Escape");
          if (await toggle.getAttribute("aria-expanded")!=="false" || await p.locator("#headerNav").isVisible()) errs.push(n+": menu close "+width);
        }
      }
    }
    await p.setViewportSize(vp);
    if (await p.evaluate(() => document.documentElement.lang)!=="ko") await p.locator("#langBtn").click();
    await p.locator(".skip-campus").focus();
    await p.keyboard.press("Enter");
    if (!(await p.locator("#campuses").evaluate(el=>document.activeElement===el))) errs.push(n+": skip link focus");
    for (const f of ["visited","new","all"]) {
      await p.locator(`#campusFilters [data-f="${f}"]`).click();
      const pressed = await p.locator("#campusFilters [aria-pressed=true]").evaluateAll(els=>els.map(el=>el.dataset.f));
      if (pressed.length!==1 || pressed[0]!==f) errs.push(n+": filter state "+f);
    }

    await p.locator("#campusFilters [data-f=visited]").click();
    await p.locator("#campusSearch").fill("zz-no-campus-zz");
    const reset = p.locator("#resetCampusSearch");
    await reset.waitFor();
    if (await p.locator("#grid .card[data-id]").count()) errs.push(n + ": empty search has cards");
    await reset.click();
    if (await p.locator("#campusSearch").inputValue() !== "" || await p.locator("#campusFilters [data-f=all]").getAttribute("aria-pressed") !== "true" || !(await p.locator("#campusSearch").evaluate(el=>document.activeElement===el)) || await p.locator("#grid .card[data-id]").count() !== await p.evaluate(() => UnivHub.games.length)) errs.push(n + ": search reset failed");

    if (!(await p.locator("#updates").count()) || !(await p.locator("#contribution-log").count())) errs.push(n + ": activity sections missing");
    const feedOptions = await p.locator("#feedCampus option").count();
    if (feedOptions < 2) errs.push(n + ": feed filter missing");
    const gal=p.locator("#galleryGrid [data-gallery]");
    if(await gal.count()<2) errs.push(n+": gallery missing");
    else {await gal.first().click(); await p.locator("#galleryDlg[open]").waitFor(); await p.locator("#galleryImage").evaluate(img=>img.decode()); const old=await p.locator("#galleryPage").textContent(); await p.locator("#galleryNext").click(); if((await p.locator("#galleryPage").textContent())===old)errs.push(n+": gallery next"); await p.keyboard.press("ArrowLeft"); if((await p.locator("#galleryPage").textContent())!==old)errs.push(n+": gallery keyboard"); await p.keyboard.press("Escape");}
    await p.locator("#feedAiOnly").check();
    await p.locator("#feedCampus").selectOption("snu");
    if(!(await p.locator("#feedList .feed-row").count())) errs.push(n+": AI summaries missing");
    await p.locator("#feedAiOnly").uncheck();
    await p.locator("#feedCampus").selectOption("");
    await p.locator("#workshopFilter").selectOption("done");
    await p.locator("#workshopFilter").selectOption("");
    const cards = await p.locator("#grid .card:not(.add-card)").count(), pins = await p.locator("#map .pin").count();
    const games = (await p.evaluate(() => UnivHub.games.length));
    if (cards !== games || pins !== games) errs.push(`${n}: cards ${cards} pins ${pins} games ${games}`);
    for (const key of ["recent", "commits", "stars", "forks", "contributors", "issues", "size"]) {
      await p.locator("#sortSel").selectOption(key);
      const ordered = await p.evaluate(key => Array.from(document.querySelectorAll("#grid .card[data-id]")).map(el => {
        const st = UnivHub.status(el.dataset.id) || {};
        const v = key === "recent" ? Date.parse(st.pushed || "") : st[key];
        return typeof v === "number" && Number.isFinite(v) ? v : null;
      }), key);
      for (let i = 1; i < ordered.length; i++) {
        if ((ordered[i-1] === null && ordered[i] !== null) || (ordered[i-1] !== null && ordered[i] !== null && ordered[i-1] < ordered[i])) {
          errs.push(n + ": incorrect " + key + " order"); break;
        }
      }
    }
    await p.locator("#sortSel").selectOption("name");
    const deployUI = await p.evaluate(() => {
      const confirmed = g => { const d = (UnivHub.status(g.id) || {}).deploy; return !!(d && d.status === "completed" && d.conclusion === "success"); };
      const eligible = UnivHub.games.filter(g => !g.wip && confirmed(g));
      const wrong = UnivHub.games.filter(g => { const a = document.querySelector(`#grid .card[data-id="${g.id}"] .play`); return !a || !a.href || (a.textContent.includes("미리 보기") !== (g.wip || !confirmed(g))); }).map(g=>g.id);
      const random = document.getElementById("randomBtn"), original = Passport.travel;
      let picked = null;
      try { Passport.travel = id => { picked = id; }; random.click(); } finally { Passport.travel = original; }
      return {wrong, ok: random.disabled === !eligible.length && (eligible.length ? eligible.some(g => g.id === picked) : picked === null)};
    });
    if (deployUI.wrong.length || !deployUI.ok) errs.push(n + ": deployment readiness " + JSON.stringify(deployUI));
    await p.evaluate(() => Passport.stamp("snu")); await p.waitForTimeout(200);
    if (!(await p.locator('.card[data-id="snu"] .stampmark').count())) errs.push(n + ": stamp not drawn");
    await p.screenshot({ path: `${out}/${n}.png`, fullPage: n === "desk" });
  }
  await b.close();
  if (errs.length) { console.error(errs.join("\n")); process.exit(1); }
  console.log("hub ok");
})();
