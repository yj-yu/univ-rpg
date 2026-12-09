# ACTIVE WORK

## 2026-12-10 QA-001 / RIG-005 — 여권 저장 복구
- 기준 main `c36a8590cb47719bb7807125185ecfecbd4e5801`, 열린 PR 0. [Pages #270](https://github.com/yj-yu/univ-rpg/actions/runs/48370933578) build 148542663959/deploy 148543333968 성공, 실제 로그 기존 검사 15 JS/9 HTML, 지도/목록/사진/기여 회귀 PASS, deploy SHA 일치. 브라우저 게이트 없음. #269도 단계 성공.
- 기존 passport.js blob b8ba09f41fb5eb784a842fbf6acd90c0a257110b 실제 함수에서 손상 도장 true의 stamp TypeError 및 Infinity XP/level 재현. 저장 키 univ.passport.v1 및 기존 API/정상 ID/도장/XP/추가 필드 보존, 손상 도장/XP 정규화, 명시적 쓰기 전 저장 불변, clear 이벤트 처리 및 XP 즉시 계산. 허브 index 캐시 버전 passport-recovery-1. 변경 SHA는 이 문서의 Git 커밋.
- 후보 node --check passport.js, tests/passport.test.cjs 및 Node 22 실제 VM 회귀 PASS. Chromium 1280/390/320 격리 문서에 실제 후보 JS, 모의 저장 및 합성 storage 이벤트를 넣어 도장 수 1→2→0 및 pageerror 0 확인. 실제 허브 UI/두 탭 URL 탐색 ERR_BLOCKED_BY_ADMINISTRATOR, git DNS 실패, 전체 로컬 빌드/기존 스위트 미실행. 신규 Pages/CI 확인 필요.
- RIG 읽기 전용: 공용 원본 68839963 [rig QA](https://github.com/yj-yu/univ-rpg-template/actions/runs/48370776378) character-rig/seat/cache 단계 success, [Pages](https://github.com/yj-yu/univ-rpg-template/actions/runs/48370776420) skipped, 실제 실패 주입 화면/호환 확산 미검증. 큐 기준 승차 13/30, KAIST/MMU 버전 별도 검증; 전수 재조회 아님.
- games.json 34, worlds.json 3, ARMY/WILD 별도 창작 표기. NEW-001 보류. 다른 저장소, 게임 링크, 저장 키, 워크플로 유지. 다음 한 가지: 새 Pages의 여권 회귀 로그 및 실제 허브 두 탭/화면 가능한 범위 검증. 실제 세션 초기화 미확인.
