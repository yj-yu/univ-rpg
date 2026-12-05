# ACTIVE WORK

- QA-001 (P1), blocked / 허브 갤러리 안정화. 기준 main `2eea5c5e34b0848a24512faff24bc4ac6491e99c`, player-photos.js blob `48b51ea60a77a6238f585d6a9d690139ad5dedc2`. 열린 PR 0.
- 마지막 정상 배포: [Pages #105](https://github.com/yj-yu/univ-rpg/actions/runs/47480007717), 기준 SHA와 동일. 2026-12-05 실제 build/deploy 성공, 기존 8개 회귀 스위트 및 15 JS/9 HTML 참조 검사, 정적 빌드, 로고 34개 성공 로그 확인.
- 갤러리: 저장 데이터 형식 복구 및 사진 관리 권한 경계 검증이 남아 있음. 원본 Git blob 일치 확인, 로컬 원본/후보 `node --check` 통과. VM에서 손상 저장 형식 7종, 정상 소유 기록 보존, 서버 정책 5종 통과. 브라우저 실제 조작/요청 및 전체 빌드는 미검증. 코드 변경 SHA 없음; 이 문서만 기록.
- RIG-003/004 (P0), read-only 확인: 대학 템플릿 `b5016a1397c9ebba28a9edde9e275434d18a9c7b`의 [rig #5](https://github.com/yj-yu/univ-rpg-template/actions/runs/47480495292) 실제 로그에서 975 자세 및 닫힌 스킨 검사 통과, [차량 #9](https://github.com/yj-yu/univ-rpg-template/actions/runs/47480495271) 경북대 지도 keyboard/touch starter-entry 검사 통과. [Pages #483](https://github.com/yj-yu/univ-rpg-template/actions/runs/47480495294) build/deploy 모두 skipped. 허벅지 연결의 실제 보행/달리기 화면 및 모바일 렌더링 검증 미확인. WORLD 호환 작업은 해당 검증 이후 담당자 범위에서 진행.
- 다음 한 가지: 허브 갤러리 수정 후보를 현재 main 기준으로 재현하고 실제 브라우저 회귀 및 전체 check/build-static을 완료한 뒤에만 반영. 공용 리그는 담당 템플릿의 화면 증거를 읽기 전용으로 확인.
- 차단: GitHub 직접 DNS 실패, 로컬 테스트 브라우저 탐색 ERR_BLOCKED_BY_ADMINISTRATOR. 연결 도구는 GitHub 파일/CI 조회 가능. 별도 세션 초기화 기능 미확인.
- 보호: 기존 입장 링크, 게임 ID/저장 및 사진 기능, 마지막 정상 공개판, 다른 작업자 파일, 워크플로, 모든 대학/게임 저장소(허브 작업에서는 읽기 전용). 신규 세계는 안정성 우선 기간 착수 보류.
