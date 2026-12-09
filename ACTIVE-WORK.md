# ACTIVE WORK

## 2026-12-09 QA-001 (P1), RIG-003/004 (P0), verify
- 기준 허브 main `1ffe8bcccb3c3b5ccd46a42cb803dff3c42ec0eb`. [Pages #237](https://github.com/yj-yu/univ-rpg/actions/runs/48202255228) build 147957273382 / deploy 147957616661 전 단계 success. 실제 로그 node tools/check.mjs: JS 15/HTML 9, 카탈로그/한영 카드/이미지 실패 표시, 저장 복구 및 cross-tab, 번갈아 실패하는 endpoint 복구, 갤러리 시간 제한 및 등록/기여 PASS. 정적 빌드 및 배포 success. Node 20 액션 deprecation 경고는 실패 아님. 허브 열린 PR 0, CI 실브라우저 단계 없음.
- WORLD 담당 [00d92edd 스테이징](https://github.com/yj-yu/world-rpg-template/actions/runs/48202141974) job 147956873524의 모든 단계 success. 고정 SHA tools/stage_city_avatar.cjs 103~145행 확인: 모바일 옷장 초기/헤어 변경 후/색 변경 후 세 시점에서 실제 canvas 중앙 hit-test, 뷰포트와 dialog 내부, 높이 >=80px, 옵션 독립 스크롤, 미겹침 및 footer 가시성을 필수 단언하며 마지막 scrollTop>0도 검사. 기존 PC/mobile GLB 로딩/헤어/의상/색/저장·재접속 및 손상 GLB fallback 성공 로그 확인. [진단 artifact](https://github.com/yj-yu/world-rpg-template/actions/runs/48202141974/artifacts/16235174660) 존재 확인, 이미지 및 layout JSON 직접 열람 없음. 스테이징 결과이며 하위 세계 공개 배포 아님. GLB 연속 보행/이동 중 점프, OSM 출처 겹침, 실기기 FPS, 실서버 멀티는 별도. 이전 헤어 기능 검증 [#20](https://github.com/yj-yu/world-rpg-template/actions/runs/48192801743), fallback 달리기/제자리 점프 [#18](https://github.com/yj-yu/world-rpg-template/actions/runs/48160669242).
- 용암동 main b56d53a47241ae668b3c7bb521f1766b065dc79f, [Pages #18](https://github.com/yj-yu/yongam-rpg/actions/runs/47632647911) build/deploy 전 단계 success. 실제 build 로그 및 tools/build-cheongju-release.sh 확인: 이전 WORLD 브라우저 검사 뒤 청주 Vite 빌드를 루트에 놓고 기존 용암동 /yongam/, 처음 판 /legacy/를 보존. 청주 자체 브라우저 smoke 파일(cheongju/tools/smoke.cjs)은 존재하지만 해당 CI에서 실행한 증거 없음. HANDOFF에 12월 6일 PC/Pixel 7 크기 Playwright 실행 기록이 있으나 이번 공개판 직접 재현과 저장 호환은 미검증. 기존 ID/URL/검토·배포 pin 및 이전 버전 캡처 구분 유지.
- games.json 34개 캠퍼스, worlds.json 3개 실제 세계, featured-projects.js ARMY/WILD 창작 구분 재확인. NEW-001 blocked, 신규 후보 착수 없음. 다른 담당 범위/엔진/워크플로/기존 UI 변경 없음.
- git ls-remote 및 청주 공개 URL curl에서 DNS 실패 재현. 로컬 전체 빌드/실브라우저, 공개판 실제 플레이, 연속 모션 시각 검토 미검증. 변경은 이 체크포인트만(변경 SHA는 파일 Git 이력 참조), 새 세션 초기화 확인 없음.
- 다음 한 가지: 청주 루트 최신 PC/mobile 실제 실행과 저장 계약 검증 후 현재 검토 SHA/이미지 갱신 여부 판단. WORLD 담당 GLB 후속 동작 검증 및 downstream 적용과 충돌 금지.

이전 검증 상세는 Git 이력과 HANDOFF.md 참조.
