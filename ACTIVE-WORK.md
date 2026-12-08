# ACTIVE WORK

## 2026-12-09 QA-001 (P1), RIG-003/004 (P0), verify
- 기준 허브 main `442b4210a234e613cf488afecea53fd8af1fadd8`, 열린 PR 0. [Pages #226](https://github.com/yj-yu/univ-rpg/actions/runs/48138418457) build 147733092253/deploy 147733680137 success. 실제 로그 node tools/check.mjs JS 15/HTML 9, 한영 카드/저장 복구/갤러리 재시도/등록 및 기여 PASS, build-static.mjs, 동일 SHA 배포 success (2026-12-08T19:09:06Z). #225도 success. 허브 브라우저 단계 없음. Node 20 액션 deprecation 경고, 실패 아님. 워크플로 변경 금지.
- 공용 담당의 WORK-QUEUE 최신 커밋 442b4210에서 WORLD 후보 staging 진행 중 기록 확인. WORLD main `f198ef7095e17a9e57e7a24dcea1684d4861f69d` [staged QA 48138203780](https://github.com/yj-yu/world-rpg-template/actions/runs/48138203780) 실제 stage job 147732322221: pinned inputs/unit tests, DEM/map, assembly, desktop/mobile browser boot, artifact 모두 success. 실제 로그 두 환경 fallback connected=true, bones=5, vertices=614, openEdges=0, finite=88416, invalid=0, 이동 위치 변화/모바일 touch 이벤트 확인. 미니맵 9 checks true, 기존 지리 보존, 도로/상가 회귀 포함. 차량 null, combat false인 미리 보기임; 공개 배포, GLB 옷장 또는 실제 실기기 검증 아님.
- [진단 캡처 artifact 16204460204](https://github.com/yj-yu/world-rpg-template/actions/runs/48138203780/artifacts/16204460204) ZIP 직접 열고 desktop.png/mobile.png 두 장 시각 확인. 정지 장면에서 뚜렷한 골반 분리는 보이지 않음. 연속 걷기/달리기 품질 단정 불가. 모바일 390px 캡처 맨 아래 조작 도움말과 OSM 출처가 부분 겹침; WORLD 담당에게 참고할 결함으로 기록. 실측 지형/추정 건물 높이 안내 유지. 공개 게임 장면이 아닌 staging 캡처이므로 허브 썸네일 및 사용자 갤러리에 등록하지 않음.
- games.json 34개, worlds.json 3개, 허구 큐레이션 2개 확인. NEW-001 blocked, 기존 후보 착수 보류. ARMY/WILD 카드와 링크 유지, 허브 기능/다른 저장소/엔진/워크플로/스케줄 변경 없음. 이 검증 기록의 변경 SHA는 본 파일 Git 이력 참조.
- 로컬 github.com 및 yj-yu.github.io DNS 재확인 실패. 공개 허브 실접속, 로컬 전체 build/브라우저, 연속 관절 모션, 실기기 FPS, 실서버 두 클라이언트, 실제 갤러리 업로드 미검증. 새 세션 초기화 확인 없음.
- 다음 한 가지: WORLD 담당의 staging 시각/조작 회귀 및 downstream 독립 게임 호환 검증 결과 확인(공개 배포 증거 전 카드 승격 금지). 대학 모바일 중앙 알림 가림/인사 종료 복귀 계속 미확인.

이전 검증 상세는 Git 이력과 HANDOFF.md 참조.
