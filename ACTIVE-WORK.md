# ACTIVE WORK

## 2026-12-11 QA-001 — 허브 한글 검색 조합 보호 (verify)
- 기준 main `b22e6a9f49081e63411e8a9fa387f4563b1736fc`, 열린 PR 0. [Pages #326](https://github.com/yj-yu/univ-rpg/actions/runs/48644078358) 동일 SHA 마지막 정상 배포. build 149501233939/deploy 149501793578 success. 실제 로그 node tools/check.mjs의 JS 15/HTML 9 및 지도/여권/갤러리/목록 모의 교차 탭 검사 PASS, build-static 성공. 실제 두 탭 검증과 구분.
- 검색 조합 중 비동기 목록 갱신/다른 탭 북마크 이벤트가 render를 호출하면 입력값을 마지막 확정 검색어로 되돌리는 결함을 코드 및 격리 Chromium에서 재현. 수정: composition 중 입력값 미변경, 확정 후에도 동일 값 재할당 생략. 검색/정렬/저장/URL 계약, 카드/게임 링크 유지. index 캐시 버전 갱신, 기존 featured 회귀 검사에 실제 render 함수 모의 검사 추가.
- 기존/후보 함수 직접 V8 검사: 조합 초안 기존 손실/후보 보존, 확정 검색값 동일 시 쓰기 0회, 외부 확정 값 변경 시 1회. 루트 JS 15개와 수정 테스트 V8 구문 통과. 격리 Chromium 390/1280px 입력 DOM에서 기존 초안 손실/후보 보존, 확정 입력 커서와 명시적 값 갱신 확인. 실제 OS IME, 전체 사이트/두 탭 및 실제 네트워크는 미검증. 로컬 GitHub/Pages DNS 실패로 전체 로컬 node tools/check.mjs/build-static 미실행. 신규 CI/Pages 별도 확인.
- 기존 34 캠퍼스, 실제 추가 세계 3, ARMY/WILD 및 연결 RPG 저장소 42개, 최신 공용 큐 확인. 충북대 읽기 전용 main b84ab5ba644ac6f5e403dc9950244a4ea375f4a5, 열린 PR 0, [기존 QA](https://github.com/yj-yu/cbnu-rpg/actions/runs/47701423906)/[Pages](https://github.com/yj-yu/cbnu-rpg/actions/runs/47701424051) 성공 기록(단계/신규 패치 미검증), 별도 차량 workflow skipped. 충남대 패치 검증 증거는 이전 ACTIVE-WORK Git 이력 보존. 신규 세계 보류.
- 변경 SHA는 이 파일을 포함한 커밋. 변경 platform.js/index.html/tests/featured.test.cjs/ACTIVE-WORK.md만. 공용 큐 및 다른 대학, 워크플로, 스케줄 보호. 새 세션 초기화 미확인.
- 다음 한 가지: 신규 Pages와 검색 회귀 결과 확인, 가능한 실제 브라우저의 조합 중 다른 탭 변경 재검증.
