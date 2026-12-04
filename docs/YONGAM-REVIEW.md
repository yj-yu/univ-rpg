# 청주 용암동 연결 검토

2026-12-04 / 독립 세계 ID: `yongam-rpg` / 분류: `city`

이 문서는 청주 용암동의 실제 자료와 구현을 `partial`로 검토한 기록이다. 검토 소스는 [`7d263a483567db835ee7a28bc2ae0bcc76bbed30`](https://github.com/yj-yu/yongam-rpg/commit/7d263a483567db835ee7a28bc2ae0bcc76bbed30)이며, `worlds.json`에는 도시 미리 보기(`preview`) 한 항목을 등록했다. **CPU 원근 화면의 로컬 플레이 확인과 공개 배포 확인은 별개다.** 이 SHA의 [Pages 실행 47298573807](https://github.com/yj-yu/yongam-rpg/actions/runs/47298573807) 성공과 공개 주소의 실제 CPU 보행을 확인했다. 아래에는 확인한 동작과 남은 표현 개선을 나눠 기록한다.

## 장소와 구현 범위

대상은 용암초등학교, 원봉중학교, 청석고등학교, 용암주공1단지와 103동, 덕일마이빌, 청주시립도서관, 큰사랑약국, 망골조각공원과 농구장 주변이다. 개인의 출생, 거주나 학교 이력은 공개 자료에 연결하지 않는다.

주요 장소 외곽을 감싸는 약 0.72km 기준 반경을 약 두 배로 넓힌 생활권 사례를 사용한다. 표시 범위는 서 127.49139, 남 36.60050, 동 127.52386, 북 36.62658이며 대표점은 위도 36.613539, 경도 127.507625다. 행정 경계나 모든 주민의 실제 생활 반경이라는 의미가 아니다.

구현은 별도 저장소 `yj-yu/yongam-rpg`를 대상으로 한다. 사용자가 지정한 기본 경험은 실제 원자료의 길과 건물 외곽, 학교, 공원과 물길을 거리 높이에서 걷는 3차원 원근 장면이다. Three.js 장면을 기본으로 연결했으며, WebGL을 사용할 수 없는 환경에서도 같은 공간을 CPU 원근 렌더러로 표시한다. 앱은 `setMode('walk')`로 시작하고 모바일 이동 및 점프 버튼을 제공한다. 이전 `scene-map.js`는 앱에서 호출하지 않으며, 두 원근 렌더러가 모두 실패한 경우의 최종 복구 화면은 `app.js`의 정적 SVG 지도다. 이전 Canvas 지도 화면의 점검을 새 기본 장면의 동작 확인으로 간주하지 않는다. 특정 렌더링 방식은 허브의 등록 필수 조건이 아니다. 외부 캠퍼스의 코드 전체를 무단 복제하지 않고 새 코드와 명시적으로 허가된 의존성을 사용한다.

## 지리 자료 검토

| 항목 | 확인한 범위 |
| --- | --- |
| 원자료 | 2026-12-04 취득한 OSM 공식 bbox API와 두 relation 보완 응답. 압축 원본, 취득 기록과 변환 도구를 저장소에 보관한다. |
| 파생 데이터 | GeoJSON 지물 3,280개. 건물 원천 객체 847개와 도로 지물 1,596개가 포함된다. 원자료 전체 수량은 화면 안의 실제 표시 수량이나 독립 건물 동수와 같다고 단정하지 않는다. |
| 장소 대표점 | 공식 학교 안내의 핀 3개와 실제 OSM 지물을 교차 대조한 위치 6개. 대표점은 측량한 정문이나 출입구 좌표가 아니다. |
| 103동 | 공개 지도 동 번호와 OSM `way/452961491` 외곽선을 대조한 별도 주석. 원문에 없는 동 번호를 OSM 태그에 덮어쓰지 않는다. |
| 주공 부지 | OSM의 1단지 이름이 붙은 큰 경계는 1단지와 2단지를 합쳤을 가능성을 기록한다. 이를 확정된 1단지 경계로 승격하지 않는다. |
| 원봉중학교 | 공식 핀과 일치하는 `way/453250803`을 연결한다. 서쪽의 같은 이름 지물은 검토 경고를 보존한다. |
| 망골 농구장 | OSM `node/9130230462`의 실제 점 지물. 코트 규격, 골대 위치나 정확한 외곽선을 확인한 것으로 표시하지 않는다. |
| 큰사랑약국 | 공식 주소 월평로 182를 기록하지만 `coordinates: null`을 유지한다. 정확한 좌표를 확정하기 전에는 마커와 보행 도착점을 만들지 않는다. |
| 외관 및 높이 | 공식 학교 사진 두 곳의 관찰 메모와 도서관 지상 3층 근거를 구분한다. 원자료 건물 847개 중 844개는 높이 또는 층수 태그가 없다. 단지 최고층을 개별 건물의 확인된 층수로 적용하지 않는다. |
| 표고 | DEM을 확보하지 않았고 지면을 평면으로 표현한다. 전 구간의 경사, 단차와 실제 거리 모습을 재현했다고 선언하지 않는다. |

자료 근거는 검토한 SHA의 [지도 감사](https://github.com/yj-yu/yongam-rpg/blob/7d263a483567db835ee7a28bc2ae0bcc76bbed30/docs/DATA.md), [장소 출처](https://github.com/yj-yu/yongam-rpg/blob/7d263a483567db835ee7a28bc2ae0bcc76bbed30/docs/PLACE-SOURCES.md), [장소 자료](https://github.com/yj-yu/yongam-rpg/blob/7d263a483567db835ee7a28bc2ae0bcc76bbed30/data/places.json), [변환 보고](https://github.com/yj-yu/yongam-rpg/blob/7d263a483567db835ee7a28bc2ae0bcc76bbed30/data/conversion-report.json)와 [검증 기록](https://github.com/yj-yu/yongam-rpg/blob/7d263a483567db835ee7a28bc2ae0bcc76bbed30/data/validation.json)이다. [전체 지도 목록](https://github.com/yj-yu/yongam-rpg/blob/7d263a483567db835ee7a28bc2ae0bcc76bbed30/docs/RECONSTRUCTION-AUDIT.md)은 원자료 3,280개, 건물 객체 847개와 외곽 854개를 현재 표시 건물 679개, 도로 구간 1,285개, 공원 면 46개와 구분한다. 개별 외관의 사진 대조 완료 건물은 0개이며 교차로 및 분기별 완전 목록은 남은 범위다.

지도 변환 검사 기록은 원래 태그의 변경, 새 좌표 합성, 원문과 다른 way 형상, 열린 Polygon 링과 누락 node 참조가 각각 0개임을 나타낸다. 이는 출처와 형상 검증이며, 모든 시설의 현 상태나 실제 출입 가능 여부를 조사했다는 뜻은 아니다.

이번 제작 요청은 실제 지도와 이용 가능한 거리뷰를 활용한 구현 범위를 지정했다. 사진 20장의 수량과 재배포 권한이 충족됐다고 기록하지 않는다. 자료가 확인된 공간 범위와 아직 조사하지 않은 외관 및 표고를 함께 공개하며, 이 사례로 일반 제작실의 자료 검토 기준을 자동 변경하지 않는다.

## 이용 조건과 기여

| 범위 | 조건 |
| --- | --- |
| 새 코드와 문서 | 용암 저장소 `LICENSE`의 MIT |
| OSM 원본과 파생 지리 데이터 | ODbL 1.0 및 © OpenStreetMap contributors 표시 |
| Three.js | 기본 원근 장면에 사용하는 공식 r160 파일의 MIT 고지를 보존한다. |
| 외부 학교 사진과 거리뷰 | 관찰 근거와 원문 링크로 기록한다. 해당 이미지를 재배포할 권한이 있는 텍스처로 간주하지 않는다. |

제안 양식, 자연어 수정 예시와 별도 지역 제작 프롬프트를 제공한다. 채택한 제안은 PR과 반영 커밋으로 연결한다. 기여량 순위나 자동 보상을 만들지 않고, 개인 크레딧은 실제 반영과 이름 공개 동의를 확인한 뒤 기록한다. 프롬프트 복사는 코드 수정이나 공개 배포가 아니다.

## 동작 검토 기록의 범위

검토한 SHA의 [실제 실행 기록](https://github.com/yj-yu/yongam-rpg/blob/7d263a483567db835ee7a28bc2ae0bcc76bbed30/HANDOFF.md)과 [엔진 문서](https://github.com/yj-yu/yongam-rpg/blob/7d263a483567db835ee7a28bc2ae0bcc76bbed30/docs/ENGINE.md)를 대조했다. 로컬 CPU 경로의 상세 확인과 공개 배포 후 다시 실행한 동작을 아래에서 구분한다.

| 검증 종류 | 확인한 범위 |
| --- | --- |
| CPU 원근 장면 | 기본 3인칭 거리 장면, 캐릭터, 외벽, 앞뒤 가림, 드래그 및 Q/E 회전, 키보드에 따른 장면과 좌표 변화 |
| 장소 이동 | 103동 검색과 선택, 가까운 공개 길에서 보행, 같은 장면의 높은 개관 시점으로 전환 |
| 저장 재개 | 가상 플레이 QA 좌표 36.61428 N / 127.50871 E를 새로고침 후 복원 |
| 언어와 좁은 화면 | 한국어와 영어, 390px 한국어 및 320px 영어에서 가로 넘침 없음 |
| 모바일 조작 | 이동 버튼을 누르는 동안 이동하고 해제 후 멈춤, 점프 직후 캐릭터가 지면 위로 떠오름 |
| 표현 수정 | 불투명 면 사이의 밝은 틈 수정 후 확인. 근거리 창 모듈은 현장 조사 결과가 아닌 양식화된 표현 |
| 지리 및 보행 API | 9개 장소의 안전한 도착, 건물과 수면 충돌, 실제 다리 통행, 카메라의 벽 차단 및 저장 복구 |
| 전체 건물 외관 | 원자료 목록을 보존했지만 개별 건물의 실제 사진 대조 완료는 0개 |
| WebGL 기기 | 그래픽 가속 장치에서의 그림자와 프레임 속도는 미확인 |
| 공개 실행 | Pages 성공 후 공개 주소에서 기본 원근 장면, 103동 검색 및 이동, Q 회전과 W 보행을 CPU 렌더러로 확인 |

과거 Canvas 지도 보행 기록은 최종 원근 장면의 근거로 사용하지 않는다. `npm run check`, `npm test`, `npm run inventory`, `npm run build` 통과 기록도 실제 브라우저 관찰과 구분한다.

## 실제 실행 캡처

두 이미지는 원근 장면 완성 당시의 로컬 실행을 캡처한 파일이며 현재 검토 SHA에도 같은 파일을 보존한다. 마지막 수정은 보행 중 두꺼운 장소 표식을 숨기는 변경이다. 생성 이미지, 항공 사진이나 공개 사이트의 실행 증명으로 대신하지 않는다. 화면에는 © OpenStreetMap contributors 표시가 있다.

| 캡처 | 원출처 | 허브 파일 |
| --- | --- | --- |
| 거리 보행 | [검토한 소스 이미지](https://github.com/yj-yu/yongam-rpg/blob/7d263a483567db835ee7a28bc2ae0bcc76bbed30/docs/images/yongam-walk.jpg) | `screenshots/yongam-walk.jpg` |
| 동네 개관 | [검토한 소스 이미지](https://github.com/yj-yu/yongam-rpg/blob/7d263a483567db835ee7a28bc2ae0bcc76bbed30/docs/images/yongam-overview.jpg) | `screenshots/yongam-overview.jpg` |

## 연결 및 배포 기록

| 필드 | 확인한 값 또는 남은 상태 |
| --- | --- |
| 검토한 소스 전체 SHA | `7d263a483567db835ee7a28bc2ae0bcc76bbed30` |
| 검토 결정 | `partial`: 지도 외곽과 실제 CPU 보행 확인. 전체 외관, 표고와 WebGL 기기 검증은 미완료 |
| 검토 UTC 시각 | `2026-12-04T08:38:11Z` |
| 카탈로그 단계 | `preview` |
| Pages 실행 | [47298573807](https://github.com/yj-yu/yongam-rpg/actions/runs/47298573807), 검토 SHA와 일치, 성공 확인 |
| 배포 상태 및 기록 시각 | `success`, 공개 동작 확인 결과 기록 `2026-12-04T08:38:11Z` |
| 실제로 연 공개 실행 주소 | [https://yj-yu.github.io/yongam-rpg/](https://yj-yu.github.io/yongam-rpg/) |
| 공개 주소의 실제 보행 | 기본 원근 장면, 103동 검색 및 이동, 공원에서 Q 회전과 W 이동, 수정 후 캐릭터를 가리지 않는 장소 표식 확인. CPU 경로의 관찰이며 WebGL 기기 검증은 아님 |
| 허브 `worlds.json` | 같은 소스 SHA와 성공한 Pages 실행으로 등록. 허브 자체 배포는 해당 허브 커밋의 워크플로 결과로 확인 |

확인된 배포 실행을 기록할 때 `source.revision`과 `deployment.revision`은 같은 SHA여야 한다. 이 기록은 위 커밋과 실행에 해당한다. 초기 공개 확인에서 발견한 공원의 두꺼운 장소 표식은 보행 중 숨기도록 수정했고, 최종 배포에서 아바타가 가려지지 않는 것을 확인했다. 동네 보기의 표식과 보행 중 장소 이름은 유지한다. `preview`는 추천 대상으로 승격하지 않는다.

멀티플레이, 장면 편집기, 공통 여권과 저장 파일 내보내기는 모두 `false`다. 기기 내 저장은 `etaverse.yongam-rpg.v1`, 버전 1이며 기존 캠퍼스 34개의 저장 및 여권 계약은 유지한다. 허브의 성공한 배포를 용암의 배포 근거로 사용하지 않는다.

---

## English review scope

Yongam-dong is registered as the first independent city preview in the catalog, with stable ID `yongam-rpg` and a `partial` review of source `7d263a483567db835ee7a28bc2ae0bcc76bbed30` at `2026-12-04T08:38:11Z`. [The pinned handoff](https://github.com/yj-yu/yongam-rpg/blob/7d263a483567db835ee7a28bc2ae0bcc76bbed30/HANDOFF.md) records the actual local browser observations. The default street-level perspective scene opens in walking mode, using WebGL where available and the same scene through the CPU fallback otherwise.

Observed CPU checks cover the character and building occlusion, keyboard walking and view rotation, Building 103 search and a safe nearby walking start, overview switching, saved-position resume, Korean/English UI, and 390px Korean and 320px English layouts without horizontal overflow. Touch walking stopped on release, and the jump visibly lifted the character. WebGL device shadows and frame rates were not observed. The two pinned screenshots are local runtime captures, not proof of public deployment.

Nine place records have mapped coordinates; Keunsarang Pharmacy retains a confirmed address with a null coordinate and no invented marker. The inventory distinguishes 3,280 source features, 847 source building objects and 854 outer polygons from 679 loaded building instances, 1,285 road segments and 46 park polygons. Individual building-to-photo comparisons remain uncompleted. Two school photographs provide partial site evidence with unknown orientation. Ground is flat, unsupported heights and facade details remain approximate, and complete junction and branch inventories are pending.

Original code and documentation are MIT licensed. OSM data retains ODbL and contributor attribution; Three.js keeps its original MIT notice. External photographs remain reference evidence. No personal residential or school history is attached to public places.

[Pages run 47298573807](https://github.com/yj-yu/yongam-rpg/actions/runs/47298573807) succeeded for the reviewed source. On `https://yj-yu.github.io/yongam-rpg/`, the reviewer observed the default perspective scene, Building 103 search and arrival, Q rotation and W movement through the CPU renderer. This does not verify a WebGL device. The result was recorded at `2026-12-04T08:38:11Z`. The thick park marker seen in the earlier public release is now hidden during walking, and the final public scene was checked with the full avatar visible. Overview markers and walking labels remain available. Preserve the independent save namespace and declare unsupported multiplayer, editing, shared passport and file export as false.
