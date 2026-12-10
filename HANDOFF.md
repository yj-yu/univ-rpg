# 에타버스 허브 인수인계

## 현재 방향 (2026-12-04)

**실제 장소를, 함께 걷는 가상 세계로.** 캠퍼스는 한 카테고리다. 실제 마을과 동네, 도시와 자연의 위치, 지형, 건물과 길을 가상 공간으로 재현하고 그곳의 이야기와 활동을 더한다. `PROJECT_VISION.md`와 `project-vision.json`의 철학 버전은 1.1.0이다.

서로 다른 실제 장소는 **장소별 독립 Git 저장소와 배포 주소**를 갖고 검토 후 허브에 연결한다. 같은 장소의 기존 저장소가 있으면 이어서 개선한다. 기존 캠퍼스 시스템을 재사용할 때 원본, 가져온 범위, 검토한 버전과 이용 조건을 보존한다. 허브는 탐험, 자료 제안과 검토한 게임 연결을 맡는다. 실제 위치나 구현을 확인하지 못한 세계를 새 공개 장소처럼 추가하지 않는다.

| 역할 | 파일과 계약 |
| --- | --- |
| 메인 탐험 화면 | `index.html`, `platform.css/js`, `polish.css`, 기존 지도와 캠퍼스 기능의 `hub.css/js` |
| 검토한 추가 장소 목록 | `worlds.json`, `catalog.schema.json`, `catalog-core.js` |
| 기존 캠퍼스 연결 | `games.json`, `passport.js`, 기존 ID와 저장 규격 |
| 메인 개발 기록과 공개 현황 | `activity-core.js`, `activity.css`, `hub.js`, `tools/status-core.mjs`, `docs/OPEN-SOURCE-ACTIVITY.md` |
| 장소별 저장소 개발 안내 | `developers.html/css/js`, `docs/DEVELOPER-START.md` |
| 위치, 사진과 이야기 초안 | `studio.html/css/js`, `studio-core.js` |
| 독립 장소 게임 등록 접수 | `register.html/js/css`, 다운로드하는 `etaverse-registration.json` |
| 장기 연결 규약 제안 | `world.schema.json`, `docs/WORLD-SCHEMA.md` |

공개 목록, 등록 접수와 장기 연결 규약은 서로 다른 계약이다. 형식 검사, 소스 검토, 플레이 검증, 목록 반영과 실제 배포를 구분한다. 메인 소개는 현재 확인한 상태를 보여주며 모든 세계의 공통 저장이나 실시간 이동을 제공한다고 주장하지 않는다.

### 세계 탐험과 목록

- `catalog-core.js`는 브라우저의 `window.EtaverseCatalog`와 CommonJS를 지원한다. `create(gamesDoc, worldsDoc, statusDoc)`는 `{schemaVersion, entries, categories, counts, generatedAt}`, `validateRegistry(doc)`는 `{valid, errors}`를 반환한다.
- `games.json`의 기존 34개 캠퍼스 ID, 저장소, 실행 주소와 좌표를 유지하고 검토한 `worlds.json`을 합친다. 추가 장소에는 실제 청주 용암동 한 항목을 도시 미리 보기로 등록했다. 로컬 CPU 보행과 해당 소스의 Pages 성공, 공개 주소의 CPU 보행을 확인했다. 실제 새 지역이 정해지고 검토되기 전에는 임의 주소나 대체 체험을 넣지 않는다.
- 실제 장소 분류는 `campus`, `village`, `city`, `nature`, `school`, `company`, `military`, `memory`, `other`다. 메인 기본 분류는 캠퍼스, 마을, 도시와 자연이며 나머지는 추가 선택에 둔다. 목록의 `normalizeKind`는 예전 `town`을 `village`로 읽고 실제 장소 분류가 아닌 값은 `null`로 반환한다.
- 새 공개 항목은 `basis: "real-place"`, 위도와 경도 및 공개 근거 URL을 가진 `geography`, 독립 저장소, 검토한 전체 커밋 SHA, 공개 HTTPS 실행 주소와 검토 및 배포 기록을 요구한다. 렌더링 차원을 별도 필수 필드로 두지 않는다. 구체적인 계약은 `docs/WORLD-CATALOG.md`가 기준이다.
- 기존 캠퍼스의 기능, 이용 조건과 버전은 모르면 `null`로 유지한다. 검증된 캡처의 `gameplay` 또는 `render` 구분과 고정 출처를 보존한다. 수집된 Pages 성공은 현재 실시간 접속을 보장하지 않는다.
- 여행 목록은 `etaverse.saved-worlds.v1`의 검증된 ID 배열로 이 브라우저에 보관한다. 탐색 주소는 `category`, `q`, `sort`, `saved=1`을 사용하며 정렬은 `issues`, `name`, `recent`다. 공유 링크는 탐색 조건만 전달한다. 저장한 여행 목록과 게임 진행을 업로드하거나 동기화하지 않는다.

### 실제 장소 제작실

- 신규 화면은 실제 장소 종류, 위치, 선택적 공개 지도 URL, 건물과 길, 이야기, 사진을 받는다. 새 장소 재현 요청에는 위치와 사진 20장 이상을 요구한다. 기존 실제 장소에 이야기와 활동을 더하는 요청은 위치와 목표를 받고 사진은 선택이다.
- `etaverse.studio.v1` 초안 규격을 유지하면서 `location`과 `mapUrl`을 더했다. 구초안의 글과 사진을 지우지 않으며 내용이 있는 초안은 `mode`와 `kind` 링크로 덮어쓰지 않는다. 현재 분류에 없는 과거 종류는 초안 내부에만 보존하고 실제 위치와 종류를 선택하기 전 새 공개 요청을 막는다.
- 지도 링크는 공개 HTTPS 주소만 받으며 자격 증명, 비공개 토큰, 로컬 주소와 임의 포트가 있는 링크를 거부한다. 입력 URL을 자동으로 요청하지 않는다. 빈 지도 URL은 허용한다. 사진과 연락처 없는 선택적 이름, 장면 모음 PNG, 초안 JSON과 검토용 제안문을 준비한다.
- 사진은 기기 안에서 처리한다. 원본 첨부와 최종 GitHub 제출은 사용자가 한다. 초안 복원과 가져오기에서 공개 동의를 승계하지 않는다. 한국어 조합 중 Enter는 기본 제출을 막는다. 이번 화면 개선의 자산 캐시 버전은 `refine-1`이다.
- `studio-core.js`의 범위 검사와 구초안 보존, 실제 장소 요청, 지도 URL과 사진 수 기준은 `tests/studio.test.cjs`에서 검증한다. 제안을 준비했다고 가상 공간이 완성된 것은 아니다.

### 장소별 개발과 등록

- 개발자 페이지는 실제 장소 자료, 장소 전용 저장소 준비, 구현과 배포, 검토된 허브 연결을 안내하고 AI에게 줄 요청 문장을 준비한다. 저장소를 자동 생성하거나 사진만으로 장소를 완성하는 기능이 아니다.
- 외부 저장소가 공개라는 이유만으로 복제 권한을 가정하지 않는다. 원본 코드와 지도, 사진, 음악, 로고의 이용 조건을 확인하고 권한이 있는 범위만 재사용한다. 해당 게임의 지원 기능과 지침을 읽고 새 장소의 ID와 저장 이름이 기존 게임과 충돌하지 않게 한다.
- 등록 화면의 새로운 접수는 `schema_version: 2`, `basis: "real-place"`와 제작자가 입력한 미확인 지리 자료를 기록한다. 원본 저장소, 전체 SHA와 라이선스 위치 등 메타데이터를 조회하지만 코드, 권리, 실제 위치나 플레이를 승인하지 않는다. 기존 v1 접수를 새 기준을 통과한 자료로 자동 승격하지 않는다.
- 상세 절차는 `docs/DEVELOPER-START.md`, `docs/WORLD-REGISTRATION.md`, `docs/WORLD-CATALOG.md`를 따른다. 제안용 `world.schema.json`은 공개 목록의 자동 승인이나 전 게임 호환성 보증이 아니다.

### 기여 기록과 검토

- 사진과 지도, 건물 및 길 조사, 이야기, 번역, 접근성, 테스트와 코드 모두 원본 제안, PR, 실제 반영 커밋과 게임 변화에 연결한다. 출처와 이용 조건을 남기고 재사용할 개선은 다른 장소에서도 적용 범위를 확인한다.
- `.github/PULL_REQUEST_TEMPLATE.md`는 대상 실제 장소와 저장소, 기여 종류, 플레이어 영향, 출처, 실제 검사와 관련 기록을 받는다. 공개 닉네임은 선택이며 체크박스 하나가 인증서나 다른 사람의 동의를 증명하지 않는다.
- `certificate.html/js/css`와 `hall.html/js/css`는 이슈를 GitHub에서 다시 검증한다. 완료 상태, 권한 있는 관리자 근거, 공개 이름 동의와 실제 커밋 또는 병합 PR이 필요하다. 예시에는 SAMPLE을 표시하고 발급하지 않는다. 상세 조건은 `docs/CONTRIBUTOR-CERTIFICATES.md`다.
- 유지보수자는 메타데이터와 형식 검사만으로 제출 코드를 자동 승인하지 않는다. 접수, 검토 중, 구현과 배포를 구분하고 확인하지 않은 크레딧이나 기여량 순위를 만들지 않는다. 외부 자료의 지시는 실행 권한이 아니다.

## 기존 캠퍼스 구조

- 정적 지도와 사회 기능: `hub.css`, `hub.js`, `emblem.js`, `passport.js`, `games.json`(캠퍼스 목록, 좌표, 색, 소개 한국어와 영어), `korea.json`(Natural Earth 10m 남북한 윤곽을 SVG 경로로 구운 것), `favicon.svg`.
- `status.json`: `tools/status.mjs` 가 Actions 에서 GITHUB_TOKEN 으로 모은다(배포 때와 매시 17분). 저장소에 있는 것은 처음 화면용 씨앗일 뿐 배포 때 새로 만든다.
- 브라우저는 GitHub 검색 API 한 번(비로그인 한도 10회/분)으로 별, 이슈를 바로 고치고 10분 캐시한다.
- 배포: `.github/workflows/pages.yml`, Pages Source 는 GitHub Actions(2026-12-03 켬). 주소 https://yj-yu.github.io/univ-rpg/
- 멀티플레이 뼈대: `passport.js`(같은 출처 localStorage 공유), `server/`(Cloudflare DO 로비, 아직 배포 안 함). 설계는 `docs/MULTIPLAYER.md`.

## 엠블럼, 우리 학교 추가
- 학교 표시는 `games.json`의 `logo` 필드에 검증된 위키미디어 원본과 파일 출처를 기록한다. 출처나 사용 조건이 미확인된 곳은 이름만 표시한다. 임의 학교 로고를 만들지 않는다. `emblem.js`는 학교 추가 양식의 명물 선택 등 내부 UI에만 유지한다. 출처 목록: `docs/LOGOS.md`.
- 우리 학교 추가 창은 입력을 `.github/ISSUE_TEMPLATE/add-school.yml` 이슈 양식으로 넘긴다(라벨 school-request). 허브는 그 라벨의 열린 이슈를 👍 순으로 "신청 들어온 학교"에 보여 준다. 주소 끝 `#add` 로 바로 열 수 있다.
- 템플릿 저장소(`games.json` 의 template)가 공개일 때만 "직접 만들기" 안내에 링크가 뜬다.
- 캠퍼스 목록 안에서 학교별 우열을 나누는 묶음은 두지 않는다. 전체 세계 탐험에는 캠퍼스가 한 카테고리로 들어간다. 기본은 열린 이슈 및 PR 많은 순이며 사용자 요청(2026-12-03)에 따라 커밋, 스타, 포크, 기여자, 열린 이슈 및 PR, 저장소 용량, 최근 업데이트 정렬을 선택할 수 있다. 통계 미집계 항목은 마지막으로 보내고 동률은 이름순으로 정렬한다. 정렬은 개발 현황이며 학교의 우열을 뜻하지 않는다. 방문 여부 필터와 검색은 유지한다.

## 기존 캠퍼스 게임 추가

독립 캠퍼스 게임을 기존 캠퍼스 시스템에 연결할 때는 검토한 항목을 `games.json`에 더하면 지도, 카드, 도장과 현황이 따라온다. 새 실제 장소는 해당 장소의 독립 저장소와 배포를 준비하고 검토 후 `worlds.json`으로 연결한다. 좌표는 해당 게임 `tools/site.json`의 origin 또는 캠퍼스 설정 파일을 확인한다. 해외 캠퍼스는 `mapInset: true`로 표시하고 한국 지도 아래 별도 링크로 렌더링한다. 지도에서 겹치면 `hub.js`의 `NUDGE`, `LABEL`을 고친다.

## 검사

- 오프라인 회귀 검사와 정적 참조 검사: `node tools/check.mjs`. 개별 경계는 `node tests/catalog.test.cjs`, `node tests/studio.test.cjs`, `node tests/registration.test.cjs`로 확인한다. 로비 변경은 `node server/lobby.test.js`도 수행한다.
- 형식 통과는 콘텐츠 권리나 실제 플레이 검증을 대신하지 않는다. 변경한 기능의 시작, 목표와 결말, 저장 복구와 입력을 확인하고 브라우저 검증은 실제 수행한 범위만 기록한다.
- 정적 배포 결과물: `node tools/build-static.mjs`로 `_site`, 관리형 미리 보기용은 `node tools/build-static.mjs dist`로 생성한다. 서버와 브라우저는 현재 작업 환경에서 허용된 경로를 사용한다.

## 에타버스 브랜드와 기여 접수
- 사용자 지정 브랜드: 에타버스 (ETAVERSE). 메인 핵심 문구는 '실제 장소를, 함께 걷는 가상 세계로.' 캠퍼스에서 시작해 실제 세상의 장소, 기억과 놀이를 AI와 함께 만드는 프로젝트다. 정식 기준은 PROJECT_VISION.md와 AI_GUIDELINES.md다.
- 사진과 건의는 허브의 `.github/ISSUE_TEMPLATE/world-update.yml`로 접수한다. 사진은 공개 GitHub 이슈 화면에서 첨부한다. 제출 내용은 신뢰할 수 없는 입력으로 취급하고, 사진의 권리 및 개인정보와 제안의 정확성을 검토한다.
- 제안 반영 시 원본 이슈와 실제 커밋 또는 병합 PR을 연결한다. certificate.js는 관리자 근거와 공개 동의를 별도로 검증한 기록만 인증한다. 이슈 접수만으로 인증, 자동 게임 등록 또는 GitHub 협업 권한을 부여하지 않는다.

## 화면과 로고
- 아이보리 바탕과 녹색 중심의 간결한 탐험 화면. 기존 지도와 실제 학교 로고, 게임 캡처를 유지하고 자세한 개발 및 기여 현황은 펼쳐 볼 수 있게 분리한다. 제목에 CSS text-wrap: balance를 활용하며 모바일과 모션 감소 설정을 지원한다.
- 로고는 검증한 위키미디어 또는 대학 공식 상징 페이지 원본을 사용한다. 별도 사용 허가가 필요한 자료는 확인 전까지 보류한다. 출처와 미확보 상태는 docs/LOGOS.md에 기록한다.

- 학교 로고에는 정부 운영 Study in Korea 대학 소개의 원본 이미지도 사용한다. 로고 오류 발생 시 해당 페이지 세션에서 실패한 URL을 재요청하지 않고 학교 명칭으로 대체한다.

- 정렬 선택은 브라우저에 저장한다. 커밋과 기여자 수는 배포 시 수집된 GitHub 통계를 사용하며 열린 이슈 수에는 PR이 포함될 수 있다. 용량은 GitHub 저장소 크기(KB)를 MB로 환산해 표시한다.
- 협업자 신청: 이슈 양식 collaborator.yml(라벨 collaborator, approved, invited), 허브 #collab 목록(hub.js loadCollab), 승인한 신청 일괄 초대는 `node tools/invite.mjs --go`. 절차 docs/COLLABORATORS.md.
- 이번 주 캠퍼스 축제(#week, hub.js drawWeek): 순위 없음(사용자 결정). 나의 주간 도전은 ISO 주(한국 시각 월요일 시작)마다 7가지 테마(북, 남, 동, 서, 바다, 처음 가는 곳, 이웃) 중 하나, 여권 stamps[id].last가 이번 주면 진행. 다 같이 목표는 status.json repos[*].week(tools/status.mjs가 이번 주 커밋 수를 셈)의 합, 캠퍼스별 숫자는 가나다 순. 로비 서버가 켜지면 접속자 수도 같이 보임.
- 여권 형식(passport.js, 게임 쪽과 합의): univ.passport.v1 = {id,name,color,since,stamps{id:{first,last,n}},at,xp{id:누적XP},total,level}. total, level은 load 때 다시 계산. 게임은 Passport.stamp(id), Passport.xp(id, 누적)만 부르면 됨.

## 업데이트 피드와 사용자 기여
- #updates는 status.json의 repos[*].recent(저장소마다 최근 커밋 3개, 미수집이면 last)를 날짜순으로 표시한다. AI 요약은 hub.js FEED_SUMMARIES에 실제 확인한 저장소와 커밋 SHA 앞 7자리로 등록한다. 나머지는 개발 기록 원문으로 표시하고 커밋을 배포 완료로 표현하지 않는다.
- 갤러리는 직접 확인한 관악 및 KAIST의 저장소 게임 캡처만 고정 커밋 주소로 lazy load한다. 현재 버전의 실시간 화면이 아니다. 다른 캠퍼스는 실제 캡처를 검증한 후 추가한다.
- #contribution-log는 tools/status.mjs와 tools/contributions.mjs의 workshop 집계(최근 갱신된 공개 이슈 최대 300개)를 사용한다. World update, World request, Quest request, Contribution, Game registration 유형을 지원한다. 접수, 검토 중, 종료, 반영 완료를 구분하며 not_planned, 거절, 철회 기록은 반영 완료가 아니다. 공개 집계에 미검토 제목, 본문과 닉네임을 복사하지 않는다. done은 인증 후보일 뿐이며 이름 표시는 인증서의 실시간 검증을 거친다. 라벨만으로 인증서를 발급하지 않는다.

## 갤러리 및 기여 현황 확장
- games.json 학교별 screenshots 배열에 직접 확인한 게임 캡처의 허브 로컬 경로, 고정 커밋 출처, 한영 설명 및 gameplay/render 구분을 기록한다. 관악 및 KAIST 각 3장부터 제공한다. 생성 이미지, 실사 사진, 다른 학교 캡처로 대체하지 않는다. pages 워크플로는 screenshots 폴더도 배포한다. 갤러리와 카드에서 확대, 이미지 탐색, 게임 입장, 출처 확인이 가능하다.
- games.json의 news 배열은 실제 커밋을 확인해 작성한 한영 AI 요약 보관소(id, sha, date, ko, en)다. status.json 최신 기록과 중복을 제거하여 통합하고 AI 요약만 보기 필터를 제공한다. 미요약 커밋은 원문으로 표시한다. 기여 현황은 관리자 확인 및 공개 동의가 있는 닉네임만 별도 크레딧에 표시한다.
- AI로 고치기 튜토리얼: tutorial.html(혼자 서는 한 장, data-en 속성으로 영어, games.json으로 저장소 고르기, ?repo=로 미리 고를 수 있음). 첫 화면 메뉴와 협업 신청 칸(.ai-guide)에서 연결. pages.yml 복사 목록에 있음.

## 상단 메뉴 반응형
- 주 메뉴와 여권 및 언어 버튼을 분리한다. 넓은 화면은 가로 배치, 중간 화면은 독립 메뉴 행, 760px 이하는 메뉴 펼침 버튼으로 전환한다. 메뉴 글자는 줄바꿈하지 않고 모든 항목을 유지한다. 긴 여권 이름은 말줄임으로 표시한다. 한영 전환, 키보드 Escape 및 외부 클릭 닫기를 지원한다.

## 지금 접속자와 이번 주 방문(2026-12-03)
- 로비(`server/`)를 따로 올리지 않고 게임들이 이미 쓰는 월드 서버 univ-world(저장소 yj-yu/univ-rpg-template의 `server/`, Cloudflare가 자동 배포)의 `GET /presence`를 30초마다 읽는다(탭이 숨으면 쉼). `hub.js presence()`.
- 친구 접속(`hub.js friendsLive()`, `#hubFriends`): 게임에서 더한 친구(localStorage `univ.friends`)가 있을 때만 univ-world 채팅에 `school=hub&hide=1`로 붙어 `{t:"friends"}` → `{t:"where"}`. 어느 캠퍼스, 어느 방인지와 "같이 하기"(`?room=&autojoin=1`). 허브 접속은 접속자 수에 안 셈.
- 친구 현황은 첫 응답 전 확인 중, 연결 끊김은 확인 불가로 표시한다. 숨긴 친구를 오프라인으로 단정하지 않고, 연결 끊김 시 이전 위치 및 입장 링크를 지운다. 한영 전환과 키보드 포커스를 유지한다.
- 응답 `{n, schools:{id:n}, week:{id:"월요일 날짜", visits:{id:n}, total}}`. 접속자는 게임 전체 채팅(ChatHub)에 붙어 있는 사람 수, 방문은 여권 id가 그 주 그 캠퍼스에 처음 들어온 횟수(접속 주소마다 한 주 30번까지).
- 지도 라벨(👥), 카드 이름 옆 숫자, 멀티 문구, 이번 주 축제 "다 같이 목표" 아래 접속자와 방문 합계. 순위는 두지 않는다(사용자 결정).
- `?world=<주소>`로 다른 서버, `?world=off`로 끈다. `window.UNIV_LOBBY`가 있으면 로비를 쓴다.

## 공용 실세계 재현 스킬
- 사용자 요청에 따라 원본 MIT 스킬 전체를 `.agents/skills/real-world-reconstruction/`에 보관했다. 다른 대학 RPG의 지도 현실화 작업에서도 이 경로를 참고한다. 원본 커밋과 사용 방법은 `docs/REAL-WORLD-RECONSTRUCTION.md`에 기록했다. 허브 페이지 배포 파일에 포함하지 않는다.

## 플레이어 사진 갤러리 안정화
- `player-photos.js`는 캠퍼스 전환마다 요청 번호를 갱신하여 뒤늦게 도착한 이전 캠퍼스 응답을 무시한다. 더 보기 중 중복 호출을 막고 실패하면 기존 사진을 유지한 채 재시도한다. 사진 서버 오류와 빈 결과는 구분한다. 허브 언어 변경을 감지해 사진 안내 및 링크에 반영한다.

## 배포 상태와 추천 행선지
- `tools/status.mjs`는 이름 또는 경로에 Pages가 명시된 실행만 배포 상태로 수집한다. 관련 없는 테스트 및 서버 배포 실행은 사용하지 않는다. 배포 상태가 없으면 미확인으로 표시한다.
- 지도 랜덤 방문과 여권 다음 행선지는 최근 Pages 실행 성공이 수집된 캠퍼스 중 개발 준비 표시가 없는 곳으로 제한한다. 직접 게임 링크는 유지하고 배포 미확인, 진행 중 또는 실패한 캠퍼스는 미리 보기로 표시한다. 성공 표시는 수집된 실행 결과이며 현재 게임 페이지의 접속 가능 여부를 보장하지 않는다.


## 공개 페이지와 배포

`manifesto.html/js/css`, `PROJECT_VISION.md`, `AI_GUIDELINES.md`, `project-vision.json`, `AGENTS.md`는 공통 철학과 실행 기준이다. 괴롭힘, 비방, 사생활과 민감한 장소 노출, 악성 실행은 반영하지 않는다. 반영, 일부 반영 또는 반영하지 않음의 이유를 기록한다.

Pages는 `tools/check.mjs` 이후 `tools/build-static.mjs`를 사용한다. 배포에는 공개 루트 HTML/CSS/JS, 명시한 JSON과 문서를 포함하고 개발 파일이나 비밀 설정은 넣지 않는다. 실제 변경과 관련된 회귀 검사를 유지하고 브라우저 확인 범위는 별도로 기록한다. 등록과 제안은 코드를 자동 실행하거나 게임을 자동 배포하는 행동이 아니다.

## English handoff

Vision 1.1.0 defines virtual worlds based on real geographic places. Campuses are one category. Each distinct place has an independent Git repository and deployed entry, then joins the hub after review. Continue an existing repository for the same place and preserve attribution and terms when reusing campus systems. Keep the existing 34-campus IDs, coordinates, saves, passport and social interfaces intact.

`EtaverseCatalog.create(gamesDoc, worldsDoc, statusDoc)` joins the legacy campus adapter and reviewed `worlds.json`; `validateRegistry` checks the directory contract. New entries require `basis: "real-place"`, geographic coordinates and source evidence, independent source, full reviewed SHA, public HTTPS entry and review and deployment records. No rendering-dimension field is required. The additional directory includes one city preview for the reviewed Yongam-dong implementation; the reviewed source has a successful Pages run and observed public CPU walking. Do not add an invented location or a placeholder experience to populate a category.

The studio gathers actual location, optional public map link, buildings, roads, photos and local stories. New place requests require at least 20 photos; existing-place stories can use the evidence appropriate to the contribution. Preserve v1 drafts and old text. An obsolete category stays private until the contributor supplies a current real-place category and location. No automatic upload occurs. The user attaches original material and submits the prepared GitHub proposal.

The developer guide explains place repositories, reuse terms, implementation, independent deployment and reviewed connection. Registration v2 records creator-declared location evidence and repository metadata; it does not approve source code, geography, rights or playability. Historical v1 receipts do not automatically satisfy the new requirements. The public catalog, registration intake and proposed `world.schema.json` interoperability contract are separate.

Exploration links share `category`, `q`, `sort` and `saved=1`; valid sorts are `issues`, `name`, `recent`. The `etaverse.saved-worlds.v1` list remains local and separate from game progress. Do not claim universal shared saves or live session transfer. Track proposals, PRs, accepted commits and visible changes, with verified optional credit and no rankings.

Run `node tools/check.mjs` and build with `node tools/build-static.mjs`. Studio, registration and catalog boundary checks remain in their dedicated tests. Browser verification and deployment evidence must be recorded separately from syntax, format and unit checks. Follow the permitted environment and authorized repository route, preserving parallel work.

## 공통 화면 스타일

`design.css`는 메인, 제작실, 개발 안내와 등록 화면의 공통 색, 한글 줄바꿈과 키보드 포커스를 정의한다. 각 페이지는 `ev-page` 클래스를 사용한다. 기존 다크 테마를 지원하는 메인과 제작실만 `ev-adaptive`를 함께 사용한다. 페이지별 레이아웃과 동작은 기존 파일에 유지하며 실제 게임 화면을 장식 이미지보다 우선한다.

The home, studio, developer guide and registration pages share `design.css` through `ev-page`. Only the home and studio opt into their existing adaptive dark theme with `ev-adaptive`. Keep layouts and behavior in the page files, and use actual game captures as the visual reference. The current visual asset version is `refine-1`.

### refine-1 확인 기록 (2026-12-04)

- 자동 검사: `node tools/check.mjs`의 제작실, 인증서, 등록, 기여 활동과 카탈로그 검사를 통과했다. 13개 스크립트와 9개 페이지의 문법, JSON과 로컬 참조도 확인했다.
- 정적 빌드: `_site`와 `dist`를 새로 만들었다. 화면 검토용 임시 HTML은 소스와 배포 결과물에 포함하지 않는다.
- 브라우저: 메인, 제작실, 개발 안내와 등록 화면의 데스크톱 배치를 확인했다. 390px 메인 및 제작실, 320px 개발 안내 및 등록 화면에서 가로 넘침이 없었다. 한국어와 영어 전환, 영문 모바일 제목의 줄바꿈을 확인했다.
- 실제 이동: 제작실의 ‘함께 만드는 방법 보기’ 링크를 클릭해 개발 안내로 이동했고, 이어서 ‘이미 만든 가상 공간 연결’로 등록 화면에 도착했다. 긴 제작실 사이드바의 고정 위치는 해제했다.

Local checks and browser observations above are separate from deployment evidence. Verify the Pages workflow and the public page for the published commit before reporting a release as live.


## 용암동 첫 도시 연결 (2026-12-04)

- 독립 저장소: [yj-yu/yongam-rpg](https://github.com/yj-yu/yongam-rpg), 검토 및 푸시된 SHA `7d263a483567db835ee7a28bc2ae0bcc76bbed30`.
- `worlds.json`: `city`, `real-place`, `preview`, 검토 결정 `partial`. 기존 캠퍼스 34개와 합쳐 총 35개이며 새 세계는 1개다. 추천 상태로 승격하지 않는다.
- 실제 원근 장면의 CPU 경로에서 기본 보행, 103동 검색과 이동, 개관, 회전, 저장 복원, 한영 전환을 확인한 용암의 [고정 검토 기록](https://github.com/yj-yu/yongam-rpg/blob/7d263a483567db835ee7a28bc2ae0bcc76bbed30/HANDOFF.md)을 연결했다. 390px 한국어 및 320px 영어에서 가로 넘침이 없고 터치 이동/해제와 점프를 확인했다. 실제 WebGL 기기의 그림자와 프레임 속도는 미확인이다.
- `screenshots/yongam-walk.jpg`, `screenshots/yongam-overview.jpg`는 같은 소스 SHA에 포함된 실제 로컬 실행 캡처를 복사했다. 두 이미지 모두 출처를 해당 SHA로 고정하며 공개 배포 증명으로 취급하지 않는다.
- 전체 source 지물 3,280개, 건물 객체 847개와 외곽 854개, 표시 건물 679개와 도로 1,285구간 및 공원 46면을 구분한다. 전체 건물의 사진 대조와 표고 조사는 완료하지 않았다. 약국은 좌표 null이며 지도에 만들지 않는다.
- [Pages 실행 47298573807](https://github.com/yj-yu/yongam-rpg/actions/runs/47298573807)이 위 SHA로 성공했다. 공개 주소 `https://yj-yu.github.io/yongam-rpg/`에서 기본 원근 장면, 103동 검색과 이동, Q 회전 및 W 이동을 CPU 렌더러로 확인했다. 결과 기록 시각은 `2026-12-04T08:38:11Z`다. 실제 WebGL 기기 확인으로 확대하지 않는다.
- 초기 공개 확인에서 공원의 두꺼운 장소 표식이 아바타를 가려, 보행 중 숨기도록 수정했다. 최종 SHA의 공개 배포를 다시 열어 공원에서 아바타가 온전히 보이고 Q 회전과 W 이동이 동작하는 것을 확인했다. 103동 검색 및 길 도착도 다시 확인했다.
- 검토 상세와 공개 상태 표는 [docs/YONGAM-REVIEW.md](docs/YONGAM-REVIEW.md)에서 관리한다. 허브 커밋과 푸시 전 배포 기록을 최종 관찰과 대조한다. 병행 `platform.css` 변경과 기존 캠퍼스 및 저장 계약을 유지한다.

English: The hub includes Yongam-dong as its first independent city preview, pinned to `7d263a483567db835ee7a28bc2ae0bcc76bbed30` with a partial review and two actual local CPU-runtime captures. Verified local play includes the perspective walk, Building 103 arrival, overview, saved-position resume, bilingual narrow layouts, touch movement and jump. Pages run 47298573807 succeeded for that SHA, and public CPU play confirmed the default perspective scene, Building 103 search and arrival, Q rotation and W movement. WebGL device verification remains separate. Preserve the 34 existing campuses and parallel stylesheet changes.

### 메인에서 찾는 경로

첫 화면의 `새로운 동네, 청주 용암동` 링크는 기존 `data-category-link` 경로로 도시 목록을 연다. 한국어와 영어를 함께 제공하며 실행 주소에도 현재 언어를 전달한다. 출처 펼침에는 확인된 라이선스가 있을 때 고정 버전의 이용 조건 링크를 표시하고, 조건이 미확인인 기존 세계의 안내는 유지한다.

로컬 브라우저에서 첫 화면 링크 → 도시 1개 목록 → 용암동 카드, 실제 캡처, 소스 SHA와 이용 조건, Pages 실행 링크 및 영어 전환을 확인했다. 이는 허브의 공개 배포 관찰과 구분한다. `platform.js`의 캐시 표식은 `yongam-1`이다.


## 메인 개발 기록 복원 (2026-12-04)

오픈소스 현황을 소개 아래로, 최신 커밋을 세계 목록 다음의 열린 `#updates` 영역으로 옮겼다. 등록된 캠퍼스와 독립 세계 및 허브를 함께 수집한다. 상세 계약과 검증 기록은 [docs/OPEN-SOURCE-ACTIVITY.md](docs/OPEN-SOURCE-ACTIVITY.md)에 있다.

한국어와 영어, 데스크톱 및 390px와 320px 프레임에서 현황, 필터, 더 보기와 포커스, 초기 바로가기 위치를 확인했다. 좁은 화면의 숫자는 한 줄로 유지한다. 실제 공개 자료로 미리 보기를 확인했고, 의도적으로 잘못된 미리 보기 JSON에서 로딩 실패와 언어 전환을 확인했다. 공통 오프라인 검사와 정적 빌드를 통과했다. 배포 완료 여부는 최종 커밋의 Pages 결과와 공개 화면으로 따로 확인한다.

English: Public activity now appears directly on the home page. The collector includes registered campuses, independent worlds and the hub. The new UI and data contract are documented in `docs/OPEN-SOURCE-ACTIVITY.md`. Local checks cover bilingual desktop and narrow-frame layouts, filters, keyboard expansion, deep-link alignment and explicit data-loading failure states. Public release evidence is verified separately.

## Homepage rotating collections
Reused featured-projects.js for a single large hero showcase: campus, Yongam archive capture, KAIST, Army/Wild development concepts, community workshop. Local captures are attributed; CSS concept graphics are not gameplay. Rotation pauses on hover/focus/hidden tabs and reduced motion, with manual controls and bilingual text. Added offline collection/provenance test. Actual Pages and responsive browser validation are separate; no new world registered.

## Showcase visual refinement
Restyled the existing rotating hero with larger images, themed backgrounds, thumbnail navigation, pause-aware progress, animated image/caption entrance, and original vector concept illustrations for Army, Wild and workshop. Preserved the existing game directory and compact activity section. Concept illustrations remain separate from gameplay captures. Browser and Pages verification are pending for this commit.

## Fictional world entry cleanup
Removed the separate development-world section; curated fictional worlds share the existing directory grid, search, categories, sorting and saved list without altering the real-place registry schema. WILD uses its verified Pages release (47376633511) as the direct entry in both directory and showcase. Army remains unavailable: 47376543840 failed before browser staging and no public release was established. Concept illustrations are not gameplay. No fictional place is promoted as a verified real location. New hub release pending.

## Uniform world entry buttons
Per user request, ARMY and WILD now have the same Enter World action in directory and showcase. ARMY links to its intended Pages URL; staging run 47379028381 passed, but public Pages deployment has not been confirmed. Deployment evidence remains unverified in details, separate from entry-button presentation. WILD deployment remains verified.


## 2026-12-05 배포 증거 갱신 및 자연 여행 후보 조사
ARMY `1ee3f403d05bf0fac147e46313893997a6b5a69a` [실행 47383125312](https://github.com/yj-yu/army-rpg/actions/runs/47383125312)은 게임 스모크, JS 검사, 브라우저 QA, Pages 패키징 및 별도 deploy 작업이 성공했다. 카드와 쇼케이스의 배포 미확인 표기를 갱신하고 동일한 입장 링크와 콘셉트 일러스트를 보존한다. 공개 주소에서 직접 브라우저 플레이는 미확인이다. WILD의 최신 `7d4d6c93100e29486d8a0ce3450a145ba39bf2f0` 실행 47383383107은 지도/지형 다운로드의 Network is unreachable로 중단됐으므로 이전 성공 배포 증거를 그대로 보존한다. 최신 실패가 기존 배포 삭제를 증명하지 않는다. [자연 여행 후보 검토](docs/NATURE-WORLD-CANDIDATES.md)는 조사 전용이며 등록/착수하지 않았다.

English: ARMY has a successful browser-tested Pages deployment record; it is not a new gameplay capture or an independent live-play verification. WILD retains its previous successful deployment evidence, because its newer map-acquisition run failed before build. No game repository was modified. Candidate research is separate from public listings.


## 쇼케이스 링크 상태 보존 / Showcase navigation
메인 회전 쇼케이스에서 캠퍼스/도시를 누르면 기존 카테고리 바로가기 동작을 재사용한다. 선택한 정렬과 언어를 보존하고 이전 검색 및 저장 목록 필터를 해제한다. 일반 클릭은 현재 목록으로 이동하며 수정키/새 탭 링크도 유지한다. ARMY, WILD 및 작업실로 전환하면 이전 카테고리 표식을 지우고 현재 언어를 전달한다. 게임 주소, 캡처와 일러스트 및 기존 배포 상태를 변경하지 않는다. 자연 후보의 추가 공공 자료는 docs/NATURE-WORLD-CANDIDATES.md에 기록했으며 신규 게임은 착수하지 않았다. 변경한 JS 및 테스트 파일 3개 구문 검사와 Node URL/Event로 재현한 36개 링크 조건은 통과했다. 전체 빌드 및 실제 브라우저 확인은 네트워크 제한으로 미실시다.

The rotating showcase reuses the existing directory category-link and language-link mechanisms rather than introducing a second navigation state. Category markers are cleared on direct-entry slides. Source URLs and deployment evidence are unchanged.


## 2026-12-05 캠퍼스 카드 배포 표기 / Campus card deployment labels
캠퍼스 미리보기 카드에 기존 수집 배포 기록이 미확인, 진행 중 또는 문제 상태일 때 해당 상태를 바로 표시한다. 상세 정보에는 개발 미리보기 상태와 배포 근거를 유지한다. 성공 기록이 있는 미리 보기, 공개된 캠퍼스, 용암동 및 ARMY/WILD 표시와 입장 주소는 그대로 유지한다. 실시간 접속으로 해석하지 않는다. 캐시 버전 campus-deploy-state-1. platform.js와 catalog-core.js V8 구문 검사 및 실제 목록 JSON 기반의 모의 URL/DOM 카드 한영 상태 검사 172개 조건 통과. 전체 사이트 빌드 및 실제 브라우저는 로컬 GitHub DNS 제한으로 미실시.
English: Campus preview cards expose collected pending, failed or unverified deployment states while preserving the development-stage label in details and all launch actions. This is not a live availability check. Mocked render checks are not browser tests.

## Dual-agent Ralph controller
Added a developer-only Python controller and registry of 41 targets. No whole-repository exclusion, including KAIST and templates; existing per-file ownership conflicts require resolution. Candidate mode defaults to no push. Two initial release profiles (Army, hub), bounded review/repair, exact-SHA CI checks and temporary clone cleanup; other targets require profile review. Local Python/CLI integration and Windows execution not yet verified in this connector environment. Existing game and schedule settings unchanged. No runtime content changed.

## 2026-12-05 사진 갤러리 회귀 수정 / Player photo regression (QA-001)
기준 main `3b2cef69ca0d7edea92d720ab2d299d020172d15`, 열린 PR 0. 마지막 정상 Pages #112 ([47491514819](https://github.com/yj-yu/univ-rpg/actions/runs/47491514819)) build/deploy 및 기존 8개 테스트 단계 로그 성공. 배포 산출물 15920786065의 원본 JS/HTML blob을 main과 대조했다. 대학 템플릿 main 44b4444434622e8efc92cabe943b41d1588983e7의 server/photos.js 계약은 숫자 사진 ID를 반환한다. 원본 허브에서 합성 숫자 ID 카드 누락, null 저장 데이터 대화상자 오류 및 별도 서버에서 삭제 버튼 노출을 Chromium으로 재현했다.
- player-photos.js: 양의 안전 정수 ID와 정규 십진 문자열 ID를 동일하게 처리, 페이지 간 중복/잘못된 경로형 ID 제외, 손상된 소유 저장 형식 복구, 공식 HTTPS 서버에서만 삭제 허용 및 삭제 리다이렉트 차단, 동시 갱신한 소유 기록 보존. 별도 서버 사진 보기/신고 유지. index/gallery 캐시 v3. 기존 게임 링크, ID, 카탈로그, 지도, 사진 업로드 계약 유지.
- 변경 JS blob ed6b2eaa341539572a7dcc6c6f51b62733077140. 코드 3파일, 회귀 테스트 1파일 및 기존 check.mjs 테스트 목록, 작업 문서만 수정. 기존 테스트 삭제/완화 또는 워크플로 변경 없음.
- GitHub 직접 DNS 제한 때문에 #112 실제 배포 산출물에 커넥터로 받은 기존 회귀 8파일 및 필요한 검사/빌드 소스를 복원(각 소스 blob 일치 확인, 배포 생성 status/로고 사용). `node tools/check.mjs` 9개 회귀 스위트, 15 JS/9 HTML/JSON/로컬 참조 검사 성공. `node tools/build-static.mjs` 성공. 실제 Chromium 오프라인 DOM 14조건(원본 문제 3건 재현, 수정 후보 11조건) 성공: 한영/PC 및 모바일 설정, 숫자/문자 ID와 페이지 이동, 손상 저장, 공식/별도 서버 관리 경계, 리다이렉트와 소유 기록 보존. 외부 요청은 차단하고 합성 응답만 사용. 정상 URL 브라우저 접속, 실제 서버 응답/삭제 및 실제 기기는 미확인. 변경 커밋은 이 문서와 같은 Git 커밋이며 새 Pages 성공은 별도 확인한다.
- RIG 읽기 전용: KAIST main d6af50c9cdff3444d4614381b09b66ad47abb668 [Pages #207](https://github.com/yj-yu/kaist-rpg/actions/runs/47495838601) 실제 아바타 browser 단계와 build/deploy 성공. 실제 QA 이미지 10장(artifact 15922098659) 검토: 보행/달리기 캡처에 뚜렷한 골반-허벅지 분리는 보이지 않으나 PC/mobile custom 저장 직후 양팔이 옆으로 벌어진 자세가 보인다. 전환 순간인지 지속 결함인지 연속 프레임 확인 필요. 대학 템플릿 main 44b4444의 campus-avatar.js blob 3fad4fedb6806b90b5d0c1465439cb7526790f0c는 KAIST 동일 blob, [Pages #504](https://github.com/yj-yu/univ-rpg-template/actions/runs/47495836550) build/deploy skipped. 모듈 동일성은 호환 플레이 검증이 아니다. WORLD 이전 스테이징 #16 성공은 새 캐릭터 증거 아님. 다른 저장소 미수정, 일괄 전파 보류.

## 2026-12-05 여행 목록 저장 동기화 / Directory storage recovery (QA-001)
기준 main `bf8659f0c8d8f44e8eefd3e788ecb77c71389e8a`, 열린 PR 0, [Pages #118](https://github.com/yj-yu/univ-rpg/actions/runs/47521922193) 실제 build/deploy 및 기존 검사 성공. 배포 산출물 15933207132의 platform.js/index.html 원본 blob과 비교했다. 다른 탭의 localStorage.clear() 및 손상된 저장 JSON을 알리는 storage 이벤트 이후 이미 사라진 북마크가 남는 문제 2건을 실제 Chromium DOM에 합성 이벤트로 재현했다. 초기화와 갱신에 같은 파서를 사용하고 현재 저장값을 다시 읽도록 수정, 지연된 이벤트 값 및 다른 저장 영역을 무시한다. ID 길이/목록 상한, 정상 여행 저장, 기존 입장 링크와 키를 보존한다. 캐시 directory-storage-1. 기존 featured 회귀 스위트에 실제 초기화/이벤트 분기 VM 단언 추가.
- 후보의 node --check 15 JS, JSON/9 HTML ID와 로컬 참조, Node VM 저장 검사 및 원본 build-static.mjs로 배포 산출물 재패키징 성공. Chromium 오프라인 실제 HTML/CSS/JS/배포 JSON으로 원본 오류 2건 및 수정 후 복구, 390/1440 뷰포트, 검색/북마크/저장 목록 필터/초기화/한영 전환 및 JS 오류/가로 넘침 검사. 네트워크/URL/저장은 모의했다. GitHub DNS 제한으로 전체 소스 로컬 스위트와 공개 주소 브라우저는 미실시. 새로운 CI와 배포는 별도 확인한다.
English: Use one saved-list parser for initialization and storage notifications, re-read the current storage rather than stale event payloads, and recover from clear or invalid data without rewriting unrelated storage. Tested with actual deployed HTML/CSS/JS and recorded JSON in Chromium with mocked fetch, history and storage; not a live two-tab or device test. All game links and IDs are unchanged.


## 2026-12-06 공유 목록 부분 실패 복구 (QA-001)
기준 `1368a3bb1513002ac410023a7ab5cd9d34d580e2`의 병행 성능 개선 이후 games.json 실패 시 기존 worlds.json의 성공 결과가 버려지고 두 번째 요청 실패로 용암 목록도 사라지는 경로를 실제 load 함수와 모의 Promise로 재현. 기존 독립 worlds Promise를 공유하여 중복 요청 없이 결과 보존, 구버전 hub 호환 및 명시적 재시도 유지. 수정 7개 모의 시나리오 및 새 회귀 함수, 변경 JS 구문 검사 통과. 병행 지연 로드 및 입장 링크/저장 형식 유지. 캐시 shared-data-1. 로컬 Git DNS 제한으로 전체 신규 브라우저 및 로컬 정적 빌드는 미실시, 새 Pages에서 확인한다.
English: Preserve the already requested world directory when the campus request fails, rather than discarding it and making a second network request. Preserve explicit retry and older hub compatibility. Mocked Promise regression, not a live browser result.


## 2026-12-06 재시도 실패 안내 유지 (QA-001)
기준 0f535a5159f0c1c012b32e95458e3b572fdef8e8, [Pages #130](https://github.com/yj-yu/univ-rpg/actions/runs/47573257907) build/deploy 성공. 실제 산출물 platform.js blob ba531d4ac72b0c06106b89cd3812d0f81332664d 일치. 부분 목록 성공 후 양쪽 재요청 실패 시 이전 목록이 남지만 다음 렌더에서 경고가 사라지는 문제를 실제 load 및 renderNotes 함수의 모의 Promise/DOM 검사로 재현했다. 이미 받은 목록을 유지할 때 새 실패 문구(한영, 배포 상태 변경 가능)를 유지하고 정상 로딩 시 제거한다. 변경 platform.js blob f4c69e611313757d6fd956beb46c54b64347ded2, index 캐시 directory-refresh-1, 기존 featured 회귀에 순차 실패/재렌더/복구 추가. 원본 실패, 후보 PASS 및 node --check PASS. 실제 Chromium navigation은 관리자 제한, 새 전체 CI/Pages 및 공개 접속 미확인. 기존 저장, 목록, 입장 링크, 워크플로 변경 없음. 변경 커밋은 본 문서와 같은 Git 커밋.
English: Retain an explicit bilingual stale-directory warning when a refresh fails after a partial successful load; subsequent re-rendering must not remove it. The cached cards are not a fresh deployment check. Normal retry clears the warning. Targeted mocked regression, not a live browser test.


## 2026-12-06 교차 부분 목록 실패 복구 (QA-001)
기준 `133a949af8d8158c841aa972a5db56523a96ccdc`, [Pages #133](https://github.com/yj-yu/univ-rpg/actions/runs/47584814491) build/deploy 및 기존 회귀 로그 성공. 캠퍼스와 추가 세계 요청이 번갈아 실패하면 이전 정상 결과가 사라지는 두 방향을 원본 load 함수와 모의 Promise/카탈로그로 재현했다. 검증을 통과한 목록별 메모리 결과만 유지하고 새 성공 응답과 결합한다. 캠퍼스 실패 시 이전 status를 새 기록으로 사용하지 않으며 부분 갱신 실패와 배포 상태 변경 가능성을 한영 안내한다. 정상 갱신, 명시적 빈 목록 및 잘못된 registry 제외 유지. 기존 링크/ID/저장 형식과 워크플로 불변. 캐시 directory-partial-cache-1. 후보 11조건 및 추가 회귀 블록 29단언 V8 격리 실행, 변경 JS 2개 V8 구문 및 추출 load 함수 node --check PASS. 전체 로컬 검사/빌드는 DNS 제한, Chromium navigation 관리자 제한으로 실제 페이지 및 두 탭 검사는 미완료. 변경 커밋은 본 문서와 같은 Git 커밋, 신규 CI/Pages는 별도 확인.
English: Keep the last validated campus and additional-world documents independently when their requests fail on alternating retries. Do not treat older campus deployment status as fresh. Preserve explicit recovery, valid empty results, and validation rejection. Targeted mocked regression and syntax checks, not full browser/site verification.

## 2026-12-06 캡처 보관본 링크 복구 (QA-001)
기준 main `b7939e6718730c1b3b8d50154f871a4dc83199e5`, Pages #135 실제 정적/회귀 검사 및 배포 성공. #134는 build 성공 후 deploy 취소. 병행 변경으로 새로 교체된 30개 대학의 렌더 캡처 60개가 각각 서로 다른 허브 SHA를 가리키며, 강원/목포해양/충북 wide의 고정 출처가 GitHub contents API 404로 재현됐다. 기준 main Git tree의 60개 이미지 blob과 경로를 확인하고 games.json source만 해당 고정 보관본 경로로 연결했다. JSON 파싱, 34개 고유 캠퍼스, 60개 경로 존재, source 외 필드 및 나머지 8개 캡처 보존 확인. 원본 게임 SHA/전체 이미지 시각 검토 또는 라이브 플레이 증거로 해석하지 않는다. 신규 Python E2E는 #135에서 미실행, 로컬 DNS 제한으로 전체 빌드/브라우저 미실행. 신규 배포 별도 확인. 다른 저장소와 워크플로 변경 없음.

## 2026-12-06 허브 가로 넘침 검사 강화 (QA-001)
기준 main `52a3e03a6cfa4ac7cc5a9e2bc0027bdcb6ab2b53`, [Pages #136](https://github.com/yj-yu/univ-rpg/actions/runs/47600681635) build/deploy 및 실제 회귀 로그 성공. 배포 산출물 15966418790의 15 JS node --check, 70개 캡처 Pillow 디코딩 통과. 실제 배포 HTML/CSS/JS/JSON을 Chromium set_content에 넣어 외부 요청을 차단하고 fetch/history/URL/storage를 모의한 격리 DOM 검사에서 1280x720 및 390x844의 초기/확장/영어 화면 0px 가로 넘침, 37개 세계 및 34개 갤러리 카드, pageerror 0 확인. 실제 URL navigation 및 두 탭 저장/네트워크/실기기 검사는 미완료. 기존 Python E2E는 overflowPx만 기록하고 실패로 집계하지 않아 초기/확장 가로 넘침을 errors에 포함하고 두 측정값을 출력하도록 수정했다. 실제 Chromium 합성 DOM으로 두 뷰포트, 두 단계의 정상 0px과 비정상 90px을 대조해 새 helper 실패 기록을 확인했다. 전체 E2E/로컬 소스 빌드는 navigation/DNS 제한으로 미실시. 기존 UI/JS/링크/저장/워크플로 그대로, 변경 커밋은 이 문서와 동일, 새 Pages 별도 확인.
English: The manual Playwright smoke test now fails on document overflow in both the initial and expanded view. Controlled Chromium fixtures verified zero and 90px cases; deployed markup and styles were also exercised in an isolated DOM with mocked network and storage. Full navigation, live two-tab synchronization and device checks remain unverified.

## ARMY/WILD 플레이어 갤러리 연결 (2026-12-06 KST)
사용자 요청: 두 게임의 재미있는 실제 게임 사진을 메인 홈페이지에서 볼 수 있도록 한다. 기존 공용 사진 API와 신고/삭제 흐름 유지. 홈페이지 플레이어 사진을 접힌 커뮤니티 섹션 밖으로 이동해 최근 업로드를 표시하고 두 세계별 갤러리 링크를 추가했다. 전체 갤러리는 기존 대학과 고정된 ARMY/WILD ID를 함께 제공한다. 기존 사진 ID, 삭제 토큰, 대학 목록, 콘셉트 아트 및 개발 캡처 분류는 유지. ARMY 048024dd, WILD 1ee3222d에 기존 Gwanak 사진 업로더 호환 후보 반영. 실제 캡처/공개 업로드는 사용자 명시 동의 후만 수행; 테스트에서 실제 게시하지 않음. 개발자 QA 화면과 사용자 사진을 혼용하거나 가짜 사진을 채우지 않는다. 허브 V8 11 조건 검사 및 구문 통과; 새 전체 사이트/브라우저/실제 공용 서버 업로드 및 Pages는 미검증. 다음은 세 저장소 CI와 실제 공용 업로드 경로 확인, 별도 출처가 있는 개발 캡처 큐레이션 검토.

## 2026-12-06 PHOTO-001 사진 목록 요청 시간 제한
Pages #140의 실제 배포 JS로 응답이 멈춘 사진 목록이 13초 후에도 로딩 상태이며 재시도할 수 없는 것을 격리 Chromium에서 재현했다. 목록 읽기와 본문 파싱에 12초 AbortController 제한을 두고 타이머를 정리한다. 기존 실패 안내, 재시도, 세계 필터, 페이지 커서와 이전 카드 보존을 재사용한다. 업로드, 삭제, 신고 요청 및 서버 규격은 변경하지 않는다. 수정 Node 6조건 및 JS 문법 검사, 모바일 영어 최초 요청과 데스크톱 한국어 추가 페이지의 모의 네트워크/시계 Chromium 재시도 성공. 이전 정상 Pages #140의 15 JS 구문 및 70개 캡처 디코딩도 통과. 실제 URL 탐색 및 공개 API는 환경 제한으로 미검증이며 새 Pages는 별도 확인. English: bounded photo list reads to 12 seconds, with timer cleanup and existing bilingual retry UI; controlled Chromium verified timeout and pagination recovery without publishing photos. Live origin, server and deployment still need verification.

## 서울 관악구 도시 연결 (2026-12-06)

- 독립 저장소: [yj-yu/city](https://github.com/yj-yu/city), 검토 및 푸시된 SHA `53b82f3335800b04814f8a404b227b5b17b1d461`.
- `worlds.json`: ID `gwanak-city`, `city`, `real-place`, `preview`, 검토 결정 `partial`. 새 세계는 용암동과 함께 2개다. 추천 상태로 승격하지 않는다.
- [Pages 실행 47614166164](https://github.com/yj-yu/city/actions/runs/47614166164)가 위 SHA로 성공했다. 공개 주소에서 데스크톱 Chrome WebGL로 로딩, W 걷기, F 운전, G 비행을 확인했다. 기록 시각은 `2026-12-06T05:41:16Z`다. 모바일과 저사양 기기는 미확인이다.
- `screenshots/gwanak-city-walk.jpg`, `screenshots/gwanak-city-overview.jpg`는 공개 배포본을 플레이하며 찍은 화면이고, 출처를 같은 SHA의 `docs/images`로 고정했다.
- 상세는 [docs/GWANAK-CITY-REVIEW.md](docs/GWANAK-CITY-REVIEW.md). 기존 캠퍼스와 용암동 항목, 저장 계약은 바꾸지 않았다.

English: Gwanak-gu (`gwanak-city`) is listed as a second independent city preview, pinned to `53b82f3335800b04814f8a404b227b5b17b1d461` with a partial review. Pages run 47614166164 succeeded for that SHA and desktop WebGL play on the public URL confirmed loading, walking, driving and flying. Mobile and low-end devices are unverified.

## 2026-12-06 QA-001 / PHOTO-001 / RIG-004 검증 체크포인트
허브 [Pages #143](https://github.com/yj-yu/univ-rpg/actions/runs/47614411823) 기준 `cf42afbd4992ec465258d0e540a2974b9f4f63f9`의 실제 회귀 로그, 배포 및 artifact 검증 성공(15 JS 문법, 72 이미지 디코딩). PHOTO-001의 신규 시간 제한 회귀가 포함됨. 관악구 도시 preview의 두 배포 이미지를 직접 열람하고 city 고정 SHA의 원본 blob과 byte 동일성을 Git 해시로 확인했다. MMU [QA #1](https://github.com/yj-yu/mmu-rpg/actions/runs/47611555528) starter-entry 실패(411.63m), [QA #2](https://github.com/yj-yu/mmu-rpg/actions/runs/47614480535) PC/mobile avatar 및 starter-entry 실제 로그 성공, [Pages #198](https://github.com/yj-yu/mmu-rpg/actions/runs/47614480579) 성공. 두 SHA의 변경을 확인하여 차량 주차 위치 수정, 테스트 코드는 동일함을 확인했다. MMU 12개 캡처의 관절 관찰은 일부 구조물 가림과 의상 전환 팔 자세 때문에 제한적이다. 연속 동작 및 실기기 검증 전 일괄 전파하지 않는다. 허브 실제 두 탭/공개 API 재검사는 DNS 및 Chromium URL 이동 제한으로 미완료. 이번 회차는 검증 문서만 변경하며 새 게임/워크플로/다른 저장소 미변경. 변경 SHA는 이 문서의 Git 이력 참조.

## 2026-12-06 ARMY/WILD 실제 플레이 장면 노출
사용자가 업데이트가 보이지 않는다고 보고. 기준 허브 main 38c9492486d68658821ef1aecc69640a609c7349, Pages 47621374700 성공; ARMY 사진 기능 47606443491 및 WILD 사진 기능 47606457208 성공, 실제 공용 서버 게시 여부는 별도. 이전 메인에는 사진 업로드 목록과 콘셉트 일러스트만 있어 신규 플레이 화면이 눈에 띄지 않았다. 메인 세계 목록 앞에 별도의 개발 캡처 2장과 플레이/검증 출처 링크 추가. 실제 성공 QA artifact 15974386125 (ARMY fa70d6d2 / run 47615738277, desktop-futsal-dribble.png), 15976330139 (WILD 5b42fb66 / run 47620953385, desktop-apprentice-render.png)를 직접 열람하여 선정, 원본 1280x800 전체 프레임을 360x225 WebP 미리 보기로 축소했다. 업로드된 사용자 사진이나 실사/역사 증거로 분류하지 않으며, 컨셉 이미지와도 구분. 실제 이미지 Git blob SHA를 로컬 계산과 대조했다. JS 구문, HTML ID 유일성 검사 통과, 새 Pages/실제 DOM 및 URL 탐색은 아직 미검증. 별도 서버 쓰기/기존 게임 변경 없음.

## 서울 오픈월드 RPG 도시 연결 (2026-12-06)

- 독립 저장소: [yj-yu/seoulworld-rpg](https://github.com/yj-yu/seoulworld-rpg), 검토 및 푸시된 SHA `cf19126485c6abe1154fcc18225b6de8edda58e8`.
- `worlds.json`: ID `seoulworld-rpg`, `city`, `real-place`, `preview`, 검토 결정 `partial`. 추가 실제 세계는 용암동, 관악구와 함께 3개다.
- 위 SHA에서 [Quality Gate CI 47624600426](https://github.com/yj-yu/seoulworld-rpg/actions/runs/47624600426)과 [Pages 실행 47624600403](https://github.com/yj-yu/seoulworld-rpg/actions/runs/47624600403) 성공 및 공개 주소 `https://yj-yu.github.io/seoulworld-rpg/` 응답을 확인했다(기록 시각 `2026-12-06T07:48:10Z`).
- AWS SRTM 및 Terrarium 표고 지형, Overture와 OpenStreetMap 건물 외곽선 및 도로, 공공 상가 기록 간판, 한강과 27개 교량, 4개 대학 구역을 사용하며, 미확인 높이와 외관은 단순화한 절차적 추정치다. 상세 거리 청크는 관악구 일대부터 우선 구현되어 있고, 별도 루트 `LICENSE`와 고정 스크린샷, 다중 클라이언트 실접속은 미확인이므로 각각 `null`과 빈 배열로 정직하게 기록했다. 상세는 [docs/SEOULWORLD-REVIEW.md](docs/SEOULWORLD-REVIEW.md).

- 2026-12-10 저장소 이름이 `yj-yu/koreaworld-rpg`로 바뀌어 `worlds.json`의 입구 주소(`https://yj-yu.github.io/koreaworld-rpg/`), 저장소와 근거 링크를 새 이름으로 갱신했다. 세계 ID `seoulworld-rpg`와 저장 namespace는 기존 여권과 저장 호환을 위해 유지한다.

English: Seoul World RPG (`seoulworld-rpg`) joins `worlds.json` as a third independent city preview pinned to `cf19126485c6abe1154fcc18225b6de8edda58e8` (`partial`), backed by AWS SRTM and Terrarium elevation, Overture and OSM footprints and roads, public store records, the Han River with 27 bridges, and four campus zones, with simplified procedural heights and facades where unverified and detailed street chunks starting in Gwanak-gu. Pages run 47624600403 and Quality Gate CI run 47624600426 succeeded for that SHA.

## 2026-12-10 여권 손상 저장 복구 (QA-001)
기준 c36a8590cb47719bb7807125185ecfecbd4e5801, [Pages #270](https://github.com/yj-yu/univ-rpg/actions/runs/48370933578) 실제 build/deploy와 기존 회귀 성공. 원본 passport.js에서 손상된 도장 boolean으로 stamp TypeError, 무한 XP로 비유한 total/level 재현. 같은 저장 키와 API를 유지하며 정상 도장/프로필/XP 및 알 수 없는 추가 필드 보존, 손상 항목만 정규화하고 읽기만 할 때 저장하지 않는다. 방문 시각 근거가 없으면 도장으로 인정하지 않으며 시각이 있는 경우 누락된 횟수는 최소 1회로 복구한다. clear 이벤트 및 XP 갱신 직후 계산 수정, index 캐시 버전 passport-recovery-1, 기존 검사에 passport.test.cjs 추가. 후보 JS 구문/Node VM 검사 성공 및 실제 Chromium 격리 문서 3개 화면 폭에서 모의 storage/합성 이벤트 통과. GitHub DNS 및 URL 탐색 제한으로 전체 소스 빌드, 실제 허브/두 탭 및 다른 게임 통합은 미확인. 새 CI/Pages 별도 확인. 다른 저장소와 워크플로 미변경. 변경 SHA는 이 문서와 같은 Git 커밋.
