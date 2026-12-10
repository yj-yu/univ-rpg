# ACTIVE WORK

## 2026-12-10 QA-001 / RIG-005 — 허브 배포 및 DGIST 실제 화면 검증 (verify)
- 기준 main `7329f81c2e4b6bc5968460dbe940fc5a5adf65ac`, 열린 PR 0. [Pages #293](https://github.com/yj-yu/univ-rpg/actions/runs/48485368702) build 148942791903/deploy 148943117206 전 단계 success. 실제 로그 node tools/check.mjs: 지도 실패/재시도, 여권 손상 복구/열린 창 갱신/동일 개수 교체/초기화/포커스/추천 링크, 갤러리, 목록 복구, 한영 및 JS 15개/HTML 9개 PASS. node tools/build-static.mjs success. 마지막 정상 Pages SHA는 기준 main.
- Pages ZIP 16371804735 SHA256 3cbfc3149c553ac60f69e9e76f23ec92689530746032a7a9da99670bb2dc3b00 일치, 실제 배포 JS 15개 node --check 통과. Chromium 공개 URL 탐색 ERR_BLOCKED_BY_ADMINISTRATOR, git ls-remote GitHub DNS 실패. 실제 두 탭 storage event/입력 포커스/공개판 직접 접속과 로컬 전체 소스 빌드 미검증.
- DGIST 읽기 전용 main `696a545a7f572b8e23312d9247cc8aa6b3aaedbd`: [QA #3](https://github.com/yj-yu/dgist-rpg/actions/runs/48485264207) job 148942442985 전 단계 success, 서버 38/38 pass, skipped 0, PC/mobile 초기 복구 PASS(manifests 3/2, failedHeads 2/5), GLB 승차 7200 checks, skinCount=10/attached/hidden=true, 옷장 저장, E/터치 정차 하차 landed/blocked=false/occupied=false. avatar-browser 및 starter-entry PASS. [Pages #199](https://github.com/yj-yu/dgist-rpg/actions/runs/48485264133) build/deploy 전 단계 success. Crowd fallback fixture unavailable 로그로 군중 실패 복구 미검증.
- [DGIST 실제 캡처 ZIP](https://github.com/yj-yu/dgist-rpg/actions/runs/48485264207/artifacts/16372412180) SHA256 4515c8e63c6133da4ab6b86d68dec3887f68b5daf5debdcc4e6cc19f12d3cc5a 일치. PNG 16장 접촉 시트 및 PC walk/run 원본 직접 열람. 두 PC 표본에서 눈에 띄는 골반/허벅지 분리는 없음. 모바일 이동은 안내창이 몸통을 가려 외관 판단 제한. 연속 모션, 전용 점프, 실기기 FPS, 실제 멀티플레이, 사용자 기기 캐시 원인 확정은 미검증. QA 캡처를 사용자 사진/썸네일로 게시하지 않음.
- games.json 34개 캠퍼스, worlds.json 3개, featured-projects.js ARMY/WILD 구분 확인. WORK-QUEUE NEW-001 보류. RIG-003/004 전체 완료 아님. 공용 담당 큐, 다른 저장소, 기존 UI/게임 링크/워크플로/스케줄 보존.
- 변경 범위 ACTIVE-WORK.md만, 변경 SHA는 이 문서 Git 커밋. 이전 검증은 Git history에 보존. 새 세션 초기화 미확인. 신규 기능/세계 착수 보류.
- 다음 한 가지: 허용된 실제 브라우저에서 여권 두 탭 동기화, 입력 포커스 및 추천 링크 확인. 공용 담당의 이후 QA는 읽기 전용 검토.
