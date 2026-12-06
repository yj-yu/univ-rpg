# 서울 오픈월드 RPG 연결 검토

2026-12-06 / 독립 세계 ID: `seoulworld-rpg` / 분류: `city`

이 문서는 서울 25개 자치구 전역을 목표로 청크 스트리밍 구조를 갖춘 독립 저장소 [yj-yu/seoulworld-rpg](https://github.com/yj-yu/seoulworld-rpg)를 `partial`로 검토한 기록입니다. 검토 소스는 [`cf19126485c6abe1154fcc18225b6de8edda58e8`](https://github.com/yj-yu/seoulworld-rpg/commit/cf19126485c6abe1154fcc18225b6de8edda58e8)이고, `worlds.json`에 도시 미리 보기(`preview`) 항목으로 등록했습니다. 이 SHA의 [Quality Gate CI 47624600426](https://github.com/yj-yu/seoulworld-rpg/actions/runs/47624600426)과 [Pages 실행 47624600403](https://github.com/yj-yu/seoulworld-rpg/actions/runs/47624600403)이 모두 성공했고, 공개 주소 `https://yj-yu.github.io/seoulworld-rpg/`의 HTTP 200 응답을 확인했습니다.

## 장소와 구현 범위

대상은 서울특별시([OSM relation 2297418](https://www.openstreetmap.org/relation/2297418))입니다. 500m 단위 바이너리 청크(`public/chunks/c_{tx}_{tz}.bin`), 원거리 스카이라인(`hlod.bin`), Web Worker 지오메트리 빌더와 3단계 LOD로 장면을 스트리밍합니다.

| 항목 | 자료 | 확인한 범위 |
| --- | --- | --- |
| 지형 | AWS Terrain Tiles (SRTM, Terrarium 표고) | 도로 구간의 급격한 건물 고도 혹을 완화해 지형을 생성한다 |
| 건물과 도로 | Overture Maps 20,575채, OpenStreetMap 건물 11,964채 및 도로 7,917개 | 현재 362개 500m 청크와 원거리 HLOD 3,076블록으로 관악구 일대 거리와 건물을 우선 제공한다. 확인되지 않은 건물 높이와 외벽은 단순화한 절차적 추정치다 |
| 상가 간판 | 공공데이터포털 소상공인 상가정보 20,112건 | 관악구 83개 청크에 실제 상호 기반 한글 간판 1,946개를 배치한다 |
| 한강과 대학 구역 | 한강 본류 셰이더, 한강 교량 27개, 4개 대학 구역 | 서울대(`gwanak-rpg`), 서울과기대(`seoultech-rpg`), 서울시립대(`UOS-rpg`), 한국체대(`knsu-rpg`) 구역 데이터를 근접 거리에서 불러온다 |
| 이용 조건과 기능 | `package.json`, `README.md`, `src/univ-online.js` | 루트 `LICENSE` 파일이 아직 분리되어 있지 않아 카탈로그 `source.license`는 `null`로 두었다(`package.json`은 ISC, 지도 원자료는 ODbL-1.0 고지). 여권과 공용 서버 연결 모듈이 있으나 다중 클라이언트 실접속 검증 전이므로 `multiplayer`와 `passport`는 `null`로 기록한다 |

## 한계와 남은 일

- 서울 25개 자치구 가운데 상세 건물과 도로 청크는 현재 관악구(`enriched`)부터 구축되어 있으며, 나머지 24개 자치구는 `DISTRICTS.md` 기준 `pending` 상태입니다.
- 확인되지 않은 건물의 층수와 입면은 실측이 아닌 절차적 추정치이며, 일부 골목은 원자료 건물 외곽선이 실제보다 적습니다.
- 저장소 트리에 고정된 게임 캡처 이미지 파일이 아직 없어 `screenshots`는 빈 배열로 두었고, 모바일 터치 조작과 저사양 기기 성능은 별도 확인이 필요합니다.
