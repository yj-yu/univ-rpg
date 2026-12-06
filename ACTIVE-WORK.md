# ACTIVE WORK

## 2026-12-06 QA-001 (P1), verify / RIG-003/004/005 (P0), verify
- 기준 main 및 마지막 정상 Pages SHA `b7939e6718730c1b3b8d50154f871a4dc83199e5` [#135](https://github.com/yj-yu/univ-rpg/actions/runs/47596004730), 열린 PR 0. #134 build 성공/deploy 취소; #135 build 145913013420 및 deploy 145914040129 성공. 실제 로그 node tools/check.mjs 9개 스위트, 15 JS/9 HTML, 교차 목록 실패/저장 동기화 모의 회귀 PASS. 신규 Python E2E는 이 워크플로에서 실행되지 않음.
- 병행 작업이 대학 30개 렌더 캡처 60장을 교체했으나 games.json의 고정 출처 중 강원대/목포해양대/충북대 wide 링크가 실제 GitHub contents 404. 기준 커밋의 변경 목록 및 전체 Git tree에서 60개 기존 캡처 blob/크기를 확인하여 해당 60개 source만 정확한 허브 보관본 SHA로 교체. 기존 파일/캡션/kind(render)/게임 링크/ID 유지. 수정 SHA는 이 문서와 같은 커밋. 원본 게임 실행 SHA 및 신규 이미지 전체 시각 품질 미검증; 보관본 링크는 현재 라이브 플레이를 증명하지 않음.
- 검사: 원본/후보 JSON 파싱, 34개 ID 고유, 변경 60개 경로가 기준 Git tree에 존재, source 외 필드 동일성, 기존 8개 캡처 유지 확인. JS 변경 없음; 기준 #135 JS 문법 PASS. 로컬 GitHub DNS 실패로 전체 빌드와 실제 브라우저 미실행. 신규 Pages 별도 확인.
- 기존 games.json 34개, worlds.json 용암동 1개, ARMY/WILD 창작 2개. 후보 문서 확인, NEW-001 blocked (지도/DEM 원본 및 권리 확인 사진 부족, 안정성 우선).
- KAIST main `f7678d39c154fc04e77605557a5a94770968432e` [#233](https://github.com/yj-yu/kaist-rpg/actions/runs/47598113219) build/deploy 성공, 실제 로그 PASS tests/avatar-browser.js. 이전 의상 교체 직후 팔 벌어짐 및 연속 동작 미검증 유지.
- 대학 템플릿 `a68488f9fd3a16b98275f74f05bb6e5648b53b92` [#611](https://github.com/yj-yu/univ-rpg-template/actions/runs/47599369382) build/deploy skipped. WORLD [#16](https://github.com/yj-yu/world-rpg-template/actions/runs/47465077449) 스테이징 PC/모바일 부팅 성공(실제 게임 배포 아님), 최신 리그 호환 확인 아님. 일괄 전파 보류.
- POSTECH `7a07f81c53ff5a2d85c50dfca5ce5a4d3a3eab01` [#588](https://github.com/yj-yu/postech-rpg/actions/runs/47597176332) static/unit 및 실제 PC/모바일, Node/Worker 각각 두 Chromium 차량/재접속/저장 검사와 배포 성공. 실제 로그 POSTECH_SERVER 미설정, 공개 멀티 미검증.
- 다음 한 가지: 신규 허브 Pages 확인 및 실제 브라우저 E2E에서 가로 넘침/두 탭 저장 검증(현재 verify_hub_e2e.py는 overflowPx를 출력하지만 실패 기준에 넣지 않음). 별도 세션 초기화 미확인. 보호: 다른 저장소 읽기 전용, 병행 작업, 마지막 정상 공개판, 워크플로 및 스케줄. force push 없음.
