# ACTIVE WORK

## 2026-12-09 QA-001 (P1), RIG-003/004 (P0), verify
- 기준 허브 main `7c83852a4334ae0fdf1865567094f45d147f3230`, 열린 PR 0. [Pages #230](https://github.com/yj-yu/univ-rpg/actions/runs/48160866228) build 147812687222 / deploy 147813400285 모든 단계 success. 실제 로그 node tools/check.mjs JS 15/HTML 9, 한영 카드, 사진 시간 제한, 등록/기여, 저장 복구 및 cross-tab PASS, build-static.mjs 및 배포 성공. 허브 실제 브라우저 단계 없음. 이전 청주 카드 수정 포함. Node 20 액션 deprecation 경고는 실패 아님.
- WORLD 공용 엔진 담당의 [0ae1b2c0 스테이징](https://github.com/yj-yu/world-rpg-template/actions/runs/48160669242) 실제 stage 147811988069 전 단계 success 및 smoke_city.cjs 로그 확인. 실제 PC 입력 달리기 27프레임/공중 18프레임, 모바일 터치 달리기 42프레임/공중 21프레임, 양쪽 최고점 1.08m, 착지 오차 0m. PC/모바일 이동과 실제 지형 부팅 성공. [진단 artifact](https://github.com/yj-yu/world-rpg-template/actions/runs/48160669242/artifacts/16215831096) 존재 확인, 이번 회차 이미지/연속 영상 직접 열람 미실시. staging이지 공개 게임 배포가 아님. RIG-003/004 전체 완료 판정 및 공개 pin 변경 금지. GLB 옷장, OSM 출처 겹침, 실제 보행 외관은 별도 검증. 공용 담당의 WORK-QUEUE와 엔진 파일 미변경.
- 용암동 main b56d53a47241ae668b3c7bb521f1766b065dc79f, 열린 PR 0, [Pages #18](https://github.com/yj-yu/yongam-rpg/actions/runs/47632647911) npm check/test, WORLD 검증, 루트 청주 빌드 및 deploy 성공 재확인. 최신 루트 실제 플레이와 저장 계약 검증은 별도. 이전 카드 수정 37867bb에 따른 한영 제목 및 이전 캡처 구분 유지, 기존 ID/URL/검토 및 배포 pin 불변. worlds.json 실제 장소 3개, 기존 캠퍼스 목록 및 기존 허구 카드 유지.
- 로컬 github.com / yj-yu.github.io DNS 실패 재현. 로컬 전체 빌드 및 실브라우저, 공개 루트 직접 플레이, 연속 모션 시각 검토, 실기기 FPS, 실서버 멀티플레이 미검증. 이번 변경은 이 체크포인트만, 변경 SHA는 파일 Git 이력 참조. NEW-001 blocked. 신규 착수/다른 저장소/워크플로/스케줄 변경 없음. 새 세션 초기화 확인 없음.
- 다음 한 가지: 청주 루트 최신 PC/mobile 실제 실행, 저장 계약 및 권리/고정 캡처를 검증한 뒤 카드의 현재 검토 SHA와 이미지 갱신 여부 판단. WORLD 담당의 downstream 검증과 충돌 금지.

이전 검증 상세는 Git 이력과 HANDOFF.md 참조.
