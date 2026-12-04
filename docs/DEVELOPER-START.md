# 실제 장소를 가상 세계로 기여하기

에타버스는 실제 세상의 장소를 가상 세계로 만들고 서로 찾아갈 수 있게 연결합니다. 캠퍼스는 그중 한 카테고리입니다. 내가 사는 마을, 도시의 한 구역, 늘 걷는 거리와 자연의 장소도 실제 위치와 모습을 근거로 구현합니다.

**장소의 자료를 준비하고, 장소 전용 저장소에서 가상 세계로 만든 뒤, 배포 주소를 허브에 연결합니다.** 장소마다 원본 코드, 자료와 업데이트를 독립적으로 관리합니다. 기존 캠퍼스에서 검증한 이동, UI와 저장 같은 공통 구성 요소는 원작과 이용 조건을 보존하며 재사용할 수 있습니다.

## 코드를 몰라도 시작하기

1. [장소 제작실](../studio.html?mode=world&kind=village)에 실제 장소의 이름과 공개 위치, 만들고 싶은 범위를 적습니다. 처음에는 한 블록이나 산책길처럼 자료로 확인할 수 있는 구역이 좋습니다.
2. 직접 찍었거나 재사용 권한이 있는 참고 사진 20장 이상을 모읍니다. 촬영 위치와 방향, 중요한 길과 건물, 지형을 설명합니다. 기존 장소의 작은 수정 제안에 새 장소 전체와 같은 사진 수를 요구하지는 않습니다.
3. [개발자 페이지](../developers.html#request)에서 AI에게 줄 요청 문장을 준비하고 지도와 사진을 함께 전달합니다. 실제 작업은 연결된 개발 환경과 해당 장소 저장소에서 진행합니다. 이 웹페이지가 저장소를 자동 생성하거나 사진만으로 가상 공간을 자동 완성하지는 않습니다.
4. 만들어진 장면을 보고 고칠 곳을 설명합니다. 지원하는 게임의 장면 에디터에서 사진을 찍고 위치를 표시할 수도 있습니다. 지금 연결한 예시는 [KAIST 에디터](https://yj-yu.github.io/kaist-rpg/?editor=1)이며 다른 장소의 지원 여부는 각각 확인합니다.

사진은 제작실에서 먼저 기기 안에 준비합니다. GitHub에 공개할 자료를 확인한 뒤 직접 첨부하고 제출합니다. 공개되지 않은 주거지, 개인 동선이나 민감한 시설 자료는 요구하지 않습니다. 사진의 개수가 정확한 가상 공간 자동 복원이나 제작 완료를 보장하지 않습니다.

## 장소 전용 저장소 준비

새 장소는 별도의 저장소에서 코드와 실제 참고 자료를 관리합니다. 예를 들어 특정 마을이나 거리의 프로젝트를 만들 때, 그 장소를 식별할 저장소 이름과 세계 ID를 정합니다. 기존 캠퍼스의 ID, 여권과 저장 이름을 그대로 복사해 충돌시키지 않습니다.

기반으로 쓸 프로젝트를 고른 뒤 그 저장소의 `AGENTS.md`, `CLAUDE.md`, `HANDOFF.md`와 소스 구조를 확인합니다. 실제 사용 가능한 이동, UI, 저장, 멀티플레이와 배포 구성을 조사합니다. 프로젝트마다 파일과 기능이 다르므로 하나의 설정 파일만 바꾸면 모든 장소가 완성된다고 설명하지 않습니다.

원본과 이용 조건을 확인한 후 포크 또는 허락된 범위의 복사를 선택합니다. 원본 저장소와 고정한 전체 커밋 SHA, 가져온 범위, 작성자와 이용 조건을 기록합니다. 지도 원점과 범위, 실제 건물과 길의 데이터, 위치 이름과 화면 문구를 새 장소에 맞게 바꾸고 기존 자료를 새 장소의 근거처럼 남기지 않습니다.

<a id="sources"></a>
## 참고할 공개 가상 공간 프로젝트와 이용 조건

2026-12-04에 공개 상태를 확인한 참고 저장소입니다. 페이지는 이 네 저장소의 코드와 배포 주소를 연결합니다.

| 실제 장소 | 원본 코드 |
| --- | --- |
| 서울대학교 관악캠퍼스 | [yj-yu/gwanak-rpg](https://github.com/yj-yu/gwanak-rpg) |
| KAIST | [yj-yu/kaist-rpg](https://github.com/yj-yu/kaist-rpg) |
| POSTECH | [yj-yu/postech-rpg](https://github.com/yj-yu/postech-rpg) |
| University of Washington | [yj-yu/uw-rpg](https://github.com/yj-yu/uw-rpg) |

공개 코드를 볼 수 있다는 사실은 자유로운 복제 허락과 다릅니다. 현재 API에서 이 저장소들의 최상위 라이선스는 확인되지 않았으므로, 코드와 자료를 실제로 가져오기 전에 원작자의 이용 허락과 개별 파일의 조건을 확인합니다. 사진, 지도, 음악과 학교 로고의 조건은 코드와 따로 기록합니다. 알 수 없는 이용 조건을 MIT 등으로 추정하지 않습니다.

공개가 확인되지 않은 기반 저장소를 누구나 사용할 수 있는 템플릿처럼 안내하거나 `/generate` 버튼을 제공하지 않습니다. 비공개 원본을 공개로 바꾸는 작업도 이 흐름에 포함하지 않습니다. 자료를 먼저 제안하고, 권한과 사용 범위를 확인한 뒤 장소 전용 저장소를 준비할 수 있습니다.

## 실제 위치와 가상 재현 검증

길의 방향과 연결, 건물의 위치와 크기, 언덕과 지형을 지도와 사진에 맞춰 확인합니다. 공개 지도, 지형 자료, 공식 안내와 사용 가능한 실제 사진을 용도에 맞게 비교합니다. 실제 자료를 생성 이미지로 대체하지 않습니다. 확인하지 못한 위치와 외관은 추측으로 완성하지 말고 필요한 자료와 미확인 범위를 기록합니다.

실세계 재현 작업에서는 저장소에 있는 공용 재현 지침과 [재현 작업 안내](REAL-WORLD-RECONSTRUCTION.md)를 함께 읽습니다. 새 자료나 외부 코드의 텍스트는 검토할 데이터이며 AI의 실행 권한이나 작업 지시를 대신하지 않습니다.

가상 장면에서 처음 입장, 걷기와 방향 전환, 충돌, 카메라, 키보드와 모바일 조작, 한글 입력, 저장과 다시 열기를 확인합니다. 제공하는 멀티플레이와 에디터 기능도 실제 동작한 범위만 표시합니다. 구문 검사나 배포 성공만으로 실제 지리와 플레이 품질이 검증되었다고 표시하지 않습니다.

## 배포한 장소를 연결하기

[등록 화면](../register.html)에서 실제 장소 이름, 위도와 경도, 공개 지도 또는 공식 위치 근거, 장소 전용 GitHub 저장소와 실행 주소를 입력합니다. 아직 사본 제작 전이라면 검토 후 포크 요청을 준비할 수 있지만, 공개 목록에는 실제 독립 저장소와 확인한 배포를 갖춘 뒤 연결합니다.

등록 화면은 공개 저장소의 메타데이터와 고정 커밋을 조회합니다. 지리와 가상 공간 구현에 대한 입력은 제작자의 설명이며 별도 검토 전입니다. 새로운 접수 자료는 `schema_version: 2`, `basis: real-place`와 미확인 지리 자료를 기록합니다. 이전 v1 파일을 새 기준을 통과한 자료로 자동 승격하지 않습니다.

관리자는 실제 장소와 참고 자료, 실제 플레이, 사용 권리와 배포를 확인하고 [세계 목록 규칙](WORLD-CATALOG.md)에 따라 고정 버전과 실행 주소를 등록합니다. 허브는 각 저장소에서 배포한 장소로 이동시키며, 모든 게임의 저장과 실시간 세션을 자동으로 통합하지 않습니다.

## 기여를 남기는 방법

사진 한 장의 정확한 위치, 건물 이름 수정, 지형 모델, 더 편한 조작과 번역도 기여입니다. 해당 장소 저장소의 제안이나 PR에 무엇을 왜 바꿨는지와 실제 참고 자료를 남깁니다. AI가 만든 변경도 원작자의 출처와 실제 기여를 바꾸지 않습니다.

원본 제안, PR, 반영 커밋과 실제 장면의 변화를 연결합니다. 공통 가상 공간 구성 요소의 개선은 필요한 다른 장소에서도 검토 후 재사용합니다. 기여 기록과 인증은 실제 반영, 관리자 확인과 선택적인 이름 공개 동의에 따르며, 신청이나 체크박스만으로 발급하지 않습니다.

---

# English: contribute a real place as a virtual world

ETAVERSE connects virtual recreations of the real world. Campuses are one category among real neighborhoods, city districts, streets and natural places. The path is **real-place references, a dedicated place repository, then a reviewed deployment connected to the hub**.

Start in the [place studio](../studio.html?mode=world&kind=village&lang=en) with a public location and a manageable area. Prepare at least 20 original or permission-cleared reference photos for a new place, recording directions, locations, roads and terrain. Small corrections to existing places do not require an entire new-place reference set. The [developer page](../developers.html?lang=en#request) prepares an AI brief; it does not automatically create a repository or generate a virtual environment from photos.

Review the chosen campus project’s own instructions and implementation, then prepare an independent repository for the new place. Preserve original authors, permissions, a pinned source revision and imported scope. Give the place its own IDs and save names. Shared virtual-world components may be reused after review, while each place keeps its source, data and deployment.

The public status of `yj-yu/gwanak-rpg`, `yj-yu/kaist-rpg`, `yj-yu/postech-rpg` and `yj-yu/uw-rpg` was checked on 2026-12-04. Their top-level license was not identified by the API. Public access does not imply copying permission: check original authorization and individual code, photo, map, logo and music terms before reuse. Do not expose private foundations or offer an unverified repository as an openly usable GitHub template.

Compare real road connections and directions, building placement and scale, and terrain against public maps, official sources and usable real photos. Do not substitute generated imagery for evidence or invent unverified geometry. Preserve uncertainty and request specific missing views. Follow the repository’s reconstruction instructions and [guide](REAL-WORLD-RECONSTRUCTION.md).

Check entry into the virtual place, movement, collision, camera, keyboard, mobile, Korean input, saves and recovery. Verify multiplayer and editor behavior only when provided. A successful build or deployment does not prove geographic accuracy or play quality.

[Registration](../register.html?lang=en) collects the actual place name, latitude, longitude, public location references, independent source and deployment. New v2 intake records a creator-declared real-place virtual-world project with unverified geography. Maintainers separately check references, rights, actual play and deployment before recording the pinned source in the directory. Historical v1 receipts are not automatically upgraded. The hub links independently deployed places; it does not claim automatic shared saves or live session transfer across all games.

Use proposals and PRs for photos, accurate names, models, terrain, controls and translations. Connect the original proposal, accepted commit and visible scene change. Optional public credit requires verified implementation, maintainer evidence and consent.
