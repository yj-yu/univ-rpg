/* Reuse the homepage's existing featured rotation; local game captures only.
   Development concepts use original editorial vector art rather than fake gameplay. */
(function(rootFactory){
 if(typeof module==="object"&&module.exports)module.exports=rootFactory();
 else rootFactory().mount(document);
})(function(){
 "use strict";
 const captures="https://github.com/yj-yu/univ-rpg/blob/cf3abfc9946aaf0772a224e3391334f3669bb08e/screenshots/";
 const items=[
 {id:"campus",theme:"forest",image:"screenshots/snu-angled.webp",href:"?category=campus#worlds",credit:captures+"snu-angled.webp",kind:"capture",category:["캠퍼스 컬렉션","Campus collection"],title:["관악의 오후","An afternoon at Gwanak"],caption:["실제 캠퍼스에서 시작하는 새로운 여행","Start a journey across real campuses"]},
 {id:"city",theme:"city",image:"screenshots/yongam-walk.jpg",href:"?category=city#worlds",credit:"https://github.com/yj-yu/yongam-rpg/blob/7d263a483567db835ee7a28bc2ae0bcc76bbed30/docs/images/yongam-walk.jpg",kind:"archive",category:["도시와 마을","Cities and neighborhoods"],title:["청주 용암동","Yongam-dong, Cheongju"],caption:["익숙한 동네를 걷는 가상 여행","Walk through a familiar neighborhood"]},
 {id:"kaist",theme:"sky",image:"screenshots/kaist-wide.webp",href:"?category=campus#worlds",credit:captures+"kaist-wide.webp",kind:"capture",category:["캠퍼스 탐험","Campus exploration"],title:["과학의 캠퍼스","A campus of science"],caption:["KAIST에서 새로운 장소와 이야기를 발견하세요","Discover new places and stories at KAIST"]},
 {id:"army",theme:"olive",art:"art/army.svg",href:"https://yj-yu.github.io/army-rpg/",kind:"playableArt",category:["가상 병영","Fictional camp"],title:["ARMY RPG","ARMY RPG"],caption:["군대 생활을 소재로 한 허구의 코미디 세계","A fictional world of military-life comedy"]},
 {id:"wild",theme:"amber",art:"art/wild.svg",href:"https://yj-yu.github.io/wild-rpg/",kind:"playableArt",category:["시대극 세계","Period fiction"],title:["WILD RPG","WILD RPG"],caption:["전차 시대 종로를 모티브로 한 창작 세계","A fictional world inspired by tram-era Jongno"]},
 {id:"workshop",theme:"violet",art:"art/workshop.svg",href:"developers.html",kind:"community",category:["오픈소스 작업실","Open-source workshop"],title:["우리의 세계를 만들다","Build our own worlds"],caption:["사진, 지도, 3D 에셋, 코드로 함께 기여하세요","Contribute photos, maps, 3D assets and code"]}
 ];
 const labels={capture:["게임 캡처","GAME CAPTURE"],archive:["이전 버전 게임 캡처","ARCHIVED GAME CAPTURE"],concept:["접속 준비 중 / 일러스트","ENTRY UNAVAILABLE / ILLUSTRATION"],entryArt:["배포 미확인 / 콘셉트 일러스트","DEPLOY UNVERIFIED / CONCEPT ART"],playableArt:["배포 기록 확인 / 콘셉트 일러스트","DEPLOY RECORD VERIFIED / CONCEPT ART"],community:["함께 만드는 에타버스","COMMUNITY WORKSHOP"]};
 function imageLabel(item,l,unavailable){
  if(!unavailable)return labels[item.kind][l];
  const failure=item.image?["게임 캡처 로딩 실패","GAME CAPTURE UNAVAILABLE"]:["일러스트 로딩 실패","ILLUSTRATION UNAVAILABLE"];
  return failure[l];
 }
 function setSceneLink(scene,item){
  scene.href=item.href;
  const category=item.href.startsWith("?category=")?item.href.split("#")[0].slice(10):"";
  if(category)scene.dataset.categoryLink=category;else delete scene.dataset.categoryLink;
  if(item.kind==="concept")delete scene.dataset.platformLanguageLink;else scene.dataset.platformLanguageLink="true";
  scene.dispatchEvent(new Event("etaverse:feature-link",{bubbles:true}));
 }
 function mount(doc){
  const $=id=>doc.getElementById(id),root=$("featuredProject");if(!root)return;
  const media=matchMedia("(prefers-reduced-motion: reduce)");let index=0,paused=media.matches;
  const lang=()=>doc.documentElement.lang==="en"?1:0;
  const dots=$("featureDots"),im=$("featureImage"),scene=$("featureLink");
  const buttons=items.map((item,i)=>{
   const b=doc.createElement("button"),thumb=doc.createElement("img");
   b.type="button";b.dataset.slide=item.id;thumb.alt="";thumb.decoding="async";thumb.loading="lazy";thumb.fetchPriority="low";
   thumb.addEventListener("error",()=>{thumb.remove();b.textContent=String(i+1).padStart(2,"0");});
   b.append(thumb);thumb.src=item.image||item.art;
   b.addEventListener("click",()=>go(i,true));dots.append(b);return b;
  });
  const interval=7500,progress=$("featureProgress");let elapsed=0,last=performance.now();
  function isHeld(){return paused||doc.hidden||root.matches(":hover")||root.contains(doc.activeElement);}
  function paint(announce=false){
   const p=items[index],l=lang();root.dataset.theme=p.theme;scene.dataset.kind=p.kind;setSceneLink(scene,p);
   $("featureCounter").textContent=String(index+1).padStart(2,"0")+" / "+String(items.length).padStart(2,"0");
   $("featureCategory").textContent=p.category[l];$("featureTitle").textContent=p.title[l];$("featureCaption").textContent=p.caption[l];
   const src=p.image||p.art;
   if(im.dataset.file!==src){im.dataset.file=src;im.src=src;im.hidden=false}
   paintImageStatus();
   root.closest(".hero").dataset.showcaseTheme=p.theme;
   const credit=$("featureCredit");credit.hidden=!p.credit;if(p.credit)credit.href=p.credit;credit.textContent=l?"Capture source":"캡처 출처";
   $("featurePrev").setAttribute("aria-label",l?"Previous collection":"이전 컬렉션");$("featureNext").setAttribute("aria-label",l?"Next collection":"다음 컬렉션");
   $("featurePause").setAttribute("aria-label",paused?(l?"Resume rotation":"자동 전환 켜기"):(l?"Pause rotation":"자동 전환 끄기"));
   $("featurePause").setAttribute("aria-pressed",String(paused));$("featurePause").textContent=paused?"▷":"Ⅱ";
   dots.setAttribute("aria-label",l?"Choose collection":"컬렉션 선택");
   buttons.forEach((b,i)=>{b.setAttribute("aria-label",items[i].title[l]);b.title=items[i].title[l];b.setAttribute("aria-current",String(i===index));});
   if(announce)$("featureLive").textContent=p.title[l];
  }
  function paintImageStatus(){
   const p=items[index],l=lang(),label=imageLabel(p,l,im.hidden);
   $("featureStatus").textContent=label;im.alt=p.title[l]+" — "+label;
  }
  function go(i,announce=false){elapsed=0;last=performance.now();progress.style.transform="scaleX(0)";index=(i+items.length)%items.length;scene.classList.remove("showcase-enter");paint(announce);void scene.offsetWidth;scene.classList.add("showcase-enter");}
  im.addEventListener("error",()=>{im.hidden=true;paintImageStatus();});
  $("featureNext").addEventListener("click",()=>go(index+1,true));$("featurePrev").addEventListener("click",()=>go(index-1,true));
  $("featurePause").addEventListener("click",()=>{paused=!paused;paint()});
  media.addEventListener?.("change",e=>{if(e.matches){paused=true;paint()}});
  new MutationObserver(()=>paint()).observe(doc.documentElement,{attributes:true,attributeFilter:["lang"]});
  setInterval(()=>{const now=performance.now(),dt=Math.min(250,now-last);last=now;if(isHeld())return;elapsed+=dt;if(elapsed>=interval)go(index+1);progress.style.transform="scaleX("+Math.min(1,elapsed/interval)+")";},100);
  paint();
 }
 return {items,labels,mount,setSceneLink,imageLabel};
});
