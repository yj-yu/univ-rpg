# ACTIVE WORK

## 2026-12-06 QA-001 (P1), verify / RIG-003/004/005 (P0), verify
- 기준 main 및 마지막 정상 공개 SHA `5c2d7ab57d618c5c6c298444779e23c8eb426d44`, 열린 PR 0. [Pages #129](https://github.com/yj-yu/univ-rpg/actions/runs/47567927170) build 145823842600/deploy 145824082316 성공. 실제 로그: 9개 회귀 스위트, 공유 worlds 요청 복구 및 명시적 재시도 PASS, 여행 목록 저장 복구/탭 동기화 및 독립 경고 PASS, 15 JS/9 HTML/JSON/참조 PASS, 정적 빌드 성공. 이는 Node 회귀이며 실제 브라우저 탭/네트워크 검사가 아니다. 이전 부분 목록 로드 결함 수정 SHA는 위와 동일. 변경 코드 없음.
- games.json 34개, worlds.json 용암동 1개 및 platform.js의 별도 ARMY/WILD 2개 확인. 실제 장소 ID 중복 0; 창작 항목은 별도 ID. 기존 링크, 카테고리, 저장 규격, 이미지 유지.
- KAIST `cd4c6ca91d10de3b1f745fe4515f3d6f8987266a` [#228](https://github.com/yj-yu/kaist-rpg/actions/runs/47571251223) build 145834364083/deploy 145835234105 성공, 실제 로그 PASS tests/avatar-browser.js. 신규 multiplayer-menu.js의 초대 URL은 오래된 폼 값 대신 현재 연결 endpoint 사용. 해당 전용 모의 회귀 파일은 확인했으나 독립 실행은 커넥터의 URL API 부재로 중단; 공개 서버 및 실기기 검사 미완료. 새 캡처 직접 열람 없음.
- 대학 템플릿 `6dbcf42079c3c1551224e48748b008513fa19263` [#589](https://github.com/yj-yu/univ-rpg-template/actions/runs/47572830115) build 145839356862/deploy 145839357805 skipped. 해당 커밋은 docs/ralph 변경만 포함. 이전 외형 로딩 경합 3종 가드 반영 기록 유지; 실제 대학 캐릭터 브라우저/두 클라이언트/승하차/FPS 검증 전 전파 금지.
- POSTECH [#571](https://github.com/yj-yu/postech-rpg/actions/runs/47572107140) build 145837153404 진행 중, 정적/단위 검사, OSM, 모델, 정적 조립 성공; 브라우저/공개 endpoint/배포 미완료. 마지막 정상 #564 SHA `dae667bde2c923911ece01494bf1ac4a7e9d732c`, 격리 브라우저 성공과 공개 서버 미설정은 이전 기록대로 구분.
- NEW-001 blocked: docs/NATURE-WORLD-CANDIDATES.md 재검토, 하늘공원 권리 확인 사진/DEM/에셋 원본 부족 및 안정화 우선. 신규 구현 없음.
- 다음 한 가지: 실제 허브 브라우저에서 부분 네트워크 실패 및 두 탭 여행 목록 회귀를 검증. 로컬 git ls-remote DNS 실패로 전체 소스 직접 취득/공개 사이트 브라우저 검사 미완료. 새 세션 초기화 미확인. 보호: 다른 저장소 읽기 전용, 병행 변경, 기존 공개판, 스케줄 및 워크플로. 이번 변경 SHA는 이 체크포인트의 Git 커밋. force push 없음.
