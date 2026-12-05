# ACTIVE WORK

- QA-001 (P1), 갤러리 안정화 / 수정 및 로컬 검증 완료, 새 Pages 검증 대기. 기준 main `3b2cef69ca0d7edea92d720ab2d299d020172d15`, 열린 PR 0. 변경 SHA는 이 체크포인트와 같은 Git 커밋, player-photos.js blob `ed6b2eaa341539572a7dcc6c6f51b62733077140`. 마지막 정상 [Pages #112](https://github.com/yj-yu/univ-rpg/actions/runs/47491514819), 기준 SHA와 일치, build/deploy 및 실제 기존 8개 테스트 로그 확인.
- 원본 숫자 ID 누락/손상 저장 null/별도 서버 삭제 버튼 노출 3건 재현. 숫자/정규 십진 ID 통합, 중복/경로형 ID 제외, 소유 저장 복구, 공식 서버 삭제 제한 및 redirect 차단, 변경된 소유 기록 보존, index/gallery 캐시 v3. 별도 서버 보기/신고 보존.
- #112 실제 산출물 15920786065와 원본 blob 일치 확인, 기존 8개 회귀 및 필요한 도구 소스를 main blob 기준으로 복원. `node tools/check.mjs` 9개 회귀/15 JS/9 HTML/JSON 및 참조 검사, `node tools/build-static.mjs` 성공. 실제 Chromium 오프라인 DOM 14조건 성공(원본 3건 재현, 후보 11조건 통과). 합성 사진/저장과 외부 요청 차단, 배포 생성 status/로고를 사용. 실제 서버/실제 기기/정상 URL 탐색 미검증. 상세 및 이전 기록은 HANDOFF/Git.
- RIG-003/004/005 (P0), 읽기 전용: KAIST [Pages #207](https://github.com/yj-yu/kaist-rpg/actions/runs/47495838601), SHA d6af50c9cdff3444d4614381b09b66ad47abb668, 실제 아바타 browser 및 build/deploy 성공. 캡처 10장 직접 확인(artifact 15922098659): 보행/달리기 프레임에서 뚜렷한 골반-허벅지 분리 없음, PC/mobile custom 저장 직후 팔이 옆으로 벌어진 자세 관찰(전환인지 지속인지 미확인). 연속 프레임/승하차/점프/실제 두 클라이언트/실기기 성능 미검증.
- 대학 템플릿 main 44b4444434622e8efc92cabe943b41d1588983e7, campus-avatar.js blob 3fad4fedb6806b90b5d0c1465439cb7526790f0c는 KAIST와 동일. [Pages #504](https://github.com/yj-yu/univ-rpg-template/actions/runs/47495836550) build/deploy skipped; 실제 호환 확인 아님. WORLD main aa55e74b949d68c09add39962c621676c8e868bb, 이전 [용암 스테이징 #16](https://github.com/yj-yu/world-rpg-template/actions/runs/47465077449)은 이전 SHA 성공. 전파 보류.
- 다음 한 가지: 새 허브 Pages SHA의 9개 회귀 및 build/deploy 실제 단계 로그와 산출물 일치 검증. 이후 RIG 담당 작업자의 자세 전환/승하차/멀티 검증 근거 확인.
- 차단: GitHub 직접 DNS 실패 및 정상 URL 브라우저 탐색 차단. 커넥터 자료 및 Chromium 오프라인 DOM 가능. 별도 세션 초기화 기능 확인되지 않음.
- 보호: 기존 입장 링크/게임 ID/저장/사진 기능/마지막 정상 공개판/병행 변경/워크플로/대학 및 게임 저장소(허브에서는 읽기 전용). 신규 세계 착수 보류. 스케줄 유지.
