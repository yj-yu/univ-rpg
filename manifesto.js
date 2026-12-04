(function () {
  "use strict";
  const params = new URLSearchParams(location.search), button = document.getElementById("visionLanguage");
  let saved = "ko";
  try { saved = localStorage.getItem("univ.lang") || "ko"; } catch (_) {}
  let lang = params.get("lang") === "en" || (!params.has("lang") && saved === "en") ? "en" : "ko";
  const text = Array.from(document.querySelectorAll("[data-en]"), node => ({ node, ko: node.textContent, en: node.dataset.en }));
  const labels = Array.from(document.querySelectorAll("[data-en-label]"), node => ({ node, ko: node.getAttribute("aria-label"), en: node.dataset.enLabel }));
  const links = Array.from(document.querySelectorAll("[data-language-link]"), node => ({ node, href: node.getAttribute("href") }));
  const description = document.querySelector('meta[name="description"]'), koreanDescription = description.content;
  function render() {
    document.documentElement.lang = lang;
    document.title = lang === "en" ? "The worlds we build | ETAVERSE" : "우리가 만드는 세계 | 에타버스";
    for (const row of text) row.node.textContent = row[lang];
    for (const row of labels) row.node.setAttribute("aria-label", row[lang]);
    for (const row of links) { const url = new URL(row.href, location.href); url.searchParams.set("lang", lang); row.node.href = url.href; }
    description.content = lang === "en" ? "Build real campuses, neighborhoods and cities as virtual worlds. Connect their independent open-source repositories and explore the places people know." : koreanDescription;
    button.textContent = lang === "en" ? "한국어" : "EN";
    button.setAttribute("aria-label", lang === "en" ? "한국어로 전환" : "Switch to English");
  }
  button.addEventListener("click", () => {
    lang = lang === "en" ? "ko" : "en";
    try { localStorage.setItem("univ.lang", lang); } catch (_) {}
    const url = new URL(location.href); url.searchParams.set("lang", lang); history.replaceState(null, "", url.href); render();
  });
  render();
})();
