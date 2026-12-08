# ACTIVE WORK

## 2026-12-09 QA-001 (P1), RIG-003/004/005 (P0), verify
- 기준 main `b0f6fae30eab0f31dd9b054a465504eabb93f5a8`, 열린 PR 0. [Pages #219](https://github.com/yj-yu/univ-rpg/actions/runs/48101481029) build 147601678170/deploy 147602278128 모든 단계 success. 실제 로그 node tools/check.mjs 및 build-static.mjs 성공: JS 15개/HTML 9개/JSON/로컬 참조, 한영 카드, 이미지 오류, 디렉터리 실패 복구, 저장/탭 동기화(모의), 사진 시간 제한/재시도, 등록/기여 경계 PASS. 이전 #218도 build/deploy success. 허브 실제 브라우저 단계 없음. 변경 SHA는 이 파일의 Git 이력 참조.
- 해양대 main `8b6aa9f2607ac13010f8d94923ebc22286cc2ccb`, 열린 PR 0. [QA 48101272753](https://github.com/yj-yu/kmou-rpg/actions/runs/48101272753) browser 147600936030 모든 단계 success, 실제 로그 서버 38/38, PC/mobile skinCount=10, attached/hidden=true, wardrobe persisted, E/터치 정차 승하차 landed/blocked=false/occupied=false/cardHidden=true PASS. [Pages #197](https://github.com/yj-yu/kmou-rpg/actions/runs/48101272247) build/deploy 성공. 별도 차량 48101272235 skipped는 통과로 세지 않음. WORK-QUEUE의 안정화 blob 30/30 및 기존 누적 29/30 자체 QA 기록에 이번 해양대 성공 추가 시 누적 30/30 기능 QA. 최신 전체 SHA 전수 동시 검사나 시각 품질 전수 완료를 뜻하지 않음.
- 해양대 artifact 16187825476 ZIP SHA256 e20ad22f56dd4c2ac0e240d54e93f111f55ce6be87447762407ad70a6acdea09 일치, PNG 12개 디코딩 및 접촉 시트/달리기/모바일 이동/의상 변경 원본 직접 열람. 달리기 정지 화면에 뚜렷한 골반 분리 없음. 모바일 390x844 이동에서 새 소품 안내, 출석, 지역 이야기, 퀘스트 알림 4개(일부 퇴장 중)가 화면 중앙에 쌓여 머리와 상반신을 실제 가림. 의상 변경 직후 왼팔을 뻗은 자세도 재관찰. 인사 종료 후 복귀 및 가림 지속 시간은 미검증. 기존 목포대/군산대 가림 해결 증거 없음. 학교 소스/테스트/배포 수정 없음.
- games.json 34개, worlds.json 3개, platform.js 허구 큐레이션 2개 확인. 공용 엔진 담당 큐의 해양대 이식 및 WORLD 호환 작업과 중복하지 않음. NEW-001 안정성 우선으로 후보 착수 보류. DNS 조회 실패로 전체 로컬 check/build 및 공개 URL 직접 탐색 미실시(위 CI 검사와 별개). 실기기 FPS, 실서버 두 클라이언트, 연속 동작 및 보트 기능 미검증. 새 세션 초기화 확인 없음. UI/게임 링크/워크플로/다른 저장소/스케줄 미변경.
- 다음 한 가지: 공용 엔진 담당의 모바일 중앙 알림 가림 및 의상 인사 종료 후 정상 모션 복귀 검증 결과를 읽기 전용으로 확인. 허브 회귀가 새로 발견되면 우선 수정.

과거 상세 검증은 이 파일의 Git 이력 및 HANDOFF.md 참조.
