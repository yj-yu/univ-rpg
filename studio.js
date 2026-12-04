(function(){
  "use strict";
  const C=window.WorldStudio,$=id=>document.getElementById(id),KEY="etaverse.studio.v1",query=new URLSearchParams(location.search);
  const localLinks=Array.from(document.querySelectorAll('a[href]')).map(el=>({el,href:el.getAttribute("href")})).filter(row=>/^(?:\.\/|[a-z-]+\.html)/.test(row.href));
  const T={
  "studio": [
    "장소 제작실",
    "Place studio"
  ],
  "registerPlace": [
    "가상 세계 연결",
    "Connect a virtual world"
  ],
  "heading": [
    "내가 아는 곳을,\n함께 걷는 가상 세계로.",
    "A place we know.\nA virtual world to explore together."
  ],
  "intro": [
    "우리 마을과 거리, 캠퍼스와 공원. 실제 위치, 지도와 사진을 모아 그곳을 아는 사람들이 함께 만듭니다.",
    "Our neighborhoods and streets, campuses and parks. People who know a place build it together using real locations, maps and photographs."
  ],
  "explain": [
    "자료를 정리해 제안하면 장소별 저장소에서 실제 지형과 건물, 길을 가상 공간에 구현합니다. 검토하고 배포한 세계를 에타버스에 연결해요.",
    "Prepare a proposal with references. Real terrain, buildings and roads are built in a repository for that place, then connected to ETAVERSE after review and deployment."
  ],
  "worldTab": [
    "실제 장소 만들기",
    "Build a real place"
  ],
  "questTab": [
    "이야기 보태기",
    "Add a local story"
  ],
  "editorTab": [
    "게임 에디터로 고치기",
    "Suggest changes in the editor"
  ],
  "locationStep": [
    "장소의 위치",
    "The location"
  ],
  "locationHeading": [
    "위치부터 함께 확인해요.",
    "Start with its real location."
  ],
  "location": [
    "지역과 위치",
    "Area and location"
  ],
  "mapURL": [
    "공개 지도 링크 (선택)",
    "Public map link (optional)"
  ],
  "locationHelp": [
    "공개된 장소의 위치와 범위를 알려 주세요. 개인의 집 주소, 비공개 출입 정보와 민감한 시설 정보는 제외합니다.",
    "Describe the location and scope of a public place. Exclude private home addresses, restricted access details and sensitive facilities."
  ],
  "chooseRealKind": [
    "실제 장소 종류를 선택해 주세요",
    "Choose a real-place category"
  ],
  "placeStep": [
    "만들고 싶은 범위",
    "The area to build"
  ],
  "placeHeading": [
    "담고 싶은 건물과 길을 알려 주세요.",
    "Tell us the buildings and streets."
  ],
  "worldName": [
    "만들 장소 이름",
    "Place name"
  ],
  "kind": [
    "장소 종류",
    "Place category"
  ],
  "places": [
    "담을 건물, 길과 주요 장소",
    "Buildings, roads and key places"
  ],
  "style": [
    "그곳에서 무엇을 하고 싶나요?",
    "What would you like to do there?"
  ],
  "questStep": [
    "이곳에서 만날 이야기",
    "A story from this place"
  ],
  "questHeading": [
    "이곳에서 어떤 일이 있었나요?",
    "What happened in this place?"
  ],
  "questName": [
    "이야기 제목",
    "Story title"
  ],
  "character": [
    "이야기를 들려줄 등장인물",
    "A character to tell the story"
  ],
  "goal": [
    "플레이어가 그곳에서 할 일",
    "What the player will do there"
  ],
  "reward": [
    "끝나고 남았으면 하는 경험",
    "An experience to take away"
  ],
  "memoryStep": [
    "그곳을 아는 사람의 시선",
    "A local perspective"
  ],
  "memory": [
    "장소의 특징과 기억",
    "Place details and memories"
  ],
  "wish": [
    "만들 때 부탁할 점 (선택)",
    "Requests for the builders (optional)"
  ],
  "photoStep": [
    "장소의 모습",
    "The place in photographs"
  ],
  "photoHeading": [
    "사진 20장부터 시작해요.",
    "Start with 20 photographs."
  ],
  "photoGuide": [
    "전체 풍경 4장, 길과 동선 6장, 건물의 여러 면 6장, 기억에 남는 세부 4장을 권해요. 서로 다른 방향의 실제 사진으로 위치와 모습을 확인합니다.",
    "Try 4 wide views, 6 paths, 6 building views and 4 details. Real photos from different angles help verify the location and appearance."
  ],
  "photoOptionalHeading": [
    "장소를 설명할 자료 (선택)",
    "Place references (optional)"
  ],
  "photoOptionalGuide": [
    "기존 실제 장소에 이야기를 더하는 제안은 사진 없이 시작할 수 있어요. 참고 자료가 있다면 원작자와 출처, 이용 조건을 함께 알려 주세요.",
    "A story for an existing real place can be proposed without photographs. Include authors, sources and usage terms for any references."
  ],
  "pickPhotos": [
    "사진 선택하기",
    "Choose photographs"
  ],
  "photoFormats": [
    "JPG, PNG, WebP, 각 15MB 이하, 최대 60장",
    "JPG, PNG or WebP, up to 15 MB each and 60 images"
  ],
  "localPhotos": [
    "사진은 이 기기에서만 확인하며 자동 업로드하지 않습니다. 새로고침하면 사진을 다시 선택해야 해요. 원본은 최종 GitHub 제출 화면에 첨부해 주세요.",
    "Photos stay on this device and are not uploaded here. Reselect them after a reload, then attach the originals on the final GitHub submission page."
  ],
  "contactSheet": [
    "사진 안내판 PNG 받기",
    "Download a photo contact sheet"
  ],
  "contactNote": [
    "사진 번호와 설명을 맞추기 위한 축소 안내판입니다. 구현에는 원본 사진도 함께 보내 주세요.",
    "This small contact sheet matches photo numbers to descriptions. Include the original photographs for development."
  ],
  "readyTitle": [
    "제안할 자료 확인",
    "Check your proposal"
  ],
  "credit": [
    "공개 기여자 이름 (선택)",
    "Public contributor name (optional)"
  ],
  "creditHelp": [
    "반영이 확인되면 이 이름으로 크레딧과 인증서를 만들 수 있어요. 비워 두면 공개 이름을 남기지 않아요.",
    "Once implementation is verified, this name can appear in credits and a certificate. Leave it blank to remain unnamed."
  ],
  "consent": [
    "공개 제출할 자료를 공유할 권한이 있으며 개인정보와 비공개 정보를 제외했어요.",
    "I have permission to share the submitted material and have removed private and sensitive information."
  ],
  "prepare": [
    "제안 내용 검토하기",
    "Review the proposal"
  ],
  "export": [
    "초안 파일 받기",
    "Download draft"
  ],
  "import": [
    "초안 불러오기",
    "Import draft"
  ],
  "clear": [
    "초안 비우기",
    "Clear draft"
  ],
  "helpTitle": [
    "한 거리, 한 구역부터 시작해요.",
    "Start with a street or a small area."
  ],
  "helpBody": [
    "마을의 한 거리나 캠퍼스의 한 구역처럼 확인할 수 있는 범위를 정해 주세요. 같은 실제 장소의 지형과 건물, 이야기 기여를 한 저장소에 모읍니다.",
    "Choose a verifiable area, such as a neighborhood street or one part of a campus. Contributions to the terrain, buildings and stories of that real place belong in its repository."
  ],
  "tutorial": [
    "함께 만드는 방법 보기",
    "See how to build together"
  ],
  "track": [
    "내 제안의 진행 보기",
    "Track your proposal"
  ],
  "reviewTitle": [
    "위치와 자료를 확인하고 제안해요.",
    "Review the location and references."
  ],
  "brief": [
    "AI와 개발자에게 전달할 제작 요청",
    "Brief for AI and human builders"
  ],
  "copy": [
    "제안 내용 복사",
    "Copy proposal"
  ],
  "download": [
    "제안 파일 받기",
    "Download proposal"
  ],
  "openIssue": [
    "GitHub에서 사진 첨부 후 제출",
    "Attach photos and submit on GitHub"
  ],
  "openIssueNoPhotos": [
    "GitHub에서 확인 후 제출",
    "Review and submit on GitHub"
  ],
  "submissionNote": [
    "GitHub 계정이 필요합니다. GitHub에서 Submit new issue를 눌러야 공개 건의함에 접수됩니다. 요청서를 만들거나 창을 여는 것만으로 접수되지는 않아요.",
    "A GitHub account is required. The request is submitted only when you press Submit new issue on GitHub. Preparing it or opening a page does not submit it."
  ],
  "footer": [
    "에타버스는 실제 장소를 함께 만드는 오픈소스 가상 세계 플랫폼입니다. 사진, 위치와 건물 조사, 이야기, 번역, 테스트와 코드가 각 장소의 저장소에서 실제 변경으로 이어집니다.",
    "ETAVERSE is an open-source platform for recreating real places as virtual worlds together. Photos, location and building research, stories, translations, testing and code become changes in each place’s repository."
  ],
  "home": [
    "실제 세계 둘러보기",
    "Explore real places"
  ],
  "saved": [
    "글 초안을 이 브라우저에 저장했어요. 사진은 다시 선택해야 해요.",
    "Text draft saved in this browser. Photos must be reselected after reloading."
  ],
  "notSaved": [
    "브라우저에 저장할 수 없어요. 초안 파일을 받아 보관해 주세요.",
    "Browser storage is unavailable. Download your draft to keep it."
  ],
  "checkRealPlace": [
    "실제 장소 종류를 정했어요",
    "Real-place category selected"
  ],
  "checkLocation": [
    "지역과 위치를 적었어요",
    "Real location described"
  ],
  "checkTitle": [
    "이름을 정했어요",
    "Name chosen"
  ],
  "checkStory": [
    "장소의 이야기를 남겼어요",
    "Place details written"
  ],
  "checkPlaces": [
    "건물과 길을 설명했어요",
    "Buildings and roads described"
  ],
  "checkGoal": [
    "그곳에서 할 일을 정했어요",
    "Activity in this place included"
  ],
  "checkPhotos": [
    "사진 {n} / 20장 확인",
    "{n} of 20 photos checked"
  ],
  "optionalPhotos": [
    "이야기 보태기의 사진은 선택이에요",
    "Photos are optional for adding a story"
  ],
  "needFields": [
    "이름과 실제 지역, 장소의 특징, 건물과 길 또는 플레이 목표를 채워 주세요.",
    "Add a name, real location, place details, and buildings and roads or an activity goal."
  ],
  "needRealPlace": [
    "기존 초안은 보존했어요. 실제 장소 종류를 고르고 지역과 위치를 보완해 주세요.",
    "Your existing draft is preserved. Choose a real-place category and add its area and location."
  ],
  "legacyDraft": [
    "작성해 둔 초안은 그대로 보존했어요. 제안하려면 실제 장소 종류와 지역을 정하고, 내용을 그 장소의 지도와 사진에 맞게 보완해 주세요.",
    "Your existing draft is preserved. Before proposing it, choose a real-place category and location and adapt the content using that place’s maps and photos."
  ],
  "badMap": [
    "공개 지도에는 로그인 정보나 토큰이 없는 HTTPS 주소를 사용해 주세요.",
    "Use a public HTTPS map URL without credentials or tokens."
  ],
  "needPhotos": [
    "새 실제 장소를 재현하는 요청에는 사진 20장 이상이 필요해요. 초안 파일로 먼저 보관할 수도 있어요.",
    "A new virtual world request for a real place needs at least 20 photos. Download a draft while gathering them."
  ],
  "needConsent": [
    "공개 제출 자료의 권한과 개인정보 확인에 체크해 주세요.",
    "Confirm your permission to share the material and removal of private information."
  ],
  "badCredit": [
    "공개 이름은 글자, 숫자, 밑줄, 하이픈으로 32자까지 적어 주세요.",
    "Use up to 32 letters, numbers, underscores or hyphens for the public name."
  ],
  "ready": [
    "제안 내용을 준비했어요. 아래 위치와 자료를 확인해 주세요.",
    "The proposal is ready. Review the location and references below."
  ],
  "stale": [
    "내용이 바뀌었어요. 다시 제안 내용 검토하기를 눌러 최신 내용을 준비해 주세요.",
    "The draft changed. Review the proposal again to prepare the latest version."
  ],
  "reviewFull": [
    "제안 내용이 GitHub 양식에 채워집니다. 사진 원본을 첨부하고 위치와 출처를 확인한 뒤 제출해 주세요.",
    "The proposal will be filled into GitHub. Attach original photos, check locations and sources, then submit."
  ],
  "reviewWithoutPhotos": [
    "제안 내용이 GitHub 양식에 채워집니다. 대상 장소와 이야기를 확인하고 제출하세요.",
    "The proposal will be filled into GitHub. Check the target place and story, then submit."
  ],
  "reviewLong": [
    "긴 요청서는 링크에 모두 담을 수 없어요. 복사한 제안을 GitHub 내용 칸에 붙여 넣고 원본 사진을 첨부해 주세요.",
    "This request is too long for a link. Paste the copied proposal into GitHub and attach original photographs."
  ],
  "reviewLongWithoutPhotos": [
    "긴 요청서는 링크에 모두 담을 수 없어요. 복사한 제안을 GitHub 내용 칸에 붙여 넣고 제출해 주세요.",
    "This request is too long for a link. Paste the copied proposal into GitHub, review and submit."
  ],
  "copied": [
    "복사했어요.",
    "Copied."
  ],
  "copyFallback": [
    "자동 복사가 막혔어요. 선택된 제안 내용을 직접 복사해 주세요.",
    "Automatic copy is unavailable. Copy the selected proposal manually."
  ],
  "clearConfirm": [
    "작성한 글과 선택한 사진을 이 브라우저에서 비울까요? 이미 GitHub에 제출한 내용은 바뀌지 않아요.",
    "Clear the text and selected photos from this browser? This does not change anything already submitted to GitHub."
  ],
  "badImport": [
    "올바른 에타버스 제작실 초안 파일이 아니에요.",
    "This is not a valid ETAVERSE studio draft."
  ],
  "importConfirm": [
    "현재 글을 불러온 초안으로 바꿀까요? 사진과 공개 확인은 다시 선택해야 해요.",
    "Replace the current text with this draft? Photos and public-sharing consent must be selected again."
  ],
  "imported": [
    "초안을 불러왔어요. 실제 위치와 자료를 확인하고 사진과 공개 동의를 다시 선택해 주세요.",
    "Draft imported. Check the real location and references, reselect photos and confirm public sharing."
  ],
  "reading": [
    "사진을 확인하는 중이에요…",
    "Checking photographs…"
  ],
  "photoError": [
    "일부 파일을 건너뛰었어요: 형식, 15MB 제한, 손상 여부 또는 중복을 확인해 주세요.",
    "Some files were skipped. Check format, the 15 MB limit, validity or duplicates."
  ],
  "photoLimit": [
    "사진은 최대 60장까지 선택할 수 있어요.",
    "Choose up to 60 photographs."
  ],
  "photoOK": [
    "사진 {n}장을 확인했어요. 아직 업로드하지 않았어요.",
    "Checked {n} photos. They have not been uploaded."
  ],
  "photoCaption": [
    "사진 {n} 설명",
    "Description for photo {n}"
  ],
  "removePhoto": [
    "사진 {n} 빼기",
    "Remove photo {n}"
  ],
  "sheetBusy": [
    "사진 안내판을 만드는 중이에요…",
    "Creating the contact sheet…"
  ],
  "sheetError": [
    "이미지를 만들지 못했어요. 사진을 다시 확인해 주세요.",
    "Could not create the image. Check your photographs and retry."
  ],
  "sheetDone": [
    "사진 안내판을 받았어요. 원본 사진도 별도로 첨부해 주세요.",
    "Contact sheet downloaded. Attach original photographs separately."
  ],
  "kindMilitary": [
    "공개가 허용된 기념 장소와 개인의 추억만 사용해 주세요. 부대 배치, 경계 동선, 장비 정보와 비공개 시설은 제외합니다.",
    "Use publicly permitted memorial places and personal memories. Exclude operational layouts, patrol routes, equipment details and restricted facilities."
  ],
  "kindSchool": [
    "학생의 얼굴과 이름, 시간표와 비공개 출입 정보를 제외해 주세요. 등장인물은 동의를 받거나 가상의 안내자를 사용할 수 있어요.",
    "Exclude students’ faces and names, schedules and restricted access details. Use consented people or fictional guides."
  ],
  "kindGeneral": [
    "공개된 실제 장소를 기준으로 위치, 건물과 길을 확인해요. 사진과 지도, 사연의 출처와 이용 조건을 함께 남겨 주세요.",
    "Verify the location, buildings and roads of a public real place. Include sources and usage terms for photographs, maps and stories."
  ],
  "phTitle": [
    "실제로 만들 마을이나 캠퍼스 이름",
    "The real village or campus to build"
  ],
  "phLocation": [
    "도시 이름, 동네나 캠퍼스 이름",
    "City, neighborhood or campus name"
  ],
  "phMap": [
    "https://…",
    "https://…"
  ],
  "phPlaces": [
    "건물 이름, 서로 이어지는 길, 광장과 공원, 먼저 만들 범위",
    "Building names, connecting streets, squares, parks and the first area to build"
  ],
  "phQuest": [
    "이 장소에 보태고 싶은 이야기",
    "A story you want to add to this place"
  ],
  "phCharacter": [
    "동의를 받은 인물 또는 가상의 안내자",
    "A consented person or fictional guide"
  ],
  "phGoal": [
    "실제 길을 따라 장소를 찾거나 이웃의 부탁을 듣기",
    "Follow real paths to places or hear a neighbor’s request"
  ],
  "phReward": [
    "이곳을 더 잘 알게 되는 발견과 기억",
    "Discoveries and memories that help you know this place"
  ],
  "phMemory": [
    "실제 장소의 모습과 분위기, 계절과 동선, 이곳에서 기억하는 일을 알려 주세요.",
    "Describe its real appearance, atmosphere, seasons, routes and your memories here."
  ],
  "phWish": [
    "실제 경사와 건물 배치, 자세히 만들 장소, 걷거나 운전하며 할 활동",
    "Real slopes and building placement, places to detail, and activities while walking or driving"
  ],
  "phCredit": [
    "닉네임",
    "Nickname"
  ],
  "memoryHeading": [
    "기억과 이야기를 들려주세요.",
    "Share what makes this place yours."
  ],
  "proposalStep": [
    "제안 준비",
    "Your proposal"
  ],
  "reviewStep": [
    "마지막으로 확인해 주세요",
    "Ready for your review"
  ]
};
  let lang="ko",draft=C.normalizeDraft({}),photos=[],reading=false,prepared="",storageOK=true,formMessage="",photoMessage="";
  try{lang=(query.get("lang")||localStorage.getItem("univ.lang")||navigator.language.slice(0,2))==="en"?"en":"ko";const saved=JSON.parse(localStorage.getItem(KEY)||"null");if(saved?.version===1)draft=C.normalizeDraft(saved);}catch(_){storageOK=false;}
  const entryKind=C.normalizeKind(query.get("kind"),null);draft=C.entryDraft(draft,{mode:query.get("mode"),kind:entryKind});
  if(query.has("preset")||(entryKind&&entryKind!==query.get("kind"))){const url=new URL(location.href);url.searchParams.delete("preset");if(entryKind)url.searchParams.set("kind",entryKind);history.replaceState(null,"",url);}
  const t=(key,vars)=>{let value=(T[key]||[key,key])[lang==="en"?1:0];for(const k of Object.keys(vars||{}))value=value.replace("{"+k+"}",vars[k]);return value;};
  const bindings={location:"worldLocation",mapUrl:"worldMapURL",places:"worldPlaces",memory:"worldMemory",wish:"worldWish",character:"questCharacter",goal:"questGoal",reward:"questReward",credit:"worldCredit",kind:"worldKind",style:"worldStyle"};
  function read(){const next={...draft,title:$(draft.mode==="quest"?"questTitle":"worldTitle").value};for(const[key,id]of Object.entries(bindings)){const value=$(id).value;next[key]=key==="kind"&&!value?draft.kind:value;}return C.normalizeDraft(next);}
  function fill(){for(const[key,id]of Object.entries(bindings))$(id).value=key==="kind"&&!C.isRealKind(draft.kind)?"":draft[key];$("worldTitle").value=$("questTitle").value=draft.title;}
  function persist(){try{localStorage.setItem(KEY,JSON.stringify(draft));storageOK=true;}catch(_){storageOK=false;}$("draftStatus").textContent=t(storageOK?"saved":"notSaved");}
  function invalidate(){if(prepared){prepared="";$("requestReview").hidden=true;formMessage="stale";}}
  function updateReady(){
    const r=C.readiness(draft,photos.length),rows=[["checkRealPlace",r.realPlace],["checkLocation",r.location],["checkTitle",r.title],["checkStory",r.story],[draft.mode==="quest"?"checkGoal":"checkPlaces",draft.mode==="quest"?r.goal:r.places],[r.required?"checkPhotos":"optionalPhotos",r.photos]];
    $("readyList").replaceChildren(...rows.map(([key,ok])=>{const li=document.createElement("li");li.textContent=t(key,{n:photos.length});if(ok)li.className="ready";return li;}));
    $("photoCount").textContent=photos.length+(r.required?" / 20":"");$("contactSheet").disabled=!photos.length||reading;$("prepareRequest").disabled=reading;
    $("formStatus").textContent=formMessage?t(formMessage):"";$("photoStatus").textContent=photoMessage?t(photoMessage,{n:photos.length}):"";
    document.querySelector('[data-s="photoHeading"]').textContent=t(r.required?"photoHeading":"photoOptionalHeading");document.querySelector('[data-s="photoGuide"]').textContent=t(r.required?"photoGuide":"photoOptionalGuide");$("submitRequest").textContent=t(r.required||photos.length?"openIssue":"openIssueNoPhotos");
    $("kindHint").textContent=t(draft.kind==="military"?"kindMilitary":draft.kind==="school"?"kindSchool":"kindGeneral");$("legacyDraftNotice").hidden=r.realPlace;$("legacyDraftNotice").textContent=r.realPlace?"":t("legacyDraft");
  }
  function render(){
    document.documentElement.lang=lang;document.title=t("studio")+" | ETAVERSE";document.querySelectorAll("[data-s]").forEach(el=>el.textContent=t(el.dataset.s));$("studioLang").textContent=lang==="en"?"한국어":"EN";
    for(const[id,key]of Object.entries({worldTitle:"phTitle",worldLocation:"phLocation",worldMapURL:"phMap",worldPlaces:"phPlaces",questTitle:"phQuest",questCharacter:"phCharacter",questGoal:"phGoal",questReward:"phReward",worldMemory:"phMemory",worldWish:"phWish",worldCredit:"phCredit"}))$(id).placeholder=t(key);
    for(const option of $("worldKind").options)option.textContent=option.value?C.KINDS[option.value][lang==="en"?1:0]:t("chooseRealKind");for(const option of $("worldStyle").options)option.textContent=C.STYLES[option.value][lang==="en"?1:0];
    document.querySelectorAll("[data-mode]").forEach(el=>{const selected=el.dataset.mode===draft.mode;el.setAttribute("aria-selected",String(selected));el.tabIndex=selected?0:-1;});$("worldPanel").hidden=draft.mode!=="world";$("questPanel").hidden=draft.mode!=="quest";$("studioForm").setAttribute("aria-labelledby",draft.mode+"Tab");
    document.querySelector(".studio-top nav").setAttribute("aria-label",t("studio"));document.querySelector(".studio-tabs").setAttribute("aria-label",t("studio"));localLinks.forEach(({el,href})=>{const url=new URL(href,location.href);url.searchParams.set("lang",lang);el.href=url.href;});document.querySelector('[data-s="editorTab"]').href="https://yj-yu.github.io/kaist-rpg/?editor=1&lang="+lang;$("draftStatus").textContent=t(storageOK?"saved":"notSaved");renderPhotos();updateReady();
  }
  function switchMode(mode){if(mode===draft.mode)return;draft={...read(),mode};fill();invalidate();persist();render();const url=new URL(location.href);url.searchParams.set("mode",mode);history.replaceState(null,"",url);}
  document.querySelectorAll("[data-mode]").forEach(el=>el.addEventListener("click",()=>switchMode(el.dataset.mode)));
  document.querySelector(".studio-tabs").addEventListener("keydown",event=>{if(event.isComposing||event.keyCode===229||!event.target.matches("[role=tab]"))return;if(["ArrowLeft","ArrowRight","Home","End"].includes(event.key)){event.preventDefault();const mode=event.key==="Home"?"world":event.key==="End"?"quest":draft.mode==="world"?"quest":"world";switchMode(mode);$(mode+"Tab").focus();}});
  $("studioForm").addEventListener("input",event=>{if(event.target.id==="studioPhotos"||event.target.id==="importDraft"||event.target.closest("#photoList"))return;draft=read();invalidate();persist();updateReady();});$("worldKind").addEventListener("change",()=>{draft=read();invalidate();persist();updateReady();});
  let composing=false;$("studioForm").addEventListener("compositionstart",()=>composing=true);$("studioForm").addEventListener("compositionend",()=>composing=false);$("studioForm").addEventListener("keydown",event=>{if(event.key==="Enter"&&(composing||event.isComposing||event.keyCode===229)){event.preventDefault();event.stopPropagation();}});
  $("studioForm").addEventListener("submit",event=>{
    event.preventDefault();if(composing||reading)return;draft=read();persist();const r=C.readiness(draft,photos.length);
    if(!r.realPlace){formMessage="needRealPlace";updateReady();$("worldKind").focus();return;}
    if(!r.location||!r.title||!r.story||!r.places||!r.goal){formMessage="needFields";updateReady();if(!r.location)$("worldLocation").focus();return;}
    if(!r.map){formMessage="badMap";updateReady();$("worldMapURL").focus();return;}
    if(!r.photos){formMessage="needPhotos";updateReady();$("photoSection").scrollIntoView({block:"start"});return;}
    if(draft.credit&&!/^[\p{L}\p{N}_-]{1,32}$/u.test(draft.credit)){formMessage="badCredit";updateReady();$("worldCredit").focus();return;}
    if(!$("studioConsent").checked){formMessage="needConsent";updateReady();$("studioConsent").focus();return;}
    prepared=C.buildBrief(draft,photos,lang);const result=C.issueURL(draft,prepared);$("requestText").value=prepared;$("submitRequest").href=result.url;$("reviewHint").textContent=t(result.complete?(r.required||photos.length?"reviewFull":"reviewWithoutPhotos"):(r.required||photos.length?"reviewLong":"reviewLongWithoutPhotos"));$("copyStatus").textContent="";$("requestReview").hidden=false;formMessage="ready";updateReady();$("requestReview").focus();$("requestReview").scrollIntoView({block:"start"});
  });
  function download(blob,name){const url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);}
  $("exportDraft").addEventListener("click",()=>{draft=read();download(new Blob([JSON.stringify({type:"etaverse-studio-draft",version:1,draft,photoCaptions:photos.map(p=>p.caption)},null,2)],{type:"application/json"}),"etaverse-draft.json");});
  $("importDraft").addEventListener("change",async event=>{const file=event.target.files[0];event.target.value="";if(!file)return;try{if(file.size>40000)throw Error();const data=JSON.parse(await file.text());if(data.type!=="etaverse-studio-draft"||data.version!==1||!data.draft||typeof data.draft!=="object"||Array.isArray(data.draft))throw Error();if(!confirm(t("importConfirm")))return;photos.forEach(p=>URL.revokeObjectURL(p.url));photos=[];draft=C.normalizeDraft(data.draft);$("studioConsent").checked=false;fill();invalidate();formMessage="imported";persist();render();}catch(_){formMessage="badImport";updateReady();}});
  $("clearDraft").addEventListener("click",()=>{if(!confirm(t("clearConfirm")))return;photos.forEach(p=>URL.revokeObjectURL(p.url));photos=[];draft=C.normalizeDraft({});$("studioConsent").checked=false;$("studioPhotos").value="";fill();invalidate();formMessage=photoMessage="";persist();render();});
  $("copyRequest").addEventListener("click",async()=>{if(!prepared)return;try{await navigator.clipboard.writeText(prepared);$("copyStatus").textContent=t("copied");}catch(_){$("requestText").focus();$("requestText").select();$("copyStatus").textContent=t("copyFallback");}});
  $("downloadRequest").addEventListener("click",()=>{if(prepared)download(new Blob([prepared],{type:"text/markdown;charset=utf-8"}),"etaverse-request.md");});
  function renderPhotos(){
    $("photoList").replaceChildren(...photos.map((photo,index)=>{const card=document.createElement("div");card.className="photo-item";const img=document.createElement("img");img.src=photo.url;img.alt=photo.caption||t("photoCaption",{n:index+1});img.loading="lazy";const meta=document.createElement("div");meta.className="photo-meta";const n=document.createElement("b");n.textContent=String(index+1).padStart(2,"0");const remove=document.createElement("button");remove.type="button";remove.textContent="×";remove.setAttribute("aria-label",t("removePhoto",{n:index+1}));remove.addEventListener("click",()=>{if(reading)return;const current=photos.indexOf(photo);if(current<0)return;photos.splice(current,1);URL.revokeObjectURL(photo.url);invalidate();photoMessage="photoOK";renderPhotos();updateReady();const buttons=$("photoList").querySelectorAll("button");(buttons[Math.min(current,buttons.length-1)]||$("studioPhotos")).focus();});meta.append(n,remove);const label=document.createElement("label");label.textContent=t("photoCaption",{n:index+1});const caption=document.createElement("input");caption.maxLength=160;caption.value=photo.caption;caption.addEventListener("input",()=>{photo.caption=caption.value;img.alt=photo.caption||t("photoCaption",{n:index+1});invalidate();updateReady();});label.append(caption);card.append(img,meta,label);return card;}));
  }
  function decode(url){return new Promise((resolve,reject)=>{const image=new Image(),timer=setTimeout(()=>{image.src="";reject(Error("image timeout"));},10000);image.onload=()=>{clearTimeout(timer);if(image.naturalWidth&&image.naturalHeight)resolve(image);else reject(Error("empty"));};image.onerror=()=>{clearTimeout(timer);reject(Error("image"));};image.src=url;});}
  let photoJob=0;
  $("studioPhotos").addEventListener("change",async event=>{
    if(reading)return;const files=Array.from(event.target.files||[]);event.target.value="";if(!files.length)return;
    reading=true;const job=++photoJob;$("studioPhotos").disabled=true;$("clearDraft").disabled=true;$("importDraft").disabled=true;photoMessage="reading";updateReady();let skipped=false,limited=false;
    try { for(const file of files){if(job!==photoJob)break;if(photos.length>=60){limited=true;break;}const identity=file.name+":"+file.size+":"+file.lastModified;if(!["image/jpeg","image/png","image/webp"].includes(file.type)||file.size>15*1024*1024||!file.size||photos.some(p=>p.identity===identity)){skipped=true;continue;}const url=URL.createObjectURL(file);try{await decode(url);photos.push({url,identity,caption:""});}catch(_){URL.revokeObjectURL(url);skipped=true;} } }
    finally{reading=false;$("studioPhotos").disabled=false;$("clearDraft").disabled=false;$("importDraft").disabled=false;invalidate();photoMessage=limited?"photoLimit":skipped?"photoError":"photoOK";renderPhotos();updateReady();}
  });
  $("contactSheet").addEventListener("click",async()=>{
    if(!photos.length||reading)return;reading=true;photoMessage="sheetBusy";$("clearDraft").disabled=true;$("importDraft").disabled=true;$("studioPhotos").disabled=true;updateReady();const snapshot=photos.slice();
    try { const width=1200,cellW=300,cellH=230,canvas=document.createElement("canvas");canvas.width=width;canvas.height=70+Math.ceil(snapshot.length/4)*cellH;const ctx=canvas.getContext("2d");if(!ctx)throw Error();ctx.fillStyle="#f7faf7";ctx.fillRect(0,0,canvas.width,canvas.height);ctx.fillStyle="#193b35";ctx.font="bold 24px sans-serif";ctx.fillText("ETAVERSE / PHOTO REFERENCES",22,44);
      for(let i=0;i<snapshot.length;i++){const img=await decode(snapshot[i].url),x=(i%4)*cellW+10,y=70+Math.floor(i/4)*cellH,ratio=Math.min(280/img.naturalWidth,175/img.naturalHeight);ctx.drawImage(img,x+(280-img.naturalWidth*ratio)/2,y,img.naturalWidth*ratio,img.naturalHeight*ratio);ctx.font="16px sans-serif";ctx.fillStyle="#193b35";ctx.fillText(String(i+1).padStart(2,"0")+"  "+snapshot[i].caption.slice(0,19),x,y+201,280);}
      const blob=await new Promise(resolve=>canvas.toBlob(resolve,"image/png"));if(!blob)throw Error();download(blob,"etaverse-photo-references.png");photoMessage="sheetDone";
    }catch(_){photoMessage="sheetError";}finally{reading=false;$("clearDraft").disabled=false;$("importDraft").disabled=false;$("studioPhotos").disabled=false;updateReady();}
  });
  $("studioLang").addEventListener("click",()=>{draft=read();lang=lang==="en"?"ko":"en";try{localStorage.setItem("univ.lang",lang);}catch(_){}const url=new URL(location.href);url.searchParams.set("lang",lang);history.replaceState(null,"",url);invalidate();render();});
  fill();render();
})();
