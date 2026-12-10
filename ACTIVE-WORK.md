# ACTIVE WORK

## 2026-12-11 QA-001 / RIG-004 — 한경국립대 읽기 전용 검증 (verify)
- 기준 main `0cd908d38007cba2a99bbf2916660bf8a8ffa2e0`, 열린 PR 0. [Pages #330](https://github.com/yj-yu/univ-rpg/actions/runs/48658491279) build 149552700369/deploy 149553346139 모든 단계 success. 실제 build 로그: node tools/check.mjs 검색 조합/확정값 보존, 교차 탭 모의 저장/여권, 지도, 갤러리, 등록, JS 15/HTML 9 PASS, 정적 빌드 및 상태 수집 성공.
- #330 [실제 배포 artifact](https://github.com/yj-yu/univ-rpg/actions/runs/48658491279/artifacts/16462272099) ZIP SHA256 0d5a34000e78974a2e82f18fbbc66ee550e675c0136d2263006fcbee88809265 일치. 압축 해제 후 배포 루트 JS 15개 node --check 통과, HTML 9개 로컬 src/href 116개 누락 0, status.json collection 38/38 complete. 실제 외부 게임 접속과 전체 로컬 소스 빌드는 별도 미검증.
- Chromium 실제 배포 산출물의 로컬 HTTP 첫 탐색 ERR_BLOCKED_BY_ADMINISTRATOR, GitHub DNS 실패. 실제 두 탭/OS IME, 실기기 및 실서버 미확인. CI 모의 회귀를 실제 두 탭 검사로 간주하지 않음.
- 한경국립대 읽기 전용 `cc1a0965e261b74427039399f2cd4293d55bfd7f` [QA](https://github.com/yj-yu/hknu-rpg/actions/runs/48658278544) browser 149551943263 모든 핵심 단계 success, 실제 로그 서버 38 pass/0 skip, PC/mobile 초기 로딩 복구(manifests 3/2, failedHeads 1/4), GLB 7200 검사, wardrobe persisted, E/터치 정차 하차 landed 및 blocked/occupied=false, avatar-browser/starter-entry PASS. [Pages #197](https://github.com/yj-yu/hknu-rpg/actions/runs/48658278451) build/deploy success. 별도 이전 차량 회귀 workflow skipped는 합격 제외.
- [한경국립대 캡처 ZIP](https://github.com/yj-yu/hknu-rpg/actions/runs/48658278544/artifacts/16462616688) SHA256 1304ed2822a40638990f439738929e1005a974538989544fff97e1e602f0b1de 일치, 16장 시트 및 PC walk/run, 모바일 move 원본 직접 확인. PC 표본에서 뚜렷한 골반 분리 없음(보행 화면 하단 일부 메뉴 가림). 모바일 move는 큰 밝은 지오메트리가 캐릭터를 가리며 안내문도 겹쳐 시각 판정 불가. 카메라 충돌/가림 의심, 원인 재현 전 확정 금지. 연속 모션, 군중 fallback, 실기기 FPS, 실서버 멀티 미확인.
- 공용 큐 RIG-004 26/30 적용, 25곳 자체 QA 성공 기록 이후 한경국립대 자체 QA 성공 증거 확보(26번째, 시각 검증 완료와 별개). 공용 큐 및 타 담당 저장소 읽기 전용. games.json 34개, worlds.json 3개, curated ARMY/WILD 및 연결 RPG 저장소 검색 결과 42개 재검토. NEW-001 blocked 유지, 신규 후보 제작과 썸네일 추가 보류.
- 변경 SHA는 이 문서를 포함한 커밋. ACTIVE-WORK.md만 갱신, 과거 기록은 Git에 보존. 기존 UI/게임 링크/저장/워크플로/다른 저장소/공용 큐/스케줄 보호. 실제 새 세션 초기화 미확인.
- 다음 한 가지: RIG-004 모바일 가림 사례를 공용 담당자가 재현할 수 있도록 위 캡처 및 QA를 참조하여 시각 검증을 우선하고, 허브는 허용된 브라우저 환경에서 검색/여권 실제 두 탭 회귀를 검증한다. 반복 실패나 빈 커밋 금지.
