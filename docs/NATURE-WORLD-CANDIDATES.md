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
