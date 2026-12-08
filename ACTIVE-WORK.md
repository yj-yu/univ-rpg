# ACTIVE WORK

## 2026-12-09 QA-001 (P1), RIG-003/004 (P0), verify
- 기준 허브 main `c5837f0cba0af48cb073046b5e68fa8277457e55`, 열린 PR 0. [Pages #222](https://github.com/yj-yu/univ-rpg/actions/runs/48114888928) build 147649511531/deploy 147650165054 단계 모두 success. 실제 로그 node tools/check.mjs(15 JS/9 HTML, 한영 카드, 저장 복구, 이미지 오류, 갤러리 요청 재시도, 등록/기여 경계 PASS) 및 build-static.mjs 성공. 실제 허브 브라우저 단계 없음.
- WILD main `cc591fa2273b99295cc29a1b55f3c60737e32afe` [Pages/QA 48114744712](https://github.com/yj-yu/wild-rpg/actions/runs/48114744712) job 147648993298 단계 모두 success, 실제 로그 wild-m2-systems/기존 오프라인 검사 PASS, PC/mobile 인력거 조작, 콘텐츠/저장, 실제 캔버스 및 모의 업로드, PBR QA PASS. WILD 로딩 경합 수정 자체 회귀는 오프라인 검사, 연속 관절 외관은 별도. WILD 배포 성공 시각 기록 2026-12-08T17:15:36Z. 허브의 고정 WILD 카드 출처 SHA/실행 링크/기록 시점만 갱신. ARMY 및 입장 링크, 콘셉트 그림 표시, 실제 장소와 허구 분류, 미확인 현재 접속 문구 보존.
- 수정 파일 platform.js, tests/featured.test.cjs, ACTIVE-WORK.md. 두 JS 전체 함수 본문 컴파일 및 실제 카드 렌더 함수의 한영 50개 단언 통과(모의 document, 실제 브라우저 아님). 기존 카드 검사에 정확한 배포 시각 단언 추가. 변경 SHA는 이 파일의 Git 이력 참조. 새 SHA 전체 CI는 푸시 후 확인.
- games.json 34개, worlds.json 3개, 허구 큐레이션 2개 확인. 기존 30/30 대학 누적 기능 QA는 직전 기록 기준. 모바일 중앙 알림 가림 및 의상 인사 종료 후 복귀/연속 보행 문제 해결 증거 없음. NEW-001 후보 신규 착수 보류. 다른 게임/엔진/워크플로/스케줄 미변경.
- 로컬 GitHub DNS 실패, 전체 로컬 check/build 및 공개 Pages 브라우저 접속 미검증. WILD 캡처 직접 검토/실기기 FPS/실서버 두 클라이언트/실제 갤러리 업로드 미검증. 새 세션 초기화 확인 없음.
- 다음 한 가지: 공용 엔진 담당의 모바일 중앙 알림 가림과 의상 인사 종료 후 정상 모션 복귀 검증 결과 확인. 허브 새 배포 실패 시 원인 먼저 수정.

이전 검증 상세는 Git 이력과 HANDOFF.md 참조.
