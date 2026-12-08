# ACTIVE WORK

## 2026-12-09 QA-001 (P1), RIG-003/004 (P0), verify
- 기준 허브 main `c1d6ac2fb1f475328f57370740322a98e417cf9a`, 열린 PR 0. [Pages #233](https://github.com/yj-yu/univ-rpg/actions/runs/48183977764) build 147894043278 / deploy 147894514019 전 단계 success. 실제 로그: node tools/check.mjs JS 15/HTML 9, 한영 카드/캡처 실패 표시, 저장 복구 및 cross-tab, endpoint 실패/재시도, 사진 시간 제한 및 기여/등록 PASS; build-static.mjs와 deploy 성공. 허브 실브라우저 단계 없음. Node 20 액션 deprecation 경고는 실패 아님.
- WORLD 담당의 [6be56f01 스테이징 #19](https://github.com/yj-yu/world-rpg-template/actions/runs/48183854130) stage 147893607161 전 단계 success. 실제 PC/mobile Chromium GLB 옷장 검사 로그: 최초 skinCount=10, 변경 후 9, attached=true/classic=false, 상의 색 #2f7d5b, 얼굴/상의 변경 및 새로고침 저장 복구(테스트 단언 확인). 86개 CC0 GLB header와 donor SHA 검증 단계 success. 의도적 손상 GLB는 failed/attached=false/classic=true/host=true로 기존 fallback 유지. 최종 hair=null이므로 헤어 부품 교체 성공은 주장하지 않음. 실제 [진단 artifact](https://github.com/yj-yu/world-rpg-template/actions/runs/48183854130/artifacts/16227648072) 존재 확인, 이번 회차 이미지 직접 열람 없음. 별도 도시 스테이징이며 공개 배포/하위 세계 적용 아님. 이전 fallback 실제 달리기/제자리 점프 검증은 0ae1b2c0 [#18](https://github.com/yj-yu/world-rpg-template/actions/runs/48160669242) 참조. 연속 모션 및 이동 중 점프, OSM 출처 겹침, 실기기 성능은 별도.
- 용암동 main b56d53a47241ae668b3c7bb521f1766b065dc79f, 열린 PR 0, [Pages #18](https://github.com/yj-yu/yongam-rpg/actions/runs/47632647911) build/deploy 전 단계 success 재확인. 기존 WORLD 테스트와 청주 루트 빌드/배포는 별도 단계이며 최신 청주 공개판 플레이 및 저장 호환을 증명하지 않음. 기존 ID/URL/검토·배포 pin 및 이전 버전 캡처 구분 유지. games.json/worlds.json/featured-projects.js 확인, NEW-001 blocked, 신규 착수 없음.
- 로컬 git ls-remote 및 공개 청주 URL curl에서 DNS 실패 재현. 로컬 전체 빌드/실브라우저, 공개판 실제 플레이, 연속 모션 시각 검토, 실기기 FPS 및 실서버 멀티 미검증. 이번 변경은 이 체크포인트만, 변경 SHA는 파일 Git 이력 참조. 다른 저장소/워크플로/스케줄/기존 UI 변경 없음. 새 세션 초기화 확인 없음.
- 다음 한 가지: 청주 루트 최신 PC/mobile 실제 실행과 저장 계약을 검증한 뒤 현재 검토 SHA/이미지 갱신 여부 판단. WORLD 담당의 GLB 후속 검증 및 downstream 적용과 충돌 금지.

이전 검증 상세는 Git 이력과 HANDOFF.md 참조.
