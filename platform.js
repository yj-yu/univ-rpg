/* Preserve the selected language across hub entry points and reloads. */
(function(){
  "use strict";
  const links = Array.from(document.querySelectorAll('a[href]')).map(el=>({el,href:el.getAttribute("href")})).filter(row=>/^(?:\.\/|(?:studio|town|register|hall|certificate|manifesto|gallery|tutorial)\.html(?:[?#]|$)|https:\/\/yj-yu\.github\.io\/kaist-rpg\/\?editor=1(?:[&#]|$))/.test(row.href));
  let previous;
  function update(){
    const lang=document.documentElement.lang==="en"?"en":"ko";
    for(const row of links){const url=new URL(row.href,location.href);url.searchParams.set("lang",lang);row.el.href=url.href;}
    const types=document.querySelector(".world-types");
    if(types)types.setAttribute("aria-label",lang==="en"?"Worlds you can request":"만들고 싶은 세계");
    const button=document.getElementById("langBtn");
    if(button)button.setAttribute("aria-label",lang==="en"?"Switch to Korean":"영어로 전환");
    if(previous!==undefined && previous!==lang){
      try{const url=new URL(location.href);url.searchParams.set("lang",lang);history.replaceState(history.state,"",url.href);}catch(_){}
    }
    previous=lang;
  }
  new MutationObserver(update).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});update();
})();
