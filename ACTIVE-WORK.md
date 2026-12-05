# ACTIVE WORK

## 2026-12-06 QA-001 (P1), verify / RIG-003/004/005 (P0), verify
- 기준 및 마지막 확인 정상 공개 SHA `fd3b5048081edd75b585174dd32114c8909d21ca`, 열린 PR 0. [허브 #132](https://github.com/yj-yu/univ-rpg/actions/runs/47579611898) build 145860810457/deploy 145861019416 성공. 실제 build 로그에서 9개 회귀 스위트, 15 JS/9 HTML/JSON/참조 검사 PASS 및 정적 빌드/업로드 성공 확인.
- 이전 회차 목록 재시도 경고 수정: 실제 CI 로그의 shared world request recovery and explicit retry, cached directory warning across failed refresh and recovery 두 PASS 확인. tests/featured.test.cjs는 실제 load/renderNotes 함수와 모의 DOM/Promise를 실행하는 회귀이며 실제 브라우저 검사와 구분한다. 기존 여행 목록 경고/저장 복구 검사도 PASS. status/logo 명령에는 실패 허용 fallback이 있으므로 단순 단계 성공으로 개별 외부 자료의 최신성이나 권리를 보증하지 않는다.
- 현재 games.json 34개 캠퍼스 ID 모두 고유, worlds.json 용암동 1개, featured-projects.js 창작 ARMY/WILD 2개 링크 유지. 이번 회차는 의미 있는 배포 확인 체크포인트만 변경. 변경 SHA는 이 문서와 같은 커밋 참조. 코드/이미지/목록/저장 규격/워크플로 변경 없음.
- KAIST `542ba3cc72e82e35f6746e657dfa9e903d6caa19` [#230](https://github.com/yj-yu/kaist-rpg/actions/runs/47584390716) build 145875926430/deploy 145876747307 성공 및 실제 로그 PASS tests/avatar-browser.js 확인. 최신 변경 multiplayer-menu.js 및 tests/multiplayer-invite.test.cjs의 독립 실행은 미확인. avatar-qa 15959619350 등록 확인, 이번 회차 이미지 직접 열람 미실시. 이전 #229 정지 캡처에서 뚜렷한 골반 분리 없었으나 의상 변경 직후 팔 벌어짐 관찰 기록 유지. 연속 동작/실기기/공개 연결 미검증.
- 대학 템플릿 `451302e74318aaf8fe159b434be4d2793b477cac` [#598](https://github.com/yj-yu/univ-rpg-template/actions/runs/47583585889) build/deploy skipped, 최신 변경 문서만. 새 리그 실제 대학 표본 브라우저/승하차/두 클라이언트 검증 전 일괄 전파 금지. WORLD main `aa55e74b949d68c09add39962c621676c8e868bb`, push 실행 미발견.
- POSTECH `59ef6c36b4247f2b7c31929f37b52c77421d2d20` [#579](https://github.com/yj-yu/postech-rpg/actions/runs/47583751398) static/unit 성공, Chromium smoke 진행 중(조회 시점). 이전 #572 격리 두 클라이언트 PASS, 공개 서버 미설정 기록 유지. 최신 배포/공개 연결 미확인.
- NEW-001 blocked: docs/NATURE-WORLD-CANDIDATES.md와 현재 목록 재검토. 지도/DEM 원본, 권한 확인 사진 및 원본 에셋 검증 부족, 안정성 우선. 신규 저장소/스테이징/등록 없음.
- 다음 한 가지: 허브의 실제 브라우저에서 부분 로딩 실패 후 재시도 및 두 탭 저장 동기화 확인. 이번 로컬 git ls-remote는 GitHub DNS 실패로 전체 소스 checkout 불가, 직접 브라우저/공개 접속 미실행. 별도 세션 초기화 미확인. 보호: 다른 저장소 읽기 전용, 병행 작업, 기존 정상 공개판, 워크플로 및 스케줄. force push 없음.
