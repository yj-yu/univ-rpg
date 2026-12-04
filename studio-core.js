/* Real-place request model. Legacy v1 text drafts remain exportable and editable. */
(function(root,factory){const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;else root.WorldStudio=api;})(typeof globalThis!=="undefined"?globalThis:this,function(){
  "use strict";
  const VERSION=1;
  const KINDS={
    campus:["캠퍼스","Campus"],village:["우리 마을","Village and neighborhood"],city:["도시와 거리","City and streets"],nature:["자연과 공원","Nature and parks"],school:["학교","School"],company:["일터와 공개 공간","Workplace and public spaces"],military:["공개된 군 생활의 기억","Publicly shareable service memories"],memory:["기억 속 실제 장소","A remembered real place"],other:["그 밖의 실제 장소","Another real place"]
  };
  // Keep old kinds in private drafts so migration never erases a contributor's text.
  // They are not selectable categories and cannot become a new public request.
  const KIND_ALIASES={town:"village",imaginary:"fictional",fantasy:"fictional"};
  const STYLES={explore:["장소 탐험","Explore the place"],story:["장소의 이야기와 퀘스트","Stories and quests in this place"],tycoon:["가게와 일상 생활","Shops and everyday life"],adventure:["함께하는 활동","Activities together"]};
  const LIMITS={title:70,location:180,mapUrl:2048,places:500,memory:1200,wish:600,character:60,goal:140,reward:140,credit:32};
  const clean=(value,max)=>String(value==null?"":value).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g,"").slice(0,max).trim();
  const phrase=(pair,lang)=>pair[lang==="en"?1:0];
  function normalizeKind(value,fallback="village"){
    const key=typeof value==="string"?value:"",canonical=Object.hasOwn(KIND_ALIASES,key)?KIND_ALIASES[key]:key;
    return Object.hasOwn(KINDS,canonical)||canonical==="fictional"?canonical:fallback;
  }
  function isRealKind(value){return typeof value==="string"&&Object.hasOwn(KINDS,value);}
  function normalizeDraft(input){
    const d=input&&typeof input==="object"&&!Array.isArray(input)?input:{};
    const out={version:VERSION,mode:d.mode==="quest"?"quest":"world",kind:normalizeKind(d.kind),style:Object.hasOwn(STYLES,d.style)?d.style:"explore"};
    for(const key of Object.keys(LIMITS))out[key]=clean(d[key],LIMITS[key]);
    // Consent belongs to final review and is never restored or imported.
    return out;
  }
  function hasContent(input){const d=normalizeDraft(input);return Object.keys(LIMITS).some(key=>!!d[key]);}
  function entryDraft(input,options={}){
    const d=normalizeDraft(input);if(hasContent(d))return d;
    if(options.mode==="quest"||options.mode==="world")d.mode=options.mode;
    const kind=normalizeKind(options.kind,null);if(kind)d.kind=kind;return d;
  }
  function mapURL(value){
    const raw=clean(value,2048);if(!raw)return "";let url;try{url=new URL(raw);}catch(_){throw new Error("Invalid public map URL");}
    const host=url.hostname.toLowerCase();
    if(url.protocol!=="https:"||url.username||url.password||url.port||!host.includes(".")||/^\d+(?:\.\d+){3}$/.test(host)||host.includes(":")||/(?:^|\.)(?:localhost|local|internal|test)$/.test(host))throw new Error("Invalid public map URL");
    for(const key of url.searchParams.keys())if(/(?:token|password|passwd|secret|credential|session|signature|api[_-]?key|access[_-]?key|^key$|^jwt$|^auth$)/i.test(key))throw new Error("Private map URL");
    return url.href;
  }
  function readiness(input,photoCount){
    const d=normalizeDraft(input),needsPhotos=d.mode==="world",n=Number.isSafeInteger(photoCount)&&photoCount>0?photoCount:0;
    let map=true;try{mapURL(d.mapUrl);}catch(_){map=false;}
    return {title:!!d.title,location:!!d.location,realPlace:isRealKind(d.kind),map,story:!!d.memory,places:d.mode==="quest"||!!d.places,goal:d.mode!=="quest"||!!d.goal,photos:!needsPhotos||n>=20,count:n,required:needsPhotos?20:0};
  }
  function buildBrief(input,photos,lang){
    const d=normalizeDraft(input),en=lang==="en",p=(ko,english)=>en?english:ko;
    if(!isRealKind(d.kind)||!d.location)throw new Error("Choose and locate a real place before preparing a request");
    const map=mapURL(d.mapUrl),rows=Array.isArray(photos)?photos.slice(0,60):[];
    const title=d.mode==="quest"?p("실제 장소 이야기 제안","Story for a real place"):p("실제 장소의 가상 세계 제작 요청","Virtual world request for a real place");
    const parts=["# "+title+": "+d.title,"","### 세계 및 장소 / World and place",d.title,"","### 종류 / Kind",phrase(KINDS[d.kind],lang),"","### 실제 지역과 위치 / Real location",d.location,"","### 공개 지도 / Public map",map||p("아직 첨부하지 않았습니다.","Not yet provided."),"","### 장소에서 할 활동 / Activities in the place",phrase(STYLES[d.style],lang),"","### 건물, 길과 구현 범위 / Buildings, roads and scope",d.places||p("기존 장소의 이야기 제안입니다.","This proposal adds a story to an existing place."),"","### 장소의 특징과 이야기 / Place details and story",d.memory];
    if(d.mode==="quest")parts.push("","### 등장인물 / Character",d.character||p("가상의 안내자","A fictional guide"),"","### 실제 장소에서 할 일 / Activity at this place",d.goal,"","### 경험과 기억 / Experience and memory",d.reward||p("이곳을 더 잘 알게 되는 발견","A discovery that helps you know this place"));
    if(d.wish)parts.push("","### 구현할 때 부탁 / Implementation request",d.wish);
    const photoNote=rows.length||d.mode==="world"?p("직접 찍었거나 이용 권한이 있는 원본 사진을 GitHub 제출 화면에 첨부해 주세요. 자동 업로드하지 않습니다. 생성 이미지는 실제 장소의 근거로 사용하지 않습니다.","Attach original photographs you took or may use on GitHub. They are not uploaded automatically. Generated images are not evidence of a real place."):p("기존 실제 장소에 이야기를 보태는 요청은 사진 없이 제안할 수 있습니다. 별도 자료를 사용했다면 출처와 이용 조건을 남겨 주세요.","A story for an existing real place may be proposed without photographs. Record sources and usage terms for any additional material.");
    parts.push("","### 실제 사진 자료 / Real photo references",p("이 기기에서 확인한 사진 ","Photos checked on this device: ")+rows.length,photoNote);
    rows.forEach((r,i)=>parts.push((i+1)+". "+clean(r&&r.caption,160)));
    parts.push("","### 공개 기여자 이름 (선택) / Credit name (optional)",d.credit||"_No response_","","### 장소 저장소와 허브 연결 / Place repository and hub connection",p("같은 장소의 저장소가 있으면 이어서 개선하고, 새로운 장소라면 별도 저장소에서 실제 지형과 건물, 도로를 가상 공간에 구현해 주세요. 검토한 지도와 사진의 출처를 남기고 독립 배포를 확인한 뒤 허브에 연결합니다. 미확인 위치나 모습을 지어내거나 미완성 장소를 공개된 가상 세계로 표시하지 않습니다.","Continue the existing repository for this place, or create a separate place repository for recreating real terrain, buildings and roads as a virtual world. Record reviewed map and photo sources, verify its own deployment, then connect it to the hub. Do not invent unverified locations or portray unfinished places as published virtual worlds."),"","### 구현과 기여 기록 / Implementation and contribution record",p("실제 인물은 동의를 확인하고 필요한 경우 가상의 안내자로 바꿉니다. 한영 UI, 모바일과 키보드 조작, 저장 복구와 기존 게임 호환성을 확인하고 원본 제안, PR, 실제 반영 커밋과 게임의 변화를 연결해 주세요.","Check consent for real people and use fictional guides where appropriate. Verify Korean and English UI, touch and keyboard controls, save recovery and compatibility. Connect the original proposal, PR, implementation commit and actual game change."));
    return parts.join("\n");
  }
  function issueURL(input,brief){
    const d=normalizeDraft(input);if(!isRealKind(d.kind)||!d.location)throw new Error("A real location is required");
    const url=new URL("https://github.com/yj-yu/univ-rpg/issues/new");
    url.searchParams.set("template",d.mode==="quest"?"quest-request.yml":"world-request.yml");url.searchParams.set("title",(d.mode==="quest"?"[Quest request] ":"[World request] ")+d.title);url.searchParams.set("world_name",d.title);if(d.credit)url.searchParams.set("credit_name",d.credit);url.searchParams.set("suggestion",brief);
    const complete=url.href.length<=7800;if(!complete)url.searchParams.delete("suggestion");return {url:url.href,complete};
  }
  return Object.freeze({VERSION,KINDS,STYLES,LIMITS,normalizeKind,isRealKind,normalizeDraft,hasContent,entryDraft,mapURL,readiness,buildBrief,issueURL});
});
