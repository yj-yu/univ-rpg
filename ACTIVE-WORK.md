# ACTIVE WORK

## 2026-12-06 QA-001 (P1), verify / RIG-003/004/005 (P0), verify
- 기준 main 및 마지막 정상 Pages SHA `52a3e03a6cfa4ac7cc5a9e2bc0027bdcb6ab2b53` [#136](https://github.com/yj-yu/univ-rpg/actions/runs/47600681635), 열린 PR 0. build 145927937961/deploy 145929509745 성공. 실제 로그 node tools/check.mjs 9개 스위트 및 15 JS/9 HTML/참조 검사 PASS. Python E2E는 워크플로에서 미실행.
- #136 실제 배포 산출물 15966418790을 로컬에 풀어 15 JS node --check 및 70개 이미지 Pillow 디코딩 PASS. 실제 HTML/CSS/JS/JSON을 Chromium set_content 격리 DOM으로 검사(외부 요청 차단, fetch/URL/history/storage 모의): 1280x720 및 390x844 초기/확장/영어 화면 가로 넘침 0px, 확장 세계 37/갤러리 34, pageerror 0. 공개/로컬 URL navigation은 관리자 제한, 실제 두 탭/네트워크/기기 및 원본 게임 SHA 미검증.
- QA-001 E2E 결함: tests/verify_hub_e2e.py가 overflowPx를 기록만 하고 errors에 넣지 않음. 초기 및 확장 화면에서 양의 넘침을 실패로 기록하고 두 측정값 출력하도록 변경. 실제 Chromium 합성 DOM의 두 뷰포트와 두 단계 각각 0px 통과/90px 기존 오탐 통과/새 helper 실패 확인. 전체 E2E 실행은 navigation 제한으로 불가. UI/JS/워크플로 변경 없음. 수정 SHA는 본 문서와 같은 커밋, 신규 Pages 별도 확인.
- 목록 games.json 34개, worlds.json 용암동 1개, ARMY/WILD 2개 유지. NEW-001 blocked: 기존 후보 문서의 지도/DEM 원본 및 권리 확인 사진 부족, 안정성 우선.
- KAIST [#234](https://github.com/yj-yu/kaist-rpg/actions/runs/47603404119) SHA 31075be0fa7a0b86ecc3c4cd09f220210799e253, build/deploy 성공, 실제 로그 PASS tests/avatar-browser.js. 연속 외형 변경 동작 및 일괄 전파 미검증.
- 대학 템플릿 [#614](https://github.com/yj-yu/univ-rpg-template/actions/runs/47604377403) ed4f052ed57e4074bed8e71562809888c8189248 build/deploy skipped. WORLD [#16](https://github.com/yj-yu/world-rpg-template/actions/runs/47465077449) PC/모바일 용암 스테이징 성공, 실제 배포/신규 리그 검증 아님. POSTECH [#595](https://github.com/yj-yu/postech-rpg/actions/runs/47604179146) static/unit 성공, browser 진행 중. 공개 멀티 미검증.
- 다음 한 가지: 신규 허브 Pages 확인 후 실제 URL 브라우저 사용 가능한 환경에서 두 탭 저장/초기화 및 네트워크 오류 복구 검증. 별도 세션 초기화 미확인. 보호: 다른 저장소 읽기 전용, 병행 작업, 마지막 정상 공개판, 기존 링크/ID/저장 규격, 워크플로 및 스케줄. force push 없음.
