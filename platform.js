/* Shared discovery and local trip lists. No submitted code is loaded here. */
(function () {
  "use strict";
  const $ = id => document.getElementById(id);
  const esc = value => String(value == null ? "" : value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const text = {
    "fictionalArt": ["콘셉트 일러스트","Concept illustration"],
    "fictionalArtUnavailable": ["콘셉트 일러스트를 불러오지 못함","Concept illustration unavailable"],
    "enterWorld": ["들어가기","Enter world"],
    "entryPending": ["접속 준비 중","Entry unavailable"],
    "historicalDeploy": ["이전 배포 확인","Past deploy verified"],
    "historicalDeployDetail": ["확인한 배포 기록 (현재 접속 및 최신 배포는 미확인)","Verified deployment record (current access and latest deployment unverified)"],
    "deployPendingShort": ["배포 진행 중","Deploy pending"],
    "deployFailedShort": ["최근 배포 문제","Recent deploy issue"],
    "fictionalCategory": ["가상 병영","Fictional camp"],
    "historicalCategory": ["시대극 / 종로 1938","Period fiction / Jongno 1938"],
  "skip": [
    "세계 목록으로 바로 이동",
    "Skip to the worlds"
  ],
  "navExplore": [
    "둘러보기",
    "Explore"
  ],
  "navCreate": [
    "함께 만들기",
    "Create"
  ],
  "navDevelopers": [
    "개발자",
    "Developers"
  ],
  "navCommunity": [
    "커뮤니티",
    "Community"
  ],
  "heroChoose": [
    "실제 캠퍼스에서 시작된 세계",
    "Built from a real campus"
  ],
  "heroWorlds": [
    "실제 캠퍼스를 바탕으로 만든 가상 공간",
    "A virtual place built from a real campus"
  ],
  "madeTogether": [
    "실제 세상을 함께 만드는 오픈소스 플랫폼",
    "AN OPEN-SOURCE WORLD, ROOTED IN REAL PLACES"
  ],
  "heroCampusAlt": [
    "관악 RPG의 실제 게임 속 캠퍼스 전경",
    "A captured view of the campus in Gwanak RPG"
  ],
  "campusCollection": [
    "캠퍼스 컬렉션",
    "The campus collection"
  ],
  "campusStart": [
    "서울대학교 관악캠퍼스",
    "Seoul National University, Gwanak"
  ],
  "nextWorld": [
    "새로운 동네, 청주 용암동",
    "A new neighborhood: Yongam-dong"
  ],
  "createMine": [
    "내 장소 만들기",
    "Build my place"
  ],
  "worldsTitle": [
    "어디부터 걸어볼까요?",
    "Where shall we explore?"
  ],
  "worldsIntro": [
    "실제 장소를 바탕으로 만든 가상 공간을 둘러보세요. 캠퍼스는 첫 번째 컬렉션입니다.",
    "Explore virtual places based on the real world. Campuses are our first collection."
  ],
  "connectGame": [
    "내 세계 연결하기",
    "Connect your world"
  ],
  "moreCategories": [
    "다른 장소",
    "More places"
  ],
  "searchLabel": [
    "세계 검색",
    "Search worlds"
  ],
  "searchPlaceholder": [
    "학교, 지역, 장소 이름 찾기",
    "Find a campus, region or place"
  ],
  "myTrips": [
    "나의 여행 목록",
    "My saved places"
  ],
  "sortLabel": [
    "세계 정렬",
    "Sort worlds"
  ],
  "sortIssues": [
    "열린 이슈 및 PR 순",
    "Open issues and PRs"
  ],
  "sortName": [
    "이름순",
    "Name"
  ],
  "sortRecent": [
    "최근 업데이트순",
    "Recently updated"
  ],
  "loading": [
    "세계 목록을 불러오고 있어요.",
    "Loading the worlds…"
  ],
  "resetFilters": [
    "초기화",
    "Reset"
  ],
  "showMore": [
    "세계 더 보기",
    "More worlds"
  ],
  "retry": [
    "다시 불러오기",
    "Try again"
  ],
  "directoryNote": [
    "제작 중인 장소와 배포 상태를 함께 표시합니다. 여행 목록은 이 브라우저에 저장돼요.",
    "Build and deployment states are shown for each place. Saved places stay in this browser."
  ],
  "createTitle": [
    "잘 아는 곳이 있나요?\n그곳부터 함께 만들어요.",
    "Know a place by heart?\nLet’s build it together."
  ],
  "createIntro": [
    "우리 동네의 위치, 자주 걷던 길, 건물의 모습을 알려 주세요. 사진을 모으고 이야기를 보태는 일부터 공간 모델과 코드까지, 누구나 자신이 아는 만큼 기여할 수 있어요.",
    "Share your neighborhood’s location, streets and buildings. From photos and local stories to spatial models and code, contribute what you know."
  ],
  "firstWorld": [
    "내 장소로 시작하기",
    "Start with my place"
  ],
  "tryExample": [
    "가상 세계 만드는 과정 보기",
    "How a virtual world is made"
  ],
  "pathPlace": [
    "사진과 위치로 장소 만들기",
    "Build from photos and location"
  ],
  "pathPlaceDesc": [
    "공유 가능한 사진과 지도, 건물 이름을 모아 실제 모습을 함께 재현해요.",
    "Bring shareable photos, maps and building names to help recreate a real place."
  ],
  "pathStory": [
    "그곳의 이야기 남기기",
    "Share a place’s story"
  ],
  "pathStoryDesc": [
    "오래된 가게, 동네의 역사, 기억나는 길. 실제 장소에 담긴 이야기를 더해요.",
    "An old shop, a local history, a familiar path. Add the stories that belong to the place."
  ],
  "pathCode": [
    "내 가상 공간과 코드 연결하기",
    "Connect your virtual place and code"
  ],
  "pathCodeDesc": [
    "장소마다 독립된 저장소에서 만들고, 배포한 가상 공간을 에타버스에 연결해요.",
    "Build each place in its own repository, then connect the deployed virtual space to ETAVERSE."
  ],
  "pathEditor": [
    "플레이하다가, 말로 고치기",
    "Play a world. Suggest a change."
  ],
  "pathEditorDesc": [
    "게임 에디터에서 실제 모습과 다른 부분을 찍고, 어떻게 고칠지 말로 남겨요.",
    "In a supported game editor, capture a detail and describe how to bring it closer to the real place."
  ],
  "commonTitle": [
    "각자의 저장소에서, 하나의 세계로.",
    "Separate repositories. A connected world."
  ],
  "commonDesc": [
    "각 장소는 자기 저장소에서 발전합니다. 사진과 위치 수정, 건물 모델과 코드의 변화는 Git에 남고, 검토한 가상 공간은 하나의 목록에서 만납니다.",
    "Each place grows in its own repository. Git records photo references, location fixes, building models and code. Reviewed virtual spaces meet in one directory."
  ],
  "developerGuide": [
    "개발 가이드",
    "Developer guide"
  ],
  "collectionEyebrow": [
    "첫 번째 컬렉션",
    "OUR FIRST COLLECTION"
  ],
  "collectionTitle": [
    "캠퍼스를 더 깊이 둘러보고 싶다면",
    "Explore the campus collection"
  ],
  "collectionDesc": [
    "지도와 방문 도장, 학교별 개발 현황을 펼쳐 보세요.",
    "Open the atlas, visit stamps and development records."
  ],
  "atlasTitle": [
    "캠퍼스에서 시작된 세계",
    "The worlds that started on campus"
  ],
  "atlasDesc": [
    "익숙한 학교를 다시 걷거나 가 보지 못한 캠퍼스로 떠나 보세요. 기존 게임과 여권은 이 컬렉션에서 그대로 이어집니다.",
    "Walk familiar paths or visit a campus you have never seen. The existing games and your campus passport continue here."
  ],
  "footerNav": [
    "더 둘러보기",
    "More to explore"
  ],
  "tutorial": [
    "AI와 함께 고치기",
    "Improve a game with AI"
  ],
  "communityTitle": [
    "함께 만들어 가는 기록",
    "The work we share"
  ],
  "communityDesc": [
    "플레이어 사진과 기여 기록을 확인하세요.",
    "Player photographs and contributions, all in one place."
  ],
  "all": [
    "전체",
    "All worlds"
  ],
  "categoriesLabel": [
    "세계 카테고리",
    "World categories"
  ],
  "listLabel": [
    "세계 목록",
    "World directory"
  ],
  "result": [
    "{n}개의 세계",
    "{n} worlds"
  ],
  "resultOne": [
    "1개의 세계",
    "1 world"
  ],
  "savedResultOne": [
    "여행 목록의 1개 세계",
    "1 saved world"
  ],
  "savedResult": [
    "여행 목록의 {n}개 세계",
    "{n} saved worlds"
  ],
  "shown": [
    "{n}개 중 {s}개 표시",
    "Showing {s} of {n}"
  ],
  "loadingFailed": [
    "목록을 불러오지 못했어요. 다시 시도하거나 제작실에서 시작해 보세요.",
    "We could not load the directory. Try again, or begin in the studio."
  ],
  "partial": [
    "일부 목록이나 배포 기록을 불러오지 못했어요. 확인한 항목만 표시합니다.",
    "Some worlds or deployment records could not be loaded. Only available records are shown."
  ],
  "partialCached": [
    "일부 목록을 다시 불러오지 못해 이전에 확인한 항목도 표시합니다. 배포 상태가 달라졌을 수 있어요.",
    "Some directory records could not be refreshed. Previously loaded entries are also shown; deployment states may have changed."
  ],
  "retryFailed": [
    "다시 불러오지 못했어요. 이전에 불러온 목록을 표시합니다. 배포 상태가 달라졌을 수 있어요.",
    "Refresh failed. Showing the previously loaded directory; deployment states may have changed."
  ],
  "invalid": [
    "추가 세계 목록을 확인하지 못해 캠퍼스 목록만 표시합니다.",
    "The additional world directory could not be validated. The campus collection is still available."
  ],
  "emptySavedTitle": [
    "다음에 가고 싶은 곳을 모아두세요.",
    "Keep a few places for another day."
  ],
  "emptySavedDesc": [
    "세계 카드의 책갈피를 누르면 여기에 모입니다. 저장한 목록은 이 브라우저에서만 보여요.",
    "Use the bookmark on a world card to collect it here. This list stays in this browser."
  ],
  "emptySearchTitle": [
    "아직 그 장소를 찾지 못했어요.",
    "We could not find that place yet."
  ],
  "emptySearchDesc": [
    "다른 이름으로 찾아보거나, 실제 장소의 위치와 사진을 제안해 주세요.",
    "Try another name, or propose a real place with its location and photos."
  ],
  "emptyKindTitle": [
    "이곳에 첫 장소를 함께 만들까요?",
    "Shall we build the first place here?"
  ],
  "emptyKindDesc": [
    "아직 연결된 장소가 없는 카테고리예요. 실제 동네의 위치와 사진을 모아 가상 공간 제작을 제안할 수 있어요.",
    "No places are connected in this category yet. Propose a real place with its location and photos."
  ],
  "browseAll": [
    "모든 세계 보기",
    "Explore all worlds"
  ],
  "propose": [
    "장소 제안하기",
    "Propose a place"
  ],
  "play": [
    "들어가기",
    "Enter world"
  ],
  "preview": [
    "미리 둘러보기",
    "Take an early look"
  ],
  "playDemo": [
    "제작 화면 보기",
    "View early build"
  ],
  "published": [
    "배포 기록 확인",
    "Deploy recorded"
  ],
  "prototype": [
    "제작 중",
    "Early build"
  ],
  "development": [
    "개발 미리보기",
    "In development"
  ],
  "proposed": [
    "제안 검토 중",
    "Proposal"
  ],
  "archived": [
    "보관된 세계",
    "Archived"
  ],
  "source": [
    "소스 보기",
    "View source"
  ],
  "details": [
    "제작과 출처",
    "About this world"
  ],
  "pin": [
    "기준 버전",
    "Source revision"
  ],
  "unPinned": [
    "고정 소스 버전 미기록",
    "No pinned source revision recorded"
  ],
  "license": ["이용 조건", "Reuse terms"],
  "unknownLicense": [
    "재사용 조건은 원본 저장소에서 확인하세요.",
    "Check reuse terms in the source repository."
  ],
  "deploySuccess": [
    "최근 수집한 배포 성공 기록",
    "Collected successful deployment"
  ],
  "deployPending": [
    "배포 진행 중",
    "Deployment in progress"
  ],
  "deployFailed": [
    "최근 배포에 문제 있음",
    "Recent deployment has a problem"
  ],
  "deployUnknown": [
    "배포 상태 미확인",
    "Deployment not verified"
  ],
  "recorded": [
    "기록 시점",
    "Recorded"
  ],
  "screenshot": [
    "실제 플레이 화면",
    "Gameplay capture"
  ],
  "renderCapture": [
    "게임 렌더 화면",
    "Rendered game view"
  ],
  "save": [
    "여행 목록에 담기",
    "Save for later"
  ],
  "remove": [
    "여행 목록에서 빼기",
    "Remove from saved places"
  ],
  "saveFailed": [
    "브라우저 저장 공간을 사용할 수 없어요. 이번 화면에서는 목록을 유지합니다.",
    "Browser storage is unavailable. Your list remains available on this page."
  ],
  "noCode": [
    "사진과 위치로 시작하기",
    "Start with photos and location"
  ],
  "capturePending": [
    "화면 준비 중",
    "Capture pending"
  ],
  "captureUnavailable": [
    "화면을 불러오지 못함",
    "Capture unavailable"
  ],
  "exploration": [
    "탐험",
    "Exploration"
  ],
  "story": [
    "이야기",
    "Story"
  ],
  "tycoon": [
    "생활과 경영",
    "Life and management"
  ],
  "mystery": [
    "추리",
    "Mystery"
  ],
  "cooperative": [
    "협동",
    "Cooperative"
  ],
  "minigames": [
    "미니게임",
    "Minigames"
  ],
  "roleplay": [
    "역할 놀이",
    "Roleplay"
  ],
  "other": [
    "새로운 놀이",
    "Other play"
  ]
};
  const language = () => document.documentElement.lang === "en" ? "en" : "ko";
  const t = key => (text[key] || [key,key])[language() === "en" ? 1 : 0];
  const local = value => value && (value[language()] || value.ko || value.en) || "";
  const fmt = (key, values) => Object.entries(values).reduce((s,[k,v]) => s.replace("{"+k+"}",v),t(key));
  const primaryCategories = ["campus","village","city","nature","fictional"];
  const validSorts = ["issues","name","recent"];
  const emptyRegistry = {schemaVersion:"1.0.0",worlds:[]};
  // Curated fictional worlds share the directory UI, not the real-place registry.
  // Entry links are retained for previews; the card exposes deployment evidence separately.
  const specialEntries=[
    {id:"wild-rpg",repo:"wild-rpg",category:"village",kind:"village",special:true,art:"art/wild.svg",categoryLabel:"historicalCategory",title:{ko:"WILD RPG: 종로 1938",en:"WILD RPG: Jongno 1938"},short:{ko:"야인시대풍 종로",en:"Tram-era Jongno"},summary:{ko:"전차 시대 종로를 모티브로 만든 3D 시대극 세계. 거리를 걷고 인력거를 타며 이야기를 만나 보세요. 실제 1938년 지형을 검증한 지도는 아닙니다.",en:"Explore a fictional 3D period world inspired by tram-era Jongno, with street exploration and rickshaw gameplay. Its layout is illustrative, not a surveyed 1938 map."},gameModes:[],screenshots:[],stage:"preview",canPlay:true,entryUrl:"https://yj-yu.github.io/wild-rpg/",sourceUrl:"https://github.com/yj-yu/wild-rpg",revision:"42c9c7b5626df6d208ea6b5b06e8bd11248a85f4",qaNote:{"ko":"PC와 모바일의 캐릭터 복구 화면을 확인했습니다. 모바일에서는 인력거 하차 알림이 시야를 가릴 수 있습니다. 실제 기기 성능과 현재 접속은 미확인입니다.","en":"Character recovery was visible in desktop and mobile QA captures. Rickshaw exit notices may obstruct the mobile view. Live access and device performance remain unverified."},source:{},deployment:{state:"success",evidenceUrl:"https://github.com/yj-yu/wild-rpg/actions/runs/48742782346",checkedAt:"2026-12-11T08:19:22Z"}},
    {id:"army-rpg",repo:"army-rpg",category:"village",kind:"village",special:true,art:"art/army.svg",categoryLabel:"fictionalCategory",title:{ko:"ARMY RPG: 군대 RPG",en:"ARMY RPG: Military-life RPG"},short:{ko:"가상 군대 병영 생활 코미디",en:"Fictional camp military comedy"},summary:{ko:"가상의 산골 병영과 호수, 마을을 배경으로 군대 생활문화와 코미디를 만나는 세계.",en:"A fictional mountain camp, lake and village inspired by military-life comedy."},gameModes:[],screenshots:[],stage:"preview",canPlay:true,entryUrl:"https://yj-yu.github.io/army-rpg/",sourceUrl:"https://github.com/yj-yu/army-rpg",revision:"87566200c332e0f8171914a4f9aa642d95f4e7ef",qaReviewUrl:"https://github.com/yj-yu/univ-rpg/blob/d272156c4fa403f5be27c19d6294e0d143cb5120/docs/WORK-QUEUE.md#L646",qaNote:{"ko":"PC 키보드 이동과 실내 출입, 모바일 터치 이동 및 양쪽 메뉴의 자동 브라우저 검사를 통과했습니다. #73 검사 스크립트 오류 수정 후 #74에서 PC·모바일 캐릭터 오류 복구와 운동복 저장을 확인했습니다. 공용 QA 기록에서 PC·모바일 복구 및 의상 정지 화면 6장을 검토했습니다. 연속 동작, 실제 기기 성능과 현재 접속은 미확인입니다.","en":"Automated browser checks passed for desktop movement and interiors, mobile touch movement, and menus on both. After the run #73 script fix, run #74 passed desktop and mobile avatar recovery and PT outfit persistence. The shared QA record documents review of six desktop/mobile recovery and wardrobe stills. Continuous motion, device performance and live access remain unverified."},source:{},deployment:{state:"success",evidenceUrl:"https://github.com/yj-yu/army-rpg/actions/runs/48779106517",checkedAt:"2026-12-11T12:08:32Z"}}
  ];
  const allEntries=()=>[...(catalog?.entries||[]),...specialEntries];
  const storage = {get(key){try{return localStorage.getItem(key);}catch(_){return null;}},set(key,value){try{localStorage.setItem(key,value);return true;}catch(_){return false;}}};
  const failedCaptures = new Set();
  const savedKey="etaverse.saved-worlds.v1";
  function readSaved(){try{const value=JSON.parse(storage.get(savedKey)||"[]");return new Set(Array.isArray(value)?value.filter(id=>typeof id==="string"&&/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id)&&id.length<=64).slice(0,1000):[]);}catch(_){return new Set();}}
  let saved=readSaved();
  let cachedGames=null, cachedWorlds=null;
  let catalog=null, statusDocument=null, category="all", query="", sort="issues", savedOnly=false, limit=6, request=0, noteKey="", saveFailed=false, composition=false;
  function readState(){const p=new URLSearchParams(location.search);category=p.get("category")==="fictional"?"fictional":EtaverseCatalog.normalizeKind(p.get("category"))||"all";query=(p.get("q")||"").slice(0,120);const raw=p.get("sort")||storage.get("etaverse.directory.sort.v1");sort=validSorts.includes(raw)?raw:"issues";savedOnly=p.get("saved")==="1";limit=6;}
  function localizedURL(href){const url=new URL(href,location.href);url.searchParams.set("lang",language());return url.href;}
  function syncURL(directory){const url=new URL(location.href);for(const [key,value] of Object.entries({category:category==="all"?"":category,q:query,sort:sort,saved:savedOnly?"1":""})){if(value)url.searchParams.set(key,value);else url.searchParams.delete(key);}url.searchParams.set("lang",language());if(directory)url.hash="worlds";history.replaceState(history.state,"",url.href);}
  function categoryLinkURL(kind){const url=new URL(location.href);url.searchParams.set("category",kind);url.searchParams.delete("q");url.searchParams.delete("saved");url.searchParams.set("sort",sort);url.searchParams.set("lang",language());url.hash="worlds";return url.href;}
  function updateLink(a){if(a.dataset.categoryLink){a.href=categoryLinkURL(a.dataset.categoryLink);return;}const raw=a.getAttribute("href");if(a.dataset.platformLanguageLink==="true"||/^(?:\.\/|(?:studio|register|hall|certificate|manifesto|developers|tutorial|gallery)\.html|https:\/\/yj-yu\.github\.io\/kaist-rpg\/\?editor=1)/.test(raw||"")){a.dataset.platformLanguageLink="true";a.href=localizedURL(raw);}}
  function updateLinks(){document.querySelectorAll('a[href]').forEach(updateLink);}
  document.addEventListener("etaverse:feature-link",event=>{if(event.target.id==="featureLink")updateLink(event.target);});
  function labels(){$("langBtn").setAttribute("aria-label",language()==="en"?"Switch to Korean":"영어로 전환");document.querySelectorAll("[data-p]").forEach(el=>el.textContent=t(el.dataset.p));document.querySelectorAll("[data-p-aria]").forEach(el=>el.setAttribute("aria-label",t(el.dataset.pAria)));document.querySelectorAll("[data-p-alt]").forEach(el=>el.alt=t(el.dataset.pAlt));$("worldSearch").placeholder=t("searchPlaceholder");$("worldCategories").setAttribute("aria-label",t("categoriesLabel"));$("worldExtraCategory").setAttribute("aria-label",t("moreCategories"));$("worldGrid").setAttribute("aria-label",t("listLabel"));updateLinks();}
  function categoryName(id){return local(catalog?.categories.find(c=>c.id===id)?.title)||id;}
  function categories(){if(!catalog)return;const extra=k=>specialEntries.filter(e=>k==="all"||e.category===k||k==="fictional").length;const controls=[{id:"all",title:{ko:t("all"),en:t("all")},count:allEntries().length},...catalog.categories.filter(c=>primaryCategories.includes(c.id)).map(c=>({...c,count:c.count+extra(c.id)})),{id:"fictional",title:{ko:"가상세계",en:"Fictional worlds"},count:extra("fictional")}];const categoryGroup=$("worldCategories"),focusedCategory=categoryGroup.contains(document.activeElement)?document.activeElement.dataset.category:null;categoryGroup.innerHTML=controls.map(c=>'<button class="world-category" type="button" data-category="'+c.id+'" aria-pressed="'+(category===c.id)+'" aria-controls="worldGrid"><span>'+esc(local(c.title))+'</span><b>'+c.count+'</b></button>').join("");if(focusedCategory)Array.from(categoryGroup.querySelectorAll("[data-category]")).find(button=>button.dataset.category===focusedCategory)?.focus({preventScroll:true});$("worldExtraCategory").innerHTML='<option value="">'+esc(t("moreCategories"))+'</option>'+catalog.categories.filter(c=>!primaryCategories.includes(c.id)).map(c=>'<option value="'+c.id+'">'+esc(local(c.title))+' ('+c.count+')</option>').join("");$("worldExtraCategory").value=primaryCategories.includes(category)||category==="all"?"":category;$("worldExtraCategory").classList.toggle("is-active",!!$("worldExtraCategory").value);}
  function metric(entry,key){const row=statusDocument?.repos?.[entry.repo];if(key==="issues")return Number.isFinite(row?.issues)?row.issues:-1;if(key==="recent"){const date=Date.parse(row?.pushed||entry.deployment.checkedAt||"");return Number.isFinite(date)?date:0;}return entry.stage==="prototype"?1:0;}
  function matches(entry){
    if(category!=="all"&&entry.category!==category&&!(entry.special&&category==="fictional"))return false;
    if(savedOnly&&!saved.has(entry.id))return false;
    if(!query.trim())return true;
    const words=query.trim().toLowerCase().normalize("NFKC").split(/\s+/);
    const categoryTerms=catalog.categories.find(c=>c.id===entry.category)?.title||{};
    const modeTerms=entry.gameModes.flatMap(mode=>[mode,...(text[mode]||[])]);
    const hay=[...Object.values(entry.title),...Object.values(entry.short||{}),...Object.values(entry.summary),...Object.values(entry.location||{}),entry.id,entry.repo,entry.category,...Object.values(categoryTerms),...modeTerms].join(" ").toLowerCase().normalize("NFKC");
    return words.every(word=>hay.includes(word));
  }
  function entries(){return allEntries().filter(matches).slice().sort((a,b)=>{const cmp=sort==="name"?0:metric(b,sort)-metric(a,sort);return cmp||local(a.title).localeCompare(local(b.title),language());});}
  function illustration(){return '<svg viewBox="0 0 170 115" fill="none" aria-hidden="true"><path d="m25 34 38-13 44 14 38-13v60l-38 13-44-14-38 13V34Z" stroke="#7d9c89" stroke-width="2"/><path d="M63 22v60m44-47v60" stroke="#9cb09c" stroke-width="1.5"/><path d="M99 49c0 11-14 27-14 27S71 60 71 49a14 14 0 1 1 28 0Z" fill="#315e50"/><circle cx="85" cy="49" r="4" fill="#e5ebdd"/></svg>';}
  const bookmarkIcon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M6 4h12v17l-6-4-6 4z"/></svg>';
  function card(entry){if(entry.special)return specialCard(entry);const shot=entry.screenshots[0],hasCapture=!!shot&&!failedCaptures.has(shot.src),name=local(entry.title),pinned=!!entry.revision,source=entry.sourceUrl,shotLabel=shot&&shot.kind==="render"?"renderCapture":"screenshot",playURL=entry.entryUrl?localizedURL(entry.entryUrl):null;const stage=entry.stage==="published"?"published":entry.stage==="prototype"?"prototype":entry.stage==="archived"?"archived":entry.stage==="proposed"?"proposed":"development";const stageLabel=entry.legacyCampus&&stage==="development"?({pending:"deployPendingShort",failed:"deployFailedShort",unverified:"deployUnknown"}[entry.deployment.state]||stage):stage;let info=pinned?'<p>'+esc(t("pin"))+': <span class="world-source-revision">'+esc(entry.revision.slice(0,12))+'</span></p>':'<p>'+esc(t("unPinned"))+'</p>';info+=entry.source.license?'<p><a href="'+esc(entry.source.license.termsUrl)+'" target="_blank" rel="noopener">'+esc(t("license"))+': '+esc(entry.source.license.identifier)+'</a></p>':'<p>'+esc(t("unknownLicense"))+'</p>';const deployLabel={success:"deploySuccess",pending:"deployPending",failed:"deployFailed",unverified:"deployUnknown"}[entry.deployment.state]||"deployUnknown";info+='<p>'+(entry.deployment.evidenceUrl?'<a href="'+esc(entry.deployment.evidenceUrl)+'" target="_blank" rel="noopener">'+esc(t(deployLabel))+'</a>':esc(t(deployLabel)))+'</p>';if(entry.deployment.checkedAt)info+='<p>'+esc(t("recorded"))+': '+esc(new Date(entry.deployment.checkedAt).toLocaleDateString(language()==="en"?"en-US":"ko-KR",{timeZone:"Asia/Seoul",year:"numeric",month:"short",day:"numeric"}))+'</p>';if(stageLabel!==stage)info='<p>'+esc(t(stage))+'</p>'+info;if(shot)info+='<p><a href="'+esc(shot.source)+'" target="_blank" rel="noopener">'+esc(t(shotLabel))+'</a></p>';
    return '<article class="world-card" data-world-id="'+esc(entry.id)+'"><div class="world-cover'+(hasCapture?'':' world-cover--abstract')+'" data-kind="'+esc(entry.kind)+'">'+(hasCapture?'<img src="'+esc(shot.src)+'" width="1280" height="720" loading="lazy" decoding="async" alt="'+esc(language()==="en"?shot.en:shot.ko)+'">':illustration(entry))+'<span class="world-cover-label">'+esc(t(hasCapture?shotLabel:shot?"captureUnavailable":"capturePending"))+'</span><button type="button" class="world-bookmark" data-world-save="'+esc(entry.id)+'" aria-pressed="'+saved.has(entry.id)+'" aria-label="'+esc((saved.has(entry.id)?t("remove"):t("save"))+': '+name)+'">'+bookmarkIcon+'</button></div><div class="world-card-body"><div class="world-card-topline"><span>'+esc(categoryName(entry.kind))+'</span><span class="world-stage '+stage+'">'+esc(t(stageLabel))+'</span></div><h3 tabindex="-1">'+esc(name)+'</h3><p class="world-card-description">'+esc(local(entry.summary))+'</p><div class="world-card-modes">'+entry.gameModes.filter(mode=>entry.gameModes.length>1||mode!=="exploration").slice(0,3).map(mode=>'<span>'+esc(t(mode))+'</span>').join("")+'</div><div class="world-card-actions">'+(entry.canPlay&&playURL?'<a class="btn primary" href="'+esc(playURL)+'"'+(entry.legacyCampus&&window.UnivHub?.games?.some(game=>game.id===entry.id)?' data-play="'+esc(entry.id)+'"':'')+'>'+esc(t(stage==="prototype"?"playDemo":stage==="published"?"play":"preview"))+'</a>':'<a class="btn" href="'+esc(localizedURL("studio.html"))+'">'+esc(t("propose"))+'</a>')+(source?'<a href="'+esc(source)+'" target="_blank" rel="noopener">'+esc(t("source"))+'</a>':'')+'</div><details class="world-card-source"><summary>'+esc(t("details"))+'</summary>'+info+'</details></div></article>';}
  function specialCard(entry){const name=local(entry.title),play=entry.entryUrl,source=entry.sourceUrl,artUnavailable=failedCaptures.has(entry.art),art=artUnavailable?illustration(): '<img src="'+esc(entry.art)+'" width="800" height="480" loading="lazy" decoding="async" alt="">';return '<article class="world-card" data-world-id="'+esc(entry.id)+'"><div class="world-cover'+(artUnavailable?' world-cover--abstract':'')+'" data-kind="village">'+art+'<span class="world-cover-label">'+esc(t(artUnavailable?"fictionalArtUnavailable":"fictionalArt"))+'</span><button type="button" class="world-bookmark" data-world-save="'+esc(entry.id)+'" aria-pressed="'+saved.has(entry.id)+'" aria-label="'+esc((saved.has(entry.id)?t("remove"):t("save"))+': '+name)+'">'+bookmarkIcon+'</button></div><div class="world-card-body"><div class="world-card-topline"><span>'+esc(t(entry.categoryLabel))+'</span><span class="world-stage'+(entry.deployment.state==="success"?' published':'')+'">'+esc(t(entry.deployment.state==="success"?"historicalDeploy":entry.deployment.state==="failed"?"deployFailed":entry.deployment.state==="pending"?"deployPending":"deployUnknown"))+'</span></div><h3 tabindex="-1">'+esc(name)+'</h3><p class="world-card-description">'+esc(local(entry.summary))+'</p><div class="world-card-actions">'+(play?'<a class="btn primary" href="'+esc(localizedURL(entry.entryUrl))+'">'+esc(t("enterWorld"))+'</a>':'<span class="world-entry-pending">'+esc(t("entryPending"))+'</span>')+'<a href="'+esc(source)+'" target="_blank" rel="noopener">'+esc(t("source"))+'</a></div><details class="world-card-source"><summary>'+esc(t("details"))+'</summary><p><a href="'+esc(entry.deployment.evidenceUrl)+'" target="_blank" rel="noopener">'+esc(t(entry.deployment.state==="success"?"historicalDeployDetail":entry.deployment.state==="failed"?"deployFailed":entry.deployment.state==="pending"?"deployPending":"deployUnknown"))+'</a></p>'+(entry.deployment.checkedAt?'<p>'+esc(t("recorded"))+': '+esc(new Date(entry.deployment.checkedAt).toLocaleDateString(language()==="en"?"en-US":"ko-KR",{timeZone:"Asia/Seoul",year:"numeric",month:"short",day:"numeric"}))+'</p>':'')+(entry.revision?'<p>'+esc(t("pin"))+': <span class="world-source-revision">'+esc(entry.revision.slice(0,12))+'</span></p>':'')+(entry.qaNote?'<p>'+esc(local(entry.qaNote))+'</p>':'')+(entry.qaReviewUrl?'<p><a href="'+esc(entry.qaReviewUrl)+'" target="_blank" rel="noopener">'+esc(language()==="en"?"Capture review record":"캡처 검토 기록")+'</a></p>':'')+(entry.latestQaFailureUrl?'<p><a href="'+esc(entry.latestQaFailureUrl)+'" target="_blank" rel="noopener">'+esc(language()==="en"?"Latest failed QA run":"최신 검사 실패 기록")+'</a></p>':'')+'</details></div></article>';}
  function empty(){const context=savedOnly?"Saved":query.trim()?"Search":"Kind";const href=category==="all"?"studio.html?mode=world":"studio.html?mode=world&kind="+encodeURIComponent(category);return '<div class="world-empty"><h3>'+esc(t("empty"+context+"Title"))+'</h3><p>'+esc(t("empty"+context+"Desc"))+'</p><div class="world-empty-actions"><button class="btn" type="button" data-world-reset>'+esc(t("browseAll"))+'</button>'+(!savedOnly?'<a class="btn primary" href="'+esc(localizedURL(href))+'">'+esc(t("propose"))+'</a>':'')+'</div></div>';}

  function renderNotes(){const notes=[noteKey,saveFailed?"saveFailed":""].filter(Boolean);$("worldLoadNote").hidden=!notes.length;$("worldLoadNote").textContent=notes.map(t).join(" ");}
  function render(focusId){if(!catalog)return;const grid=$("worldGrid"),expanded=new Set(Array.from(grid.querySelectorAll(".world-card-source[open]"),details=>details.closest("[data-world-id]").dataset.worldId));const active=document.activeElement;if(!focusId&&active?.matches("[data-world-save]")&&grid.contains(active))focusId=active.dataset.worldSave;const cardFocus=!focusId&&active?.matches("a[href],summary")&&grid.contains(active)?active.closest("[data-world-id]"):null;const focusTarget=cardFocus?{id:cardFocus.dataset.worldId,tag:active.tagName,href:active.getAttribute("href")}:null;const result=entries();categories();if(!composition&&$("worldSearch").value!==query)$("worldSearch").value=query;$("worldSort").value=sort;$("worldSaved").setAttribute("aria-pressed",String(savedOnly));$("worldSavedCount").textContent=allEntries().filter(e=>saved.has(e.id)).length;grid.hidden=false;grid.innerHTML=result.length?result.slice(0,limit).map(card).join(""):empty();for(const details of grid.querySelectorAll(".world-card-source")){if(expanded.has(details.closest("[data-world-id]").dataset.worldId))details.open=true;}$("worldResult").textContent=fmt(result.length===1?(savedOnly?"savedResultOne":"resultOne"):(savedOnly?"savedResult":"result"),{n:result.length})+(result.length>limit?" / "+fmt("shown",{n:result.length,s:limit}):"");$("worldMore").hidden=result.length<=limit;$("worldReset").hidden=category==="all"&&!query&&!savedOnly;renderNotes();updateLinks();if(focusId){const button=Array.from($("worldGrid").querySelectorAll("[data-world-save]")).find(b=>b.dataset.worldSave===focusId);if(button)button.focus({preventScroll:true});else $("worldSaved").focus({preventScroll:true});}else if(focusTarget){const currentCard=Array.from(grid.querySelectorAll("[data-world-id]")).find(el=>el.dataset.worldId===focusTarget.id);const target=currentCard&&Array.from(currentCard.querySelectorAll("a[href],summary")).find(el=>el.tagName===focusTarget.tag&&el.getAttribute("href")===focusTarget.href);(target||currentCard?.querySelector("h3")||$("worldResult")).focus({preventScroll:true});}}
  function reset(){category="all";query="";savedOnly=false;limit=6;syncURL(true);render();$("worldSearch").focus({preventScroll:true});}
  async function json(url){const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),12000);try{const response=await fetch(url,{cache:"no-cache",signal:controller.signal});if(!response.ok)throw Error("Unavailable file");return await response.json();}finally{clearTimeout(timer);}}
  async function load(retry){const retryHadFocus=document.activeElement===$("worldRetry"),turn=++request;$("worldRetry").disabled=true;$("worldResult").textContent=t("loading");const reuseHub=!retry&&window.EtaverseHubData;const results=reuseHub&&window.EtaverseWorldData?await Promise.allSettled([window.EtaverseHubData,window.EtaverseWorldData]):reuseHub?await Promise.allSettled([window.EtaverseHubData]).then(async([hubRes])=>{if(hubRes.status==="fulfilled"){const w=hubRes.value&&hubRes.value[3];return[hubRes,w?{status:"fulfilled",value:w}:{status:"rejected",reason:new Error("Unavailable file")}];}const[wRes]=await Promise.allSettled([json("worlds.json")]);return[hubRes,wRes];}):await Promise.allSettled([Promise.all([json("games.json"),Promise.resolve(null),json("status.json").catch(()=>null)]),json("worlds.json")]);if(turn!==request)return;noteKey="";const campusOK=results[0].status==="fulfilled",worldOK=results[1].status==="fulfilled";if(!campusOK&&!worldOK){if(catalog){noteKey="retryFailed";render();}else $("worldResult").textContent=t("loadingFailed");$("worldRetry").hidden=false;$("worldRetry").disabled=false;return;}const gamesDoc=campusOK?results[0].value[0]:cachedGames||{owner:"yj-yu",games:[]},worldsDoc=worldOK?results[1].value:cachedWorlds||emptyRegistry;statusDocument=campusOK?results[0].value[2]:null;if(!campusOK||!worldOK||!statusDocument)noteKey=(!campusOK&&cachedGames)||(!worldOK&&cachedWorlds)?"partialCached":"partial";try{catalog=EtaverseCatalog.create(gamesDoc,worldsDoc,statusDocument);if(campusOK)cachedGames=gamesDoc;if(worldOK)cachedWorlds=worldsDoc;}catch(_){try{catalog=EtaverseCatalog.create(gamesDoc,emptyRegistry,statusDocument);if(campusOK)cachedGames=gamesDoc;cachedWorlds=null;noteKey="invalid";}catch(_){catalog=null;$("worldResult").textContent=t("loadingFailed");$("worldRetry").hidden=false;$("worldRetry").disabled=false;return;}}$("worldRetry").hidden=!noteKey;$("worldRetry").disabled=false;labels();render();syncURL(false);if(retryHadFocus&&$("worldRetry").hidden)$("worldResult").focus({preventScroll:true});}
  function showHashTarget(){if(!location.hash||location.hash==="#add")return;let target;try{target=document.getElementById(decodeURIComponent(location.hash.slice(1)));}catch(_){return;}if(!target)return;if(target.tagName==="DETAILS")target.open=true;for(let parent=target.parentElement;parent;parent=parent.parentElement)if(parent.tagName==="DETAILS")parent.open=true;}
  document.addEventListener("click",event=>{const filter=event.target.closest("[data-category]"),shortcut=event.target.closest("[data-category-link]"),save=event.target.closest("[data-world-save]");if(filter||shortcut){if(shortcut){if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;event.preventDefault();}category=(filter||shortcut).dataset[filter?"category":"categoryLink"];query="";savedOnly=false;limit=6;syncURL(true);render();if(filter){const next=Array.from($("worldCategories").querySelectorAll("[data-category]")).find(b=>b.dataset.category===category);next?.focus({preventScroll:true});}if(shortcut){$("worldResult").focus({preventScroll:true});$("worlds").scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});}return;}if(save){const id=save.dataset.worldSave;if(!allEntries().some(e=>e.id===id))return;if(saved.has(id))saved.delete(id);else saved.add(id);saveFailed=!storage.set(savedKey,JSON.stringify(Array.from(saved)));render(id);return;}if(event.target.closest("[data-world-reset]")){reset();return;}const anchor=event.target.closest('a[href^="#"]');if(anchor){let target;try{target=document.getElementById(decodeURIComponent(anchor.hash.slice(1)));}catch(_){return;}if(target&&target.tagName==="DETAILS")target.open=true;if(target)for(let parent=target.parentElement;parent;parent=parent.parentElement)if(parent.tagName==="DETAILS")parent.open=true;}});
  $("worldSearch").addEventListener("compositionstart",()=>composition=true);$("worldSearch").addEventListener("compositionend",()=>{composition=false;search();});
  function search(){if(composition)return;query=$("worldSearch").value.slice(0,120);limit=6;syncURL(true);render();}
  $("worldSearch").addEventListener("input",search);$("worldExtraCategory").addEventListener("change",()=>{category=$("worldExtraCategory").value||"all";query="";savedOnly=false;limit=6;syncURL(true);render();});$("worldSort").addEventListener("change",()=>{sort=$("worldSort").value;limit=6;storage.set("etaverse.directory.sort.v1",sort);syncURL(true);render();});$("worldSaved").addEventListener("click",()=>{savedOnly=!savedOnly;limit=6;syncURL(true);render();});$("worldReset").addEventListener("click",reset);$("worldMore").addEventListener("click",()=>{const first=entries()[limit]?.id;if(!first)return;limit+=6;render();const card=Array.from($("worldGrid").children).find(el=>el.dataset.worldId===first);(card?.querySelector("[data-world-save]")||card?.querySelector("h3"))?.focus();});$("worldRetry").addEventListener("click",()=>load(true));
  $("worldGrid").addEventListener("error",event=>{if(event.target.tagName!=="IMG")return;const img=event.target,cover=img.parentElement,entry=allEntries().find(e=>e.id===cover.closest("[data-world-id]")?.dataset.worldId);const src=img.getAttribute("src");if(src)failedCaptures.add(src);img.remove();cover.classList.add("world-cover--abstract");if(entry)cover.insertAdjacentHTML("afterbegin",illustration(entry));const label=cover.querySelector(".world-cover-label");if(label)label.textContent=t(entry?.special?"fictionalArtUnavailable":"captureUnavailable");},true);
  new MutationObserver(()=>{labels();if(catalog)render();else if(!$("worldRetry").hidden)$("worldResult").textContent=t("loadingFailed");syncURL(false);}).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
  window.addEventListener("popstate",()=>{readState();render();showHashTarget();});window.addEventListener("hashchange",showHashTarget);window.addEventListener("storage",event=>{if(event.key!==savedKey&&event.key!==null)return;try{if(event.storageArea&&event.storageArea!==localStorage)return;}catch(_){return;}saved=readSaved();render();});
  readState();labels();showHashTarget();
  load(false).then(()=>{
    // The directory above the feed changes height after its data arrives.
    if(location.hash==="#updates")requestAnimationFrame(()=>$('updates')?.scrollIntoView({block:"start"}));
  });
})();
