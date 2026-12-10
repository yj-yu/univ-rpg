/* hub.js: 대학 RPG 허브. games.json(게임 목록), status.json(Actions가 한 시간마다 모으는 현황),
   GitHub 검색 API 한 번(별, 이슈를 바로 고침, 10분 캐시)을 읽어 지도, 엠블럼 띠, 카드를 그린다.
   우리 학교 추가: 입력을 GitHub 이슈 양식(.github/ISSUE_TEMPLATE/add-school.yml)으로 넘기고, 신청 목록은 school-request 라벨 이슈에서 읽는다.
   멀티플레이 로비: window.UNIV_LOBBY 또는 ?lobby= 에 wss 주소가 있으면 캠퍼스별 접속자 수를 받는다(docs/MULTIPLAYER.md). */
(function () {
  "use strict";
  var LOBBY = new URLSearchParams(location.search).get("lobby") || window.UNIV_LOBBY || "";
  /* 월드 서버(univ-world)의 GET /presence: 지금 캠퍼스별 접속자 수와 이번 주 캠퍼스 방문 수(같은 여권은 캠퍼스마다 한 번). 로비가 없을 때 30초마다 읽는다. ?world=off 로 끈다. */
  var WORLD = new URLSearchParams(location.search).get("world") || window.UNIV_WORLD || "https://univ-world.youngjae4yu.workers.dev";
  var visits = null, presenceState = "idle", plaza = {}; // plaza: 캠퍼스별 광장 방 인원(/presence plaza)
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };
  var qsLang = new URLSearchParams(location.search).get("lang");
  var lang = qsLang || store.get("univ.lang") || ((navigator.language || "ko").slice(0, 2) === "ko" ? "ko" : "en");
  if (lang !== "en") lang = "ko";

  var T = {
    workTypeUpdate:["화면과 플레이 수정","Scene and gameplay improvement"], workTypeWorld:["새 세계 제작 요청","New world request"], workTypeQuest:["추억 퀘스트","Memory quest"], workTypeContribution:["코드와 이야기 기여","Code and story contribution"], workTypeGame:["게임 등록 제안","Game registration"], workVerify:["기여 근거 확인","Verify contribution"], workHall:["이름 공개 동의와 실제 반영을 확인한 기여자는 명예의 전당에서 만날 수 있어요.","Meet contributors with verified implementation and public attribution consent in the hall."],
    navWorlds: ["세계 탐험", "Explore"],
    navHall: ["명예의 전당", "Hall of contributors"],
    navCreate: ["내 세계 만들기", "Create a world"],
    navVision: ["우리의 철학", "Our vision"],
    registerGame: ["내 게임과 코드 등록", "Register a game"],
    worldsTitle: ["어디로 놀러 갈까요?", "Where shall we go next?"],
    worldsIntro: ["지금 즐길 수 있는 세계에서 시작해, 다음 세계의 주인공이 되어 보세요.", "Start with a world you can play today. Then help create the next one."],
    readVision: ["프로젝트 철학 읽기", "Read our vision"],
    campusWorlds: ["지금 탐험 / 캠퍼스 RPG", "EXPLORE NOW / CAMPUS RPGS"],
    campusCollection: ["익숙한 캠퍼스, 새로운 모험", "Familiar campuses, new adventures"],
    campusCollectionDesc: ["학교마다 다른 장소와 문화, 친구와 함께하는 놀이. 지도를 열고 다음 여행을 골라 보세요.", "Distinct places, campus cultures and games with friends. Open the map and choose your next visit."],
    typeTown: ["우리 마을", "Hometown"],
    typeTownDesc: ["골목, 가게와 이웃의 기억", "Streets, shops and neighbors"],
    typeSchool: ["초중고", "School days"],
    typeSchoolDesc: ["운동장과 방과 후의 모험", "Playgrounds and after-school adventures"],
    typeCompany: ["회사와 일터", "Workplaces"],
    typeCompanyDesc: ["함께 일하고 성장하는 세계", "Work and grow together"],
    typeMilitary: ["군 생활의 추억", "Service memories"],
    typeMilitaryDesc: ["우정과 공개 가능한 이야기", "Friendship and shareable stories"],
    typesNote: ["위 장소들은 제작 요청의 출발점입니다. 아직 만들어지지 않은 세계는 자료와 제안을 받아 함께 개발해요.", "These categories are starting points for requests. New worlds are built together after their references and proposals are reviewed."],
    createTitle: ["소중한 기억 하나면\n시작할 수 있어요.", "One cherished memory\nis a place to begin."],
    createIntro: ["사진, 사연과 블로그, 게임 아이디어, AI로 만든 코드. 당신이 건넨 재료를 함께 살펴보고 작은 플레이 가능한 경험으로 키웁니다.", "Photographs, memories, blogs, game ideas and AI-assisted code. Together we turn your contribution into a small playable experience."],
    openStudio: ["내 세계 제작실 열기", "Open the world studio"],
    pathPhotos: ["사진 20장으로 세계 제안", "Propose a world with 20 photos"],
    pathPhotosDesc: ["장소와 분위기를 모으고 제작 요청서를 준비해요.", "Collect places and atmosphere into a development brief."],
    pathMemory: ["내 이야기를 퀘스트로", "Make a quest from a memory"],
    pathMemoryDesc: ["사연, 등장인물과 선택을 적고 이야기 미리 보기를 해요.", "Write a story, characters and choices, then try a preview."],
    pathCode: ["내 코드와 게임 등록", "Register your code and game"],
    pathCodeDesc: ["저장소, 원작자와 검토할 버전을 확인해 사본이나 게임 주소를 연결해요.", "Submit a repository, original authors and a pinned version for a reviewed copy or game link."],
    pathEditor: ["찍고, 표시하고, 고치기 요청", "Capture, mark and request a change"],
    pathEditorDesc: ["지원 게임의 에디터에서 장면을 찍고 바꿀 점을 말로 남겨요.", "In a supported game editor, capture a scene and describe what to change."],
    safeTitle: ["재미있게, 누구에게나 다정하게.", "Fun worlds, kind to everyone."],
    safeDesc: ["사람을 비하하거나 해치는 제안은 반영하지 않아요. AI와 관리자가 안전한 부분을 살리고, 출처와 기여를 확인하며 함께 세계를 넓힙니다.", "We do not publish demeaning or harmful proposals. AI and maintainers develop the safe parts while preserving sources and credit."],
    safetyGuide: ["AI와 기여자의 약속", "Our AI and contributor guidelines"],
    certificateLink: ["나의 기여 인증서", "My contribution certificate"],

    headerMenu: ["메뉴","Menu"], headerNavLabel: ["주 메뉴","Main navigation"],
    skipCampus: ["캠퍼스 목록으로 바로 이동","Skip to campus directory"], filterLabel: ["캠퍼스 필터","Campus filters"], statsLabel: ["오픈소스 현황","Open-source status"],
    galleryNav: ["게임 갤러리","Gallery"],
    galleryAll: ["전체 보기 ({#}곳)", "View all ({#})"], galleryLess: ["접기", "Show less"],
    galleryOpen: ["스크린샷 보기","View screenshots"],
    galleryCount: ["{#}장","{#} images"],
    gallerySource: ["원본 캡처 출처","Original capture"],
    galleryPrev: ["이전 이미지","Previous image"],
    galleryNext: ["다음 이미지","Next image"],
    galleryImage: ["이미지","Image"],
    galleryError: ["이미지를 불러오지 못했습니다. 원본 출처를 확인해 주세요.","Image unavailable. Check the original source."],
    galleryEmpty: ["아직 공개할 실제 캡처가 없습니다.","No verified captures yet."],
    galleryGameplay: ["실제 플레이 화면","Gameplay capture"],
    galleryRender: ["게임 화면 원경","In-game aerial view"],
    workCreditsTitle: ["함께 만든 사람들","Community contributors"],
    workCreditsEmpty: ["아직 공개 기여 기록이 없습니다. 반영 및 이름 표기에 동의한 경우 기록합니다.","No public credits yet. Names appear with confirmed implementation and consent."],
    navUpdates: ["업데이트","Updates"],
    feedTitle: ["최근 개발 기록","Recent changes"],
    feedIntro: ["새로운 기능부터 작은 버그 수정까지. 각 저장소에 쌓이는 최신 변화를 만나보세요.","New features, small fixes and everything in between. Follow the latest changes across our repositories."],
    feedFilter: ["저장소","Repository"],
    feedMore: ["이전 기록 더 보기","More collected changes"],
    feedStamp: ["기록 수집: {s}","Collected: {s}"],
    feedEmpty: ["아직 수집된 업데이트가 없습니다.","No collected updates yet."],
    feedCommit: ["커밋 원문","Commit source"],
    feedRaw: ["커밋 원문","Original commit"],
    activityOverview: ["개발 현황","Development status"],
    activitySeeChanges: ["최신 변화 보기","See latest changes"],
    activityLoading: ["개발 기록을 불러오고 있어요.","Loading development records…"],
    activityLoadError: ["개발 기록을 불러오지 못했어요. 잠시 후 다시 방문하거나 GitHub에서 확인해 주세요.","Development records could not be loaded. Try again later or visit GitHub."],
    activityAll: ["전체 저장소","All repositories"],
    activityGuide: ["기여하는 방법","How to contribute"],
    activityDisclosure: ["GitHub에 기록된 커밋입니다. 게임에 공개된 버전은 각 세계의 배포 기록에서 확인할 수 있어요.","These are commits recorded on GitHub. Check each world’s deployment history for its published version."],
    activityRepos: ["연결된 저장소","Repositories"],
    activityWeek: ["이번 주 커밋","Commits this week"],
    activityCommits: ["누적 커밋","Total commits"],
    activityIssues: ["열린 이슈와 PR","Open issues & PRs"],
    activityStars: ["스타","Stars"],
    activityForks: ["포크","Forks"],
    activityPartial: ["{s}개 저장소 집계","{s} repositories counted"],
    activityScope: ["등록된 세계와 허브의 공개 저장소 기준.","Public repositories of listed worlds and the hub."],
    activityPartialNote: ["수집된 수치만 합산하며, 일부 항목은 아직 집계 전입니다.","Totals include collected values only; some figures are still unavailable."],
    activityDirectoryPartial: ["일부 세계 목록을 불러오지 못해 확인된 저장소만 표시합니다.","Part of the world directory could not be loaded; only confirmed repositories are shown."],
    activityDirectoryCount: ["일부 목록 기준","Partial directory"],
    activityUnavailable: ["기록 확인 불가","Records unavailable"],
    activityCount: ["수집된 기록 {#}개","{#} collected changes"],
    activityRepoLabel: ["저장소 참여 안내","Repository and contribution details"],
    activityJoinTitle: ["첫 기여를 시작해 보세요.","Make your first contribution."],
    activityJoinIntro: ["오타를 고치거나, 익숙한 장소를 알려 주세요. 작은 제안과 코드도 GitHub에 기록으로 남습니다.","Fix a typo or share a place you know. Small suggestions and code changes become part of the project’s history."],
    activityJoinGuide: ["기여 가이드","Contribution guide"],
    activityCode: ["코드 보기","View code"],
    activityRepoIssues: ["이슈","Issues"],
    activityRepoPRs: ["PR","Pull requests"],
    activityFilterRepo: ["이 저장소의 기록 보기","Show changes from this repository"],
    activityPages: ["최근 Pages 기록","Latest Pages record"],
    activityPagesUnknown: ["최근 배포 기록을 수집하지 못했어요.","No deployment record has been collected."],
    activityPagesSuccess: ["성공","Succeeded"],
    activityPagesPending: ["진행 중","In progress"],
    activityPagesOther: ["상태 확인","View status"],
    galleryTitle: ["게임 속 캠퍼스","Inside the game"],
    galleryNote: ["배포된 게임을 브라우저로 열고 하늘 높이 시점을 옮겨 찍은 화면입니다(2026년 12월 6일, 건물과 모델을 다 불러온 뒤). 화면 안내는 가렸습니다.","Taken from the live games in a browser with the camera lifted high above campus (Dec 6, 2026, after every building and model finished loading). The on-screen UI is hidden."],
    gallerySnu: ["관악 RPG 캠퍼스 플레이 화면","Gwanak RPG gameplay"],
    galleryKaist: ["KAIST RPG E19 건물 렌더링","KAIST RPG E19 in-game render"],
    workshopTitle: ["함께 만든 변화", "Changes we made together"],
    workshopIntro: ["코드, 사진, 사연과 새로운 게임 제안이 검토되고 반영되는 과정을 확인하세요.", "Follow code, photos, stories and new games through review and implementation."],
    workshopFilter: ["진행 상태","Progress"],
    workReceived: ["접수","Received"],
    workReview: ["검토 중","In review"],
    workDone: ["반영 완료","Implemented"],
    workClosed: ["종료","Closed"],
    workshopNote: ["현황은 수집된 제안 기록입니다. 명예의 전당과 인증서는 원본 제안, 관리자 승인, 실제 반영과 이름 공개 동의를 다시 확인합니다.", "The activity list is a collected snapshot. The hall and certificates recheck the original proposal, maintainer approval, implementation and public credit consent."],
    workshopAll: ["GitHub 전체 제안 보기", "All proposals on GitHub"],
    workshopUnknown: ["제안 현황을 아직 수집하지 못했습니다. GitHub에서 확인할 수 있습니다.","Proposal data is not available yet. Check GitHub."],
    workshopEmpty: ["해당하는 제안이 없습니다.","No matching proposals."],
    workshopCredit: ["기여자","Contributor"],
    workshopSource: ["제안 원문","Issue source"],
    workshopRecent: ["최근 수집된 제안 기준","Based on recently collected proposals"],
    workshopPartial: ["최근 일부 제안만 집계했습니다.","Only a recent subset is included."],
    sCommits: ["커밋 많은 순","Most commits"],
    sStars: ["스타 많은 순","Most stars"],
    sForks: ["포크 많은 순","Most forks"],
    sContributors: ["기여자 많은 순","Most contributors"],
    sIssues: ["열린 이슈 및 PR 많은 순","Most open issues and PRs"],
    sSize: ["저장소 용량 큰 순","Largest repositories"],
    mForks: ["포크", "Forks"], mContributors: ["기여자", "Contributors"], mSize: ["저장소 용량", "Repository size"], mIssues: ["열린 이슈 및 PR", "Open issues and PRs"], outApplied: ["반영된 외부 기여", "Community contribution"], outOpen: ["검토 중인 외부 제안", "Community proposal in review"], outMore: ["외부 기여 {n}건, {p}명", "{n} community PRs from {p} people"], mUnknown: ["집계 전", "Not collected"],
    overviewTitle: ["함께 커가는 세계", "A world growing together"], campusIntro: ["익숙한 곳으로 돌아가거나, 새로운 캠퍼스에서 모험을 시작하세요.", "Return to a familiar place or begin a new campus adventure."],
    logoSources: ["학교 로고 출처 및 이용 조건", "University logo sources and terms"],
    submitIdea: ["사진과 건의 보내기","Share a photo or idea"],
    worldGenre: ["OPEN RPG / COMMUNITY WORLD", "OPEN RPG / COMMUNITY WORLD"],
    creditNote: ["사진, 지도, 이야기, 코드. 잘 아는 곳에서 시작하세요.", "Photos, maps, stories and code. Start with a place you know."],
    title: ["에타버스","ETAVERSE"],
    navCampus: ["캠퍼스", "Campuses"], navAdd: ["우리 학교 추가하기","Add your school"],
    passport: ["캠퍼스 여권", "Campus Passport"], passportShort: ["여권", "Passport"], passCover: ["CAMPUS PASSPORT", "CAMPUS PASSPORT"],
    eyebrow: ["EVERY PLACE HAS A STORY", "EVERY PLACE HAS A STORY"],
    h1a: ["우리가 함께 만드는 세계", "Worlds we make together."], h1b: ["실제 장소를,\n함께 걷는 가상 세계로.", "Real places.\nA virtual world we build together."],
    lead: ["내가 다니는 캠퍼스, 살던 마을, 익숙한 거리. 실제 위치와 모습을 바탕으로 가상 공간을 만들고, 서로의 장소를 여행합니다.", "Your campus, your hometown, a familiar street. Build virtual places from real locations and details, then explore what others have made."],
    browse: ["세계 탐험하기", "Explore the worlds"], contribute: ["기여하기","Contribute"], github: ["오픈소스 살펴보기","Explore the source"],
    random: ["랜덤 캠퍼스","Random campus"],
    randomReady: ["배포 확인된 캠퍼스 중 무작위 방문","Visit a random campus with a confirmed deployment"],
    randomUnavailable: ["배포가 확인된 캠퍼스를 기다리고 있어요.","Waiting for a confirmed campus deployment."],
    nextPending: ["아직 방문하지 않은 캠퍼스의 배포가 확인되면 다음 행선지를 추천할게요.","A new destination will be suggested once an unvisited campus has a confirmed deployment."],
    mapTitle: ["캠퍼스 지도","Campus atlas"], mapnote: ["빈 원은 미리 보기, 금색 원은 방문 기록","Hollow pins: early look. Gold: visited."], myTrip: ["내 여행길", "My trip"],
    mapLoading: ["지도를 불러오는 중이에요.", "Loading the campus map."], mapFailed: ["지도를 불러오지 못했어요. 아래 캠퍼스 목록은 이용할 수 있어요.", "Could not load the map. You can still use the campus list below."], mapRetry: ["다시 시도", "Try again"],
    campusTitle: ["캠퍼스 둘러보기","Explore campuses"],
    searchLabel: ["학교 검색", "Search campuses"], searchPh: ["학교 이름, 약칭, 캠퍼스 검색", "Search school, abbreviation or campus"], searchCount: ["{#}개 캠퍼스", "{#} campuses"], searchEmpty: ["조건에 맞는 캠퍼스가 없어요.", "No campuses match your filters."], searchEmptyHint: ["검색어를 바꾸거나 모든 캠퍼스를 다시 살펴보세요.", "Try another search or return to all campuses."], resetSearch: ["검색 및 필터 초기화", "Reset search and filters"],
    mpTitle: ["캠퍼스와 캠퍼스를 연결하는 세계","A world connecting campuses"],
    mpSoon: ["하나의 여권으로 여러 캠퍼스를 방문하고 친구와 함께 탐험하는 경험을 준비하고 있습니다. 지금은 캠퍼스마다 방문 도장을 모을 수 있습니다.","We are working toward a shared passport for exploring campuses with friends. For now, collect a stamp for each campus you visit."],
    fAll: ["전체", "All"], fVisited: ["가 본 곳", "Visited"], fNew: ["아직 안 가 본 곳", "Not visited yet"],
    sort: ["정렬", "Sort"], sName: ["가나다 순", "A to Z"], sRecent: ["최근 업데이트", "Recently updated"],
    reqTitle: ["새로운 캠퍼스 제안","Campus proposals"], reqSub: ["함께 만들고 싶은 학교에 의견을 남기고 개발에 참여해 보세요.","Share feedback on campuses you would like to see and help build them."],
    colTitle: ["같이 만들 사람을 찾아요", "Build it with us"],
    colSub: ["캠퍼스 저장소에 직접 push하며 같이 만들고 싶다면 신청해 주세요. 신청은 공개 이슈로 모이고, 관리자가 확인한 뒤 GitHub 협업자로 초대합니다.", "Want push access to a campus repo? Apply here. Applications are public issues; once a maintainer checks yours, you get a GitHub collaborator invite."],
    wkTitle: ["이번 주 캠퍼스 축제", "This week's campus festival"],
    wkSub: ["순위 대신 함께 채우는 목표예요. 도전은 매주 월요일에 바뀝니다.", "No rankings, just goals we fill together. The challenge changes every Monday."],
    wkMine: ["나의 주간 도전", "My weekly challenge"], wkGoal: ["이번 주에 이 중 {#}곳 들르기", "Visit {#} of these this week"],
    wkDone: ["이번 주 도전 완료! 도장 옆에 축제 리본이 붙었어요.", "Challenge done! A festival ribbon now sits next to your stamps."],
    wkLeft: ["남은 날", "Days left"],
    wkAll: ["다 같이 목표", "Together goal"], wkAllSub: ["이번 주 모든 캠퍼스에 올라온 업데이트(커밋) 합계", "Updates (commits) pushed to every campus this week"],
    wkEach: ["캠퍼스마다 이번 주 업데이트, 가나다 순", "This week's updates per campus, A to Z"], wkNone: ["아직 이번 주 업데이트가 없어요.", "No updates yet this week."],
    wkOnline: ["지금 캠퍼스에 있는 사람 {#}명", "{#} people on campus now"],
    plazaJoin: ["👥 광장에 {#}명, 같이 들어가기", "👥 {#} in the plaza, join them"],
    frOn: ["🟢 지금 놀고 있는 친구 {#}명", "🟢 Friends playing now: {#}"], frJoin: ["같이 하기", "Join"], frIn: ["{s}에서", "at {s}"],
    frNone: ["현재 접속 위치를 공유하는 친구가 없어요.", "No friends are sharing their location right now."],
    frLoading: ["친구 접속 현황을 확인하는 중이에요.", "Checking which friends are playing…"],
    frUnavailable: ["친구 접속 현황을 확인할 수 없어요.", "Friend presence is temporarily unavailable."],
    wkVisits: ["이번 주 캠퍼스 방문 {#}번", "{#} campus visits this week"], wkVisitsSub: ["한 사람이 한 캠퍼스에 들르면 한 번, 모두 함께 쌓는 숫자예요.", "One person dropping by one campus counts once. We fill this together."],
    th0: ["북쪽으로", "Head north"], th0d: ["지도에서 가장 북쪽에 있는 캠퍼스들", "The northernmost campuses on the map"],
    th1: ["남쪽으로", "Head south"], th1d: ["지도에서 가장 남쪽에 있는 캠퍼스들", "The southernmost campuses on the map"],
    th2: ["해 뜨는 쪽", "Toward the sunrise"], th2d: ["동쪽 끝에 가까운 캠퍼스들", "Campuses toward the east coast"],
    th3: ["해 지는 쪽", "Toward the sunset"], th3d: ["서쪽 바다에 가까운 캠퍼스들", "Campuses toward the west coast"],
    th4: ["바다 냄새", "Sea breeze"], th4d: ["바다가 가까운 캠퍼스들", "Campuses close to the sea"],
    th5: ["처음 가 보는 곳", "Somewhere new"], th5d: ["아직 도장이 없는 캠퍼스 아무 곳이나", "Any campus you have no stamp for yet"],
    th6: ["이웃 마실", "Visit the neighbors"], th6d: ["마지막으로 간 캠퍼스와 가까운 곳들", "Campuses near the last one you visited"],
    navTut: ["AI활용 기여 튜토리얼", "AI contribution tutorial"],
    aiTut: ["AI활용 기여 튜토리얼", "AI contribution tutorial"],
    aiGuideT: ["AI와 함께 고쳐 보세요", "Improve it with AI"],
    aiGuideP: ["코딩을 몰라도 괜찮아요. 코드를 ChatGPT나 Claude에게 건네고 말로 부탁하는 방법, 바로 쓸 수 있는 부탁 문장, 확인하고 보내는 법까지 한 페이지에 정리했어요.", "No coding background needed. One page covers handing the code to ChatGPT or Claude, ready-made prompts, and how to check and send your change."],
    aiGuideBtn: ["튜토리얼 보기 →", "Open the tutorial →"],
    navCollab: ["협업 신청", "Join the crew"],
    colApply: ["협업자 신청하기", "Apply as a collaborator"],
    colNote: ["GitHub 아이디와 신청 내용은 공개됩니다. 이메일, 전화번호, 실명은 적지 말아 주세요.", "Your GitHub username and application are public. Please leave out email, phone and real name."],
    colEmpty: ["아직 신청이 없어요. 첫 번째 협업자가 되어 주세요.", "No applications yet. Be the first."],
    colNew: ["신청", "Applied"], colOk: ["확인함", "Approved"], colInv: ["초대함", "Invited"], colAny: ["어디든", "Anywhere"],
    joinTitle: ["당신의 제안으로 세계가 확장됩니다","Your ideas shape the world"],
    j1t: ["당신의 방식으로 기여하기", "Contribute in your own way"], j1: ["사진, 사연과 블로그, AI로 만든 코드, 번역과 버그 재현까지. 출처와 이용 허락을 함께 남겨 주세요.", "Share photos, stories, blogs, AI-assisted code, translations or reproducible bugs. Include sources and permission."],
    j2t: ["안전하게 검토하고 만들기", "Review and build with care"], j2: ["AI와 관리자가 전체 수용, 안전한 부분 수용 또는 거절로 검토하고, 실제 플레이와 기존 세계의 호환성을 확인합니다.", "AI and maintainers may accept, adapt safe parts, or decline. Accepted changes are checked for playability and compatibility."],
    j3t: ["반영 기록, 명예의 전당과 인증서", "Implementation, recognition and certificates"], j3: ["원본 제안, 관리자 확인, 반영 커밋과 공개 이름 동의가 연결되면 명예의 전당과 기여 인증서에서 확인할 수 있어요.", "A proposal, maintainer approval, implementation evidence and public credit consent form a record you can verify in the hall and certificate."],
    foot1: ["에타버스는 실제 장소를 함께 가상 세계로 만드는 비공식 오픈소스 프로젝트입니다. 각 기관을 대표하지 않으며 학교 로고는 식별 목적으로 사용합니다.", "ETAVERSE is an unofficial open-source project for building virtual worlds from real places. It represents no institution; school logos are used for identification."],
    foot2: ["캠퍼스 지도 © OpenStreetMap contributors (ODbL). 전국 지도 Natural Earth. 현황은 GitHub에서 한 시간마다 모읍니다.", "Campus maps © OpenStreetMap contributors (ODbL). Country map from Natural Earth. Status is collected from GitHub every hour."],
    pName: ["이름 (12자)", "Name (12 chars)"], pColor: ["색", "Color"], stamps: ["방문 도장", "Stamps"], done: ["닫기", "Close"],
    stampVisited: ["방문함", "Visited"], stampUnvisited: ["미방문", "Not visited"], customColor: ["직접 색 선택", "Custom color"],
    play: ["플레이", "Play"], code: ["코드", "Code"], idea: ["제안하기","Suggest"], visited: ["방문함", "VISITED"],
    stCampus: ["캠퍼스", "campuses"], stCommits: ["커밋", "commits"], stStars: ["별", "stars"], stIssues: ["열린 이슈", "open issues"], stDeploy: ["배포 정상", "deploys green"], stMe: ["내 도장", "my stamps"],
    dOk: ["최근 배포 성공", "Last deploy succeeded"], dRun: ["배포 중", "Deploying"], dBad: ["최근 배포 실패", "Last deploy failed"], dUnk: ["배포 미확인", "Deploy unverified"],
    upd: ["현황 갱신", "Status updated"],
    nextGo: ["다음 행선지로 {s} 어때요?", "How about {s} next?"], allDone: ["모든 캠퍼스 도장을 모았어요!", "You collected every campus stamp!"],
    online: ["지금 {#}명이 캠퍼스를 걷고 있어요.", "{#} people are walking campuses right now."],
    onlineZero: ["지금 접속 중인 플레이어가 없어요.", "No players online right now."],
    onlineUnavailable: ["실시간 접속 현황을 확인할 수 없어요. 게임은 개별 캠퍼스에서 이용할 수 있습니다.", "Live presence is unavailable. You can still open the individual campus games."],
    namePh: ["예: 관악새내기", "e.g. Freshie"],
    addCardT: ["다음 캠퍼스는 우리 학교","Your campus could be next"], addCardP: ["새로운 캠퍼스를 제안하거나 직접 개발에 참여해 보세요.","Suggest a new campus or help build it yourself."],
    addEyebrow: ["NEW CAMPUS", "NEW CAMPUS"], addTitle: ["우리 학교 추가하기", "Add your school"],
    addSub: ["학교 이름과 캠퍼스의 특징을 알려 주세요. GitHub에 공개 제안으로 등록해 함께 개발할 수 있습니다.","Tell us about your school and its distinctive places. Your public GitHub proposal can help others build it with you."],
    aName: ["학교 이름", "School name"], aEn: ["영문 이름", "English name"], aCampus: ["캠퍼스", "Campus"], aColor: ["학교 색", "School color"], aMotif: ["명물 그림", "Landmark motif"],
    aPlaces: ["꼭 넣고 싶은 장소와 이야기", "Places and stories to include"], aHow: ["만드는 방법", "How to build it"],
    aHow1: ["만들어 주세요", "Please build it"], aHow2: ["제가 직접 만들어 볼게요", "I will try building it myself"],
    aNote: ["GitHub 이슈 화면이 열려요. 로그인 후 제출하면 끝.", "Opens a GitHub issue form. Sign in and submit."],
    aSubmit: ["신청서 만들기", "Create request"], preview: ["미리 보기", "Preview"],
    pvName: ["우리 학교", "Your school"], pvCampus: ["본캠퍼스", "Main campus"], pvBlurb: ["여기에 우리 학교 이야기가 들어갑니다. 정문, 도서관, 학식, 그리고 우리만 아는 지름길까지.", "Your school's story goes here. The gate, the library, the cafeteria and the shortcuts only students know."],
    pvSoon: ["준비 중", "Coming soon"],
    tplHint: ["템플릿 저장소에서 시작하면 지도와 엔진이 이미 들어 있어요: {s}", "Start from the template repository with the map pipeline and engine ready: {s}"],
    votes: ["표", "votes"],
    wip: ["준비 중", "In progress"], wipBlurb: ["캠퍼스의 지도, 건물과 게임 콘텐츠를 준비하고 있습니다. 구현하고 싶은 장소와 이야기를 제안해 주세요.","The campus map, buildings and game content are in development. Suggest places and stories to include."],
    preview2: ["미리 보기", "Early look"]
  };
  function t(k) { var v = T[k]; return v ? v[lang === "en" ? 1 : 0] : k; }
  function fmt(k, s) { return t(k).replace("{s}", s).replace("{#}", s); }
  function ago(iso) {
    var s = (Date.now() - Date.parse(iso)) / 1000;
    if (!iso || !isFinite(s)) return "";
    if (s < 60) return lang === "en" ? "just now" : "방금";
    var u = [[60, "분", "m"], [60, "시간", "h"], [24, "일", "d"], [30, "달", "mo"], [12, "년", "y"]], n = s / 60, i = 0;
    while (i < u.length - 1 && n >= u[i + 1][0]) { n /= u[i + 1][0]; i++; }
    n = Math.floor(n);
    return lang === "en" ? n + u[i][2] + " ago" : n + u[i][1] + " 전";
  }

  var games = [], owner = "yj-yu", hubRepo = "univ-rpg", status = {}, live = {}, geo = null, filter = "all", searchQuery = "", sortBy = validSort(store.get("univ.sort3")), counts = {}, requests = null, collab = null, template = null, activityModel = null, activityStatusUnavailable = false, activityWorldsUnavailable = false, activityLoadFailed = false;
  var NUDGE = { snu: [-4, 4], uos: [4, -4], kaist: [9, -3], chungnam: [-9, 3] };
  var LABEL = { snu: [-12, 16, "end"], uos: [12, -6, "start"], chungnam: [-14, 5, "end"], jbnu: [-14, 5, "end"], chonnam: [-14, 5, "end"] };
  var ICON = {
    star: '<svg viewBox="0 0 16 16"><path d="m8 1.5 2 4.1 4.5.6-3.3 3.2.8 4.5L8 11.8 4 13.9l.8-4.5L1.5 6.2 6 5.6z" fill="currentColor"/></svg>',
    commit: '<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="3" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M1 8h4m6 0h4" stroke="currentColor" stroke-width="1.6"/></svg>',
    issue: '<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="8" cy="8" r="1.6" fill="currentColor"/></svg>',
    clock: '<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M8 4.5V8l2.4 1.6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>'
  };

  function g18(g) { return g[lang] || g.ko; }
  function st(g) { var s = Object.assign({}, status[g.repo] || {}), l = g.repo && live[g.repo.toLowerCase()]; if (l) { s.stars = l.stars; s.issues = l.issues; if (!s.pushed || l.pushed > s.pushed) s.pushed = l.pushed; } return s; }
  function emb(g, size) {
    var x = g18(g), label = x.short || x.name || "", logo = g.logo;
    var safe = logo && /^(?:logos\/[\w-]+\.(?:png|svg|jpg)$|https:\/\/(?:(?:www\.)?studyinkorea\.go\.kr\/file\/imgpreview3\.do\?|upload\.wikimedia\.org\/wikipedia\/(?:commons|en)\/|www\.kunsan\.ac\.kr\/images\/|www\.mmu\.ac\.kr\/images\/|www\.knsu\.ac\.kr\/_res\/|www\.gknu\.ac\.kr\/data\/|fund\.hknu\.ac\.kr\/sites\/kor\/images\/|www\.scnu\.ac\.kr\/images\/|www\.gnu\.ac\.kr\/images\/))/.test(logo.url || "");
    safe = safe && !failedLogos[logo.url];
    var wide = safe && logo.w && logo.h && logo.w / logo.h > 2.2;
    return '<span class="school-logo' + (safe ? ' has-logo' : '') + (wide ? ' wide' : '') + '" style="--logo-size:' + (size || 64) + 'px">' +
      (safe ? '<img src="' + esc(logo.url) + '" alt="' + esc(x.name) + '" loading="lazy" decoding="async" referrerpolicy="no-referrer">' : '') +
      '<span class="school-name-fallback">' + esc(label) + '</span></span>';
  }
  var failedLogos = Object.create(null);
  document.addEventListener("error", function (e) {
    if (e.target && e.target.matches && e.target.matches(".school-logo img")) {
      failedLogos[e.target.getAttribute("src")] = true;
      e.target.parentElement.classList.remove("has-logo"); e.target.remove();
    }
  }, true);
  function byId(id) { for (var i = 0; i < games.length; i++) if (games[i].id === id) return games[i]; return null; }

  function applyText() {
    document.documentElement.lang = lang;
    document.title = t("title") + (lang === "en" ? " | Virtual worlds from real places" : " | 실제 장소를 함께 만드는 가상 세계");
    document.querySelectorAll("[data-i]").forEach(function (el) { el.textContent = t(el.getAttribute("data-i")); });
    $("langBtn").textContent = lang === "en" ? "한국어" : "EN";
    $("headerNav").setAttribute("aria-label", t("headerNavLabel"));
    $("campusFilters").setAttribute("aria-label", t("filterLabel"));
    $("stats").setAttribute("aria-label", t("statsLabel"));
    $("activityAside").setAttribute("aria-label", t("activityRepoLabel"));
    $("addClose").setAttribute("aria-label", t("done"));
    $("pName").placeholder = t("namePh");
    $("campusSearch").placeholder = t("searchPh");
    $("map").setAttribute("aria-label", t("mapTitle"));
    document.querySelectorAll("[data-alt]").forEach(function (el) { el.alt = t(el.getAttribute("data-alt")); });
  }

  /* ---------- 지도 ---------- */
  function proj(lon, lat) { return [(lon - geo.W[0]) * geo.k * geo.S, (geo.H[1] - lat) * geo.S]; }
  function pt(g) { var o = proj(g.lon, g.lat), n = NUDGE[g.id] || [0, 0]; return [+(o[0] + n[0]).toFixed(1), +(o[1] + n[1]).toFixed(1)]; }
  /* 비동기 현황 갱신으로 DOM을 다시 그려도 키보드 탐색 위치를 잃지 않는다. */
  function focusIn(root) {
    var active = document.activeElement;
    return active && root.contains(active) ? active : null;
  }
  function restoreFocus(target) {
    if (target) target.focus({ preventScroll: true });
  }
  function findById(root, selector, id) {
    return Array.from(root.querySelectorAll(selector)).find(function (el) { return el.dataset.id === id; });
  }
  function cardFocusKey(el) {
    if (!el) return null;
    if (el.matches(".add-card")) return { add: true };
    if (el.id === "resetCampusSearch") return { reset: true };
    var card = el.closest(".card[data-id]");
    if (!card) return null;
    var action = [".card-gallery", ".badge", ".plazamark", ".play", ".acts a:nth-child(2)", ".acts a:nth-child(3)"].find(function (selector) { return el.matches(selector); });
    return action ? { id: card.dataset.id, action: action } : null;
  }
  function restoreCardFocus(grid, key) {
    if (!key) return;
    var card = key.add || key.reset ? null : findById(grid, ".card[data-id]", key.id);
    var target = key.reset ? $("resetCampusSearch") : key.add ? grid.querySelector(".add-card") : card && (card.querySelector(key.action) || card.querySelector(".play"));
    restoreFocus(target || $("campusSearch"));
  }
  function mapPinLabel(g) { return g18(g).name + " / " + t(playLabel(g)); }
  function drawMap() {
    if (!geo || !campusCollectionOpen()) return;
    var svg = $("map"), p = Passport.get(), h = "";
    var active = focusIn(svg), pin = active && active.closest(".pin"), focusedId = pin && pin.dataset.id;
    var insets = games.filter(function (g) { return g.mapInset; });
    svg.setAttribute("viewBox", "70 10 " + (geo.w - 90) + " " + (geo.h - 10 + insets.length * 55));
    h += '<path class="kp" d="' + esc(geo.paths.kp) + '"/><path class="kr" d="' + esc(geo.paths.kr) + '"/>';
    var trip = Object.keys(p.stamps).filter(function (id) { var g = byId(id); return g && !g.mapInset; }).sort(function (a, b) { return p.stamps[a].first - p.stamps[b].first; });
    if (trip.length > 1) h += '<polyline class="route" points="' + trip.map(function (id) { return pt(byId(id)).join(","); }).join(" ") + '"/>';
    games.filter(function (g) { return !g.mapInset; }).forEach(function (g) {
      var q = pt(g), o = proj(g.lon, g.lat), lb = LABEL[g.id] || [12, 5, "start"];
      if (NUDGE[g.id]) h += '<line class="lead" x1="' + o[0].toFixed(1) + '" y1="' + o[1].toFixed(1) + '" x2="' + q[0] + '" y2="' + q[1] + '"/>';
      h += '<g class="pin' + (canRecommend(g) ? "" : " wip") + (p.stamps[g.id] ? " visited" : "") + (visible(g) ? "" : " dim") + '" data-id="' + g.id + '" style="--c:' + g.color + '" tabindex="0" role="link" aria-label="' + esc(mapPinLabel(g)) + '"><title>' + esc(mapPinLabel(g)) + '</title>' +
        '<circle class="halo" cx="' + q[0] + '" cy="' + q[1] + '" r="18"/><circle class="dot" cx="' + q[0] + '" cy="' + q[1] + '" r="8"/>' +
        '<text x="' + (q[0] + lb[0]) + '" y="' + (q[1] + lb[1]) + '" text-anchor="' + lb[2] + '">' + esc(g18(g).short) + (counts[g.id] ? " 👥" + counts[g.id] : "") + "</text></g>";
    });
    insets.forEach(function (g, i) {
      var y = geo.h + 7 + i * 55, x = 85, w = geo.w - 120;
      h += '<g class="pin overseas' + (canRecommend(g) ? '' : ' wip') + (p.stamps[g.id] ? ' visited' : '') + (visible(g) ? '' : ' dim') + '" data-id="' + esc(g.id) + '" style="--c:' + g.color + '" tabindex="0" role="link" aria-label="' + esc(mapPinLabel(g)) + '"><title>' + esc(mapPinLabel(g)) + '</title>' +
        '<rect class="inset-bg" x="' + x + '" y="' + y + '" width="' + w + '" height="45" rx="9"/>' +
        '<circle class="dot" cx="' + (x + 23) + '" cy="' + (y + 22) + '" r="7"/>' +
        '<text class="inset-name" x="' + (x + 40) + '" y="' + (y + 19) + '">' + esc(g18(g).name) + '</text>' +
        '<text class="inset-location" x="' + (x + 40) + '" y="' + (y + 34) + '">' + esc(g18(g).campus) + ' / USA</text>' +
        '<path class="inset-arrow" d="M' + (x+w-27) + ' ' + (y+16) + 'l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g>';
    });
    svg.innerHTML = h;
    if (focusedId) restoreFocus(findById(svg, ".pin[data-id]", focusedId) || $("campusSearch"));
  }

  /* ---------- 현황, 띠, 카드 ---------- */
  function deploymentConfirmed(s) {
    return !!(s && s.deploy && s.deploy.status === "completed" && s.deploy.conclusion === "success");
  }
  function canRecommend(g) { return !g.wip && deploymentConfirmed(st(g)); }
  function playLabel(g) { return g.wip || !deploymentConfirmed(st(g)) ? "preview2" : "play"; }
  function recommendationPool(list, stamps, allowRepeat) {
    var ready = list.filter(canRecommend), left = ready.filter(function (g) { return !stamps[g.id]; });
    return left.length || !allowRepeat ? left : ready;
  }
  function drawStats() {
    if (activityLoadFailed) { $("stats").textContent = t("activityLoadError"); return; }
    if (activityModel) {
      var summary = activityModel.summary, total = summary.repositoryCount;
      var cells = [["repositoryCount", "activityRepos"], ["week", "activityWeek"], ["commits", "activityCommits"], ["issues", "activityIssues"]];
      $("stats").innerHTML = cells.map(function (cell) {
        var metric = cell[0] === "repositoryCount" ? {value:total, known:total, total:total} : summary[cell[0]];
        var unknown = metric.value === null, detail = unknown ? t("mUnknown") : metric.known < metric.total ? fmt("activityPartial", metric.known + " / " + metric.total) : "";
        var amount = unknown ? "—" : metric.value.toLocaleString(lang === "en" ? "en-US" : "ko-KR");
        if (cell[0] === "repositoryCount" && activityWorldsUnavailable) { amount += "+"; detail = t("activityDirectoryCount"); }
        return '<div class="stat"><b' + (unknown ? ' aria-label="' + esc(t("mUnknown")) + '"' : '') + '>' + esc(amount) + '</b><span>' + esc(t(cell[1])) + '</span>' + (detail ? '<small>' + esc(detail) + '</small>' : '') + '</div>';
      }).join("");
      var partial = cells.slice(1).some(function (cell) { var metric = summary[cell[0]]; return metric.value === null || metric.known < metric.total; });
      $("activityCoverage").textContent = t(activityWorldsUnavailable ? "activityDirectoryPartial" : "activityScope") + " " + (partial ? t("activityPartialNote") + " " : "") + (activityModel.generated ? fmt("feedStamp", activityDate(activityModel.generated)) : "");
    }
    $("campusCount").textContent = games.length;
    var random = $("randomBtn"), ready = games.some(canRecommend);
    random.disabled = !ready;
    random.title = t(ready ? "randomReady" : "randomUnavailable");
    random.setAttribute("aria-label", random.title);
  }
  function drawMarquee() {
    if (!campusCollectionOpen()) return;
    var one = games.slice().sort(byName).map(function (g) { return '<a tabindex="-1" href="' + esc(g.url) + '" data-play="' + g.id + '" title="' + esc(mapPinLabel(g)) + '">' + emb(g, 96) + "</a>"; }).join("");
    $("marquee").innerHTML = one + one;
  }
  function badge(s) {
    var d = s.deploy;
    if (!d) return '<span class="badge unk">' + esc(t("dUnk")) + "</span>";
    var cls = d.status !== "completed" ? "run" : d.conclusion === "success" ? "ok" : "bad", k = cls === "run" ? "dRun" : cls === "ok" ? "dOk" : "dBad";
    return '<a class="badge ' + cls + '" href="' + esc(d.url) + '" target="_blank" rel="noopener">' + esc(t(k)) + "</a>";
  }
  function searchKey(s) { return String(s || "").normalize("NFKC").toLowerCase().replace(/[\s_-]+/g, ""); }
  function visible(g) {
    var v = !!Passport.get().stamps[g.id];
    if (filter === "visited" && !v || filter === "new" && v) return false;
    if (!searchQuery) return true;
    var names = [g.repo, g.id];
    [g.ko, g.en].forEach(function (x) { if (x) names.push(x.name, x.short, x.campus); });
    return names.some(function (x) { return searchKey(x).includes(searchQuery); });
  }
  /* 학교 이름은 동일 지표의 보조 정렬이다. 기본은 열린 이슈 및 PR 많은 순이다. */
  function byName(a, b) { var x = g18(a), y = g18(b); return (x.sort || x.name).localeCompare(y.sort || y.name, lang === "en" ? "en" : "ko"); }

  var galleryGame=null,galleryIndex=0,galleryFocus=null;
  function captures(g){return (Array.isArray(g.screenshots)?g.screenshots:[]).filter(function(s){return s&&/^screenshots\/[a-z0-9_-]+\.(png|webp|jpe?g)$/i.test(s.src||"")&&/^https:\/\/github\.com\/yj-yu\/[\w-]+\/blob\/[a-f0-9]{40}\//.test(s.source||"");});}
  function shotCaption(s){return (lang==="en"?s.en:s.ko)||s.ko||s.en||"";}
  function shotKind(s){return t(s.kind==="render"?"galleryRender":"galleryGameplay");}
  function galleryLabel(g){return t("galleryOpen")+" / "+g18(g).name;}
  var galleryAllOpen=false;
  /* 첫 화면에는 커밋이 많은 4곳만, 나머지는 전체 보기로 (사용자 결정) */
  function drawGallery(){
    if(!communityDetailsOpen())return;
    var grid=$("galleryGrid"),active=document.activeElement;
    var focused=grid.contains(active)?active:null;
    var focusedId=focused&&focused.dataset.gallery;
    var all=games.filter(function(g){return captures(g).length;}).sort(function(a,b){return ((st(b).commits||0)-(st(a).commits||0))||byName(a,b);});
    var list=galleryAllOpen?all:all.slice(0,4);
    var more=all.length>4?'<p class="gallery-more"><button type="button" class="btn" id="galleryMore" aria-expanded="'+galleryAllOpen+'" aria-controls="galleryGrid">'+esc(galleryAllOpen?t("galleryLess"):fmt("galleryAll",all.length))+'</button></p>':"";
    grid.innerHTML=(list.length?list.map(function(g){var ss=captures(g),x=g18(g),s=ss[0];return '<button type="button" class="gallery-cover" data-gallery="'+esc(g.id)+'" aria-label="'+esc(galleryLabel(g))+'"><img src="'+esc(s.src)+'" width="1280" height="720" alt="'+esc(shotCaption(s))+'" loading="lazy" decoding="async"><span class="gallery-type">'+esc(shotKind(s))+'</span><span class="gallery-cover-copy"><span><small>'+esc(x.campus)+'</small><strong>'+esc(x.name)+'</strong></span><span class="gallery-count">'+esc(fmt("galleryCount",ss.length))+' ↗</span></span></button>';}).join(""):'<p class="activity-note">'+esc(t("galleryEmpty"))+'</p>')+more;
    var mb=$("galleryMore");
    if(mb)mb.onclick=function(){
      galleryAllOpen=!galleryAllOpen;
      drawGallery();
      // 펼친 뒤에는 새로 보이는 첫 캡처부터 탐색할 수 있게 한다.
      var next=galleryAllOpen?grid.querySelectorAll(".gallery-cover")[4]:$("galleryMore");
      if(next)next.focus();
    };
    if(focused){
      var restored=focusedId&&Array.from(grid.querySelectorAll(".gallery-cover")).find(function(b){return b.dataset.gallery===focusedId;});
      var target=restored||mb||grid.querySelector(".gallery-cover");
      if(target)target.focus({preventScroll:true});
    }
  }
  function cardGallery(g){var ss=captures(g);if(!ss.length)return '<div class="card-nocover" aria-hidden="true"><span>'+esc(g18(g).name)+'</span></div>';return '<button type="button" class="card-gallery" data-gallery="'+esc(g.id)+'" aria-label="'+esc(galleryLabel(g))+'"><img src="'+esc(ss[0].src)+'" width="1280" height="720" alt="" loading="lazy" decoding="async"'+'><span class="cover-chip"><b>'+esc(t("galleryOpen"))+'</b><small>'+esc(fmt("galleryCount",ss.length))+'</small></span></button>';}
  function showShot(n){if(!galleryGame)return;var ss=captures(galleryGame);if(!ss.length)return;galleryIndex=(n+ss.length)%ss.length;var s=ss[galleryIndex],img=$("galleryImage"),thumbs=$("galleryThumbs"),hadThumbFocus=!!focusIn(thumbs);$("galleryError").hidden=true;img.hidden=false;img.alt=shotCaption(s);img.src=s.src;$("gallerySchool").textContent=g18(galleryGame).name;$("galleryCaption").textContent=shotCaption(s);$("galleryKind").textContent=shotKind(s);$("gallerySource").href=s.source;$("galleryPage").textContent=(galleryIndex+1)+" / "+ss.length;$("galleryPrev").setAttribute("aria-label",t("galleryPrev"));$("galleryNext").setAttribute("aria-label",t("galleryNext"));$("galleryPrev").disabled=$("galleryNext").disabled=ss.length<2;$("galleryPlay").href=galleryGame.url+(lang==="en"?"?lang=en":"");$("galleryPlay").setAttribute("data-play",galleryGame.id);var playText=$("galleryPlay").querySelector("[data-i]");playText.setAttribute("data-i",playLabel(galleryGame));playText.textContent=t(playLabel(galleryGame));thumbs.innerHTML=ss.map(function(s,i){return '<button type="button" data-shot="'+i+'" aria-pressed="'+(i===galleryIndex)+'" aria-label="'+esc(t("galleryImage")+" "+(i+1)+": "+shotCaption(s))+'"><img src="'+esc(s.src)+'" width="1280" height="720" alt="" loading="lazy" decoding="async"></button>';}).join("");if(hadThumbFocus){var current=thumbs.querySelector('[data-shot="'+galleryIndex+'"]');if(current)current.focus();}}
  function openGallery(id,trigger){var g=byId(id);if(!g||!captures(g).length)return;galleryGame=g;galleryFocus=trigger;showShot(0);openDlg($("galleryDlg"));$("galleryDlg").querySelector(".gallery-close").focus();}
  $("galleryImage").addEventListener("error",function(){this.hidden=true;$("galleryError").hidden=false;});
  $("galleryPrev").onclick=function(){showShot(galleryIndex-1);};$("galleryNext").onclick=function(){showShot(galleryIndex+1);};
  $("galleryThumbs").onclick=function(e){var b=e.target.closest("[data-shot]");if(!b)return;showShot(Number(b.dataset.shot));};
  $("galleryDlg").addEventListener("keydown",function(e){if(!e.altKey&&!e.ctrlKey&&!e.metaKey&&(e.key==="ArrowLeft"||e.key==="ArrowRight")&&galleryGame&&captures(galleryGame).length>1){e.preventDefault();showShot(galleryIndex+(e.key==="ArrowLeft"?-1:1));}});
  function restoreGalleryFocus(id, trigger) {
    if (trigger && trigger.isConnected) { trigger.focus(); return; }
    if (!id || !trigger) return;
    // 실시간 현황 갱신으로 카드가 교체되어도 원래 열었던 영역으로 돌아간다.
    var fromCard = trigger.classList.contains("card-gallery");
    var root = $(fromCard ? "grid" : "galleryGrid");
    var replacement = Array.from(root.querySelectorAll("[data-gallery]")).find(function (el) {
      return el.dataset.gallery === id;
    });
    var target = replacement || $(fromCard ? "campusSearch" : "galleryMore") || root.querySelector(".gallery-cover");
    if (target) target.focus();
  }
  $("galleryDlg").addEventListener("close",function(){
    var id=galleryGame&&galleryGame.id, trigger=galleryFocus;
    galleryGame=null;galleryFocus=null;
    restoreGalleryFocus(id,trigger);
  });

  function card(g, opt) {
    opt = opt || {};
    var x = g18(g), s = opt.preview ? {} : st(g), repo = "https://github.com/" + owner + "/" + g.repo, got = !opt.preview && Passport.get().stamps[g.id];
    var vars = "--c:" + g.color + ";--c2:" + Emblem.shade(g.color, 0.22) + ";--c3:" + Emblem.shade(g.color, -0.35);
    return '<article class="card' + (g.wip ? " wip" : "") + '" data-id="' + esc(g.id) + '" style="' + vars + '">' +
      (opt.preview ? "" : cardGallery(g)) + '<div class="card-head"><div class="em">' + emb(g, 84) + '</div><div class="body"><div class="cp">' + esc(x.campus) + '</div><div class="nm">' + esc(x.name) + (counts[g.id] ? " (" + counts[g.id] + ")" : "") + '<small>' + esc(lang === "en" ? g.ko.name : (g.en && g.en.name)) + '</small></div></div></div>' +
      '<div class="card-flags">' + (g.wip ? '<span class="wipmark">' + esc(t("wip")) + '</span>' : '') + (got ? '<span class="stampmark">' + esc(t("visited")) + ' ' + new Date(got.first).toISOString().slice(5, 10).replace("-", ".") + '</span>' : '') +
        (!opt.preview && plaza[g.id] ? '<a class="plazamark" href="' + esc(g.url + "?room=plaza&autojoin=1" + (lang === "en" ? "&lang=en" : "")) + '" data-play="' + g.id + '">' + esc(fmt("plazaJoin", plaza[g.id])) + '</a>' : '') + '</div>' +
      '<div class="lower"><p class="blurb">' + esc(x.blurb || (g.wip ? t("wipBlurb") : "")) + "</p>" +
        (opt.preview ? '<div class="meta"><span class="badge unk">' + esc(t("pvSoon")) + "</span></div>" :
        '<div class="meta">' + badge(s) +
          "<span title=\"commits\">" + ICON.commit + (s.commits != null ? s.commits.toLocaleString() : "…") + "</span>" +
          "<span title=\"" + esc(t("mIssues")) + "\">" + ICON.issue + (s.issues != null ? s.issues : "…") + "</span>" +
          (s.pushed ? "<span>" + ICON.clock + esc(ago(s.pushed)) + "</span>" : "") + "</div>" +
        metricLine(s) + '<div class="last">' + (s.last ? "<code>" + esc(s.last.sha) + "</code> " + esc(ago(s.last.date)) + '<div class="msg">' + esc(s.last.msg) + "</div>" : "&nbsp;") + "</div>" + outsideLine(s)) +
        (opt.preview ? "" : '<div class="acts"><a class="play" href="' + esc(g.url) + (lang === "en" ? "?lang=en" : "") + '" data-play="' + g.id + '">▶ ' + esc(t(playLabel(g))) + "</a>" +
          '<a href="' + repo + '" target="_blank" rel="noopener">' + esc(t("code")) + "</a>" +
          '<a href="https://github.com/' + owner + '/' + hubRepo + '/issues/new?template=world-update.yml&amp;campus=' + encodeURIComponent(x.name) + '&amp;title=' + encodeURIComponent("[World update] " + x.name + " — ") + '" target="_blank" rel="noopener">' + esc(t("idea")) + "</a></div>") +
      "</div></article>";
  }
  // One highlight per campus: the latest outside pull request that was applied, else one still in review.
  function outsideLine(s) {
    var o = s.outside, top = o && o.top;
    if (!top || typeof top.url !== "string" || top.url.indexOf("https://github.com/" + owner.toLowerCase() + "/") !== 0) return "";
    var total = (o.applied || 0) + (o.open || 0);
    return '<a class="outside" href="' + esc(top.url) + '" target="_blank" rel="noopener" title="' + esc(t("outMore").replace("{n}", total).replace("{p}", o.people || 1)) + '">' +
      '<span class="outside-k">' + esc(t(top.state === "applied" ? "outApplied" : "outOpen")) + '</span>' +
      '<span class="outside-t">#' + esc(top.n) + ' ' + esc(top.title) + '</span><span class="outside-by">@' + esc(top.login) + (total > 1 ? " +" + (total - 1) : "") + '</span></a>';
  }
  function validSort(key) { return ["name","recent","commits","contributors","issues","size"].indexOf(key) >= 0 ? key : "issues"; }
  function compareMetric(a, b, key, getStatus, nameCompare) {
    if (key === "name") return nameCompare(a, b);
    var x = getStatus(a), y = getStatus(b);
    var av = key === "recent" ? Date.parse(x.pushed || "") : x[key], bv = key === "recent" ? Date.parse(y.pushed || "") : y[key];
    var ak = typeof av === "number" && Number.isFinite(av), bk = typeof bv === "number" && Number.isFinite(bv);
    if (ak !== bk) return ak ? -1 : 1;
    if (ak && av !== bv) return bv - av;
    return nameCompare(a, b);
  }
  function byMetric(a, b) { return compareMetric(a, b, sortBy, st, byName); }
  function metricLine(s) {
    var key = sortBy, label = {contributors:"mContributors",size:"mSize"}[key];
    if (!label) return "";
    var n = s[key], value = typeof n === "number" && Number.isFinite(n) ? (key === "size" ? (n / 1024).toLocaleString(undefined, {maximumFractionDigits:1}) + " MB" : n.toLocaleString()) : t("mUnknown");
    return '<div class="sort-metric"><span>' + esc(t(label)) + '</span><b>' + esc(value) + '</b></div>';
  }
  function drawCards() {
    if (!campusCollectionOpen()) return;
    var list = games.slice().sort(byMetric);
    var matches = list.filter(visible);
    var grid = $("grid"), key = cardFocusKey(focusIn(grid));
    var countText = fmt("searchCount", matches.length);
    if ($("searchCount").textContent !== countText) $("searchCount").textContent = countText;
    grid.innerHTML = (matches.length ? matches.map(function (g) { return card(g); }).join("") : '<div class="search-empty"><svg viewBox="0 0 40 40" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="17" cy="17" r="10"/><path d="m24 24 9 9M13 17h8" stroke-linecap="round"/></svg><b>' + esc(t("searchEmpty")) + '</b><p>' + esc(t("searchEmptyHint")) + '</p><button type="button" class="btn" id="resetCampusSearch">' + esc(t("resetSearch")) + '</button></div>') +
      '<button class="card add-card" type="button" data-open="add"><span class="plus">+</span><b>' + esc(t("addCardT")) + "</b><p>" + esc(t("addCardP")) + "</p></button>";
    restoreCardFocus(grid, key);
  }
  function drawRequests() {
    if (!communityDetailsOpen()) return;
    if (!requests || !requests.length) { $("requests").hidden = true; return; }
    $("requests").hidden = false;
    $("reqList").innerHTML = requests.map(function (r) {
      return '<a class="req" href="' + esc(r.url) + '" target="_blank" rel="noopener">' + '<span class="school-logo"><span class="school-name-fallback">' + esc(r.name) + '</span></span>' +
        '<div><div class="nm">' + esc(r.name) + "</div><small>" + esc(t(workType[r.type] || "workTypeUpdate")) + "</small></div><span class=\"votes\">👍 " + r.votes + "</span></a>";
    }).join("");
  }
  function drawCollab() {
    if (!communityDetailsOpen()) return;
    var box = $("colList"); if (!box) return;
    if (!collab) { box.innerHTML = ""; return; }
    if (!collab.length) { box.innerHTML = '<p class="col-empty">' + esc(t("colEmpty")) + "</p>"; return; }
    box.innerHTML = collab.map(function (c) {
      var stt = c.invited ? "inv" : c.ok ? "ok" : "new";
      var where = c.any || !c.repos.length ? [t("colAny")] : c.repos.map(function (r) { var g = null; games.forEach(function (x) { if (x.repo === r) g = x; }); return g ? g18(g).short : r; });
      return '<a class="col" href="' + esc(c.url) + '" target="_blank" rel="noopener"><img src="https://github.com/' + encodeURIComponent(c.login) + '.png?size=64" alt="" width="40" height="40" loading="lazy" referrerpolicy="no-referrer">' +
        '<div><b>@' + esc(c.login) + '</b><small>' + esc(where.slice(0, 4).join(", ") + (where.length > 4 ? " +" + (where.length - 4) : "")) + "</small></div>" +
        '<span class="col-st ' + stt + '">' + esc(t(stt === "inv" ? "colInv" : stt === "ok" ? "colOk" : "colNew")) + "</span></a>";
    }).join("");
  }
  function loadCollab() {
    return cached("univ.col", 10 * 60 * 1000, "https://api.github.com/repos/" + owner + "/" + hubRepo + "/issues?labels=collaborator&state=all&per_page=60").then(function (list) {
      collab = (list || []).filter(function (it) { return !it.pull_request && it.state_reason !== "not_planned"; }).map(function (it) {
        var labels = (it.labels || []).map(function (l) { return l.name; }), raw = field(it.body, ["GitHub 아이디"]).replace(/^@/, "");
        var m = /###\s*참여하고 싶은 캠퍼스[^\n]*\n+([^#]*)/.exec(it.body || ""), picked = m ? m[1] : "";
        return { url: it.html_url, login: /^[A-Za-z0-9][A-Za-z0-9-]{0,38}$/.test(raw) ? raw : it.user.login, ok: labels.indexOf("approved") >= 0, invited: labels.indexOf("invited") >= 0,
          any: /전체|Any/.test(picked), repos: (picked.match(/[a-z0-9-]+-rpg/gi) || []).map(function (r) { return r.toLowerCase(); }) };
      }).slice(0, 30);
      drawCollab();
    }).catch(function () { collab = null; drawCollab(); });
  }
  /* ---------- 주간 축제: 순위 없이, 내 도전과 다 같이 목표 ---------- */
  var SEA = ["pknu", "kmou", "mmu", "jejunu", "inu", "kunsan", "pnu", "postech"];
  function weekInfo() {
    var KST = 9 * 3600e3, d = new Date(Date.now() + KST), dow = (d.getUTCDay() + 6) % 7;
    var start = Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() - dow) - KST;
    return { start: start, n: Math.floor((start + KST) / (7 * 864e5)), left: 7 - dow };
  }
  function theme(w, p) {
    var kr = games.filter(function (g) { return g.lat > 32 && g.lat < 39; }), k = ((w.n % 7) + 7) % 7, ids;
    function top(f, n) { return kr.slice().sort(function (a, b) { return f(b) - f(a); }).slice(0, n || 10); }
    if (k === 0) ids = top(function (g) { return g.lat; });
    else if (k === 1) ids = top(function (g) { return -g.lat; });
    else if (k === 2) ids = top(function (g) { return g.lon; });
    else if (k === 3) ids = top(function (g) { return -g.lon; });
    else if (k === 4) ids = kr.filter(function (g) { return SEA.indexOf(g.id) >= 0; });
    else if (k === 5) ids = kr.filter(function (g) { var s = p.stamps[g.id]; return !s || s.first >= w.start; });
    else { var at = byId(p.at) || byId("snu") || kr[0]; ids = top(function (g) { return -Math.hypot(g.lat - at.lat, (g.lon - at.lon) * 0.8); }, 7); }
    return { k: k, list: ids.slice().sort(byName) };
  }
  function drawWeek() {
    if (!$("wkMine") || !games.length || !communityDetailsOpen()) return;
    var p = Passport.get(), w = weekInfo(), th = theme(w, p), goal = Math.min(3, th.list.length);
    var got = th.list.filter(function (g) { var s = p.stamps[g.id]; return s && (s.last || s.first) >= w.start; }).length, done = got >= goal;
    $("wkMine").innerHTML = '<div class="wk-top"><b>' + esc(t("wkMine")) + '</b><small>' + esc(t("wkLeft")) + " " + w.left + "</small></div>" +
      '<h3>' + esc(t("th" + th.k)) + '</h3><p>' + esc(t("th" + th.k + "d")) + ". " + esc(fmt("wkGoal", goal)) + "</p>" +
      '<div class="wk-bar"><i style="width:' + Math.round(100 * Math.min(got, goal) / Math.max(1, goal)) + '%"></i><span>' + Math.min(got, goal) + " / " + goal + "</span></div>" +
      (done ? '<p class="wk-done">🎀 ' + esc(t("wkDone")) + "</p>" : "") +
      '<div class="wk-chips">' + th.list.map(function (g) { var s = p.stamps[g.id], on = s && (s.last || s.first) >= w.start;
        return '<a href="' + esc(g.url) + '" data-play="' + esc(g.id) + '" class="wk-chip' + (on ? " on" : "") + '" style="--c:' + g.color + '">' + (on ? "✓ " : "") + esc(g18(g).short) + "</a>"; }).join("") + "</div>";
    var rows = games.slice().sort(byName).map(function (g) { return { g: g, n: (status[g.repo] || {}).week || 0 }; }), total = 0;
    rows.forEach(function (r) { total += r.n; });
    var have = games.some(function (g) { return status[g.repo] && typeof status[g.repo].week === "number"; });
    var target = Math.max(100, Math.ceil(total / 100) * 100 + (total % 100 ? 0 : 100));
    $("wkAll").innerHTML = '<div class="wk-top"><b>' + esc(t("wkAll")) + "</b></div>" +
      (have ? '<h3>' + total.toLocaleString() + ' <small>/ ' + target.toLocaleString() + "</small></h3><p>" + esc(t("wkAllSub")) + "</p>" +
        '<div class="wk-bar all"><i style="width:' + Math.round(100 * total / target) + '%"></i></div>' +
        '<p class="wk-each">' + esc(t("wkEach")) + "</p>" +
        (total ? '<div class="wk-chips">' + rows.filter(function (r) { return r.n > 0; }).map(function (r) { return '<a href="#campuses" class="wk-chip n" style="--c:' + r.g.color + '">' + esc(g18(r.g).short) + " <b>" + r.n + "</b></a>"; }).join("") + "</div>" : '<p class="wk-each">' + esc(t("wkNone")) + "</p>")
        : '<p>' + esc(t("wkAllSub")) + "</p>") +
      '<div id="wkPresence"></div>';
    drawWeekPresence();
  }
  function drawUpdated() { var gen = window.__generated; $("updated").textContent = gen ? t("upd") + ": " + ago(gen) : ""; }

  /* Public GitHub snapshots. Collected commits and published versions remain distinct. */
  var feedLimit = 3, workshop = null;
  function activityDate(iso) {
    var date = new Date(iso);
    if (!Number.isFinite(date.getTime())) return "";
    return date.toLocaleString(lang === "en" ? "en-US" : "ko-KR", {year:"numeric",month:"short",day:"numeric",hour:"2-digit",minute:"2-digit",timeZone:"Asia/Seoul"}) + " KST";
  }
  function activityTitle(repository) { return repository.title[lang] || repository.title.ko || repository.fullName; }
  function activityMetric(value) {
    return Number.isSafeInteger(value) && value >= 0 ? value.toLocaleString(lang === "en" ? "en-US" : "ko-KR") : "—";
  }
  function drawActivityRepository(repository) {
    var guide = 'developers.html?lang=' + lang, root = 'https://github.com/' + owner + '/' + hubRepo;
    if (!repository) {
      $("activityRepoSummary").innerHTML = '<p class="repo-eyebrow">YOUR NEXT CONTRIBUTION</p><h3>' + esc(t("activityJoinTitle")) + '</h3><p class="repo-intro">' + esc(t("activityJoinIntro")) + '</p><div class="repo-links"><a class="btn" href="' + esc(guide) + '">' + esc(t("activityJoinGuide")) + '</a><a href="' + esc(root) + '" target="_blank" rel="noopener">' + esc(t("activityCode")) + ' ↗</a></div>';
      return;
    }
    var observed = repository.status, source = repository.sourceUrl;
    var metrics = [["week", "activityWeek"], ["commits", "activityCommits"], ["issues", "activityIssues"], ["contributors", "mContributors"]];
    var deployment = observed.deploy, deploymentLink = "", deploymentText = t("activityPagesUnknown");
    if (deployment && typeof deployment.url === "string") {
      try {
        var parsed = new URL(deployment.url), prefix = '/' + repository.id + '/actions/runs/';
        if (parsed.origin === 'https://github.com' && !parsed.username && !parsed.password && !parsed.search && !parsed.hash && parsed.pathname.toLowerCase().startsWith(prefix) && /^\d+$/.test(parsed.pathname.slice(prefix.length))) deploymentLink = parsed.href;
      } catch (_) {}
    }
    if (deploymentLink) {
      var state = deployment.status === 'completed' && deployment.conclusion === 'success' ? "activityPagesSuccess" : ["queued","in_progress","waiting","pending","requested"].indexOf(deployment.status) >= 0 ? "activityPagesPending" : "activityPagesOther";
      deploymentText = '<a href="' + esc(deploymentLink) + '" target="_blank" rel="noopener">' + esc(t("activityPages") + ': ' + t(state)) + ' ↗</a>' + (activityDate(deployment.date) ? '<br><time datetime="' + esc(deployment.date) + '">' + esc(activityDate(deployment.date)) + '</time>' : '');
    } else deploymentText = esc(deploymentText);
    $("activityRepoSummary").innerHTML = '<p class="repo-eyebrow">REPOSITORY</p><h3>' + esc(activityTitle(repository)) + '</h3><p class="repo-full-name">' + esc(repository.fullName) + '</p><dl class="repo-metrics">' + metrics.map(function (metric) {
      var value = activityMetric(observed[metric[0]]);
      return '<div><dt>' + esc(t(metric[1])) + '</dt><dd' + (value === "—" ? ' aria-label="' + esc(t("mUnknown")) + '"' : '') + '>' + esc(value) + '</dd></div>';
    }).join("") + '</dl><div class="repo-links"><a href="' + esc(source) + '" target="_blank" rel="noopener">' + esc(t("activityCode")) + ' ↗</a><a href="' + esc(source + '/issues') + '" target="_blank" rel="noopener">' + esc(t("activityRepoIssues")) + '</a><a href="' + esc(source + '/pulls') + '" target="_blank" rel="noopener">' + esc(t("activityRepoPRs")) + '</a></div><p class="repo-deployment">' + deploymentText + '</p>';
  }
  function drawFeed() {
    if (activityLoadFailed) { $("feedList").textContent = t("activityLoadError"); $("feedList").setAttribute("aria-busy", "false"); return; }
    if (!activityModel) return;
    var sel = $("feedCampus"), choice = sel.value, repositories = activityModel.repositories;
    var sorted = repositories.slice().sort(function (a,b) { return activityTitle(a).localeCompare(activityTitle(b),lang); });
    sel.innerHTML = '<option value="">' + esc(t("activityAll")) + '</option>' + sorted.map(function (repository) { return '<option value="' + esc(repository.id) + '">' + esc(activityTitle(repository)) + '</option>'; }).join("");
    sel.value = repositories.some(function (repository) { return repository.id === choice; }) ? choice : "";
    var rows = activityModel.commits.filter(function (commit) { return !sel.value || commit.repositoryId === sel.value; });
    $("feedStamp").textContent = activityModel.generated ? fmt("feedStamp",activityDate(activityModel.generated)) : "";
    $("feedCount").textContent = activityStatusUnavailable ? t("activityUnavailable") : fmt("activityCount",rows.length);
    $("feedList").innerHTML = rows.length ? rows.slice(0,feedLimit).map(function (commit) {
      var repository = repositories.find(function (item) { return item.id === commit.repositoryId; });
      return '<article class="activity-commit"><span class="commit-symbol" aria-hidden="true">' + ICON.commit + '</span><div class="commit-meta"><button class="commit-repo" type="button" data-activity-repo="' + esc(repository.id) + '" title="' + esc(t("activityFilterRepo") + ': ' + repository.fullName) + '">' + esc(activityTitle(repository)) + '</button><time datetime="' + esc(commit.date) + '">' + esc(activityDate(commit.date)) + '</time></div><h3><a class="activity-source" href="' + esc(commit.url) + '" target="_blank" rel="noopener">' + esc(commit.message) + '</a></h3>' + (commit.summary ? '<p class="commit-summary">' + esc(commit.summary[lang] || commit.summary.ko) + '</p>' : '') + '<div class="commit-footer"><code>' + esc(commit.sha.slice(0,7)) + '</code><span>' + esc(t("feedRaw")) + ' ↗</span></div></article>';
    }).join("") : '<p class="activity-note">' + esc(t(activityStatusUnavailable ? "activityLoadError" : "feedEmpty")) + '</p>';
    $("feedList").setAttribute("aria-busy", "false");
    $("feedMore").hidden = rows.length <= feedLimit;
    drawActivityRepository(repositories.find(function (repository) { return repository.id === sel.value; }));
  }
  var WORK_STATES = {received:"workReceived",review:"workReview",done:"workDone",closed:"workClosed"};
  function drawWorkshop() {
    if (!communityDetailsOpen()) return;
    var list = $("workshopList"), counts = $("workshopCounts"), choice = $("workshopFilter").value;
    if (!workshop || !Array.isArray(workshop.items)) {
      counts.innerHTML = "";
      $("workCredits").textContent=t("workshopUnknown");
      list.textContent = t("workshopUnknown");
      return;
    }
    var rows = workshop.items.filter(function (r) { return r && WORK_STATES[r.stage] && Number.isSafeInteger(r.number) && r.number > 0; });
    counts.innerHTML = Object.keys(WORK_STATES).map(function (k) {
      return '<div><span>' + esc(t(WORK_STATES[k])) + '</span><strong>' + rows.filter(function (r) { return r.stage===k; }).length + '</strong></div>';
    }).join("") + '<p class="activity-note">' + esc(t(workshop.partial ? "workshopPartial" : "workshopRecent")) + '</p>';
    $("workCredits").innerHTML='<p class="activity-note">'+esc(t("workHall"))+'</p><a class="activity-source" href="hall.html?lang='+lang+'">'+esc(t("navHall"))+'</a>';
    var workType={update:"workTypeUpdate",world:"workTypeWorld",quest:"workTypeQuest",contribution:"workTypeContribution",game:"workTypeGame"};
    var filtered = rows.filter(function (r) { return !choice || choice===r.stage; });
    list.innerHTML = filtered.length ? filtered.slice(0,20).map(function (r) {
      var url = "https://github.com/" + owner + "/" + hubRepo + "/issues/" + r.number;
      return '<article class="feed-row"><span class="feed-mark" aria-hidden="true">#</span><div class="feed-main"><div class="feed-meta"><b>#' + r.number + ' ' + esc(t(workType[r.type] || "workTypeUpdate")) + '</b><span class="work-state">' + esc(t(WORK_STATES[r.stage])) + '</span></div><p>' + esc(t(workType[r.type] || "workTypeUpdate")) + '</p>' + (r.stage==="done" ? '<a class="feed-kind" href="certificate.html?issue=' + r.number + '&amp;lang=' + lang + '">' + esc(t("workVerify")) + '</a>' : '') + '</div><a class="activity-source" href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(t("workshopSource")) + ' ↗</a></article>';
    }).join("") : '<p class="activity-note">' + esc(t("workshopEmpty")) + '</p>';
  }
  $("feedCampus").addEventListener("change",function(){feedLimit=3;drawFeed();});
  $("feedMore").addEventListener("click",function(){var firstNew=feedLimit;feedLimit+=3;drawFeed();var link=$("feedList").querySelectorAll(".activity-source")[firstNew];if(link)link.focus();});
  $("feedList").addEventListener("click",function(event){var button=event.target.closest("[data-activity-repo]");if(!button)return;$("feedCampus").value=button.dataset.activityRepo;feedLimit=3;drawFeed();$("feedCampus").focus();});
  $("workshopFilter").addEventListener("change",drawWorkshop);

  var campusCollectionEl = $("campusCollection"), communityDetailsEl = $("communityDetails");
  var geoPromise = null, geoState = "idle", communityLoaded = false, liveLoaded = false, presenceStarted = false, templateUrl = null, templateChecked = false;
  function campusCollectionOpen() { return !campusCollectionEl || campusCollectionEl.open; }
  function communityDetailsOpen() { return !communityDetailsEl || communityDetailsEl.open; }
  function ensurePresence() {
    if (!presenceStarted) {
      presenceStarted = true;
      presence();
    }
  }
  function paintMapState(state) {
    geoState = state;
    var key = state === "ready" ? "mapnote" : state === "failed" ? "mapFailed" : "mapLoading";
    $("mapHint").setAttribute("data-i", key);
    $("mapHint").textContent = t(key);
    $("mapRetry").hidden = state !== "failed";
    $("mapLegend").hidden = state !== "ready";
    $("mapStage").hidden = state === "failed";
    $("map").setAttribute("aria-busy", String(state === "loading"));
  }
  function validMapGeometry(data) {
    function pair(v) { return Array.isArray(v) && v.length === 2 && v.every(Number.isFinite); }
    return data && Number.isFinite(data.w) && data.w > 90 && Number.isFinite(data.h) && data.h > 10 &&
      Number.isFinite(data.k) && data.k > 0 && Number.isFinite(data.S) && data.S > 0 && pair(data.W) && pair(data.H) &&
      data.paths && typeof data.paths.kr === "string" && data.paths.kr.trim() && typeof data.paths.kp === "string" && data.paths.kp.trim();
  }
  function loadCampusMap() {
    if (geo || geoPromise) return;
    paintMapState("loading");
    geoPromise = getJSON("korea.json").then(function (data) {
      if (!validMapGeometry(data)) throw new Error("Invalid campus map geometry");
      geo = data;
      if (games.length && campusCollectionOpen()) drawMap();
      paintMapState("ready");
    }).catch(function () {
      geo = null;
      paintMapState("failed");
    }).finally(function () { geoPromise = null; });
  }
  $("mapRetry").addEventListener("click", function () {
    if (geoState !== "failed") return;
    loadCampusMap();
    restoreFocus($("mapHint"));
  });
  function ensureCampusCollection() {
    if (!campusCollectionOpen()) return;
    if (geoState === "idle") loadCampusMap();
    if (games.length) {
      drawMap();
      drawMarquee();
      drawCards();
      if (!liveLoaded) {
        liveLoaded = true;
        liveRefresh().then(function () { drawStats(); drawCards(); });
      }
      ensurePresence();
    }
  }
  function ensureCommunityDetails() {
    if (!communityDetailsOpen() || !games.length) return;
    drawGallery();
    drawWeek();
    drawWorkshop();
    drawRequests();
    drawCollab();
    if (!communityLoaded) {
      communityLoaded = true;
      loadRequests();
      loadCollab();
    }
    ensurePresence();
  }
  if (campusCollectionEl) {
    campusCollectionEl.addEventListener("toggle", function () {
      if (campusCollectionEl.open) ensureCampusCollection();
    });
  }
  if (communityDetailsEl) {
    communityDetailsEl.addEventListener("toggle", function () {
      if (communityDetailsEl.open) ensureCommunityDetails();
    });
  }

  var drawFriends = function () {};
  function drawAll() { applyText(); drawFriends(); drawPresence(); drawStats(); ensureCampusCollection(); ensureCommunityDetails(); drawUpdated(); paintPass(); drawFeed(); }
  function redrawLive() { drawStats(); drawMap(); drawCards(); drawWeek(); paintPass(); }

  /* ---------- 여권 ---------- */
  function registeredStampCount(p) { return games.reduce(function (n, g) { return n + (p.stamps[g.id] ? 1 : 0); }, 0); }
  function setChoice(buttons, isSelected) {
    buttons.forEach(function (b) { var selected = isSelected(b); b.classList.toggle("on", selected); b.setAttribute("aria-pressed", String(selected)); });
  }
  function paintPass() {
    var p = Passport.get();
    document.documentElement.style.setProperty("--me", p.color);
    var count = registeredStampCount(p);
    $("passCount").textContent = count;
    $("passLabel").textContent = p.name || t("passportShort");
    $("passBtn").setAttribute("aria-label", (p.name ? p.name + ": " : "") + t("passport") + ", " + t("stamps") + " " + count);
    if ($("passDlg").hasAttribute("open")) {
      if (document.activeElement !== $("pName")) $("pName").value = p.name;
      setChoice(document.querySelectorAll("#pColors button"), function (b) { return b.getAttribute("data-c") === p.color; });
      if (passStampKey !== stampKey(p)) renderPassStamps(p);
    }
  }
  var passStampKey = null;
  function stampKey(p) { return JSON.stringify(games.map(function (g) { return [g.id, !!p.stamps[g.id]]; })); }
  function openDlg(d) { if (d.showModal) d.showModal(); else d.setAttribute("open", ""); }
  function openPass() {
    var p = Passport.get();
    $("pName").value = p.name;
    $("pColors").setAttribute("role", "group"); $("pColors").setAttribute("aria-label", t("pColor"));
    $("pColors").innerHTML = Passport.colors.map(function (c) { return '<button type="button" data-c="' + c + '" style="background:' + c + '" class="' + (c === p.color ? "on" : "") + '" aria-pressed="' + (c === p.color) + '" aria-label="' + c + '"></button>'; }).join("");
    renderPassStamps(p);
    openDlg($("passDlg"));
  }
  function renderPassStamps(p) {
    passStampKey = stampKey(p);
    $("pStamps").innerHTML = games.slice().sort(byName).map(function (g, i) {
      var s = p.stamps[g.id];
      var label = g18(g).name + " / " + t(s ? "stampVisited" : "stampUnvisited");
      return '<div class="stp ' + (s ? "got" : "no") + '" style="--r:' + ((i * 37) % 24 - 12) + 'deg" role="img" aria-label="' + esc(label) + '" title="' + esc(label) + '">' + emb(g, 96) + "</div>";
    }).join("");
    $("pCount").textContent = registeredStampCount(p) + " / " + games.length;
    var left = recommendationPool(games, p.stamps, false);
    if (!games.some(function (g) { return !p.stamps[g.id]; })) $("pNext").textContent = t("allDone");
    else if (!left.length) $("pNext").textContent = t("nextPending");
    else { var n = left[Math.floor(Math.random() * left.length)]; $("pNext").innerHTML = esc(t("nextGo")).replace("{s}", '<a href="' + esc(n.url) + '" data-play="' + n.id + '">' + esc(g18(n).name) + "</a>"); }
  }

  /* ---------- 우리 학교 추가 ---------- */
  var ADD_COLORS = ["#0f2d69", "#004ea2", "#0066b3", "#00704a", "#2f7d4f", "#a4123f", "#c8432b", "#d97706", "#6b2fa3", "#1f2937"];
  var add = { color: "#004ea2", motif: "tower" };
  function addPreview() {
    var name = $("aName").value.trim(), en = $("aEn").value.trim(), campus = $("aCampus").value.trim();
    var initials = en ? en.split(/\s+/).filter(function (w) { return /^[A-Z]/.test(w) && !/^(of|and|the)$/i.test(w); }).map(function (w) { return w[0]; }).join("").slice(0, 5) : "";
    var g = { id: "new", color: add.color, emblem: { motif: add.motif }, ko: { short: name.replace(/(대학교|학교)$/, "대") || t("pvName"), name: name || t("pvName"), campus: campus || t("pvCampus"), blurb: t("pvBlurb") }, en: { short: initials || "NEW", name: en || "YOUR UNIVERSITY", campus: campus || t("pvCampus"), blurb: t("pvBlurb") } };
    if (lang === "en") g.en.short = initials || en || "NEW";
    $("aPreview").innerHTML = card(g, { preview: true });
  }
  function updateTemplateHint() {
    var selfInput = document.querySelector('input[name="aHow"][value="self"]');
    var self = !!(selfInput && selfInput.checked);
    $("tplHint").hidden = !(self && template);
    if (template) $("tplHint").innerHTML = esc(t("tplHint")).replace("{s}", '<a href="' + esc(template) + '" target="_blank" rel="noopener">' + esc(template.replace("https://github.com/", "")) + "</a>");
  }
  function openAdd() {
    if (templateUrl && !templateChecked) { templateChecked = true; checkTemplate(templateUrl); }
    $("aColors").setAttribute("role", "group"); $("aColors").setAttribute("aria-label", t("aColor"));
    $("aMotifs").setAttribute("role", "group"); $("aMotifs").setAttribute("aria-label", t("aMotif"));
    $("aColors").innerHTML = ADD_COLORS.map(function (c) { return '<button type="button" data-ac="' + c + '" style="background:' + c + '" class="' + (c === add.color ? "on" : "") + '" aria-pressed="' + (c === add.color) + '" aria-label="' + c + '"></button>'; }).join("") +
      '<input type="color" id="aColorPick" value="' + add.color + '" aria-label="' + esc(t("customColor")) + '">';
    var keys = Object.keys(Emblem.motifs);
    $("aMotifs").innerHTML = keys.map(function (k) { var m = Emblem.motifs[k]; return '<button type="button" data-am="' + k + '" title="' + esc(lang === "en" ? m.en : m.ko) + '" aria-label="' + esc(lang === "en" ? m.en : m.ko) + '" aria-pressed="' + (k === add.motif) + '" class="' + (k === add.motif ? "on" : "") + '" style="--pc:' + add.color + '">' + Emblem.glyph(k, add.color) + "</button>"; }).join("");
    $("aColorPick").oninput = function () { setAddColor(this.value); };
    updateTemplateHint();
    addPreview();
    openDlg($("addDlg"));
    setTimeout(function () { $("aName").focus(); }, 50);
  }
  function setAddColor(c) {
    add.color = c;
    setChoice(document.querySelectorAll("#aColors button"), function (b) { return b.getAttribute("data-ac") === c; });
    if ($("aColorPick").value !== c) $("aColorPick").value = c;
    document.querySelectorAll("#aMotifs button").forEach(function (b) { b.style.setProperty("--pc", c); });
    addPreview();
  }
  function submitAdd(e) {
    e.preventDefault();
    var name = $("aName").value.trim(); if (!name) { $("aName").focus(); return; }
    var how = document.querySelector('input[name="aHow"]:checked').value, m = Emblem.motifs[add.motif];
    var q = new URLSearchParams({
      template: "add-school.yml", labels: "school-request",
      title: (lang === "en" ? "Add school: " : "학교 추가: ") + name + ($("aCampus").value.trim() ? " " + $("aCampus").value.trim() : ""),
      school: name, school_en: $("aEn").value.trim(), campus: $("aCampus").value.trim(), color: add.color,
      motif: add.motif + " (" + m.ko + ")", places: $("aPlaces").value.trim(),
      how: how === "self" ? "직접 만들어 볼게요" : "만들어 주세요"
    });
    window.open("https://github.com/" + owner + "/" + hubRepo + "/issues/new?" + q.toString(), "_blank", "noopener");
    $("addDlg").close();
  }

  /* ---------- 이벤트 ---------- */
  function setCampusFilter(value) {
    filter = value;
    document.querySelectorAll("#campusFilters [data-f]").forEach(function (c) {
      var active = c.getAttribute("data-f") === value;
      c.classList.toggle("on", active); c.setAttribute("aria-pressed", String(active));
    });
  }
  function resetCampusSearch() {
    $("campusSearch").value = ""; searchQuery = ""; setCampusFilter("all");
    drawCards(); drawMap(); $("campusSearch").focus();
  }
  function go(id, href) {
    var g = byId(id);
    if (!g) return;
    // 광장 입장 등 링크에 이미 지정된 방과 자동 접속 옵션을 유지한다.
    var url = new URL(href || g.url, location.href);
    if (lang === "en") url.searchParams.set("lang", "en");
    Passport.travel(id, url.href);
  }
  document.addEventListener("click", function (e) {
    var gal=e.target.closest("[data-gallery]");if(gal){openGallery(gal.dataset.gallery,gal);return;}
    var a = e.target.closest("[data-play]");
    if (a && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) { e.preventDefault(); go(a.getAttribute("data-play"), a.href); return; }
    if (a) { Passport.stamp(a.getAttribute("data-play")); return; }
    if (e.target.closest("[data-open=add]")) { openAdd(); return; }
    if (e.target.closest("[data-close]")) { e.target.closest("dialog").close(); return; }
    var pin = e.target.closest("#map .pin"); if (pin) { go(pin.getAttribute("data-id")); return; }
    if (e.target.closest("#resetCampusSearch")) { resetCampusSearch(); return; }
    var chip = e.target.closest("#campusFilters [data-f]");
    if (chip) { setCampusFilter(chip.getAttribute("data-f")); drawMap(); drawCards(); return; }
    var sw = e.target.closest("#pColors button");
    if (sw) { Passport.set({ color: sw.getAttribute("data-c") }); setChoice(document.querySelectorAll("#pColors button"), function (b) { return b === sw; }); return; }
    var ac = e.target.closest("#aColors button"); if (ac) { setAddColor(ac.getAttribute("data-ac")); return; }
    var am = e.target.closest("#aMotifs button");
    if (am) { add.motif = am.getAttribute("data-am"); setChoice(document.querySelectorAll("#aMotifs button"), function (b) { return b === am; }); addPreview(); }
  });
  /* 대화상자 바깥을 누르면 닫기 */
  ["passDlg", "addDlg", "galleryDlg"].forEach(function (id) { $(id).addEventListener("click", function (e) { if (e.target === this) this.close(); }); });
  document.addEventListener("keydown", function (e) { var pin = e.target.closest && e.target.closest("#map .pin"); if (pin && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); go(pin.getAttribute("data-id")); } });
  function hot(id, on) {
    var c = document.querySelector('#grid .card[data-id="' + id + '"]'), p = document.querySelector('#map .pin[data-id="' + id + '"]');
    if (c) c.classList.toggle("hot", on); if (p) p.classList.toggle("hot", on);
  }
  ["mouseover", "mouseout"].forEach(function (ev) {
    document.addEventListener(ev, function (e) {
      var el = e.target.closest && e.target.closest("#grid .card, #map .pin"); if (!el || !el.getAttribute("data-id")) return;
      if (ev === "mouseout" && el.contains(e.relatedTarget)) return;
      hot(el.getAttribute("data-id"), ev === "mouseover");
    });
  });

  /* Keep each navigation label intact. On narrow screens the menu is an accessible disclosure. */
  (function () {
    var header = document.querySelector(".site-header"), nav = $("headerNav"), button = $("headerMenuBtn");
    var compact = window.matchMedia("(max-width:760px)");
    function setMenu(open, restoreFocus) {
      nav.classList.toggle("is-open", open);
      button.setAttribute("aria-expanded", String(open));
      if (restoreFocus) button.focus();
    }
    button.addEventListener("click", function () {
      var open = button.getAttribute("aria-expanded") !== "true";
      setMenu(open, false);
      // The nav precedes the toggle in DOM order. Enter the menu rather than tabbing past it.
      if (open && compact.matches) {
        var first = nav.querySelector(".navlink");
        if (first) first.focus({ preventScroll: true });
      }
    });
    nav.addEventListener("click", function (e) {
      if (compact.matches && e.target.closest(".navlink")) {
        // The dialog should restore focus to the visible toggle, not a hidden nav item.
        setMenu(false, !!e.target.closest("[data-open=add]"));
      }
    });
    document.addEventListener("click", function (e) {
      if (compact.matches && button.getAttribute("aria-expanded") === "true" && !header.contains(e.target)) setMenu(false, false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && compact.matches && button.getAttribute("aria-expanded") === "true" && !document.querySelector("dialog[open]")) {
        e.preventDefault(); setMenu(false, true);
      }
    });
    var resizeMenu = function () {
      if (!compact.matches) setMenu(false, false);
      else if (nav.contains(document.activeElement)) setMenu(false, true);
      else setMenu(false, false);
    };
    if (compact.addEventListener) compact.addEventListener("change", resizeMenu);
    else if (compact.addListener) compact.addListener(resizeMenu);
    header.setAttribute("data-menu-ready", "");
  })();

  $("passBtn").onclick = openPass;
  $("randomBtn").onclick = function () { var p = Passport.get(), pool = recommendationPool(games, p.stamps, true); if (pool.length) go(pool[Math.floor(Math.random() * pool.length)].id); };
  $("pName").addEventListener("input", function () { Passport.set({ name: this.value }); paintPass(); });
  ["aName", "aEn", "aCampus"].forEach(function (id) { $(id).addEventListener("input", addPreview); });
  document.querySelectorAll('input[name="aHow"]').forEach(function (r) { r.addEventListener("change", function () { $("tplHint").hidden = !(this.value === "self" && template); }); });
  $("addForm").addEventListener("submit", submitAdd);
  $("langBtn").onclick = function () { lang = lang === "en" ? "ko" : "en"; store.set("univ.lang", lang); drawAll(); };
  $("sortSel").value = sortBy;
  $("campusSearch").addEventListener("input", function () { searchQuery = searchKey(this.value); drawCards(); drawMap(); });
  $("sortSel").onchange = function () { sortBy = validSort(this.value); store.set("univ.sort3", sortBy); drawCards(); };
  Passport.onChange(redrawLive);
  window.addEventListener("pageshow", function () { if (games.length) redrawLive(); });

  /* ---------- 데이터 ---------- */
  function getJSON(u) { var controller = new AbortController(), timer = setTimeout(function () { controller.abort(); }, 12000); return fetch(u, { cache: "no-cache", signal: controller.signal }).then(function (r) { if (!r.ok) throw new Error(u + " " + r.status); return r.json(); }).finally(function () { clearTimeout(timer); }); }
  function cached(key, ms, url) {
    var c = null; try { c = JSON.parse(store.get(key) || "null"); } catch (e) {}
    if (c && Date.now() - c.t < ms) return Promise.resolve(c.d);
    return getJSON(url).then(function (d) { store.set(key, JSON.stringify({ t: Date.now(), d: d })); return d; });
  }
  function liveRefresh() {
    return cached("univ.live2", 10 * 60 * 1000, "https://api.github.com/search/repositories?q=" + encodeURIComponent("user:" + owner + " rpg in:name") + "&per_page=100").then(function (r) {
      var d = {}; (r.items || []).forEach(function (it) { d[it.name.toLowerCase()] = { stars: it.stargazers_count, issues: it.open_issues_count, pushed: it.pushed_at }; });
      live = d;
    }).catch(function () {});
  }
  /* 이슈 양식 본문은 "### 제목\n\n값" 꼴 */
  function field(body, names) {
    for (var i = 0; i < names.length; i++) {
      var m = new RegExp("###\\s*" + names[i] + "[^\\n]*\\n+([^\\n#][^\\n]*)").exec(body || "");
      if (m && !/^_No response_$/.test(m[1].trim())) return m[1].trim();
    }
    return "";
  }
  function loadRequests() {
    return cached("univ.req", 10 * 60 * 1000, "https://api.github.com/repos/" + owner + "/" + hubRepo + "/issues?labels=school-request&state=open&per_page=60").then(function (list) {
      requests = (list || []).filter(function (it) { return !it.pull_request; }).map(function (it) {
        var color = field(it.body, ["학교 색"]), motif = (field(it.body, ["명물 그림"]).split(" ")[0] || "star");
        return { url: it.html_url, votes: (it.reactions && it.reactions["+1"]) || 0, name: field(it.body, ["학교 이름"]) || it.title.replace(/^(학교 추가|Add school):\s*/, ""), campus: field(it.body, ["캠퍼스"]),
          color: /^#[0-9a-f]{6}$/i.test(color) ? color : "#5a6b80", motif: Emblem.motifs[motif] ? motif : "star" };
      }).sort(function (a, b) { return b.votes - a.votes; }).slice(0, 18);
      drawRequests();
    }).catch(function () {});
  }
  function checkTemplate(url) {
    if (!url) return;
    var m = /github\.com\/([^/]+\/[^/]+)/.exec(url); if (!m) return;
    cached("univ.tpl", 60 * 60 * 1000, "https://api.github.com/repos/" + m[1]).then(function (r) { if (r && !r.private) { template = r.html_url; updateTemplateHint(); } }).catch(function () {});
  }
  /* 접속 현황은 미확인, 확인 완료, 연결 오류를 구분한다. 숫자만 갱신해 주간 도전 링크의 포커스를 보존한다. */
  function onlineTotal() {
    return Object.keys(counts).reduce(function (sum, k) { return sum + counts[k]; }, 0);
  }
  function drawPresence() {
    var el = $("mpText"), total = onlineTotal();
    if (!el) return;
    if (presenceState === "ready" && total > 0) {
      el.innerHTML = '<span class="live" aria-hidden="true"></span>' + esc(fmt("online", total));
    } else {
      el.textContent = t(presenceState === "ready" ? "onlineZero" : presenceState === "unavailable" ? "onlineUnavailable" : "mpSoon");
    }
  }
  function drawWeekPresence() {
    var el = $("wkPresence");
    if (!el) return;
    var total = onlineTotal();
    el.innerHTML = (presenceState === "ready" ? '<p class="wk-online">' + (total ? '<span class="live" aria-hidden="true"></span>' : "") + esc(fmt("wkOnline", total)) + "</p>" : "") +
      (visits ? '<p class="wk-visits" title="' + esc(t("wkVisitsSub")) + '">🚶 ' + esc(fmt("wkVisits", visits.total)) + "</p>" : "");
  }
  function updatePresence(raw, week, rawPlaza) {
    var valid = raw && typeof raw === "object" && !Array.isArray(raw) &&
      Object.keys(raw).every(function (k) { return Number.isSafeInteger(raw[k]) && raw[k] >= 0; });
    var next = {};
    if (valid) Object.keys(raw).sort().forEach(function (k) { if (raw[k] > 0 && byId(k)) next[k] = raw[k]; });
    var nextPlaza = {};
    if (valid && rawPlaza && typeof rawPlaza === "object" && !Array.isArray(rawPlaza)) Object.keys(rawPlaza).sort().forEach(function (k) { if (Number.isSafeInteger(rawPlaza[k]) && rawPlaza[k] > 0 && byId(k)) nextPlaza[k] = rawPlaza[k]; });
    var changed = JSON.stringify(next) !== JSON.stringify(counts) || JSON.stringify(nextPlaza) !== JSON.stringify(plaza);
    counts = next; plaza = nextPlaza;
    presenceState = valid ? "ready" : "unavailable";
    visits = valid && week && Number.isSafeInteger(week.total) && week.total >= 0 ? { total: week.total } : null;
    drawPresence();
    if (changed) { drawMap(); drawCards(); }
    drawWeekPresence();
  }
  function lobby() {
    if (!LOBBY || !window.WebSocket) return;
    var ws, retry = 0;
    function open() {
      try { ws = new WebSocket(LOBBY); } catch (e) { return; }
      ws.onopen = function () { retry = 0; var p = Passport.get(); ws.send(JSON.stringify({ t: "hello", pid: p.id, name: p.name, color: p.color, at: "hub" })); };
      ws.onmessage = function (e) {
        var m; try { m = JSON.parse(e.data); } catch (x) { return; }
        if (m && m.t === "counts") updatePresence(m.c, null);
      };
      ws.onclose = function () { updatePresence(null, null); setTimeout(open, Math.min(60000, 2000 * Math.pow(2, retry++))); };
    }
    open();
  }

  function presence() {
    if (LOBBY || !WORLD || WORLD === "off" || !window.fetch) return;
    var busy = false;
    function poll() {
      if (busy || document.hidden || (!campusCollectionOpen() && !communityDetailsOpen())) return; busy = true;
      fetch(WORLD.replace(/\/$/, "") + "/presence", { cache: "no-store" }).then(function (r) { return r.ok ? r.json() : null; }).then(function (m) {
        busy = false;
        updatePresence(m && m.schools, m && m.week, m && m.plaza);
      }).catch(function () { busy = false; updatePresence(null, null); });
    }
    poll(); setInterval(poll, 30000);
    document.addEventListener("visibilitychange", function () { if (!document.hidden) poll(); });
  }

  /* 친구 접속: 게임에서 더한 친구(localStorage univ.friends, 같은 출처)가 있으면 월드 서버 채팅에 school=hub, hide=1로 붙어
     {t:"friends"}를 보내고 {t:"where"}로 어느 캠퍼스, 어느 방에 있는지 받는다(친구로 더한 사이만, 숨기기를 켠 친구는 안 보임). */
  function friendsLive() {
    var list = [];
    try { list = JSON.parse(localStorage.getItem("univ.friends") || "[]"); } catch (e) {}
    if (!Array.isArray(list)) list = [];
    var validPid = function (p) { return typeof p === "string" && /^[a-z0-9]{6,24}$/.test(p); };
    var pids = Array.from(new Set(list.map(function (f) { return f && f.pid; }).filter(validPid))).slice(0, 40);
    var el = $("hubFriends"), note = $("hubFriendsStatus"), rows = $("hubFriendsList");
    if (!el || !note || !rows || !pids.length || !WORLD || WORLD === "off" || !window.WebSocket) return;
    var allowed = new Set(pids), ws, retry = 0, state = "loading", where = [], previous = null;
    function accept(raw) {
      var seen = new Set();
      return raw.filter(function (w) {
        if (!Array.isArray(w) || !allowed.has(w[0]) || seen.has(w[0]) || typeof w[1] !== "string" || typeof w[2] !== "string" || !byId(w[2])) return false;
        seen.add(w[0]); return true;
      }).map(function (w) { return [w[0], w[1].slice(0, 12), w[2], typeof w[3] === "string" ? w[3].slice(0, 80) : ""]; });
    }
    drawFriends = function () {
      el.hidden = false;
      var signature = JSON.stringify([lang, state, where]);
      if (signature === previous) return;
      previous = signature;
      var active = document.activeElement;
      var focused = rows.contains(active) && active.getAttribute("data-friend");
      var online = state === "ready" && where.length > 0;
      var message = state === "loading" ? t("frLoading") : state === "unavailable" ? t("frUnavailable") : online ? fmt("frOn", where.length) : t("frNone");
      if (note.textContent !== message) note.textContent = message;
      note.className = online ? "fr-head" : "fr-none";
      rows.hidden = !online;
      rows.innerHTML = !online ? "" : where.map(function (w) {
        var g = byId(w[2]), room = w[3], href = new URL(g.url, location.href);
        if (room) { href.searchParams.set("room", room); href.searchParams.set("autojoin", "1"); }
        if (lang === "en") href.searchParams.set("lang", "en");
        return "<li><b>" + esc(w[1]) + "</b> <span>" + esc(fmt("frIn", g18(g).short || g18(g).name)) + (room ? " #" + esc(room) : "") + "</span>" +
          ' <a class="btn fr-go" data-friend="' + esc(w[0]) + '" href="' + esc(href.href) + '">' + esc(t("frJoin")) + "</a></li>";
      }).join("");
      if (focused) (rows.querySelector('[data-friend="' + focused + '"]') || el).focus({ preventScroll: true });
    };
    function setState(next, data) {
      state = next; where = data || []; drawFriends();
    }
    function open() {
      var u; try { u = new URL(WORLD); } catch (e) { setState("unavailable"); return; }
      u.protocol = u.protocol === "http:" || u.protocol === "ws:" ? "ws:" : "wss:"; u.pathname = "/ws";
      var p = Passport.get() || {};
      u.searchParams.set("chat", "1"); u.searchParams.set("school", "hub"); u.searchParams.set("hide", "1"); u.searchParams.set("name", p.name || "hub");
      if (validPid(p.id)) u.searchParams.set("pid", p.id);
      try { ws = new WebSocket(u.href); } catch (e) { setState("unavailable"); return; }
      var socket = ws;
      var timer = setTimeout(function () { if (ws === socket) socket.close(); }, 12000);
      socket.onopen = function () { socket.send(JSON.stringify({ t: "friends", pids: pids })); };
      socket.onmessage = function (e) {
        if (ws !== socket) return;
        var m; try { m = JSON.parse(e.data); } catch (x) { return; }
        if (m && m.t === "where" && Array.isArray(m.list)) { clearTimeout(timer); retry = 0; setState("ready", accept(m.list)); }
      };
      socket.onclose = function () {
        clearTimeout(timer);
        if (ws !== socket) return;
        setState("unavailable");
        if (retry < 6) setTimeout(open, Math.min(60000, 3000 * Math.pow(2, retry++)));
      };
    }
    drawFriends(); open();
  }

  var gamesData = getJSON("games.json");
  var worldsData = getJSON("worlds.json").then(function (document) {
    if (!document || !Array.isArray(document.worlds)) throw new Error("Invalid world directory");
    return document;
  });
  // Keep the independent result available even if the campus request fails.
  window.EtaverseWorldData = worldsData;
  var hubData = Promise.all([
    gamesData,
    Promise.resolve(null),
    getJSON("status.json").then(function (document) {
      if (!document || typeof document !== "object" || ![document.repos, document.repositories].some(function (records) { return records && typeof records === "object" && !Array.isArray(records); })) throw new Error("Invalid activity snapshot");
      return document;
    }).catch(function () { activityStatusUnavailable = true; return null; }),
    worldsData.catch(function () { activityWorldsUnavailable = true; return null; })
  ]);
  window.EtaverseHubData = hubData;
  hubData.then(function (r) {
    games = r[0].games; owner = r[0].owner || owner; hubRepo = r[0].hub || hubRepo; if (r[1]) geo = r[1];
    templateUrl = r[0].template || null;
    activityModel = window.EtaverseActivity.create(r[0], r[3], r[2]);
    if (r[2]) { status = r[2].repos || {}; workshop = r[2].workshop || null; window.__generated = /^\d{4}-/.test(r[2].generated) ? r[2].generated : null; }
    drawAll();
    lobby(); friendsLive();
    if (location.hash === "#add") openAdd();
    window.UnivHub = { games: games, status: function (id) { var g = byId(id); return g ? st(g) : null; }, go: go, openAdd: openAdd };
  }).catch(function (e) {
    console.error(e);
    activityLoadFailed = true;
    drawStats(); drawFeed();
  });
})();
