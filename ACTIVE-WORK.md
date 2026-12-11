# ACTIVE WORK

## 2026-12-11 QA-001 — 허브 북마크 키보드 포커스 복구 (verify)
- 기준 main `8b9e8ad6f17d3ef8cd0b84852394187337fc7a0c`, 열린 PR 0. [Pages #335](https://github.com/yj-yu/univ-rpg/actions/runs/48681037092) build 149631632503/deploy 149632134808 전 단계 success. 실제 build 로그에서 검색 IME, 모의 저장/교차 탭, 여권/지도/갤러리/등록, 15 JS/9 HTML 검사 및 정적 빌드 성공. #335는 마지막 확인 정상 배포.
- 재현: 비동기 목록 재렌더가 기존 카드 DOM을 교체할 때 북마크 버튼의 키보드 포커스가 BODY로 유실된다. 기존 카드 렌더 함수로 격리 Chromium DOM 390/1280px 각각 재현. 실제 URL 접근은 ERR_BLOCKED_BY_ADMINISTRATOR, git 원격 DNS 실패.
- 수정: 재렌더 전 그리드 안에서 포커스된 북마크 ID를 보존하고 동일 카드의 새 버튼으로 복원. 목록에서 사라지면 기존 저장 목록 토글에 포커스. 명시적인 클릭 포커스 우선, 검색 등 그리드 밖 포커스 유지. platform.js, index.html 캐시 directory-focus-1, 기존 tests/featured.test.cjs 회귀 추가. 저장 규격/입장 링크/디자인/워크플로 불변.
- 검증: 실제 원본/후보 렌더 함수 V8 모의 DOM 5조건(원본 2실패, 후보 5성공), 기존 IME 회귀 3조건 성공, 후보 platform.js 및 테스트 V8 구문 통과. 격리 Chromium 390/1280px 원본 BODY 유실 2조건씩 재현, 후보 북마크 유지/사라진 카드의 저장 토글/검색 포커스 유지 3조건씩 성공. 추출 후보 render node --check 성공. 전체 소스 로컬 검사/정적 빌드, 실제 사이트/두 탭 및 운영체제 IME는 미검증. 신규 CI/Pages 별도 확인.
- RIG-004: 직전 한체대 자체 QA/캡처 기록은 기준 main에 보존. 한국해양대 현재 8b6aa9f2 [QA](https://github.com/yj-yu/kmou-rpg/actions/runs/48101272753) 및 [Pages](https://github.com/yj-yu/kmou-rpg/actions/runs/48101272247) 성공 기록, 별도 차량 회귀 48101272235 skipped. 한밭대 8254c0d3 Pages 47704391678 success. 최신 공용 패치 확산 완료로 해석하지 않음. 모바일 알림/구조물 시야 가림 및 연속 모션, 군중 복구, 실기기 FPS, 멀티플레이 검증은 남아 있음.
- games.json 34개, worlds.json 3개 및 curated ARMY/WILD 유지. NEW-001 blocked 유지, 신규 세계/썸네일 추가 보류. 다른 대학과 공용 엔진/큐/워크플로/스케줄 읽기 전용 또는 보호. 실제 세션 초기화 미확인.
- 변경 SHA: 본 문서와 같은 Git 커밋. 다음 한 가지: 신규 Pages 실제 단계 및 회귀 로그 확인, 허용된 브라우저 환경 확보 시 실제 두 탭 동기화 확인. 실패 시 원인 우선.
