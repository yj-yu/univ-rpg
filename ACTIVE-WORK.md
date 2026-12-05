# ACTIVE WORK

## 2026-12-06 QA-001 (P1), verify / RIG-003/004/005 (P0), verify
- 기준 hub main 및 마지막 정상 공개 SHA `1368a3bb1513002ac410023a7ab5cd9d34d580e2`, 열린 PR 0. [Pages #128](https://github.com/yj-yu/univ-rpg/actions/runs/47564190725) build 145812113581/deploy 145812324507 성공. 실제 로그 9개 회귀 스위트, 15 JS/9 HTML/JSON/참조 PASS. 병행 성능 개선의 지연 로드와 공유 데이터 재사용은 보존.
- 새 공유 데이터 경로에서 games.json 실패 시 이미 성공한 worlds.json을 버리고 다시 요청한다. 두 번째 요청만 실패하면 정상 용암 목록까지 로드 실패로 표시됨을 실제 platform load 함수와 모의 Promise로 재현. 기존 hub의 독립 worlds 요청을 공개하고 catalog에서 같은 결과를 사용하도록 최소 수정. 구버전 hub 호환 및 명시적 재시도 보존. 원본 실패, 수정 후보 7개 시나리오 및 새 회귀 함수 실행 통과, 변경 JS 구문 검사 통과(커넥터 JS). 병행 수정 파일의 index 캐시 버전도 갱신. 기존 게임 URL, ID, 저장/번역 규격, 이미지, 워크플로 유지. 변경 SHA는 이 문서와 같은 Git 커밋.
- KAIST `9807d99e41687a1806f73a695ecd5ab7667a2739` [#227](https://github.com/yj-yu/kaist-rpg/actions/runs/47564584410) build 145813342395/deploy 145814346812 성공, 실제 desktop/mobile avatar-browser PASS 로그. 대학 템플릿 `6ae17e7b1cffc86f99e04cf1bda9c42cf1b6e3fc` [#583](https://github.com/yj-yu/univ-rpg-template/actions/runs/47566968327) build/deploy skipped. 실제 dress 소스 비교에서 이전 3개 경합 가드 반영 확인(대학 blob 30178d4688e5d74d5f8993fc7d9f70974950b8b3), 고유 farReady 유지. 담당자의 체크포인트에 실제 함수/모의 객체 30개 단언 통과 기록; 이번에 독립 실행하지 않음. 실제 대학 두 클라이언트/승하차/보행/FPS 검증 전 전파 금지.
- POSTECH `dae667bde2c923911ece01494bf1ac4a7e9d732c` [#564](https://github.com/yj-yu/postech-rpg/actions/runs/47564005758) build/deploy 성공, 실제 로그 Node 및 Worker 격리 두 Chromium 차량/채팅/저장/재접속 성공, 공개 서버 POSTECH_SERVER not configured.
- NEW-001 blocked: 기존 목록 및 자연 후보 자료 재검토, 지도/DEM/권리 확인 사진 및 에셋 부족, 안정성 우선으로 제작 보류.
- 다음 한 가지: 이번 수정의 Pages 실제 회귀 로그 및 부분 로드 실패 브라우저 재검증. 로컬 git ls-remote DNS 실패, 신규 전체 브라우저/실제 두 탭/실기기/공개 접속 및 신규 캡처 직접 열람 미검증. 별도 세션 초기화 미확인. 보호: 기존 정상 공개판, 다른 저장소 읽기 전용, 병행 변경, 스케줄 및 워크플로. force push 없음.
