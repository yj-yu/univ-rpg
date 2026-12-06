# ACTIVE WORK

## 2026-12-06 RIG-003/004 (P0), verify; QA-001 (P1), verify
- 기준 main 및 마지막 성공 허브 Pages SHA `38263097aded2db67a49bdf9825bd348926cb258` [#163](https://github.com/yj-yu/univ-rpg/actions/runs/47655118179), 열린 PR 0. build 146099674867/deploy 146099888045 성공. 실제 로그의 node tools/check.mjs 목록/등록/저장/사진 시간 제한 및 15 JS/9 HTML 검사 PASS, 정적 빌드 성공. 배포 artifact 15990375478 직접 추출, Node --check 15개 및 Pillow 108개 이미지(게임 캡처 74, 로고 34) 디코딩 통과. 전체 브라우저 E2E 단계 없음. 34 캠퍼스, worlds.json 3 실제 추가 세계, featured-projects.js 2 창작 세계, 총 39개 유지.
- UNIST main `063c376b307ccbd86e209cd9c1d11fa0234b6423` [QA 47653224290](https://github.com/yj-yu/unist-rpg/actions/runs/47653224290) job 146093728212 실제 로그: server 38/38, PC/mobile avatar skinCount=10, attached/hidden=true, wardrobe persisted; E/터치 정차 승하차 landed, blocked=false, occupied=false PASS. 시작 차량 93.19m. [Pages #197](https://github.com/yj-yu/unist-rpg/actions/runs/47653224255) build/deploy 성공; 별도 차량 workflow skipped.
- QA artifact 15989228406 실제 캡처 12장 콘택트 시트 직접 검토. 의상 확정 뒤 팔을 옆으로 벌린 자세가 PC와 모바일에서 재현됨. PC 보행/달리기 화면은 하단 UI가 다리 일부를 가리고, 모바일 이동에는 안내 토스트가 있음. 연속 골반/허벅지 외관, 점프, 실제 주행, 실기기 FPS 및 두 플레이어 실접속 미검증.
- 대학 원본 main `c908a7b74dfbf3ef9fee23ee6f96397b98ba780b` [rig #9](https://github.com/yj-yu/univ-rpg-template/actions/runs/47655496714) job 146100837711 성공: player/combat/vehicles 구문 및 character-rig.cjs 975 자세 수치 검사. [Pages #642](https://github.com/yj-yu/univ-rpg-template/actions/runs/47655496694) skipped. 해당 커밋 diff 확인: 옷장 확정 인사(wave)가 이동/점프/전투/탑승을 덮지 않게 취소하고 전투 반응 중 자동 옷장 표시를 지연하는 후보와 tests/avatar-browser.js 모의 상태 회귀가 추가됨. 이번 rig CI는 해당 avatar-browser.js를 실행하지 않음. UNIST QA는 이전 이식판이므로 후보의 시각 검증이나 원인 확정으로 보지 않는다.
- 허브 artifact localhost Chromium navigation ERR_BLOCKED_BY_ADMINISTRATOR 및 git ls-remote DNS 실패 재확인. 실제 URL 탐색, 두 탭 실동기화, 전체 소스 빌드, 새 세션 초기화 미확인. NEW-001 안정성 우선으로 보류.
- 다음 한 가지: 공용 담당자의 신규 wave 취소 후보를 실제 PC/모바일 보행/달리기 및 옷장 직후 전환 영상 또는 연속 캡처로 확인. 다른 담당자의 전파와 분리하고 타 저장소 읽기 전용 유지. 보호: 허브 UI, 기존 39개 등록/링크/저장, 워크플로, 스케줄. 이번 변경은 검증 체크포인트만, 변경 SHA는 Git 이력 참조.

이전 시립대 동일 SHA 재검증, 공용 경북대 지도 차량 검사 및 기타 상세 증거는 이 파일의 Git 이력, HANDOFF.md, docs/WORK-QUEUE.md 참조.
