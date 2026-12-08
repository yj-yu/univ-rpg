# ACTIVE WORK

## 2026-12-09 QA-001 (P1), RIG-003/004/005 (P0), verify
- 기준 main `cf5c91de90a64178b85cd22655bda84c43c0e198`, 열린 PR 0. [Pages #217](https://github.com/yj-yu/univ-rpg/actions/runs/48089360631) build 147558437805/deploy 147559249127 모든 단계 success. 실제 로그에서 JS 15개/HTML 9개/JSON/로컬 참조, 한영 카드, 이미지 오류, 디렉터리 복구, 저장/탭 동기화(모의), 사진 시간 제한/재시도, 등록/기여 경계 PASS. 허브 실제 브라우저 단계 없음. 이전 #216도 success. 변경 SHA는 이 파일 Git 이력 참조.
- 교통대 main `e3e92ee396261bfa8931d260f7449be503eaa524` [QA 48089130713](https://github.com/yj-yu/ut-rpg/actions/runs/48089130713) job 147557638052 실제 로그: 서버 38/38, PC/mobile skinCount=10, attached/hidden=true, wardrobe persisted, E/터치 정차 승하차 landed/blocked=false/occupied=false/cardHidden=true PASS. [Pages #196](https://github.com/yj-yu/ut-rpg/actions/runs/48089130314) build/deploy 모든 단계 success. 별도 차량 48089130199 skipped는 통과로 세지 않음. WORK-QUEUE 직전 누적 28/30 기능 QA에 교통대 추가하면 29/30(전수 재조회 아님). 해양대 main e0b215ba Pages 47667175427 success, 신규 캐릭터 QA 확인 전. 대학 저장소 읽기 전용.
- 교통대 artifact 16180039996 ZIP SHA256 b771bb75231bfa2605473203192cc5161c4bde653fe5346204d31d00c41dde53 일치, PNG 12개 디코딩 및 접촉 시트/달리기/모바일 이동/의상 변경 원본 직접 열람. 달리기 정지 화면에 뚜렷한 골반 분리 없음. 모바일 이동에서 신규 의상 및 출석 알림 두 줄이 머리 바로 위에 겹쳐 배경 가시성을 줄이지만 캐릭터 자체는 보임. 의상 확정 직후 팔 자세는 기존 인사 가설과 일치하나 인사 종료 후 복귀, 연속 모션 및 가림 지속 시간은 미검증. 목포대/군산대 main df6fa958/5e5e4d30 동일, 기존 가림 해결 증거 없음.
- KAIST main `b35bcc5060566b758b0fea823a92e8968a7a15ff` [Pages #272](https://github.com/yj-yu/kaist-rpg/actions/runs/48092968577) avatar syntax/actual browser, cache stamp/build/deploy success. build 147571317609 실제 로그 desktop/mobile wardrobe persisted 및 avatar-browser PASS. 이번 KAIST 신규 캡처는 미열람.
- games.json 34개, worlds.json 3개, platform.js 허구 큐레이션 2개 확인. NEW-001 안정성 우선으로 신규 제작 보류. 로컬 git ls-remote 및 공개 허브 DNS 실패, 전체 로컬 check/build, 공개 URL 접속, 실기기 FPS, 실서버 두 클라이언트 미검증. 새 세션 초기화 확인 없음. 허브 UI/게임 링크/워크플로/다른 저장소/스케줄 미변경.
- 다음 한 가지: 담당 작업의 의상 인사 종료 후 Idle/Walk/Run 복귀 및 모바일 알림 가림 연속 프레임 증거 확인. 해양대 신규 QA는 담당 작업 결과를 읽기 전용으로 확인.

과거 상세 검증은 이 파일의 Git 이력 및 HANDOFF.md 참조.
