# ACTIVE WORK

- 2026-12-05, RIG-003/004/005 (P0), verify. 허브 기준 main `ab5250b1bbb9ba76ba2e857d1374d49b71296a66`, 열린 PR 0. 변경은 체크포인트 한 파일뿐이며 변경 SHA는 이 문서의 Git 커밋. 다른 대학 및 템플릿 저장소는 읽기 전용.
- KAIST main `7196022ebb0166e6c935f2d0cc6cbfbab47dffe3` [Pages #213](https://github.com/yj-yu/kaist-rpg/actions/runs/47509051599) build 145639851349 및 deploy 145640641677 성공. 실제 로그 desktop/mobile wardrobe persisted 및 PASS tests/avatar-browser.js 확인. 추가된 미리보기 포인터 소유권 단언(captureOrder [11,44]) 포함한 테스트가 실행됨. 마지막 확인 정상 공개 SHA는 위 main.
- 이전 #212의 실제 이미지 10장 검토 결과 보존(이전 체크포인트 Git 이력): 보행/달리기 프레임에서 뚜렷한 골반-허벅지 분리 없음, custom 이미지에서 양팔이 옆으로 벌어짐. 이번 회차 신규 캡처 열람은 미실시.
- 신규 근거: 위 KAIST SHA의 campus-avatar.js 676-677, 873행과 avatar-assets/manifest.json에서 의상 확정 시 wavePending=1.6, Wave 클립 우선 재생 확인. tests/avatar-browser.js는 닫힘 직후 custom 캡처 전에 Idle 복귀를 기다리지 않음. 따라서 이전 팔 자세는 인사 애니메이션일 가능성이 있으나 실제 프레임을 검증해야 확정할 수 있음. 이 우선 분기는 이동/점프/전투/승하차 클립보다 앞서므로 해당 1.6초 시각 충돌도 검사 대상. 대학 템플릿 최신 SHA에도 같은 분기 존재.
- 추가 회귀: KAIST campus-avatar.js 723-729 및 875-887행의 native dialog close 지연, 즉시 재열기 시 이전 취소 복원이 새 세션 상태를 참조하는 분기. 로컬 실제 Chromium dialog, 원본 close 콜백과 상태/카메라/소품 모의 환경으로 재현: 두 차례 취소 뒤 원래 외형/모자 대신 preview, 원래 카메라 거리 9 대신 6 잔존. 전체 게임에서의 재현은 미실시. 대학 템플릿 최신 main `5b15e531d8aafb602f9b133c3b92211a8fca3dc5`에는 finishWardrobe 복원 분기 존재, [Pages #520](https://github.com/yj-yu/univ-rpg-template/actions/runs/47511425166) build/deploy skipped. KAIST 담당 회차에서 해당 후보를 비교 검증할 필요. 다른 저장소 수정 없음.
- WORLD main `aa55e74b949d68c09add39962c621676c8e868bb`; 최근 용암 스테이징 성공은 캐릭터 호환의 증거 아님. 실제 연속 동작, 차량/점프/두 클라이언트/실기기 FPS 및 표본 대학 브라우저 검증 전 일괄 전파 금지.
- QA-001 (P1): [허브 Pages #115](https://github.com/yj-yu/univ-rpg/actions/runs/47506332146) 기준 SHA `ab5250b1bbb9ba76ba2e857d1374d49b71296a66`, build 145631333783/deploy 145631529731 성공. 실제 로그 node tools/check.mjs 9개 회귀 스위트, 15 JS/9 HTML/JSON/참조 PASS, status 수집, node tools/build-static.mjs, 로고 34개 및 업로드/배포 성공. 신규 허브 회귀 실패 없음. 실제 사진 서버/공개 URL 브라우저/실기기는 미확인.
- NEW-001 (P2), blocked: games.json 캠퍼스 34, worlds.json 용암동 1, platform.js ARMY/WILD 2 확인. 신규 후보 착수 보류.
- 다음 한 가지: KAIST 담당 회차에서 의상 확정 뒤 Wave 종료와 Idle 복귀를 연속 캡처하고 즉시 이동/점프/탑승 시 클립이 안전하게 전환되는지 확인. 취소 후 즉시 재열기 회귀는 대학 후보와 비교하여 별도 소규모 검증.
- 차단: 직접 GitHub DNS 조회 실패(git ls-remote), 전체 게임 브라우저 및 공개 URL 검증 미실시. Chromium 축소 재현과 CI 로그 검토를 실제 게임 검증과 구분. 새 세션 초기화 확인 없음.
- 보호: 허브 UI/입장 링크/ID/저장/사진 기능/마지막 정상 공개판/병행 변경/워크플로/다른 모든 게임 및 템플릿(읽기 전용)/스케줄. 신규 세계 제작 및 일괄 전파 없음.
