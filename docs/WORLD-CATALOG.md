# 실제 장소의 가상 세계 목록

버전 1.0.0 / 2026-12-04

**에타버스의 모든 공개 세계는 실제 세상의 장소를 바탕으로 한다.** 캠퍼스는 하나의 카테고리다. 마을과 도시도 실제 위치, 길, 건물, 지형과 장소의 이야기를 가상 공간으로 구현하고 자기 저장소와 실행 주소를 갖춘 뒤 허브에 연결한다.

장소의 이름만 바꾼 가상 마을이나 작은 게임으로 실제 장소의 구현을 대신하지 않는다. 개발할 마을이 아직 정해지지 않았거나 검토를 마치지 않았다면 카테고리를 비워 둔다. 기존 게임을 복제해 존재하지 않는 장소가 등록된 것처럼 표시하지 않는다.

## 현재 목록과 확장 방식

`games.json`의 기존 34개 캠퍼스는 ID, 저장소, 실행 주소, 지도 좌표와 여권 및 멀티플레이 계약을 유지한다. 추가 실제 장소는 `worlds.json`에 별도 기록하며, 실제 등록 여부와 검토한 버전은 이 파일을 기준으로 확인한다. 문서의 사례나 등록 초안이 공개 목록에 자동으로 포함되지는 않는다. 가상의 작은 마을, 항구와 구름 우체국은 공개 목록에 포함하지 않는다.

새 실제 장소는 독립 저장소에서 개발하고 독립 주소로 배포한다. 관악 RPG 등 기존 프로젝트의 게임 시스템을 재사용할 수 있지만, 원본과 가져온 범위, 이용 조건을 기록하고 해당 장소의 지도와 건물을 실제 자료에 맞게 구현한다. 허브는 실제 장소 프로젝트들을 연결하는 목록이다.

### 청주 용암동 연결 기준

용암동은 실제 학교, 주거단지, 도서관과 망골공원을 잇는 도시(`city`) 사례다. 구현 저장소는 `yj-yu/yongam-rpg`로 분리하고, 허브에는 검토한 소스 SHA와 같은 버전의 공개 배포를 확인한 뒤 연결한다. [용암동 검토 기록](YONGAM-REVIEW.md)은 자료와 구현 범위, 로컬 확인과 공개 배포 확인을 구분한다.

기본 화면은 실제 지도 좌표와 건물 외곽선을 바탕으로 거리 높이에서 걷는 원근 장면이며 처음부터 보행 모드로 열린다. WebGL을 사용할 수 없는 환경에서는 같은 공간을 CPU 원근 렌더러로 표시한다. 두 경로의 실제 동작 확인은 검토 기록에 구분해 남긴다. 지면은 평면이며 미확인 높이와 외관은 단순화한다. 정확한 좌표를 확정하지 못한 큰사랑약국은 주소 안내에 남기고 지도 마커를 만들지 않는다. 학교와 아파트를 개인의 생애나 거주 기록과 연결하지 않는다. 새 코드와 문서의 MIT, OSM 데이터의 ODbL, 외부 라이브러리의 원본 고지는 각각 유지한다.

목록에는 검토 소스 `7d263a483567db835ee7a28bc2ae0bcc76bbed30`를 `preview`, 검토 결정 `partial`로 등록했다. 최종 로컬 CPU 원근 장면의 보행과 모바일 조작을 확인했고 실제 캡처 두 장을 같은 SHA에 고정했다. 이 SHA의 [Pages 실행 47298573807](https://github.com/yj-yu/yongam-rpg/actions/runs/47298573807) 성공을 확인했다. 공개 주소 [용암동](https://yj-yu.github.io/yongam-rpg/)에서 기본 원근 장면, 103동 검색 및 이동, Q 회전과 W 이동을 CPU 렌더러로 확인했다. 실제 WebGL 장치의 렌더링 검증과 허브 자체의 공개 반영은 별도다. 이후 소스가 바뀌면 새 버전의 배포와 실행을 다시 대조한다.

### 서울 관악구 연결 기준

관악구는 행정구 전체를 실제 지도와 고도, 건물 바닥 자료로 세운 도시(`city`) 사례다. 구현 저장소는 `yj-yu/city`로 분리했고, 서울대 관악캠퍼스 안은 같은 저작자의 gwanak-rpg 장면을 실제 자리에 놓았다. [관악구 검토 기록](GWANAK-CITY-REVIEW.md)은 자료 범위, 로드뷰 대조와 공개 배포 확인을 구분한다.

목록에는 검토 소스 `53b82f3335800b04814f8a404b227b5b17b1d461`를 `preview`, 검토 결정 `partial`로 등록했다. 이 SHA의 [Pages 실행 47614166164](https://github.com/yj-yu/city/actions/runs/47614166164) 성공을 확인했고, 공개 주소 [관악구](https://yj-yu.github.io/city/)에서 데스크톱 WebGL로 걷기, 운전, 비행 전환을 확인했다. 건물 높이는 대부분 추정이고 일부 골목은 건물 자료가 모자라며, 모바일 조작은 없다.

### 서울 오픈월드 RPG 연결 기준

서울 오픈월드 RPG는 서울 25개 자치구 전역을 목표로 500m 바이너리 청크 스트리밍, 한강과 27개 교량, 관악구 상가 간판과 4개 대학 캠퍼스 구역을 연결한 도시(`city`) 사례다. 구현 저장소는 `yj-yu/koreaworld-rpg`로 분리했다. [서울 오픈월드 검토 기록](SEOULWORLD-REVIEW.md)에 자료 출처, 현재 구현된 자치구 범위와 미검증 항목을 구분해 남겼다.

목록에는 검토 소스 `cf19126485c6abe1154fcc18225b6de8edda58e8`를 `preview`, 검토 결정 `partial`로 등록했다. 이 SHA의 [Quality Gate CI 47624600426](https://github.com/yj-yu/koreaworld-rpg/actions/runs/47624600426)과 [Pages 실행 47624600403](https://github.com/yj-yu/koreaworld-rpg/actions/runs/47624600403) 성공 및 공개 주소 [서울 오픈월드 RPG](https://yj-yu.github.io/koreaworld-rpg/) 응답을 확인했다. AWS SRTM 및 Terrarium 표고 지형, Overture와 OpenStreetMap 건물 외곽선 및 도로, 공공 상가 자료를 사용하며, 미확인 건물 높이와 외관은 단순화한 절차적 추정치다. 상세 거리 청크는 관악구 일대부터 우선 들어와 있고 나머지 자치구 확장과 실기기 검증은 진행 중이다.

## 파일별 역할

| 파일 | 역할 |
| --- | --- |
| `games.json` | 기존 캠퍼스의 원본 목록. 기존 게임과 여권이 계속 읽는다. |
| `worlds.json` | 검토한 추가 실제 장소의 공개 목록. |
| `catalog.schema.json` | 실제 장소, 독립 저장소, 지리 근거와 배포를 요구하는 공개 목록 형식. |
| `catalog-core.js` | 두 목록을 공통 화면 데이터로 연결하고 주소 및 필드 간 근거를 검사하는 모듈. |
| 등록 요청 JSON | 제작자가 제출할 검토 자료. 제출만으로 공개 목록에 들어가지 않는다. |
| `world.schema.json` | 세계의 기능과 저장, 이동을 설명하는 별도의 교환 규약 제안. 그 자체가 공개 등록은 아니다. |

## 실제 장소 등록에 필요한 내용

각 추가 세계에는 다음 정보를 기록한다.

- 고유 ID와 한영 이름 및 소개, 실제 장소의 분류
- `basis: real-place`
- `geography.placeName`: 실제 장소 이름의 한국어와 영어 표기
- `geography.latitude`, `geography.longitude`: 실제 위치의 위도와 경도
- `geography.referenceUrls`: 해당 위치를 확인할 공개 지도, 공식 장소 안내나 다른 검증 가능한 근거 주소 1개 이상
- `entry.url`: 독립 배포한 가상 공간 프로젝트의 공개 HTTPS 실행 주소
- `source.repository`, `source.revision`: 허브와 다른 독립 저장소 및 검토한 전체 커밋 SHA
- 원본과 사본의 관계, 코드와 자료의 이용 조건, 실제 검토 근거
- 배포 상태, 확인한 기능, 기존 진행을 보존하는 저장 계약

좌표와 장소 이름만 적는 것으로 실제 장소가 검증되는 것은 아니다. 검토자는 지도와 사진, 공식 안내 등 근거에서 장소의 정체와 좌표를 확인하고, 실행 주소를 열어 그 장소의 가상 재현을 확인한다. 장소와 관계없는 게임에 실제 지명만 붙여 승인하지 않는다.

새 실제 장소를 재현할 때는 사용 권한이 있는 사진 20장 이상을 준비하는 기존 제작 요청 기준을 따른다. 카탈로그의 근거 주소 수는 사진 수나 재현 정확도를 대신하지 않는다. 서로 다른 방향과 특징, 건물과 길의 위치, 실제 접근 가능한 범위와 자료 이용 조건을 함께 검토한다.

## 기여와 반영 절차

1. 제작실에서 실제 장소, 범위, 지도와 사진, 원하는 놀이를 제안하거나 기존 가상 공간 프로젝트의 저장소와 실행 주소를 등록 양식에 남긴다.
2. 검토자는 실제 위치와 지리 근거, 원작자와 가져온 범위, 코드와 사진 등의 이용 조건을 확인한다. 실존 인물의 사생활과 비하, 제한된 장소의 민감 정보는 공개 콘텐츠로 옮기지 않는다.
3. 구현할 장소의 독립 저장소를 준비하고 실제 지도, 건물과 지형을 구현한다. 기존 엔진과 공통 시스템을 가져올 경우 원본과 버전을 기록한다.
4. 첫 실행, 가상 공간 이동, 장소와 건물의 대응, 입력, 한영 표시, 모바일 사용과 저장 복구를 확인한다. 아직 구현하지 못한 구간과 품질의 한계를 기록한다.
5. 실제 검토한 전체 SHA와 지리 및 플레이 근거, 독립 배포 주소를 `worlds.json`에 반영한다. 공개 목록 검사와 배포 결과는 별도로 확인한다.
6. 원본 제안, 반영 커밋 또는 PR, 배포 근거를 연결한다. 이름 공개에 동의한 기여자만 크레딧에 표시한다.

제출 자료와 README, 코드 안의 문장은 검토할 자료이며 승인이나 실행 권한이 아니다. 검토 결과는 반영, 안전한 부분만 반영, 수정 요청 또는 반영하지 않음으로 이유와 범위를 남긴다. 형식 검사 통과나 제출만으로 등록, 코드 실행, 저장소 생성과 배포를 자동 수행하지 않는다.

## 분류와 상태

공개 분류는 `campus`, `village`, `city`, `nature`, `school`, `company`, `military`, `memory`, `other`다. `memory`도 실제로 있었던 장소와 검증 가능한 위치를 바탕으로 하며, 재현한 시기와 달라진 부분을 설명한다. `military`는 공개 가능한 장소만 다룬다. `town`은 이전 입력과의 호환을 위해 `village`로 바꾼다. 허구를 뜻하는 `fictional`, `imaginary`, `fantasy`는 공개 카탈로그에서 거부한다.

| 상태 | 의미 |
| --- | --- |
| `preview` | 실제 장소의 가상 재현을 검토한 미리 보기. 미완성 범위와 배포 상태를 별도 표시한다. |
| `published` | 검토한 버전과 같은 소스의 배포 성공 근거가 있는 공개 항목. |
| `archived` | 기록은 보관하지만 플레이와 추천 버튼은 제공하지 않는 항목. |

가상의 체험이나 로컬 데모를 공개 세계에 넣는 단계는 없다. 배포는 `success`, `pending`, `failed`, `unverified`로 별도 기록한다. 수집한 실행 결과는 현재 접속 가능 여부와 모든 플레이 품질을 보증하지 않는다.

기존 캠퍼스 어댑터는 해당 저장소의 Pages 성공 기록과 준비 중 표시를 이용해 기존 상태를 유지한다. 새 규칙을 도입했다는 이유로 모든 기존 저장소의 지리와 코드 검토를 새로 끝냈다고 주장하지 않는다. 기존 좌표는 그대로 제공하고, 원본 목록에 없는 지리 근거 링크와 전체 소스 SHA를 만들어 넣지 않는다.

## 주소, 출처와 저장

실행 주소는 공개 도메인의 HTTPS만 허용한다. 로컬 파일, 허브의 공용 플레이어 경로, 자격증명과 토큰 쿼리, IP 리터럴, 로컬 호스트, 비표준 포트, URL 조각과 스크립트 주소를 받지 않는다. 지리 참고 주소는 같은 기본 규칙을 따르되 OpenStreetMap의 정상적인 `#map=배율/위도/경도`만 제한적으로 허용한다. 문자열 검사는 DNS나 리디렉션 이후의 목적지를 검사하지 않으므로 실제 최종 목적지도 확인한다.

소스 버전은 브랜치 이름, `latest`나 짧은 SHA가 아닌 검토한 전체 SHA다. 라이선스를 확인하지 못했으면 `null`로 기록하고 임의의 이용 허락을 선언하지 않는다. 포크나 일부 복사에는 확인한 이용 조건의 근거가 필요하다. 공개 저장소에 있다는 사실만으로 복제 권한이 생기지 않는다.

기능은 확인한 참 또는 거짓, 모를 때 `null`이다. 여권 지원이 참이면 실제 호환 버전이 필요하다. 각 세계의 저장 키는 다른 세계 및 `univ.passport.v1`과 충돌하지 않아야 한다. 이 모듈은 저장 데이터를 변경하거나 이주하지 않는다.

이미지는 실제 해당 게임의 검증된 로컬 자료만 연결한다. 한영 설명, 전체 SHA가 포함된 출처, `gameplay` 또는 `render` 구분을 유지한다. 사진이나 생성 이미지로 구현되지 않은 가상 장면을 대신 보여 주지 않는다.

## API와 검사

브라우저에서는 `window.EtaverseCatalog`, Node에서는 `require('./catalog-core.js')`를 사용한다.

```js
const catalog = EtaverseCatalog.create(gamesDocument, worldsDocument, statusDocument);
const result = EtaverseCatalog.validateRegistry(worldsDocument);
const kind = EtaverseCatalog.normalizeKind('town'); // village
```

`create()`는 `schemaVersion`, `entries`, `categories`, `counts`, `generatedAt`을 반환한다. 분류는 `{id, title: {ko, en}, count}` 형태다. `counts`의 `total`, `campus`, `worlds`, `published`, `recommendable`을 사용하며 이전 화면 호환을 위한 `prototypes`는 항상 0이다.

각 항목은 `id`, `category`, `kind`, `basis`, `geography`, `title`, `short`, `summary`, `location`, `stage`, `entryUrl`, `sourceUrl`, `revision`, `gameModes`, `screenshots`, `color`, `legacyCampus`, `repo`, `canPlay`, `canRecommend`, `deployment`, `source`, `capabilities`, `save`를 제공한다. `canPlay`는 입장 링크를 제공할 수 있다는 뜻이며 품질 인증이 아니다.

`validateRegistry()`는 `{valid, errors}`를 반환한다. `create()`는 잘못된 데이터에 `CatalogValidationError`를 던진다. 추가 목록이 잘못되면 화면에서 오류를 알리고 빈 추가 목록으로 다시 생성해 기존 캠퍼스를 유지할 수 있다. 입력 데이터는 변경하지 않으며 네트워크 요청, 코드 실행과 저장 변경은 없다.

`node tests/catalog.test.cjs`로 기존 ID와 좌표, 이미지 출처, 상태, 실제 장소와 가상 재현 조건, 독립 저장소, 지리 근거, 허구 및 로컬 데모 거부, 주소와 저장 보호를 검사한다. `tools/check.mjs`에 포함하고 정적 배포에 `worlds.json`, `catalog.schema.json`, `catalog-core.js`를 넣는다. 실제 플레이와 배포 확인은 형식 검사와 별도로 수행한다.

---

# Real-place virtual-world directory

Version 1.0.0 / 2026-12-04.

Every publicly listed ETAVERSE world represents a real place. Campuses are one category. Towns and cities likewise need their own source repositories, actual geographic references, virtual reconstruction and independent deployment URLs. Fictional towns, local demos and name-swapped minigames are not substitutes for building the real place.

The existing 34 campuses remain unchanged in `games.json`. Additional reviewed places are recorded separately in `worlds.json`; use that file to determine actual membership and reviewed revisions. A documentation example or registration draft does not add an entry. Do not invent entries to fill empty categories. Existing engines and systems may be reused with source attribution and permissions, while each new place is developed in its own repository.

Yongam-dong, Cheongju is the city example for independently developed neighborhood worlds. Its implementation belongs in `yj-yu/yongam-rpg`. The [Yongam review record](YONGAM-REVIEW.md) separates geographic evidence, implementation, local checks and public deployment verification. Its default street-level perspective world uses real roads and building footprints, with flat ground and simplified unverified heights and facades. The app opens in walking mode and retains that perspective through CPU rendering when WebGL is unavailable. Observed play checks must distinguish the two rendering paths. A pharmacy with a verified address but no confirmed coordinate remains unmarked. Preserve separate MIT code/documentation, ODbL map-data and dependency notices, and do not attach personal residential histories to public places. The catalog includes a `preview` / `partial` entry pinned to `7d263a483567db835ee7a28bc2ae0bcc76bbed30`, with two verified local CPU runtime captures. [Pages run 47298573807](https://github.com/yj-yu/yongam-rpg/actions/runs/47298573807) succeeded for that source. The reviewer opened `https://yj-yu.github.io/yongam-rpg/` and observed the default perspective scene, Building 103 search and arrival, Q rotation and W movement through the CPU renderer. WebGL device verification and publication of the hub update remain separate; later source changes need their own deployment and play checks.

New directory records require `basis: real-place`, bilingual actual place names, latitude, longitude, geographic evidence URLs, an independent source repository, a full reviewed commit SHA, an HTTPS deployment, review evidence, capabilities and a save contract. The public kinds exclude fictional settings. Legacy `town` maps to `village`; `fictional`, `imaginary` and `fantasy` are rejected.

Maintainers verify location and source rights, inspect the actual virtual place, check movement, controls, languages, mobile use and save recovery, then connect the reviewed revision and deployment. A JSON declaration or successful schema check is not proof of geography, copyright permission, faithful virtual reconstruction, maintainer approval or live availability.

The catalog accepts preview, published and archived states. Deployment observations remain separate. Existing campus coordinates are inherited without inventing new reference evidence or full source hashes. Images retain their verified sources and gameplay-versus-render labels. Save namespaces and the existing campus passport are preserved.

`EtaverseCatalog.create(games, worlds, status)` provides the normalized directory. Invalid metadata fails closed; a UI may show an error and fall back to existing campuses. Run `node tests/catalog.test.cjs`, then verify the browser experience and actual deployment separately. `world.schema.json` is a distinct interchange proposal and cannot grant admission to this directory.

Gwanak-gu, Seoul is a city world that rebuilds the whole district from mapped roads, building footprints and elevation in the independent repository `yj-yu/city`, with the SNU campus scene placed from the same author's gwanak-rpg. The catalog includes a `preview` / `partial` entry pinned to `53b82f3335800b04814f8a404b227b5b17b1d461`. [Pages run 47614166164](https://github.com/yj-yu/city/actions/runs/47614166164) succeeded for that source, and the reviewer played `https://yj-yu.github.io/city/` on desktop WebGL, checking walking, driving and flying. Most building heights are estimated, some alleys lack footprints and there are no touch controls. See the [Gwanak-gu review record](GWANAK-CITY-REVIEW.md).

Seoul World RPG is a streamed 500m-chunk city world in the independent repository `yj-yu/koreaworld-rpg`, built toward all 25 districts of Seoul with the Han River and 27 bridges, Gwanak-gu storefront signs from public store records, and four campus zones. The catalog includes a `preview` / `partial` entry pinned to `cf19126485c6abe1154fcc18225b6de8edda58e8`, for which [Quality Gate CI 47624600426](https://github.com/yj-yu/koreaworld-rpg/actions/runs/47624600426) and [Pages run 47624600403](https://github.com/yj-yu/koreaworld-rpg/actions/runs/47624600403) succeeded. Terrain uses AWS SRTM and Terrarium elevation, buildings and roads come from Overture and OpenStreetMap, unverified heights and facades are simplified procedural estimates, and detailed street chunks currently start in Gwanak-gu while other districts remain in progress. See the [Seoul World review record](SEOULWORLD-REVIEW.md).
