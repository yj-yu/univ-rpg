# ACTIVE WORK

## 2026-12-06 RIG-003/004 (P0), verify; QA-001 (P1), verify
- 기준 main 및 마지막 정상 허브 Pages SHA `a36db8a6065b6d3718814c58370ca10522ea22b5` [#160](https://github.com/yj-yu/univ-rpg/actions/runs/47647805054), 열린 PR 0. build 146076676841/deploy 146076890149 성공. 실제 node tools/check.mjs 로그의 목록/등록/저장/사진 시간 제한 및 15 JS/9 HTML 검사 PASS. 정적 빌드 성공. 배포 artifact 15986991365 직접 추출, Node --check 15개 및 Pillow 이미지 74개 디코딩 통과. 전체 브라우저 E2E 단계 없음. 34 캠퍼스, worlds.json 3 실제 추가 세계, featured-projects.js 2 창작 세계, 총 39개 유지.
- 서울시립대 동일 main `381906cfe04af801166defb3428553d1a071fcad` [QA 47642041662](https://github.com/yj-yu/UOS-rpg/actions/runs/47642041662) 후속 성공 job 146076523490 실제 로그 확인: server 38/38, PC/mobile avatar (skinCount=10, attached/hidden=true, wardrobe persisted), E/터치 정차 승하차 landed/blocked=false/occupied=false 모두 PASS. 직전 실패는 screenshot 30000ms timeout, 같은 SHA 재실행으로 통과했으나 지연 원인 확정 아님. [Pages 47642041649](https://github.com/yj-yu/UOS-rpg/actions/runs/47642041649) 성공, 별도 차량 workflow skipped.
- 후속 QA artifact 15987580767의 실제 캡처 12장 직접 열람: 데스크톱 보행/달리기 정지 화면에 뚜렷한 골반 분리는 보이지 않으나 의상 변경 직후 팔 벌어진 자세가 남아 있고 모바일 이동 장면은 안내 카드에 가림. 연속 동작, 실제 주행/점프 결합, 두 플레이어 실접속, 실기기 FPS 미검증. 정지 화면만으로 RIG-003 완료 판정하지 않음.
- 대학 원본 main `7360fd261fc3a1d092ea09e819540216d422ae19` [경북대 실제 지도 차량 검사 47650093214](https://github.com/yj-yu/univ-rpg-template/actions/runs/47650093214) keyboard/touch 단계 성공, [Pages #641](https://github.com/yj-yu/univ-rpg-template/actions/runs/47650093234) skipped. 최신 원본 아바타 전체 브라우저 QA를 증명하지 않음. 다른 담당자의 확산 작업과 분리, 타 저장소 읽기 전용. 전체 인벤토리 재검사 미수행.
- 허브 artifact localhost Chromium navigation ERR_BLOCKED_BY_ADMINISTRATOR, git ls-remote DNS 실패 재확인. 로컬 실제 URL 탐색 및 두 탭 실동기화, 전체 소스 빌드, 새 세션 초기화 미확인. 모의 회귀와 원격 CI를 실제 공개 URL 검사와 구분한다. NEW-001 안정성 우선으로 보류.
- 다음 한 가지: 최신 공용 담당자 QA에서 가림 없는 연속 보행/달리기 및 옷장 전환 증거를 확인하고 RIG-003/004 호환 전파 판단과 대조한다. 보호: 허브 UI, 기존 39개 등록/링크/저장, 워크플로, 스케줄 및 타 저장소 무변경. 이번 변경은 검증 체크포인트만, 변경 SHA는 Git 이력 참조.

이전 서울과기대/시립대 최초 실패, 부경대/금오공대와 기타 상세 증거는 이 파일의 Git 이력, HANDOFF.md, docs/WORK-QUEUE.md 참조.
