# ACTIVE WORK

## 2026-12-09 QA-001 (P1), RIG-003/004 (P0), verify
- 기준 허브 main `cb26d78af4f7443b202f3579bed80540f2bcbe86`, 열린 PR 0. [Pages #224](https://github.com/yj-yu/univ-rpg/actions/runs/48125824663) build 147688407644 및 deploy 147689167431 모두 success. 실제 로그 node tools/check.mjs 15 JS/9 HTML, 한영 카드, 저장 복구, 갤러리 재시도 및 등록/기여 검사 PASS, build-static.mjs 및 deploy 성공(2026-12-08T18:05:46Z), 동일 SHA. 허브 실제 브라우저 단계 없음. 직전 #223도 build/deploy success.
- ARMY main `c5f4bdd3b891740ca73ec3122c8f9e3c5629c189` [QA/Pages 48125636211](https://github.com/yj-yu/army-rpg/actions/runs/48125636211) preview 147687745697 및 deploy 147689290165 success. 실제 로그 smoke, 정적 빌드, JS 검사, PC WASD 10.20m 및 모바일 터치 4.23m, 미니맵/기존 HUD 겹침 검사, 실내 출입 및 설정 저장, PC/mobile PASS. 배포 로그 동일 SHA와 2026-12-08T18:06:02Z Reported success. 스크린샷 업로드 단계는 success이나 no files 경고, 별도 캡처 artifact 없음: 직접 시각 검토 아님. ARMY 자체 QA 범위와 대학 공통 중앙 알림/연속 관절 검증은 별개.
- 허브 ARMY 카드의 고정 출처 SHA/실행 링크/배포 기록 시각만 갱신. WILD 정보 및 기존 입장 링크, 허구 분류, 콘셉트 그림, 현재 접속/최신 배포 미확인 문구 유지. platform.js, tests/featured.test.cjs 두 JS 전체 V8 문법 검사 및 실제 카드 렌더 한영 36개 단언 통과(모의 document, 실제 브라우저 아님). 변경 SHA는 본 파일의 Git 이력 참조. 새 전체 CI/Pages 별도 확인.
- games.json 34개, worlds.json 3개, 허구 큐레이션 2개 확인. NEW-001 blocked, 기존 후보 신규 착수 보류. 공용 대학 누적 기능 QA 30/30과 최신 전체 SHA 및 시각 완성 검증은 구분. 공용 엔진 담당의 ARMY 로딩 경합 이식 결과 확인; 다른 게임/엔진/워크플로/스케줄 변경 없음.
- 로컬 github.com 및 yj-yu.github.io DNS 조회 실패, 로컬 전체 check/build 및 공개 Pages 브라우저 접속 미검증. ARMY 캡처 직접 검토, 연속 관절, 실기기 FPS, 실서버 두 클라이언트 및 실제 갤러리 업로드 미검증. 새 세션 초기화 확인 없음.
- 다음 한 가지: 공용 엔진 담당의 모바일 중앙 알림 가림과 의상 인사 종료 후 정상 모션 복귀 검증 결과 확인. 새 허브 배포 실패 시 원인 먼저 수정.

이전 검증 상세는 Git 이력과 HANDOFF.md 참조.
