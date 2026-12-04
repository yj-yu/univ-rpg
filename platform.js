/* Share language across the new entry points without touching existing game links. */
(function(){
  "use strict";
  const links = Array.from(document.querySelectorAll('a[href]')).map(el=>({el,href:el.getAttribute("href")})).filter(row=>/^(?:\.\/|studio\.html|town\.html|register\.html|hall\.html|certificate\.html|manifesto\.html|https:\/\/yj-yu\.github\.io\/kaist-rpg\/\?editor=1)/.test(row.href));
  function update(){const lang=document.documentElement.lang==="en"?"en":"ko";for(const row of links){const url=new URL(row.href,location.href);url.searchParams.set("lang",lang);row.el.href=url.href;}const types=document.querySelector(".world-types");if(types)types.setAttribute("aria-label",lang==="en"?"Worlds you can request":"만들고 싶은 세계");}
  new MutationObserver(update).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});update();
})();
