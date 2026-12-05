# 자연 여행 세계 후보 검토 / Nature travel world screening

2026-12-05 (KST). 조사 기록이며 공개 게임 등록 또는 제작 승인이 아니다. / Research only; not a game listing or release.

## 중복 및 병행 작업
허브 `d260e852591dda59ad277a0671a245616f88f283`: games.json 34개 캠퍼스, worlds.json 용암동 1개, platform.js의 ARMY/WILD 창작 세계 2개. 연결된 yj-yu RPG 저장소 41개 검색 결과에 아래 두 공원의 전용 저장소는 없었다(검색 범위 밖 저장소나 브랜치의 부재를 보장하지 않음). 기존 WORLD/용암, ARMY, WILD 및 대학 개발은 별도 진행 중이므로 변경하지 않는다.

## 후보 비교
| 후보 | 확인한 장소 특성 | 작은 놀이와 범위 제안 (미구현) | 판단 및 부담 |
|---|---|---|---|
| 하늘공원 상단 탐방로 일부 | 서울시 2026-01-15 자료: 해발 약 100m 평탄지, 억새 약 9.4만 m², 겨울 억새 존치 방침 | 낮 시간의 억새 관찰, 전망 지점 방문, 가상 자연 일지. 계단과 차량 도로는 첫 범위에서 제외 | 상대적으로 건물보다 식생 중심의 작은 구역에 집중 가능하다는 설계 판단. 억새 밀도와 원거리 경관 성능, 정확한 길/경사와 계절 자료 미확인. 우선 추가 조사, 착수 보류 |
| 올림픽공원 몽촌토성 산책로 일부 | 운영기관의 토성 순환로 2,210m; 보행 우선 및 탑승식 기구 제한 | 일부 공개 산책로에서 역사 해설, 관찰 지점 기록. 유물 채집이나 지형 훼손 없음 | 토성, 경사, 유적 경계와 조각 저작권 확인 부담이 큼. 두 번째 조사 후보, 착수 보류 |

- 하늘공원 공식 근거: [서울시 생태 관리](https://news.seoul.go.kr/env/archives/567014), [서울 공식 관광 안내](https://korean.visitseoul.net/attractions/%ED%95%98%EB%8A%98%EA%B3%B5%EC%9B%90/KOP003830). 야간 보호 통제와 보호구역을 존중한다.
- 올림픽공원 공식 근거: [산책 코스](https://www.ksponco.or.kr/olympicpark/menu.es?mid=a20202000000), [이용 규칙](https://www.ksponco.or.kr/olympicpark/menu.es?mid=a20101000000).
- 사진 메타데이터 확인(원본 다운로드/시각 및 개인정보 검토 미실시): [Haneul Park.jpg](https://commons.wikimedia.org/wiki/File:Haneul_Park.jpg), Maximefalco, 2023-09-09, CC BY-SA 4.0; [Haneul-Park.jpg](https://commons.wikimedia.org/wiki/File:Haneul-Park.jpg), Vanessaliam, 2013-11-13, CC BY-SA 3.0; [Mongchong1.jpg](https://commons.wikimedia.org/wiki/File:Mongchong1.jpg), Straitgate, 2011-11-27, CC BY-SA 3.0. 사진별 저작자와 라이선스, 변경 표시 및 동일조건을 보존한다. 오래된 사진을 현재 모습으로 표시하지 않는다. 공식 사이트의 사진 자체는 재사용 허가 미확인.
- 지도 후보: [OSM ODbL](https://www.openstreetmap.org/copyright), 출처 표시와 데이터 공유조건 준수. 고도 후보: [Copernicus DEM GLO-30](https://documentation.dataspace.copernicus.eu/Data/Others/CCM.html), 30m 해상도, 등록 접근 및 개별 배포조건 검토 필요. 어느 후보도 실제 지물 또는 DEM 타일을 내려받거나 표고를 측정하지 못했다. 계단과 좁은 길의 고도는 30m DEM만으로 입증하지 않는다.
- 원작 에셋 후보: [Kenney Nature Kit](https://kenney.nl/assets/nature-kit), 원작자 페이지에서 CC0 및 330개 파일 표기 확인. 압축 원본과 개별 모델, 축척, 라이선스 파일 미확인. 범용 초목/바위 후보이지 실제 억새나 랜드마크 대체 증거가 아니다.

## 재사용 및 착수 조건
WORLD 최신 검토 SHA `04661b9bbe843c27498d465f0d38148469a6af9f`는 도시 소품 보행 공간 후보이며 새 브라우저 검증은 미확인이다. HANDOFF에 기록된 `52d08e2b0ff61098bf0bdf4f798d74fed91339fb` [스테이징 성공](https://github.com/yj-yu/world-rpg-template/actions/runs/47346669407)을 재검토 출발점으로 삼는다. 기존 이동/카메라, 모바일 조이스틱, 충돌, 지도, 자연, UI, 저장을 재사용한다. university template `d7cfcedfc03a874467e16bddceafc1340bf709b1` 및 양쪽 COPY-FIRST도 확인했다. 엔진의 일반 재배포 라이선스 미확인 상태를 유지한다. 이 조사에서 코드/에셋을 복제하지 않았다.

착수 전 실제 지도 경계와 경로, 고도 파일과 이용 조건, 권한 있는 서로 다른 방향 사진 20장 이상, 원본 에셋의 라이선스 및 정확한 기하, 적합한 검증 템플릿, 독립 ID와 저장소 권한을 확인한다. 이후 한 후보만 진행하고 실제 3D 부팅, 키보드 및 모바일 이동/정지, 경계 충돌, 최소 놀이 완료, 저장 복원, 실제 기기 성능 및 Pages를 별도 확인한다. 최초 범위는 실제 경로 근거 후 확정하고 식생 인스턴싱/거리별 상세도는 성능 측정으로 결정한다. 임의 좌표/표고/성능 점수나 가짜 캡처를 사용하지 않는다. 연결된 도구에는 독립 저장소 생성 기능이 없으며 이번에는 자료 조건도 부족하므로 스테이징 및 허브 등록 모두 하지 않는다.

English: Haneul Park is the next evidence-gathering candidate, with a small daytime ecology walk proposed; Mongchontoseong is deferred pending heritage boundaries and terrain evidence. Both are blocked from implementation by missing geodata, permission-cleared photo coverage, asset file validation and pinned donor/license review. No new repository, staging game, screenshot, or public catalog entry was created. Generic assets and official descriptions do not establish real-location fidelity. Reuse the tested WORLD movement, collision, touch, map, nature and save systems; measure the actual target devices and publish only after review.


## 2026-12-05 추가 자료 확인 / Additional evidence
- [서울시 야경명소 정보 OA-22579](https://data.seoul.go.kr/dataList/OA-22579/S/1/datasetView.do)의 하늘공원 행(22)은 공식 주소와 위치점 37.5690794796181, 126.886318397942를 제공한다. 행 수정일 2024-12-11. 이는 공원 안내 위치점이지 입구, 탐방로 경계, 표고 또는 플레이 시작점으로 검증된 좌표가 아니다.
- [서울시 생활권계획 시설(공원) 공간정보 OA-15529](https://data.seoul.go.kr/dataList/OA-15529/S/1/datasetView.do)는 2018년 기준 공원 공간정보 ZIP(UPIS_SHP_ZON216.zip, 2023-11-13 수정 표기), EPSG:5174, windows-949 및 공공누리 1유형 표기를 제공한다. [같은 데이터의 API 화면](https://data.seoul.go.kr/dataList/OA-15529/A/1/datasetView.do)의 이용 범위 표기는 다르므로 원본을 받을 때 조건을 다시 대조하고 출처를 표기한다. 하늘공원 개별 지물이 포함되는지와 현재 탐방로 일치는 미확인이다. [서울시 주요 공원현황 OA-394](https://data.seoul.go.kr/dataList/OA-394/S/1/datasetView.do?tab=A)의 2026 하반기 XLSX(2026-09-23 수정 표기)도 위치/시설 교차 확인 후보이다.
- [한국관광공사 안내](https://english.visitkorea.or.kr/svc/whereToGo/locIntrdn/rgnContentsView.do?vcontsId=14687)에서 억새, 혼합 초지, 암석원 및 전망 휴게 공간을 확인했다. 가상 자연 일지의 주제 후보이며 위치나 현재 시설 상태를 검증한 것은 아니다.
- WORLD `04661b9bbe843c27498d465f0d38148469a6af9f` [스테이징 실행 47391523255](https://github.com/yj-yu/world-rpg-template/actions/runs/47391523255) 성공 확인. 이는 용암동 스테이징 실행이며 신규 공원의 검증 또는 공개 배포가 아니다. 대학 템플릿 최신 SHA는 이전과 동일하며 Pages 실행은 skipped였다. 연결된 RPG 저장소 검색 41개에서 공원 전용 저장소는 발견되지 않았다.
- 네트워크 DNS 제한으로 ZIP, XLSX, DEM 및 사진 원본을 내려받지 못했다. 다음 단계는 공원 지물 추출, OSM 공개 보행로 대조, 고도 샘플링, 권리 확인 사진 목록과 원본 에셋 검증이다. 기존 20장 기준 및 독립 배포 조건은 유지한다. 착수 및 허브 등록은 계속 보류한다.

English: Seoul's official point and two downloadable municipal datasets are identified, not acquired or inspected. The point is not a surveyed entrance or playable route. WORLD staging succeeded for the current reviewed SHA, not for a new park. Do not infer terrain or path geometry from the point; download, transform and cross-check source geometry and rights before implementation.

## 2026-12-05 탐방로 및 자료 시점 대조 / Route and source-date checks
- [서울시 테마산책길 하늘공원 하늘길](https://gil.seoul.go.kr/trail/view.do?key=2405200009&sc_trailSeCd=SE003&sc_trailSn=22)은 공개 보행 코스 2.8km, 예상 50분, 초급으로 안내한다. 스마트서울맵 경로를 제공하지만 이번에 좌표열을 추출하지 못했다. 이는 전체 안내 코스의 수치이며 첫 게임 구역의 길이, 경사 또는 보행시간으로 사용하지 않는다.
- [서울시 2026-05-19 보도자료](https://www.seoul.go.kr/news/news_report.do?nttNo=458275)는 하늘공원 남측 Z형 계단 신설과 산책로 및 정원 개선을 알리고, [2026-06-01 현장 기사](https://mediahub.seoul.go.kr/archives/2018268)는 새 계단과 전망 공간을 소개한다. 2018년 공간정보 및 과거 사진만으로 현재 길을 확정하지 않는다. 기사 사진의 재사용 권한은 확인하지 않았으며 원본을 복사하지 않는다. 첫 범위는 자료가 일치하는 상단 공개 보행로 일부로 유지하고 신규 계단 구현은 보류한다.
- [국토지리정보원 수치지도 V2.0](https://www.data.go.kr/data/15059719/fileData.do)은 무료, 공공누리 1유형, NGI 형식 및 로그인 후 다운로드 절차를 안내한다. 실제 대상 도엽, 등고선의 시점과 정밀도는 확인하지 못했다. DEM을 확보한 것으로 간주하지 않는다.
- 기존 허브 목록(캠퍼스 34개, 용암동 1개, ARMY/WILD 2개), RPG 이름 검색 41개 및 기존 담당 범위 재확인. 자료 다운로드는 환경의 DNS 제한으로 여전히 불가하다. 후보 착수 및 공개 등록은 보류한다.

English: The official 2.8 km walking route is a reference, not the proposed game boundary. May and June 2026 municipal reports describe new stairs and landscaping, so older spatial data and photos need date-aware cross-checking. The national digital map is a further source candidate, not an acquired DEM. No geometry, images or new game repository were created.

## 2026-12-05 안내지도 시각 대조와 사진 확보 계획 / Visual map and photo screening

- [서울시 월드컵공원 영문 안내지도 PDF](https://tchinese.seoul.go.kr/wp-content/uploads/2025/10/worldcuppark_map_EN.pdf) 2쪽을 실제 화면으로 확인했다. 하늘공원 상단의 외곽 순환로, 내부 교차 탐방로, 안내센터(27), 소망의 돌(26), 하늘전망대(22), 자연식물원(24), 동서 계단(17, 25)이 표시된다. 안내도는 축척 및 현재 실측 좌표를 입증하지 않으며 2026년 남측 계단 신설 이전 자료일 수 있다. 안내도 이미지의 재사용 조건 미확인으로 복제하지 않는다. 상단의 공개 탐방로 교차점과 휴식 지점 사이 작은 구간을 첫 후보로 유지하고 실제 길 좌표와 경사를 확인한 뒤 확정한다.
- [서울관광재단 무장애 하늘공원 코스](https://english.visitseoul.net/accessible-seoul/HaneulparkCourse/ENNo5l6l6), 2024-11-29 게시, 2025-01-09 수정: 상단 출입구의 단차 없는 접근, 자갈 등 불균일한 노면, 안내소의 촉지도와 휴식 시설을 확인했다. 가상 산책에는 이동 속도 조절과 읽을 수 있는 방향 안내를 우선 고려한다. 전체 공원이 평탄하거나 무장애임을 주장하지 않는다.
- [Wikimedia Commons Haneul Park 분류](https://commons.wikimedia.org/wiki/Category:Haneul_Park)는 파일 78개를 열거한다. 이는 권리와 위치 검증이 끝난 사진 78장이 아니다. 2018년 U2em 촬영 [Haneul Park Seoul 13.jpg](https://commons.wikimedia.org/wiki/File:Haneul_Park_Seoul_13.jpg) (CC BY-SA 3.0, 4032 x 3024)는 960px 미리 보기까지 실제 시각 확인했다. 흙길, 초지, 풍력 설비와 원거리 시가지가 보인다. 기록된 사진 위치 37.566389, 126.886111은 촬영 위치 후보이지 길 중심선이 아니며 EXIF 표고 152m는 공식 안내의 약 100m와 차이가 나므로 지형 근거로 채택하지 않는다. 사진은 2018년 모습이며 게임 캡처가 아니다.
- 추가 사진 메타데이터: Ethan Doyle White, 2019-11-05, CC BY-SA 4.0인 [Grasses](https://commons.wikimedia.org/wiki/File:Grasses_in_Haneul_Park.jpg), [Grasslands](https://commons.wikimedia.org/wiki/File:Grasslands_at_Haneul_Park_in_Seoul.jpg), [전망대 내부](https://commons.wikimedia.org/wiki/File:Interior_of_the_Viewing_Platform_at_Haneul_Park.jpg). 원본과 각도, 개인정보, 예술작품 관련 별도 권리를 확인하기 전에는 채택하지 않는다. 자료 목록은 입구/교차로, 노면, 초지, 쉼터, 원거리 경관으로 나누어 실제 20장 이상의 중복 없는 권리 확인 사진을 선별할 때 사용한다. 전망대 조형물을 그대로 재현하는 것은 별도 검토 대상이다.
- 기존 main `50c1665dd9e495b13304f662a092822e90a29309`, Pages #97 성공, 열린 PR 없음. 캠퍼스 목록 34개와 용암동, ARMY/WILD 창작 항목 및 RPG 저장소 검색 41개를 재확인했다. WORLD 최신 `bfdd24985b6c15f39a050808f6df33f1547f228f` [용암동 스테이징 #14](https://github.com/yj-yu/world-rpg-template/actions/runs/47441472517) 성공. 대학 템플릿 `d7cfcedfc03a874467e16bddceafc1340bf709b1` Pages는 skipped. 이번에도 타 저장소는 읽기 전용이며 공원 구현이나 엔진 권리를 검증한 결과가 아니다.
- 제작 판단: 보류. 안내도와 사진 미리 보기의 실제 대조로 다음 조사 범위를 좁혔지만 원본 지도/DEM, 20장 사진 원본과 권리 검토, 에셋 원본 및 실제 성능 검증이 남았다. DNS 제한으로 로컬 Git, 지도/사진 원본 다운로드, 전체 검사 및 정적 빌드는 수행하지 못했다. 새 게임, 공개 카드, 지도 도형 또는 썸네일은 추가하지 않는다.

English: The official park visitor-map page was inspected visually, and one licensed 2018 photo preview was actually viewed. The map is schematic, the photograph is historical, and its EXIF elevation conflicts with the official approximate height. Neither establishes surveyed geometry. The accessibility guide helps narrow an inclusive summit-walk concept; a 78-file Commons category is only a screening pool, not 78 approved photos. Three additional photo descriptions were checked, not their original files. The latest WORLD staging passed for Yongam only. Implementation remains deferred pending original spatial data, 20 distinct permission-cleared photos, asset checks and target-device testing. No new public world or image was added.


## 2026-12-05 서울시 사진 자료 추가 선별 / Municipal photo screening

- [서울시 Seoul Creative Photos: Haneul Park in Seoul](https://english.seoul.go.kr/haneul-park-in-seoul/), 게시 2021-04-25, 사진 15개 항목과 다운로드 링크를 확인했다. 각 사진의 안내에는 무료 제공 및 편집/상업 이용 허용과 색상 보정이 명시되어 있다. 이는 CC0 또는 오픈소스 재배포/변형 허가와 동일하지 않다. 원본의 정확한 촬영 연도와 별도 권리, 인물의 초상 및 조형물 권리, 배포 조건은 추가 검토한다.
- 위 페이지의 상공 경관과 탐방로 사진 150px 미리 보기 2개를 실제 확인했다. 초목, 주변 경관과 흙길 교차 구간 참고 후보이다. 원본 사진, ZIP, 카메라 위치 및 각도를 확보하지 않았으며 현재 2026년의 지형으로 확정하지 않는다. 사람을 식별할 수 있는 이미지 및 조형물은 그대로 게임에 복제하지 않는다. 15개 항목을 20장 기준의 검증 완료 사진으로 계산하지 않는다.
- [AWS 공개 Copernicus DEM 설명](https://copernicus-dem-30m.s3.amazonaws.com/readme.html)은 1도 타일 명명 규칙 및 tileList.txt를 제공한다. 위치점 기준 대상 후보 이름은 Copernicus_DSM_COG_10_N37_00_E126_00_DEM이다. 목록과 타일 다운로드가 되지 않아 타일의 실제 제공 여부와 값은 미확인이다. GLO-30은 지표의 건물과 식생을 포함하는 DSM이며 좁은 탐방로 경사를 검증하기에는 부족하다.
- 허브 main 24b8d793dde4f99db6b6e19896124a7d4ade4e56, [Pages #99](https://github.com/yj-yu/univ-rpg/actions/runs/47449442653) 성공 및 열린 PR 없음. 검색한 RPG 저장소 41개와 캠퍼스 34개, 용암동 및 ARMY/WILD 기존 등록을 재확인했다. WORLD 최신 용암동 스테이징과 대학 템플릿의 최신 기록은 이전 조사와 동일하다. 신규 공원 저장소 생성이나 공개 등록은 계속 보류한다.

English: Seoul's creative-photo page lists 15 downloadable images with editorial/commercial-use terms, not a verified open redistribution or derivative license. Two small previews were viewed; no full-resolution files or camera geometry were acquired. The DEM tile name is derived from the documented naming rule, not verified availability or elevation data. The original spatial files and photo/asset rights remain necessary before implementation.


## 2026-12-05 원작 에셋 다운로드 경로와 템플릿 재검토 / Asset acquisition checkpoint
- [Kenney Nature Kit 원작자 페이지](https://kenney.nl/assets/nature-kit)에서 330개 파일, CC0, 무료 다운로드 안내 재확인. [공식 ZIP 직접 주소](https://kenney.nl/media/pages/assets/nature-kit/37ac38a37b-1677698939/kenney_nature-kit.zip)까지 확인했으나 접근 실패. 원본 ZIP, 내부 License.txt, 개별 모델 축척 및 성능은 미확인이다. 범용 식생/돌 후보이지 실제 억새 형태의 근거가 아니다.
- [2018년 사진 14번](https://commons.wikimedia.org/wiki/File:Haneul_Park_Seoul_14.jpg)은 U2em의 CC BY-SA 3.0 사진으로 13번과 동일한 기록 위치 및 표고 152m를 갖는다. 독립 관찰 위치나 지형 표고로 계산하지 않는다. 원본 및 방향 검증 전에는 20장 기준을 충족했다고 보지 않는다.
- 기존 main 701a5ad9a628eb00c8d1300c0324fd633c17362d, [Pages #100](https://github.com/yj-yu/univ-rpg/actions/runs/47456996837) 성공, 열린 PR 0건. 캠퍼스 34개, 용암동 1개, 창작 세계 2개 및 RPG 저장소 검색 41개 재확인. WORLD 최신 [07ee1e2](https://github.com/yj-yu/world-rpg-template/commit/07ee1e25db0be50bcf6a6da85cebd754b91a94e0)의 [용암동 스테이징 #15](https://github.com/yj-yu/world-rpg-template/actions/runs/47457366462) 성공. 대학 템플릿 기존 SHA d7cfcedfc03a874467e16bddceafc1340bf709b1, Pages skipped, 캐릭터/차량 회귀 성공. 자연 후보의 검증은 아니다.
- 기존 후보 우선 유지. 지도, 고도, 사진과 에셋 원본 및 권리 검토 전에는 새 저장소, 스테이징, 허브 등록 보류.
English: The official asset ZIP URL was identified but could not be downloaded. A second photo repeats an earlier camera position and unreliable altitude, not independent survey geometry. WORLD staging #15 is for Yongam only. No park implementation or public entry approved.
