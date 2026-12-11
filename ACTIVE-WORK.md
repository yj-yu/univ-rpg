# ACTIVE WORK

## 2026-12-11 QA-001 / RIG-004 — 한밭대 최종 표본 및 허브 배포 검증 (verify)
- 기준 main `8cb7369264ae093558d2b091a57f0402003b8711`, 열린 PR 0. 마지막 정상 [허브 Pages #339](https://github.com/yj-yu/univ-rpg/actions/runs/48695457473), build 149681299275 및 deploy 149681653246 모든 단계 success. 실제 build 로그에서 한글 IME, 북마크 포커스, 모의 storage/교차 탭, 여권, 지도, 갤러리, 등록, 15 JS/9 HTML 검사 및 정적 빌드 성공 확인. #338 역시 success.
- [#339 배포 artifact](https://github.com/yj-yu/univ-rpg/actions/runs/48695457473/artifacts/16478009199) ZIP SHA256 `d1abff87c6495336bab7f5c808ed17bfb1c2088b8e63b49d624e333c4f33d513` 일치. 실제 배포 파일 15개 루트 JS 독립 node --check 성공, index의 platform.js cache directory-focus-1 확인. 로컬 정적 HTTP 서버의 실제 Chromium 첫 탐색에서 ERR_BLOCKED_BY_ADMINISTRATOR 재현, GitHub DNS 실패. 실제 두 탭, 운영체제 IME, 공개 사이트 직접 조작 미검증. CI 모의 교차 탭 검사를 실제 두 탭 결과로 해석하지 않음.
- 한밭대 읽기 전용 main `21130c76476071f7442c77f17b42e90c8b8e7439` [QA](https://github.com/yj-yu/hanbat-rpg/actions/runs/48695308005) browser 149680799573 모든 단계 success, 실제 로그 서버 38/38, PC/mobile 초기 avatar recovery PASS, GLB seat 7200, skinCount=10/attached/hidden=true, wardrobe persisted, E/터치 정차 하차 landed/blocked=false/occupied=false, avatar-browser 및 starter-entry PASS. Crowd fallback fixture unavailable. [Pages](https://github.com/yj-yu/hanbat-rpg/actions/runs/48695307992) build 149680798999/deploy 149680869519 단계 success.
- [한밭대 실제 QA 캡처 16장](https://github.com/yj-yu/hanbat-rpg/actions/runs/48695308005/artifacts/16479461860) ZIP SHA256 `89ccb7df3754eb9294e2d8a7d93f5800c0a8e3975e2397ecb0fb2c41f0989dcc` 일치 및 접촉 시트/원본 walk/run/mobile-move 직접 검토. PC 정지 보행/달리기 표본에서 뚜렷한 골반 분리 없음. 모바일 이동 시 중앙 알림 4개(2개는 페이드 중)가 캐릭터 머리와 몸통을 가림. 공용 알림 순차 표시와 안전 시야 확보 과제 유지. 정지 표본은 연속 모션 증거 아님.
- 최신 공용 큐의 30/30 적용 및 29곳 QA 성공에 한밭대 자체 QA 성공 추가: 호환 30곳 누적 QA 성공. 이번 회차 전체 저장소 재실행 아님. RIG-003/005, WORLD 호환, 군중 복구, 연속 모션, 실기기 FPS, 실서버 멀티플레이와 사용자 기기 문제 원인 미해결.
- games.json 34개, worlds.json 3개(용암동/관악구/KO-OP 한국), curated ARMY/WILD 확인. NEW-001 blocked 유지. 신규 세계, 썸네일, UI 코드 변경 없음. 다른 대학/공용 엔진/큐/워크플로/스케줄 보호. 실제 세션 초기화 미확인.
- 변경 SHA: 본 문서와 같은 Git 커밋. 다음 한 가지: 허브에서 접근 가능한 실제 브라우저 환경이 생기면 두 탭 동기화 검증. 계속 차단되면 새로운 허브 회귀를 우선 조사하고 같은 실패/빈 커밋 반복 금지. 공용 엔진 담당 작업에는 모바일 알림 시야 문제와 연속 모션 검증 근거로 이 기록 사용. 신규 체크포인트 커밋 배포 별도 확인.

## 2026-12-11 QA-001 — 세계 카드 재렌더 포커스 복구 (verify)
- 기준 main `636b93034047c753f6679a7250fc44c51deb8b8b`, 열린 PR 0. 직전 공용 큐 변경 및 보호 범위 확인. 기존 카드 상세/입장/출처 링크에 포커스가 있을 때 재렌더 후 body로 이탈하는 접근성 회귀를 실제 격리 Chromium DOM에서 재현. 동일 카드 ID·태그·href를 기준으로 복구하고 링크 제거 시 카드 제목, 카드 제거 시 결과 영역으로 포커스 이동. 북마크 및 검색 기존 처리 유지.
- 검증: 동일 render 함수의 변경 전후 격리 Chromium 390/1280px에서 상세·입장·출처·링크 제거·카드 제거·북마크·검색 등 사례 확인. 신규 모의 DOM 회귀 6개와 기존 검색 IME/북마크 회귀 실행 통과, 전체 변경 JS/테스트 JS V8 파싱 및 render node --check 통과. index 캐시 버전 directory-focus-2. 실제 공개 사이트, 전체 로컬 빌드 및 실제 두 탭 검증은 DNS/탐색 제한으로 미완료. 신규 CI/Pages 확인 필요. 세션 초기화 미확인.
- 보호: 게임 URL/ID, 다른 저장소, 목록과 워크플로, 기존 스케줄 변경 없음. NEW-001 blocked 유지. 변경 SHA는 본 문서와 같은 커밋. 다음 한 가지: 신규 Pages 실제 단계 및 회귀 로그 확인.
