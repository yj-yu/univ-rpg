# ETAVERSE 현재 작업 큐

갱신 기준: 2026-12-06. 장기 이력은 각 저장소 HANDOFF.md/Git history. 아래는 진행 우선순위이며 자동화별 소유 범위를 바꾸지 않는다.

| ID | 우선 | 상태 | 대상 | 다음 작업 |
|---|---|---|---|---|
| RIG-003 | P0 | in-progress | univ-rpg-template, world-rpg-template | 사용자 재보고: 보행/달리기 때 허벅지가 고간에서 빠져 보임. 실제 표면 연결 및 자연스러운 동작을 검사하고 수정. |
| RIG-005 | P0 | verify | KAIST / MMU RPG | 모듈형 스켈레탈 부품 및 옷장, KAIST PC/모바일 브라우저 PASS. MMU 실제 로딩/점프/승하차 및 배포 검증. |
| RIG-004 | P0 | in-progress | 호환 대학 30개, 용암/ARMY/WILD 등 | MMU 포함 11개 공용 대학 PC/모바일 QA PASS 추정, 시립대 캡처 timeout 재검증. 최신 안정화 12/30 추정, 잔여 18개 및 WORLD 호환 적용. |
| QA-001 | P1 | todo | 각 RPG 유지보수 작업 | 기존 핵심 경로 회귀: 시작/저장복구/이동/차량/퀘스트/네트워크/모바일/링크. 실패 원인 우선. |
| NEW-001 | P2 | blocked | 신규 후보 | 안정성 우선 기간에는 신규 세계 착수 보류. 후보 조사 기록만 유지. |

## 현재 확인된 사실
- 대학 원본 player.js blob f22901a535e8679ea3f90f564b765c559d428971은 이전 관절 중심 검사 통과판이지만, 사용자 실제 외관 결함 재보고로 완료 판정 취소. 경북대 포함 호환 대학에 해당 파일이 배포된 이력이 있음.
- WORLD upstream/player.js 및 WILD runtime/engine/player.js의 이전 blob 21472abe380ff9cd31e35fbc90d19d44f57a149a에는 낮은 다리 회전축 구현이 남아 있다. 대학과 동일 파일로 단순 덮어쓰지 말고 캐릭터 부분만 호환 검증.
- 이전 관절 수치 검사는 메시 표면의 연결과 실제 보행 외관을 증명하지 않는다. 골반/허벅지 표면 겹침 또는 연속 변형, 무릎/발목, 서기-걷기-달리기 전환, 승하차, NPC 및 모바일 장면을 검사.
- 원본 및 게임별 최신 상태는 작업 시작 시 다시 조회한다. QA가 미완료인 수정은 전체 배포하지 않는다. KAIST를 포함하여 필요한 캐릭터 개선을 진행한다.

## 참조
- [컨텍스트 운영 원칙](CONTEXT-CHECKPOINTS.md)
- [공용 대학 원본](https://github.com/yj-yu/univ-rpg-template)
- [WORLD 원본](https://github.com/yj-yu/world-rpg-template)
- [기존 허브 작업 이력](../HANDOFF.md)

## 최신 P0 사용자 결정
특정 담당자별 수정 금지는 해제한다. KAIST를 포함한 전체 공용 캐릭터의 고간·허벅지 분리, 부자연스러운 걷기/달리기, 의상·헤어 커스터마이징 문제를 최우선으로 해결한다. 검증된 스켈레탈 캐릭터와 애니메이션을 비교하고 실제 PC/모바일 화면, 승하차, 멀티플레이 검증 후 호환 게임의 main에 단계적으로 적용한다.

## 스켈레탈 캐릭터 통합 후보
- KAIST main bdc577abfab6518499e02517063ff42bfe66e141: `campus-avatar.js`, `avatar-gltf-loader.js`, `avatar-assets/`(CC0 3종 및 MIT 로더 고지), `tests/avatar-browser.js`. Pages run 47483988363의 실제 브라우저 게이트를 먼저 확인한다. 기존 이동/저장/차량 논리 리그 유지. 현재 공개 성공은 미확인.
- 이 후보는 원본 모듈형 팩 중 3종의 완성 의상과 5가지 재질 색상을 제공한다. 개별 헤어/의상 부위 교체는 아직 미구현. 검증된 같은 리그의 부위 호환, 저장 규격, 성능을 확인한 뒤 추가한다.
- 공용 대학 및 WORLD에는 통과한 동일 버전의 에셋과 원본 연결부만 이식하며 학교별 엔진/저장/입력 파일을 통째로 교체하지 않는다. 실패 시 기존 공개 버전 유지. 실제 카메라 캡처 및 브라우저, 차량 승하차/멀티/모바일 검증 전 전체 자동 복제 금지. 새 지침은 특정 담당자별 수정 제한 없음.

## PHOTO-001 / verify
ARMY/WILD 실제 게임 P/카메라 버튼, 명시적 업로드, 허브 메인 최근 사진과 세계별 필터 연결 후보. 각 게임의 실제 캔버스와 모의 업로드 브라우저 테스트 및 허브 Pages 확인, 공용 서버 실연동은 별도 검증. QA 사진을 사용자 게시물로 자동 게시하지 않는다. 권리/출처 확인된 실제 개발 캡처만 별도 큐레이션 가능.

## 2026-12-06 RIG-005 / RIG-004 — 현재 검증 체크포인트
- KAIST main `31075be0` [Pages 47603404119](https://github.com/yj-yu/kaist-rpg/actions/runs/47603404119) build/deploy 및 실제 Chromium desktop/mobile avatar-browser PASS: skinCount=10, attached=true, classic figure hidden=true, wardrobe persisted. 현재 모듈형 부품/헤어/얼굴/색 저장과 보행·달리기·터치 검사를 확인. 실기기 FPS, 실제 두 클라이언트, 점프/주행/승하차 결합 및 이번 회차 화면 직접 열람은 미검증.
- 허브 games.json 34개 저장소의 main 루트 campus-avatar.js를 개별 조회: KAIST 및 공용 30개 대학에 모듈 있음. 공용 30개는 조회 당시 동일 이전 blob `1d8a391e9095`(로딩 실패 재시도 제한 없음). 관악/UW/POSTECH는 해당 경로 404(별도 엔진의 캐릭터 기능 자체 부재로 단정하지 않음). WORLD upstream에는 공용 avatar 모듈 없음, 기존 player blob `21472abe`; ARMY integration/avatar 및 WILD runtime/avatar에는 별도 모듈 `7ec60507`, 용암 main 트리에는 해당 모듈/manifest 경로 없음. 호환 검증 전 일괄 덮어쓰기 금지.
- MMU [main 5b37ae49](https://github.com/yj-yu/mmu-rpg/commit/5b37ae491dac88b7c8c60127de708568ff445dcd) 반영: 공용 원본의 기존 서버가 avatar-assets manifest/GLB 요청을 거부하는 경로 수정(내장 HTTP 서버에 해당, Pages 직접 원인으로 단정하지 않음), GLB 실패 후 400ms마다 재요청하는 군중/peer 로딩을 10초 개체별 cooldown으로 제한. 공용 후보 4개 파일만 동일 내용 이식, 학교 데이터/저장/입력/차량/워크플로 보존. 실제 코드에서 기존 peer 회귀 실패 재현, 수정 41개 모의 peer 단언 포함 총 314개 검사, manifest GLB 86개 존재 및 허용/차단/MIME 확인. JS 2개 구문 및 ESM 2개 본문 모의 구문 통과. 전체 npm test, 실제 MMU 브라우저/서버/두 클라이언트 및 FPS 미실행(GitHub DNS 접근 제한). [새 Pages 47606805441](https://github.com/yj-yu/mmu-rpg/actions/runs/47606805441) 최초 조회 진행 중, 마지막 확인 성공 47596053145(`2db393cd`, 브라우저 단계 없음).
- 다음: MMU 새 배포 결과 확인, 실제 MMU 표본 PC/모바일 avatar 로딩/옷장/점프/승하차 검증(기존 tests/avatar-browser.js 및 차량 테스트 사용). 나머지 29개 대학의 재시도 패치 확산은 검증 후 진행. WORLD는 별도 어댑터 및 시대별 부품 검증. 학교별 정상판 유지.

## 2026-12-06 RIG-004 — MMU 승하차 중 NPC 모델 중복 방지
- MMU main [9ae17740](https://github.com/yj-yu/mmu-rpg/commit/9ae17740afde52b18b6fb30b432dd46edc3c0158): 기준 4ee785ba, template `campus-avatar.js` blob `8edd23a5c60ecfd70317d56bfaaabd3cb160a1c1` 및 `tests/avatar-browser.js` blob `c6ecc8e16a6bed97fd358ccfb391073dfa7c9b36`만 이식. GLB 로딩 중 운전자가 된/제거된 보행자 또는 차량 탑승/숨겨진 원격·기타 리그의 늦은 attach 방지, 프레임마다 무효 리그 해제. 이전 MMU 코드에서 운전 시작 후 중복 attach 단언 실패 재현, 새 코드 peer/crowd 60개 및 전체 브라우저 전 모의 검사 168개 단언 통과, JS 구문 통과. 학교 데이터/입력/저장/지도 보존.
- MMU 전용 `.github/workflows/mmu-avatar-qa.yml` 추가: Ubuntu 24.04, 실제 학교 PC/모바일 아바타·옷장 및 E/터치 승하차, 실패 시 캡처. 변경 경로에 한정하며 Pages 배포와 별도, QA 실패를 성공으로 처리하지 않음. 새 Actions 결과 미확인. 마지막 확인 성공 Pages 47609081612(4ee785ba). 이 실행에서는 GitHub DNS 제한으로 실제 로컬 브라우저 미실행. 다음: [MMU Actions](https://github.com/yj-yu/mmu-rpg/actions)에서 새 SHA의 QA/Pages 결과 및 캡처 확인, 실패 시 원인 수정 후 확산. 다른 학교 및 WORLD 이번 회차 미변경.

## 2026-12-06 RIG-004 — MMU 실제 브라우저 통과 및 경북대 표본 이식
- MMU main `daadeabe2f4a127921a67899c3b5f863bb468d1a`: [QA 47614480535](https://github.com/yj-yu/mmu-rpg/actions/runs/47614480535) 실제 Chromium desktop/mobile avatar-browser 및 starter-entry 모두 PASS 로그 확인. skinCount=10, attached/hidden=true, wardrobe persisted; 정문 starter 46.53m, 실제 E/터치 정차 승하차 landed, blocked=false/occupied=false. [Pages 47614480579](https://github.com/yj-yu/mmu-rpg/actions/runs/47614480579) 성공. 이전 9ae17740의 411.63m 거리 실패는 학교별 주차 위치 수정으로 해결. 실제 두 클라이언트, 주행/점프 및 실기기 FPS, 캡처 직접 열람 미확인.
- 경북대 기준 873687e2f63d8b0da21cf405555a499f7573c30a, 열린 PR 0, 이전 정상 Pages 47609485603. MMU/공용 원본의 avatar blob 8edd23a5c60ecfd70317d56bfaaabd3cb160a1c1 및 검증 테스트/서버 GLB 허용 4개 파일을 [main 7ac3118e](https://github.com/yj-yu/kyungpook-rpg/commit/7ac3118ed7f3b5d16e6eebf0e3902385fc1e47ed)에 정상 fast-forward 반영. net, player, vehicles, loader, manifest, avatarbake, tests/run, starter-entry 동일 SHA 확인. 이전 코드에서 실패 재시도 단언 재현, 수정본 실제 함수 모의 168개, 경로/MIME 포함 총 260개 단언 및 JS 2개 구문 통과. 학교 지도/교통/저장/기존 입력/워크플로 보존. 경북대에만 실제 PC/mobile avatar, E/터치 및 npm server regression workflow 추가(실패 우회 없음). 새 QA/Pages 결과 확인 전 확대 금지. 전체 학교 재조회는 도구 호출 한도에 걸려 완료하지 못함; 이전 34개 인벤토리 유지, MMU/경북대 새 blob만 확인. KAIST 최신 main a841d70d Pages 47613167793 성공. 다른 학교와 WORLD 미변경.


## 2026-12-06 RIG-004 — 경북대 검증 및 부산대·전남대 표본 이식
- 경북대 main `8b252e2a8d4c17127ae55b7c5732313996a7f0f8` [QA 47618455526](https://github.com/yj-yu/kyungpook-rpg/actions/runs/47618455526) 실제 Chromium PC/mobile avatar 및 E/터치 정차 승하차 성공 로그 확인: skinCount=10, attached/hidden=true, wardrobe persisted, landed/blocked=false/occupied=false. 서버 37/37 PASS. [Pages 47618455448](https://github.com/yj-yu/kyungpook-rpg/actions/runs/47618455448) 성공. 이전 모바일 UI 차단 대기 실패는 진단 추가 후 재실행 통과했으나 간헐적 원인 확정 아님. KAIST main 1e3ecd19 [Pages 47617907196](https://github.com/yj-yu/kaist-rpg/actions/runs/47617907196) 실제 아바타 smoke 단계 및 deploy 성공.
- 부산대 기준 168b766c, 전남대 기준 e18124e3, 열린 PR 각각 0. 경북대에서 통과한 avatar/서버/테스트 5개 파일 및 학교명 중립화한 독립 QA workflow만 fast-forward main 이식. 86 GLB를 포함한 98개 의존 파일 동일 SHA 대조, 기존 avatar의 실패 재시도 단언 실패 재현, 새 실제 함수 168개 모의 단언 및 JS 구문 통과. 학교 지도, 저장키, 학교 콘텐츠, 차량 물리 보존. 부산대 [main 2f5a2e65](https://github.com/yj-yu/pnu-rpg/commit/2f5a2e651a351b43a86860358ada83c048ec9efd) [Pages 47621289980](https://github.com/yj-yu/pnu-rpg/actions/runs/47621289980) 성공, [QA 47621290000](https://github.com/yj-yu/pnu-rpg/actions/runs/47621290000) 진행 중. 전남대 [main cbd14b1e](https://github.com/yj-yu/chonnam-rpg/commit/cbd14b1e9d24976870f3126293a52b36088b6550) [Pages 47621248133](https://github.com/yj-yu/chonnam-rpg/actions/runs/47621248133) 성공, [QA 47621248168](https://github.com/yj-yu/chonnam-rpg/actions/runs/47621248168) 진행 중. 독립 QA와 배포 성공을 동일시하지 않는다.
- games.json 34개 전부 main의 campus-avatar.js blob 재조회 완료. 공용 30개 중 4개(MMU, 경북대, 부산대, 전남대) 최신 8edd23a5. 26개 이전 1d8a391e: kangwon, gknu, gnu, kongju, kunsan, kumoh, dgist, mokpo, pknu, seoultech, UOS, sunchon, unist, inu, jbnu, jejunu, gist, changwon, chungnam, cbnu, hknu, knue, ut, knsu, kmou, hanbat. KAIST 별도 33102d96. 관악/UW/POSTECH 루트 경로 없음(별도 구현 부재를 뜻하지 않음). WORLD 별도 어댑터 및 시대별 의상 검증 여전히 필요.
- 다음: 부산대/전남대 학교별 실제 QA 확인 및 실패 진단. 통과하면 미적용 26개 중 소규모 배치 확대. 로컬 GitHub DNS 제한으로 실제 화면 직접 열람, 두 클라이언트 실접속, 점프/주행 결합, 실기기 FPS 미검증. 전체 완료 아님.


## 2026-12-06 RIG-004 — 부산대·전남대 검증 및 강원대·경국대 이식
- 부산대 [QA 47621290000](https://github.com/yj-yu/pnu-rpg/actions/runs/47621290000), 전남대 [QA 47621248168](https://github.com/yj-yu/chonnam-rpg/actions/runs/47621248168) 각각 bundled server regression, actual avatar/wardrobe, keyboard/touch boarding 모든 단계 success 확인. 최신 main 부산대 85707e53 Pages 47623920105, 전남대 4b8e0df3 Pages 47623850674 성공; 현재 두 학교의 관련 105개 파일 SHA 동일. KAIST 06a9fd05 Pages 47623885774, MMU 1ac46180 Pages 47623911156 성공.
- 강원대 기준 345bdb2e, 경국대 기준 46517eec, 열린 PR 각각 0. 부산대와 두 대상의 105개 관련 경로 SHA 비교: 100개 동일(89개 avatar-assets 파일 포함), 나머지 5개는 기존 패치 미적용 파일. 검증된 부산대 동일 5개 파일 및 독립 QA workflow 1개를 Git tree에 넣고 6개 blob SHA 일치 확인 후 정상 fast-forward main 반영. 강원대 [40140b30](https://github.com/yj-yu/kangwon-rpg/commit/40140b30e60227f0642c0347dbe4b4a9ee59b1b2) [QA 47626227759](https://github.com/yj-yu/kangwon-rpg/actions/runs/47626227759) 및 [Pages 47626227751](https://github.com/yj-yu/kangwon-rpg/actions/runs/47626227751) 진행 중. 경국대 [31cb3717](https://github.com/yj-yu/gknu-rpg/commit/31cb3717671fbc2697ac3a1b6afb1185f32f8896) [QA 47626235604](https://github.com/yj-yu/gknu-rpg/actions/runs/47626235604) 및 [Pages 47626235574](https://github.com/yj-yu/gknu-rpg/actions/runs/47626235574) 대기 중. 학교별 지도/콘텐츠/차량/저장 및 기존 workflow 보존. 새 대상의 실브라우저 성공은 아직 미확인.
- 이전 전체 인벤토리 기준 최신 패치 6/30, 잔여 추정 24개. 이번 회차에는 전체 재조회 도구 호출 한도 때문에 미완료, 현재 확인한 대상과 이전 목록을 구분. 실제 캡처 직접 열람, 두 클라이언트, 실기기 FPS 및 점프/주행 결합 검사 미실행. 다음: 두 대상 QA/Pages 결과 확인 후 소규모 확산, 실패하면 원인 해결 우선. WORLD 미변경.

## 2026-12-06 RIG-004 — 강원대·경국대 검증 및 경상국립대·공주대 이식
- 강원대 [QA 47626227759](https://github.com/yj-yu/kangwon-rpg/actions/runs/47626227759), 경국대 [QA 47626235604](https://github.com/yj-yu/gknu-rpg/actions/runs/47626235604): 실제 Chromium avatar/wardrobe, PC E/모바일 터치 승하차 및 bundled server regression 단계 모두 success. 강원대 [Pages 47626227751](https://github.com/yj-yu/kangwon-rpg/actions/runs/47626227751), 경국대 [Pages 47626235574](https://github.com/yj-yu/gknu-rpg/actions/runs/47626235574) success. KAIST 최신 Pages 47627453793, MMU 47623911156 성공 기록 확인.
- 경상국립대 기준 b7ec0ee5, 공주대 기준 245d4cf5, 열린 PR 각각 0. 실제 통과한 경국대 31cb3717의 기존/새 Git tree와 에셋 및 엔진/서버/테스트 의존 경로 대조 후 동일 6개 파일(avatar, server index/room test, avatar-browser/starter-entry, 독립 QA workflow)만 정상 fast-forward 이식. 경상국립대 [main 4cecfb03](https://github.com/yj-yu/gnu-rpg/commit/4cecfb035b6fbd77e3eb4bc1768c73af56a80f73) [Pages 47631697588](https://github.com/yj-yu/gnu-rpg/actions/runs/47631697588) 성공, [QA 47631697653](https://github.com/yj-yu/gnu-rpg/actions/runs/47631697653) 진행 중. 공주대 [main 632e8a38](https://github.com/yj-yu/kongju-rpg/commit/632e8a386de3ef5590fdcb17bf804362a949cb47) [Pages 47631744351](https://github.com/yj-yu/kongju-rpg/actions/runs/47631744351) 대기, [QA 47631744489](https://github.com/yj-yu/kongju-rpg/actions/runs/47631744489) 진행 중. 공주대 116개 의존 경로 대조, 변경 blob 동일 SHA 검증. 두 대상의 학교 데이터 및 나머지 파일 유지. 이번 로컬 브라우저/모의 테스트 신규 실행 없음.
- 공용 대학 30곳 전체 main campus-avatar.js 재조회: 8곳 최신 안정화 blob 8edd23a5(mmu, kyungpook, pnu, chonnam, kangwon, gknu, gnu, kongju). 미적용 22곳 1d8a391e(kunsan, kumoh, dgist, mokpo, pknu, seoultech, UOS, sunchon, unist, inu, jbnu, jejunu, gist, changwon, chungnam, cbnu, hknu, knue, ut, knsu, kmou, hanbat). 템플릿은 별도 최신 993f48f4 첫 방문 옷장/입력 수정(avatar 95115b7c, player 및 테스트 변경), rig/vehicle regression success이나 새 실제 avatar/wardrobe QA는 아직 확인되지 않아 이번 이식에 섞지 않음. 다음: 두 학교 QA 결과 확인, 템플릿 신규 후보 호환 검증 및 나머지 대학 확산. 별도 엔진/WORLD, 캡처 직접 열람, 두 클라이언트/실기기 FPS, 점프·주행 결합 미검증.


## 2026-12-06 RIG-004 — 경상국립대·공주대 검증 및 금오공대·부경대 이식
- 경상국립대 [QA 47631697653](https://github.com/yj-yu/gnu-rpg/actions/runs/47631697653) 및 공주대 [QA 47633517668](https://github.com/yj-yu/kongju-rpg/actions/runs/47633517668) 모두 서버 회귀, 실제 PC/mobile 아바타/옷장, E/터치 승하차 단계 success. 공주대 최초 QA 47631744489는 시작 차량 309.519m 거리로 실패; 다른 작업의 [0b754a31](https://github.com/yj-yu/kongju-rpg/commit/0b754a31b5bd6a6984d252a4d063034f9523c97b) 주차 위치 수정 후 통과, 최신 69f7d5c7 Pages 47633564618 success. QA 거리 기준 그대로. KAIST 25badbc4 [Pages 47632312413](https://github.com/yj-yu/kaist-rpg/actions/runs/47632312413) 실제 avatar smoke 및 deploy success; MMU 마지막 확인 Pages 47623911156 success.
- 금오공대 기준 ea9e7017, 부경대 f99c43ae, 각각 열린 PR 0. 경국대의 실제 검증된 31cb3717 Git tree와 이전 46517eec를 대조: 대상별 124개 관련 의존 경로 및 변경 전 파일 일치 확인, 6개 파일(avatar, server index/room test, avatar-browser/starter-entry, 독립 QA workflow)만 동일 blob SHA로 검증해 정상 fast-forward main 반영. 금오공대 [324efae7](https://github.com/yj-yu/kumoh-rpg/commit/324efae7c5004160b2408a4d1f66369f5fa7b511) [QA 47637086958](https://github.com/yj-yu/kumoh-rpg/actions/runs/47637086958) 진행 중, [Pages 47637086851](https://github.com/yj-yu/kumoh-rpg/actions/runs/47637086851) 대기. 부경대 [3020f4c3](https://github.com/yj-yu/pknu-rpg/commit/3020f4c3a82d0ed59dfb7936b579cf97b8273fa1) [QA 47637097011](https://github.com/yj-yu/pknu-rpg/actions/runs/47637097011), [Pages 47637097010](https://github.com/yj-yu/pknu-rpg/actions/runs/47637097010) 진행 중. 학교 데이터, 기존 저장/입력/차량 물리 유지. 새 브라우저 성공은 미확인.
- 지난 전체 인벤토리 기준 신규 안정화 10/30 추정, 잔여 20곳. 전체 재조회 시 도구 호출 한도 초과로 미완료. 군산대 기존 explicit parked 좌표는 시작점과 194.8m, DGIST/목포대도 150m 초과; 공주대와 같은 거리 회귀 위험 때문에 이번 이식 대상에서 제외(실제 차량 위치는 엔진 선택 결과에 따름). 다음: 금오공대/부경대 QA/Pages 확인 후 시작 차량 위치를 학교 지도에 맞게 검증하며 확대. 별도 엔진/WORLD, 최신 템플릿의 신규 옷장 후보, 실제 캡처 직접 열람, 두 클라이언트/실기기 FPS 및 점프·주행 결합은 미완료.


## 2026-12-06 RIG-004 — 금오공대·부경대 검증 및 서울과기대·시립대 이식
- 금오공대 [QA 47637086958](https://github.com/yj-yu/kumoh-rpg/actions/runs/47637086958) 서버/아바타·옷장/PC·터치 승하차 모두 success, [Pages 47637086851](https://github.com/yj-yu/kumoh-rpg/actions/runs/47637086851) success. 부경대 최초 QA 47637097011 서버 검사 실패로 avatar 검사 skipped; 별도 작업의 [63d5c430](https://github.com/yj-yu/pknu-rpg/commit/63d5c43019f3ececb407ec90f188a0bc65a67a94)에서 차량 claim 응답 이전에 도착하는 상태 패킷과 테스트 경합 수정(실제 서버 및 게임 규칙 변경 없음). 이후 [QA 47639194346](https://github.com/yj-yu/pknu-rpg/actions/runs/47639194346) 서버/아바타·옷장/승하차 모두 success, [Pages 47639194345](https://github.com/yj-yu/pknu-rpg/actions/runs/47639194345) success. KAIST 최신 Pages 47638127197, MMU 47623911156 success 확인.
- 서울과기대 기준 ec984f19, 시립대 d9631425, 열린 PR 각각 0, 이전 Pages 각각 success. 부경대 63d5c430의 123개 의존 파일 SHA 및 경국대 이식 전 46517eec 대조(대상별 117개 동일, 변경 6개만 이전판 일치). 지도상 명시 주차 위치는 시작점과 각각 약 53m/41m(실제 차량 위치 미검증). 기존 avatar/서버/검사 5개 및 독립 QA workflow 1개를 정확히 복사, 새 tree의 6개 blob SHA 모두 일치, 일반 JS 3개 구문 검사 성공. 부경대에서 검증된 claim 검사 수정 6a4e6c39도 포함. 학교 데이터·저장·입력·차량 물리 보존, 정상 fast-forward.
- 서울과기대 [main 1323b588](https://github.com/yj-yu/seoultech-rpg/commit/1323b58830a98621d382d30ce3ffa6b6fc576734) [QA 47642032878](https://github.com/yj-yu/seoultech-rpg/actions/runs/47642032878) 및 [Pages 47642032827](https://github.com/yj-yu/seoultech-rpg/actions/runs/47642032827) 진행 중. 시립대 [main 381906cf](https://github.com/yj-yu/UOS-rpg/commit/381906cfe04af801166defb3428553d1a071fcad) [QA 47642041662](https://github.com/yj-yu/UOS-rpg/actions/runs/47642041662) 및 [Pages 47642041649](https://github.com/yj-yu/UOS-rpg/actions/runs/47642041649) 대기 중. 실제 새 학교 브라우저 성공 미확인.
- 지난 전체 인벤토리 및 신규 커밋 기준 12/30 추정, 잔여 18곳. 이번 회차 전체 목록 재조회 미완료. 템플릿 최신 Pages skipped, 최신 옷장 후보 별도 QA 미확인. 다음: 두 학교 QA 확인 후 소규모 확산, 이전 적용 학교의 claim 검사 경합 수정 필요 여부와 학교별 주차 접근성 확인. 실제 화면 직접 열람, 두 클라이언트 실접속, 점프/주행 결합 및 실기기 FPS, WORLD 호환 미완료.

## 2026-12-06 RIG-004 — 서울과기대 검증, 시립대 캡처 시간 초과 재검증
- 서울과기대 main 9ffaa3a1 [QA 47644835262](https://github.com/yj-yu/seoultech-rpg/actions/runs/47644835262), [Pages 47644835275](https://github.com/yj-yu/seoultech-rpg/actions/runs/47644835275) 모두 success. 다른 작업의 정문 초기 역할 도착 대기 수정 후 실제 avatar/wardrobe 및 PC/mobile 승하차, 서버 회귀 전부 통과.
- 시립대 main 381906cf [QA 47642041662](https://github.com/yj-yu/UOS-rpg/actions/runs/47642041662) 실패: server 38/38 및 실제 PC/mobile E/터치 승하차 성공, avatar-browser.js:205:296 screenshot 30000ms timeout(폰트 로딩 완료, 캡처 실패). [Pages 47642041649](https://github.com/yj-yu/UOS-rpg/actions/runs/47642041649) 성공. 일시적 캡처 지연 여부 확인을 위해 동일 SHA의 실패 job만 한 번 재실행 요청 성공. 검사/시간 제한/게임 코드 변경 없음. 반복 실패 시 렌더 성능 및 캡처 원인 진단 우선. 새 결과 미확인.
- KAIST main 4645df34 [Pages 47643818888](https://github.com/yj-yu/kaist-rpg/actions/runs/47643818888), MMU main 14b1181b [Pages 47644454166](https://github.com/yj-yu/mmu-rpg/actions/runs/47644454166) success. 순천대 및 UNIST main과 열린 PR(0) 확인, 시립대 검증 전 이식 보류. 이전 인벤토리 기준 12/30 이식, 11/30 브라우저 검증 추정. 전체 blob 재조회는 도구 호출 한도로 미완료. 실제 화면 직접 열람/실기기 FPS/두 클라이언트/주행·점프 결합 및 WORLD 호환 미검증. 다음: 시립대 동일 검사 결과 확인 후 안전한 소규모 이식 또는 캡처 실패 원인 해결.
