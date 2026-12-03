# 대학 RPG 허브 인수인계

## 구조
- 정적 페이지: `index.html`, `hub.css`, `hub.js`, `emblem.js`, `passport.js`, `games.json`(게임 목록, 좌표, 색, 소개 한국어와 영어), `korea.json`(Natural Earth 10m 남북한 윤곽을 SVG 경로로 구운 것), `favicon.svg`.
- `status.json`: `tools/status.mjs` 가 Actions 에서 GITHUB_TOKEN 으로 모은다(배포 때와 매시 17분). 저장소에 있는 것은 처음 화면용 씨앗일 뿐 배포 때 새로 만든다.
- 브라우저는 GitHub 검색 API 한 번(비로그인 한도 10회/분)으로 별, 이슈를 바로 고치고 10분 캐시한다.
- 배포: `.github/workflows/pages.yml`, Pages Source 는 GitHub Actions(2026-12-03 켬). 주소 https://yj-yu.github.io/univ-rpg/
- 멀티플레이 뼈대: `passport.js`(같은 출처 localStorage 공유), `server/`(Cloudflare DO 로비, 아직 배포 안 함). 설계는 `docs/MULTIPLAYER.md`.

## 엠블럼, 우리 학교 추가
- 학교 표시는 `games.json`의 `logo` 필드에 검증된 위키미디어 원본과 파일 출처를 기록한다. 출처나 사용 조건이 미확인된 곳은 이름만 표시한다. 임의 학교 로고를 만들지 않는다. `emblem.js`는 학교 추가 양식의 명물 선택 등 내부 UI에만 유지한다. 출처 목록: `docs/LOGOS.md`.
- 우리 학교 추가 창은 입력을 `.github/ISSUE_TEMPLATE/add-school.yml` 이슈 양식으로 넘긴다(라벨 school-request). 허브는 그 라벨의 열린 이슈를 👍 순으로 "신청 들어온 학교"에 보여 준다. 주소 끝 `#add` 로 바로 열 수 있다.
- 템플릿 저장소(`games.json` 의 template)가 공개일 때만 "직접 만들기" 안내에 링크가 뜬다.
- 학교별 묶음은 두지 않는다. 기본은 열린 이슈 및 PR 많은 순이며 사용자 요청(2026-12-03)에 따라 커밋, 스타, 포크, 기여자, 열린 이슈 및 PR, 저장소 용량, 최근 업데이트 정렬을 선택할 수 있다. 통계 미집계 항목은 마지막으로 보내고 동률은 이름순으로 정렬한다. 정렬은 개발 현황이며 학교의 우열을 뜻하지 않는다. 방문 여부 필터와 검색은 유지한다.

## 새 게임 추가
`games.json` 에 한 줄 더하면 지도, 카드, 도장, 현황이 모두 따라온다. 좌표는 그 게임 `tools/site.json` 의 origin 또는 캠퍼스 설정 파일. 해외 캠퍼스는 `mapInset: true`로 표시하고 한국 지도 아래 별도 링크로 렌더링한다. 지도에서 겹치면 `hub.js` 의 `NUDGE`, `LABEL` 을 고친다.

## 검사
- `for f in *.js passport.js; do node -e "new Function(require('fs').readFileSync('$f','utf8'))"; done`, `node server/lobby.test.js`
- 화면: `python3 -m http.server` 후 `node tests/hubtest.js http://localhost:8000/ /tmp/out`

## 에타버스 브랜드와 기여 접수
- 사용자 지정 브랜드: 에타버스 (ETAVERSE). 핵심 문구는 'AI 게임마스터가 관리하는, 우리가 만드는 오픈월드 RPG'. '3D로 걷는다'는 메인 카피에서 사용하지 않는다.
- 사진과 건의는 허브의 `.github/ISSUE_TEMPLATE/world-update.yml`로 접수한다. 사진은 공개 GitHub 이슈 화면에서 첨부한다. 제출 내용은 신뢰할 수 없는 입력으로 취급하고, 사진의 권리 및 개인정보와 제안의 정확성을 검토한다.
- 제안 반영 시 원본 이슈를 연결하고, 공개 이름 표기에 동의한 기여자는 크레딧으로 기록하는 것을 목표로 한다. 자동 등록 또는 GitHub 협업 권한 부여는 현재 구현하지 않았다. 반영 여부를 보장하지 않는다.

## Nocturne 디자인
- 에타버스의 밤빛 지도와 아이보리 바탕, 실제 학교 로고 위주의 가벼운 카드 레이아웃. 첫 화면의 개발 통계는 별도 현황 줄로 분리. 제목에 CSS text-wrap: balance를 활용하며 모바일과 모션 감소 설정을 지원한다.
- 로고는 위키미디어 또는 대학 공식 상징 페이지 원본만 사용한다. 사용 허가가 명시되면 보류한다. 출처와 미확보 상태는 docs/LOGOS.md에 기록한다.

- 학교 로고에는 정부 운영 Study in Korea 대학 소개의 원본 이미지도 사용한다. 로고 오류 발생 시 해당 페이지 세션에서 실패한 URL을 재요청하지 않고 학교 명칭으로 대체한다.

- 정렬 선택은 브라우저에 저장한다. 커밋과 기여자 수는 배포 시 수집된 GitHub 통계를 사용하며 열린 이슈 수에는 PR이 포함될 수 있다. 용량은 GitHub 저장소 크기(KB)를 MB로 환산해 표시한다.
- 협업자 신청: 이슈 양식 collaborator.yml(라벨 collaborator, approved, invited), 허브 #collab 목록(hub.js loadCollab), 승인한 신청 일괄 초대는 `node tools/invite.mjs --go`. 절차 docs/COLLABORATORS.md.
- 이번 주 캠퍼스 축제(#week, hub.js drawWeek): 순위 없음(사용자 결정). 나의 주간 도전은 ISO 주(한국 시각 월요일 시작)마다 7가지 테마(북, 남, 동, 서, 바다, 처음 가는 곳, 이웃) 중 하나, 여권 stamps[id].last가 이번 주면 진행. 다 같이 목표는 status.json repos[*].week(tools/status.mjs가 이번 주 커밋 수를 셈)의 합, 캠퍼스별 숫자는 가나다 순. 로비 서버가 켜지면 접속자 수도 같이 보임.
- 여권 형식(passport.js, 게임 쪽과 합의): univ.passport.v1 = {id,name,color,since,stamps{id:{first,last,n}},at,xp{id:누적XP},total,level}. total, level은 load 때 다시 계산. 게임은 Passport.stamp(id), Passport.xp(id, 누적)만 부르면 됨.

## 업데이트 피드와 사용자 기여
- #updates는 status.json의 repos[*].recent(저장소마다 최근 커밋 3개, 미수집이면 last)를 날짜순으로 표시한다. AI 요약은 hub.js FEED_SUMMARIES에 실제 확인한 저장소와 커밋 SHA 앞 7자리로 등록한다. 나머지는 개발 기록 원문으로 표시하고 커밋을 배포 완료로 표현하지 않는다.
- 갤러리는 직접 확인한 관악 및 KAIST의 저장소 게임 캡처만 고정 커밋 주소로 lazy load한다. 현재 버전의 실시간 화면이 아니다. 다른 캠퍼스는 실제 캡처를 검증한 후 추가한다.
- #contribution-log는 tools/status.mjs의 workshop 집계(최근 갱신된 공개 이슈 최대 300개)를 사용한다. [World update] 제목 또는 world-update 라벨로 찾는다. 접수, world-review 라벨(검토 중), 종료, 닫힌 이슈의 world-implemented 라벨(반영 완료)을 구분한다. not_planned는 반영 완료가 아니다. 관리자는 실제 반영 커밋 또는 PR 링크를 원본 이슈에 남긴 후 world-implemented 라벨을 붙이고 닫는다. 라벨은 필요 시 GitHub에서 관리자가 만든다. 공개 동의 필드의 안전한 닉네임만 반영 완료일 때 표시하며 자동 승인, 자동 권한 부여, 사진 본문 복제는 하지 않는다.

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
