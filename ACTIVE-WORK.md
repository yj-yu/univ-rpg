# ACTIVE WORK

## 2026-12-10 QA-001 / RIG-005 — 허브 배포와 경북대 실제 화면 검증 (verify)
- 기준 main `c4b13d0c754a070e2146d3ea170559cc2c6d9dcf`, 열린 PR 0. [Pages #287](https://github.com/yj-yu/univ-rpg/actions/runs/48461962421) build 148864272669/deploy 148864655708 전 단계 success. 실제 로그에서 node tools/check.mjs: 지도 오류/재시도, 여권 손상 데이터와 열린 창 갱신/동일 개수 교체/초기화/입력 포커스/추천 링크, 갤러리, 목록과 저장소, 기여, 한영 및 15 JS/9 HTML PASS; node tools/build-static.mjs success. 마지막 확인 정상 배포 SHA는 기준 main과 동일.
- 실제 Pages ZIP 16362625065 SHA256 1809fe3734c90afe6cd5b0579b6c96b78c81a79fa7f7395fe6d63962d59d6e99 대조 일치; 추출 후 Node 22 node --check JS 15개 모두 통과. Chromium 실제 배포 파일 로컬 HTTP 첫 navigation ERR_BLOCKED_BY_ADMINISTRATOR, git ls-remote GitHub DNS 실패. 실제 두 탭 storage event/포커스/공개판 직접 접속 및 로컬 전체 빌드 미검증.
- 경북대 읽기 전용 main `9c959ef04b0b32ec8afda09b77dd0271d387dda3` [QA](https://github.com/yj-yu/kyungpook-rpg/actions/runs/48461847440) job 148863883103 전 단계 success, 서버 37/37, PC/mobile 초기 복구 PASS(manifests 3/2, failedHeads 1/4), GLB 승차 7200 검사, skinCount=10/attached/hidden=true, 옷장 저장, E/터치 정차 하차 landed/blocked=false/occupied=false, avatar-browser 및 starter-entry PASS. [Pages](https://github.com/yj-yu/kyungpook-rpg/actions/runs/48461847483) build/deploy 전 단계 success. Crowd fallback fixture unavailable 로그로 군중 실패 복구 미검증.
- [경북대 실제 캡처 ZIP](https://github.com/yj-yu/kyungpook-rpg/actions/runs/48461847440/artifacts/16361887479) SHA256 13dde5febd5c77aef0b1d0683e74575fcbbd93e8d5ca79bf171c479605e6f0f4 일치. PNG 16장 접촉 시트와 PC walk/run 원본 직접 열람. PC 두 표본에서 눈에 띄는 골반/허벅지 분리 없음, 모바일 이동 표본은 안내창에 가림. 연속 모션, 전용 점프, 실기기 FPS, 실서버 멀티, 사용자 기기 캐시 문제 확정은 미검증. QA 캡처를 사용자 사진/썸네일로 게시하지 않음.
- games.json 34개 캠퍼스, worlds.json 3개, featured-projects.js ARMY/WILD 구분 및 WORK-QUEUE NEW-001 보류 확인. RIG-003/004 전체 완료 아님. 공용 담당의 큐, 다른 저장소, 기존 UI/링크/워크플로/스케줄 보존.
- 변경 범위 ACTIVE-WORK.md만, 변경 SHA는 이 문서 Git 커밋. 이전 검증은 Git history에 보존. 새 세션 초기화 미확인. 신규 기능/세계 착수 보류.
- 다음 한 가지: 허용된 실제 브라우저에서 여권 두 탭 동기화와 입력 포커스 및 추천 링크 확인. 공용 담당의 이후 QA는 읽기 전용 검토.
