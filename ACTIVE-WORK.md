# ACTIVE WORK

## 2026-12-06 QA-001 (P1), verify / RIG-003/004/005 (P0), verify
- 기준 main 및 마지막 확인 정상 Pages SHA `133a949af8d8158c841aa972a5db56523a96ccdc`, 열린 PR 0. [#133](https://github.com/yj-yu/univ-rpg/actions/runs/47584814491) build 145877261586/deploy 145877455988 성공. 실제 로그 9개 회귀 스위트 및 JS 15/HTML 9 참조/문법 검사 PASS. 이전 목록 재시도 및 저장 경고 검사 PASS. 외부 수집 fallback은 별도.
- 이번 허브 수정: 두 목록 요청이 번갈아 실패할 때 먼저 받아 둔 캠퍼스 또는 추가 세계가 사라지는 경로 2건 재현. 마지막으로 유효한 각 목록을 메모리에 보존하고 다음 부분 성공과 결합. 캠퍼스 요청 실패 시 예전 status를 새 배포 상태로 사용하지 않음. 한영 부분 갱신 실패 안내, 정상/빈 목록 갱신 및 잘못된 registry 제외 유지. 변경 SHA는 이 문서와 같은 커밋. platform.js, index.html 캐시, 기존 featured 회귀 및 작업 문서만 변경.
- 실제 원본 load 함수와 모의 카탈로그/Promise로 기존 결함 양방향 재현, 후보 11조건 통과. 추가된 회귀 블록 29개 단언 V8 격리 실행 통과, 변경 JS 2개 V8 구문 검사 및 추출 load 함수 node --check 통과. 로컬 GitHub DNS 제한으로 전체 node tools/check.mjs 및 build-static.mjs 미실행. Chromium 구동 확인했으나 테스트 주소 navigation ERR_BLOCKED_BY_ADMINISTRATOR로 실제 사이트/두 탭 검사 미완료. 신규 Pages 별도 확인 필요.
- 기존 games.json 34개, worlds.json 용암동 1개, ARMY/WILD 창작 2개, 입장 링크/목록 ID/저장 규격 변경 없음. 후보 문서 검토, NEW-001 blocked (지도/DEM 원본 및 권리 확인 사진 부족, 안정성 우선).
- KAIST main `7e0951b87e65ca1ce56e4fab00ed2f64e61a6383` [#232](https://github.com/yj-yu/kaist-rpg/actions/runs/47592389981) build/deploy 성공 및 실제 로그 PASS tests/avatar-browser.js. 외부 방 닉네임 변경의 독립 테스트/새 캡처/공개 연결 미확인. 이전 캡처의 의상 교체 직후 팔 벌어짐 및 연속 동작 미검증 기록 유지.
- 대학 템플릿 main `26b365aaf9040c0950b4ca9f65810240241bc0b9` [#607](https://github.com/yj-yu/univ-rpg-template/actions/runs/47594045759) build/deploy skipped. WORLD main aa55e74b949d68c09add39962c621676c8e868bb, 이전 스테이징은 최신 리그 검증 아님. 일괄 전파 보류.
- POSTECH 마지막 성공 `c6f3db414b9b3407b7dbbc46d8dd3f55ca8e26a3` [#581](https://github.com/yj-yu/postech-rpg/actions/runs/47587108999) 실제 Node/Worker 각각 두 Chromium 클라이언트 차량/재접속/저장 PASS. 공개 서버 설정 없음 로그 확인. 최신 main d9b9515a5b3271bdc55e3f84924af9209929ae97 [#587](https://github.com/yj-yu/postech-rpg/actions/runs/47594035404) static/unit 성공, 조회 시 browser 진행 중.
- 다음 한 가지: 신규 허브 Pages의 전체 회귀 및 실제 배포 확인, 이후 전체 허브 브라우저에서 교차 실패 및 두 탭 저장 검사. 별도 세션 초기화 미확인. 보호: 다른 저장소 읽기 전용, 병행 작업, 마지막 정상 공개판, 워크플로 및 스케줄. force push 없음.
