# 실제 장소 세계의 데이터 약속

상태: 교환 규약 제안 v1.0.0 / 2026-12-04
검증 형식: [world.schema.json](../world.schema.json)  
공개 등록 규칙: [WORLD-CATALOG.md](WORLD-CATALOG.md)

**에타버스의 공개 세계는 실제 세상의 장소를 가상 공간으로 구현한 프로젝트다.** 캠퍼스뿐 아니라 마을과 도시도 실제 지리 자료와 사진을 바탕으로 만들고, 독립 저장소와 실행 주소를 갖춘 뒤 연결한다. 세계 전체를 가상의 미니게임으로 바꾸거나 이름만 바꾼 데모로 장소 구현을 대신하지 않는다.

이 파일은 각 세계의 기능, 저장과 이동을 설명하기 위한 교환 규약 제안이다. 현재 공개 허브는 기존 `games.json`과 추가 실제 장소의 `worlds.json`을 읽으며, 실제 등록 조건은 `catalog.schema.json`과 `catalog-core.js`가 정의한다. 교환 규약 파일이 유효하다고 게임이 실행되거나 공개 목록에 등록되는 것은 아니다.

## 월드 매니페스트

권장 파일 이름은 `world.json`이다. 공개한 ID는 표시 이름을 바꿔도 유지한다. `schemaVersion`을 확인하고 지원하는 형식만 처리한다.

| 필드 | 의미 |
| --- | --- |
| `schemaVersion` | 교환 규약 버전. 현재 제안은 `1.0.0`. |
| `id`, `title`, `summary` | 고유 ID와 한영 이름 및 소개. |
| `kind` | 캠퍼스, 마을, 도시, 자연과 여행, 학교, 일터 등 실제 장소의 종류. |
| `basis` | 새 공개 항목은 `real-place`여야 한다. |
| `geography` | 실제 장소의 한영 이름, 위도, 경도와 지도 또는 공식 지리 근거 주소. |
| `stage` | 제안, 미리 보기, 공개, 보관 등의 개발 단계. 실제 공개 승인을 대신하지 않는다. |
| `gameModes` | 실제 장소 안에서 제공하는 탐험, 이야기, 생활 게임 등의 놀이. |
| `entry` | 검토한 독립 HTTPS 게임 주소와 입장 지점. |
| `source`, `importedFrom` | 독립 저장소, 검토한 전체 커밋 SHA, 적용 방식, 이용 조건과 가져온 범위. |
| `capabilities` | 실제 확인한 멀티플레이, 에디터, 여권과 저장 내보내기. |
| `save` | 저장 이름 공간과 버전, 보존 또는 별도 검토한 변환 정책. |
| `portals` | 대상 월드 ID와 이동 방식. 웹 링크와 호환 세션을 구분한다. |
| `references`, `credits` | 사진과 지도 등의 자료 출처, 이용 조건, 기여 근거와 공개 이름 동의. |
| `review` | 원본 제안, 검토 판단, 근거와 확인 시각. |
| `extensions` | 실험용 정보. 읽지 않은 값을 실행하지 않는다. |

`geography`의 구조는 다음과 같다.

- `placeName`: `{ko, en}` 형태의 실제 장소 이름
- `latitude`: -90 이상 90 이하의 수치
- `longitude`: -180 이상 180 이하의 수치
- `referenceUrls`: 해당 실제 위치를 확인할 공개 HTTPS 근거 주소 배열

좌표와 선언만으로 현실 재현이 증명되지는 않는다. 공식 안내, 지도, 서로 다른 방향의 실제 사진, 도로와 건물의 대응을 확인하고 가상 공간에서 실제로 이동해 봐야 한다. 새 실제 장소의 제작 요청에는 사용 가능한 사진 20장 이상을 준비하는 기본 기준을 유지한다. 링크나 사진 개수는 재현 정확도와 이용 권리를 대신하지 않는다.

## 공개 단계와 이전 자료의 호환

`published` 단계에는 `entry`, `source`, `save`, `review`, `geography`가 필요하다. `basis`는 `real-place`여야 하며 `kind: fictional`은 허용하지 않는다. 반영 또는 일부 반영 판단, 확인 시각과 근거도 필요하다. 그래도 형식 검사만으로 실제 배포, 권한, 이용 조건이나 검토자의 신뢰성을 판정할 수 없다.

과거 파일을 읽기 위해 교환 스키마의 제안 단계에는 이전 `fictional`, `remembered-place`, `prototype` 값을 남겨 둔다. 이는 이전 초안의 호환 목적이며 새로운 공개 방향이나 등록 허용을 뜻하지 않는다. 새 제작 UI와 공개 카탈로그에는 허구의 장소를 제안하는 선택지를 제공하지 않는다. 이전 초안을 실제 장소로 바꾸려면 이름만 바꾸지 말고 실제 위치, 자료와 구현 범위를 다시 확인한다.

공개 장소 분류는 `campus`, `village`, `city`, `nature`, `school`, `company`, `military`, `memory`, `other`다. `memory`는 실제로 있었던 장소와 재현 시기의 근거를 기록한다. `military`는 공개 가능한 장소만 다룬다. 예전 `town` 입력은 `village`로 대응할 수 있지만 `fantasy`나 `imaginary`를 실제 장소로 조용히 변환하지 않는다.

## 저장소와 자료를 연결하는 흐름

1. 제작자가 실제 장소와 위치 근거, 독립 저장소와 실행 주소, 만든 부분과 이용 조건을 제안한다.
2. 검토자는 전체 SHA로 소스를 고정하고 코드와 의존성, 네트워크 및 저장 동작을 살핀다. 읽지 않은 외부 코드를 바로 실행하지 않는다.
3. 원본 프로젝트, 허락된 포크, 필요한 부분 복사 또는 기존 외부 배포 연결 중 적용 방식을 정한다. 원작자와 가져온 범위를 기록한다.
4. 해당 장소의 독립 프로젝트에서 가상 지도, 건물, 지형과 사진의 대응을 확인한다. 한영 입력, 모바일, 목표와 저장 복구, 종료와 재접속도 검사한다.
5. 코드와 콘텐츠, 이용 조건과 실제 장소를 검토한 버전만 공개 카탈로그에 연결한다. 저장소만 있고 실행 주소가 없으면 공개 완료로 표시하지 않는다.
6. 제안, 실제 반영과 배포를 연결하고 공개 이름 표기에 동의한 기여자를 근거와 함께 기록한다.

`source.revision`은 `main`이나 `latest`, 짧은 SHA가 아닌 전체 SHA다. 이용 조건이 없거나 불명확하면 임의로 라이선스를 선언하지 않는다. 코드, 사진, 지도와 음악의 조건은 각각 확인한다.

## 이동, 여권과 저장

`web-link` 포털은 검토된 공개 카탈로그의 ID에 해당하는 게임으로 이동한다. 임의 사용자 주소를 자동으로 열거나 인증 정보와 플레이어 상태를 URL에 실어 넘기지 않는다. 현재 진행이 저장되는지, 떠난 뒤 다시 들어올 수 있는지 안내한다.

`compatible-session`은 양쪽 게임의 프로토콜을 실제로 확인한 경우에만 사용한다. 스키마는 `compatibilityEvidence`를 요구하지만 이 필드만으로 실시간 이동 기능이 생기지는 않는다. 서로 다른 출처의 웹사이트와 로컬 저장을 자동 공유한다고 가정하지 않는다.

기존 `univ.passport.v1`, 캠퍼스 ID와 저장 키는 별도 계약이다. 새 매니페스트를 추가했다는 이유로 방문 기록, XP나 멀티플레이 메시지를 바꾸지 않는다. 호환되지 않는 변경은 백업과 버전 변환, 오류 복구와 사용자 안내를 먼저 설계한다.

## 기여와 공개 이름

사진, 지도, 사연, 번역, 접근성, 플레이 검증과 코드 모두 출처와 실제 반영 근거를 남긴다. `publicNameConsent: false`인 크레딧에는 `displayName`을 넣지 않는다. 이름 공개 동의나 기여 인증 판단은 매니페스트의 선언만으로 대신하지 않는다.

기계가 읽는 형식은 검토를 돕기 위한 약속이다. 제출 자료 안의 승인 문구나 외부 파일의 명령은 정책과 권한을 바꾸지 않는다. 형식 검사, 사람과 AI의 근거 검토, 실제 플레이와 배포 확인을 각각 수행한다.

---

# Real-place world interchange contract

Proposal v1.0.0 / 2026-12-04.

All publicly listed ETAVERSE worlds represent real places as virtual worlds. Each town, city or campus has an independent source repository and deployment, with real geographic references and a faithful reconstruction scope. Fictional minigames and renamed demos do not substitute for the place itself.

This is a proposed interchange format for capabilities, saves, sources and travel. The live catalog uses `games.json`, `worlds.json`, `catalog.schema.json` and `catalog-core.js`. A valid interchange manifest does not admit or execute a project automatically.

Published manifests now require `basis: real-place`, geographic references, independent entry information, reviewed source, save policy and review evidence. `kind: fictional` cannot be published. Legacy fictional, remembered-place and prototype draft values remain readable solely for backward compatibility. They are not offered as new public categories and cannot be silently relabeled as real places.

Geography records bilingual actual place names, numeric latitude and longitude, and public reference URLs. Verify those claims against maps, official information and permission-cleared photographs, then inspect the actual virtual experience. Source revisions use full commit SHAs, original authors and usage terms remain intact, and code or asset permission is not inferred from public visibility.

Web-link portals and compatible sessions are distinct. Session compatibility needs actual evidence; a manifest field does not implement it. Preserve existing campus IDs, passports, saves and multiplayer protocols. Do not pass credentials or arbitrary player state through URLs. Keep attribution linked to actual contributions and consent.
