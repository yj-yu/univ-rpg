# ACTIVE WORK

## 2026-12-07 RIG-003/004 (P0), verify; QA-001 (P1), verify
- 기준 main 및 마지막 확인 성공 허브 Pages SHA `9630a3f315e69927c78825dab9bd2925b28141e7` [#167](https://github.com/yj-yu/univ-rpg/actions/runs/47665300583), 열린 PR 0. build 146131784169/deploy 146132061748 success. 실제 CI 로그에서 node tools/check.mjs 등록/저장/디렉터리 복구 및 cross-tab 모의 검사/사진 시간 제한/15 JS·9 HTML 검사 PASS, 정적 빌드 단계 success. 배포 artifact 15993169557 추출 후 node --check 15개, Pillow 이미지 108개(캡처 74, 로고 34) 디코딩 오류 0. 실제 두 탭 브라우저 검증과 구분한다. games.json 34 캠퍼스, worlds.json 3 실제 추가 세계, 기존 창작 2개 유지.
- GIST main `1f5207bd97c2b703618cbf1c3c5c499dba3ec0c9` [QA 47665231842](https://github.com/yj-yu/gist-rpg/actions/runs/47665231842) job 146131580707 실제 로그: server 38/38, PC/mobile skinCount=10, attached/hidden=true, wardrobe persisted, E/터치 정차 승하차 landed, blocked=false/occupied=false PASS, 차량 11.33m. [Pages #195](https://github.com/yj-yu/gist-rpg/actions/runs/47665231775) build/deploy success. 별도 차량 workflow skipped. 이전 PC 정문 카드 실패는 병행 작업의 tests/starter-entry.js 단일 변경으로 도착 단계 실제 진행 대기 후 기존 검사 재수행하여 통과; 대기 제한 추가(최대 120초), 승하차 판정 불변, 게임 런타임 수정 아님.
- GIST QA artifact 15994577130 실제 캡처 12장 직접 검토. PC와 모바일 의상 확정 장면에서 한 팔을 옆으로 드는 자세가 남아 있음. PC 보행/달리기 정지 화면에서 뚜렷한 골반 분리는 식별되지 않으나 모바일 보행은 알림에 가려 판독 제한. 연속 관절 동작, 점프·주행 결합, 실기기 FPS, 두 플레이어 실접속 미검증.
- 대학 원본 main `c908a7b74dfbf3ef9fee23ee6f96397b98ba780b` [rig #9](https://github.com/yj-yu/univ-rpg-template/actions/runs/47655496714) success, [Pages #642](https://github.com/yj-yu/univ-rpg-template/actions/runs/47655496694) skipped. 기존 wave 취소 후보의 실제 시각 검증은 여전히 미확인. GIST QA는 이전 아바타 판이므로 신규 후보 검증이 아니다.
- 로컬 git ls-remote DNS 실패, 추출 허브 artifact localhost Chromium navigation ERR_BLOCKED_BY_ADMINISTRATOR 재현. 전체 소스 로컬 빌드 및 실제 두 탭 동기화/공개 API, 새 세션 초기화 미확인. NEW-001 안정성 우선으로 보류.
- 다음 한 가지: 신규 wave 취소 후보의 실제 PC/mobile 옷장 직후 및 걷기/달리기 전환 연속 화면 검증을 확인. 전파는 공용 담당자 범위 유지. 보호: 타 저장소 읽기 전용, 기존 39개 등록/링크/저장/UI, 워크플로 및 스케줄. 이번 변경은 검증 체크포인트만, 변경 SHA는 Git 이력 참조.

이전 UNIST 실제 QA 및 975 자세 수치 검사, 기타 상세 증거는 이 파일의 Git 이력, HANDOFF.md, docs/WORK-QUEUE.md 참조.
