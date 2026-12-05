# ACTIVE WORK

- 2026-12-05, RIG-003/004/005 (P0), verify. 허브 기준 main `ec1fcde8cf852b450bec66969d1ff7d3f4a2416d`, 열린 PR 0. 변경은 이 체크포인트 한 파일뿐, 변경 SHA는 이 문서의 Git 커밋. 다른 저장소는 읽기 전용.
- KAIST 최신 main `e202b8a548e94070b8d464e0ab18db475abc1951` [Pages #212](https://github.com/yj-yu/kaist-rpg/actions/runs/47504441027) build 145625460349 및 deploy 145626283820 성공. 실제 로그: node --check 두 모듈, Playwright Chromium desktop/mobile wardrobe persisted, PASS tests/avatar-browser.js. 마지막 확인 성공 Pages SHA는 위 main. 이전 #208의 신발 행 locator timeout은 담당자가 page.getByRole 기반 상대 locator로 수정했고 기존 후드티/신발 제약 및 전환 단언을 보존한 것을 최신 테스트 소스와 실행 로그에서 확인. 취소 경합, DPR 1.25 버퍼, 저장/재로드 및 손상 슬롯 복구 검사도 유지. 얼굴 부가 옵션의 멀티 코드 encode/decode 성공은 실제 상대 화면 검증과 별개.
- #212 실제 avatar-qa 15926133375 ZIP 다운로드, PNG 10장 전부 시각 검토. 데스크톱 walk/run 및 모바일 move 프레임에서 뚜렷한 골반-허벅지 분리는 관찰되지 않음. PC/mobile custom 캡처에서 저장 직후 옆으로 벌어진 팔 자세가 #207에 이어 다시 보임. 모바일 색상/얼굴 옵션 캡처는 미리보기가 스크롤 위로 사라짐. 정지 이미지로 지속 시간이나 전체 보행 주기를 확정할 수 없음. 실제 차량/점프/두 클라이언트/실기기 FPS 미검증.
- 대학 템플릿 main 5164b1777b84a0796d041350c976b7df234b15c1 [Pages #515](https://github.com/yj-yu/univ-rpg-template/actions/runs/47505034051) build/deploy skipped. 템플릿 ACTIVE-WORK의 취소 후 즉시 재열기 경합 수정 후보는 전체 게임 브라우저 미검증. WORLD main aa55e74b949d68c09add39962c621676c8e868bb push 실행 없음. 실제 화면/호환 전파 게이트 유지.
- QA-001 (P1), 기존 갤러리 수정 유지. [허브 Pages #114](https://github.com/yj-yu/univ-rpg/actions/runs/47501027726) SHA `ec1fcde8cf852b450bec66969d1ff7d3f4a2416d`, build 145614858388 및 deploy 145615031986 성공. 실제 node tools/check.mjs 로그 9개 스위트 및 15 JS/9 HTML/JSON/참조 PASS, status 수집 및 node tools/build-static.mjs 완료, 로고/패키징 성공. 이전 수정과 직접 검증 상세는 HANDOFF/Git. 실제 서버 요청/공개 URL/실기기 미확인. 새 회귀 실패 없음.
- NEW-001 (P2), blocked: 최신 games.json 캠퍼스 34, worlds.json 용암동 1, platform.js ARMY/WILD 2 확인. 안정화 우선이므로 이전 하늘공원 원본 지형/권리 자료 보완 및 신규 착수 보류.
- 다음 한 가지: 담당 회차에서 의상 확정 후 Idle 복귀까지 연속 캡처 및 관절/클립 상태를 확인하여 팔 벌어짐이 지속되는지 재현. 이후 점프/승하차 및 실제 두 클라이언트와 대학 표본 검증 전 일괄 전파 금지.
- 차단: 직접 GitHub DNS 조회 불가, 이번 회차 자체 전체 브라우저와 공개 URL 검증 미실시(CI 실제 로그 및 캡처를 검토). 새 세션 초기화 확인 없음.
- 보호: 허브 UI/입장 링크/ID/저장/사진 기능/마지막 정상 공개판/병행 변경/워크플로/다른 모든 게임 및 템플릿 저장소(읽기 전용)/스케줄. 신규 세계 제작 및 일괄 전파 없음.
