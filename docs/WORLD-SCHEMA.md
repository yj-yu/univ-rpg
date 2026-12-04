# 연결되는 세계의 데이터 약속

상태: 제안 v1.0.0 / 2026-12-04  
검증 형식: [world.schema.json](../world.schema.json)  
방향: [프로젝트 철학](../PROJECT_VISION.md), [AI 실행 규칙](../AI_GUIDELINES.md)

이 규약은 마을, 도시, 학교와 직접 만든 게임을 같은 허브에 소개하고 연결하기 위한 제안이다. 현재 `games.json`을 자동으로 대체하거나 모든 게임을 하나의 서버와 세이브로 합치는 구현은 아니다. 실제 이식은 기존 API, 사용자 저장과 배포를 확인한 뒤 게임별로 진행한다.

## 목표

- 장소의 종류와 게임 장르를 구분한다. 한 마을에 탐험, 이야기와 타이쿤이 함께 있을 수 있다.
- 만든 사람과 원본 저장소, 검토한 버전, 사용 조건과 반영 근거를 보존한다.
- 실제 가능한 기능을 명시한다. 에디터, 멀티플레이와 여권을 지원한다고 추정하지 않는다.
- 단순 웹 이동과 세션이 호환되는 이동을 구분한다. 둘을 같은 기능으로 홍보하지 않는다.
- 기존 저장을 유지하고, 변경이 필요하면 명시적인 마이그레이션과 복구 방법을 기록한다.

## 월드 매니페스트

파일 이름은 `world.json`을 권장한다. `schemaVersion`을 읽고 지원하는 버전만 처리한다. ID는 소문자 영문, 숫자와 하이픈으로 이루어진 고유 식별자이며, 공개한 ID를 이름 변경 때문에 바꾸지 않는다.

| 필드 | 의미 |
| --- | --- |
| `schemaVersion` | 이 규약의 버전. 현재 제안은 `1.0.0`. |
| `id`, `title`, `summary` | 고유 ID와 한영 이름 및 소개. |
| `kind` | 캠퍼스, 마을, 도시, 초중고, 회사, 군 관련 기억, 추억, 허구 등 장소의 종류. |
| `basis` | 실재 장소, 기억을 바탕으로 각색한 장소 또는 허구. 사실과 창작의 경계를 설명한다. |
| `stage` | 제안, 시제품, 미리 보기, 공개, 보관 상태. 공개라고 적는 것만으로 실제 배포를 입증하지 않는다. |
| `gameModes` | 탐험, 이야기, 타이쿤, 추리, 협동, 미니게임, 역할 놀이 등. |
| `entry` | 검토한 HTTPS 게임 주소와 기본 입장 지점. |
| `source`, `importedFrom` | 원본 또는 가져온 코드 저장소, 고정한 전체 커밋 SHA, 적용 방식, 사용 조건과 가져온 범위. |
| `capabilities` | 실제 확인한 멀티플레이, 에디터, 여권, 저장 내보내기 지원 여부. |
| `save` | 기존 저장 이름 공간과 버전, 보존 또는 명시적 변환 정책. |
| `portals` | 대상 월드 ID와 이동 방식. 링크 이동은 세션 이동을 보장하지 않는다. |
| `references`, `credits` | 자료 출처, 사용 조건, 역할, 반영 근거와 이름 공개 동의. |
| `review` | 제안 원문, 반영 판단, 검증 근거와 확인 시각. |
| `extensions` | 실험 필드. 공통 허브는 모르는 값을 실행하거나 신뢰하지 않는다. |

## 유효한 제안의 예

아래는 형식을 보여 주는 허구의 예시다. 실제 존재하거나 배포된 게임이 아니다.

```json
{
  "schemaVersion": "1.0.0",
  "id": "example-neighborhood",
  "title": {"ko": "예시 동네", "en": "Example neighborhood"},
  "summary": {"ko": "작은 가게를 운영하며 이웃에게 편지를 전하는 창작 게임 제안", "en": "A fictional proposal about running a little shop and delivering letters to neighbors."},
  "kind": "village",
  "basis": "fictional",
  "stage": "proposed",
  "gameModes": ["exploration", "story", "tycoon"],
  "capabilities": {"multiplayer": false, "editor": false, "passport": false, "saveExport": false}
}
```

`published`로 전환하려면 검토된 `entry`, `source`, `save`, `review`가 필요하다. 반영 또는 일부 반영 판단, 확인 시각과 근거 링크가 있어야 스키마 검사를 통과한다. 그래도 실제 주소의 동작, 권한, 사용 조건이나 검토자의 신뢰성을 JSON만으로 판정할 수는 없다. 공개 전에 별도의 사람이 확인할 수 있는 자료와 실행 검사가 필요하다.

## 게임과 코드 저장소를 제안하는 흐름

1. 작성자가 원본 저장소 또는 게임 주소, 만든 부분, 원하는 적용 범위와 사용 조건을 제출한다.
2. 검토자는 정확한 버전을 고정하고 코드와 의존성, 네트워크 및 저장 동작, 출처와 공개 가능한 자료를 확인한다. 읽지 않은 외부 코드를 바로 실행하지 않는다.
3. 독립 세계로 포크할지, 공용 모듈만 필요한 만큼 복사할지, 원래 게임으로 링크할지 결정한다. 적용 이유와 원작자의 표기 조건을 남긴다.
4. 분리된 검증 환경에서 첫 실행, 목표와 보상, 입력, 모바일, 저장 복구와 온라인 종료를 시험한다. 발견한 문제는 원본과 연결해 기록한다.
5. 코드와 콘텐츠, 사용 조건이 확인된 버전만 허브 등록 및 배포 검토로 옮긴다. 커밋 SHA만 있고 실제 플레이 가능한 주소가 없으면 공개 완료로 표시하지 않는다.
6. 원본 제안과 반영 커밋 또는 PR, 실제 배포 결과를 연결한다. 이름 공개에 동의한 기여자를 해당 근거와 함께 기록한다.

가져오는 방식은 `original`, `fork`, `selective-copy`, `external-link`로 구분한다. `revision`은 브랜치 이름이나 `latest`가 아닌 검토한 전체 커밋 SHA다. `license.identifier`는 확인한 사용 조건을 가리키며 `license.termsUrl`은 그 근거다. 사용 조건이 없거나 불명확하면 임의로 MIT 같은 라이선스를 선언하지 않고 검토 대기로 남긴다.

## 이동, 여권과 저장

`web-link` 포털은 사용자가 선택한 대상 게임으로 이동한다. 대상은 검토된 월드 레지스트리의 ID로 찾는다. 임의 사용자 문자열을 실행하거나 검증하지 않은 주소로 자동 이동하지 않는다. 게임을 떠나기 전에 저장 상태와 현재 진행이 어떻게 되는지 안내한다.

`compatible-session`은 양쪽 게임의 세션과 프로토콜을 실제로 검사한 경우에만 사용한다. 스키마도 `compatibilityEvidence`를 요구한다. 이 필드가 있다고 자동 이동 기능이 생기지는 않는다. 다른 출처의 웹사이트와 로컬 저장을 자동 공유할 수 있다고 가정하지 않는다. 인증 정보나 임의 플레이어 상태를 URL로 넘기지 않는다.

현재 사용 중인 `univ.passport.v1`과 각 게임의 기존 저장 키는 별도 계약이다. 새 매니페스트를 추가했다는 이유로 저장 키, 방문 기록, XP와 멀티플레이 메시지를 바꾸지 않는다. 호환되지 않는 변경은 이전 데이터의 복사본, 버전 변환, 오류 시 복구와 사용자 안내를 설계한 뒤 별도 검토한다.

## 자료와 크레딧

실세계 제작 요청은 공개 가능한 참고 사진 20장 이상을 기본으로 한다. 매니페스트의 `references` 수가 정확도를 증명하지 않으며, 하나의 사진 묶음과 같은 내용의 중복 사진도 자동으로 20개 근거로 세지 않는다. 촬영 맥락, 중요한 특징, 사용 조건과 사실 검증을 함께 확인한다.

`publicNameConsent: false`인 크레딧에는 `displayName`을 넣을 수 없다. 공개 동의는 자동으로 얻어지는 값이 아니며 실제 제안의 동의 내용과 연결해 검토한다. 공개 매니페스트에 개인 연락처, 얼굴 식별 자료, 비밀 토큰, 제한 구역의 민감 정보를 넣지 않는다. 인증서의 발급 판단은 매니페스트만으로 대신하지 않는다.

## 단계적 도입

먼저 새 제작 요청에서 장소 유형과 놀이 유형을 받아 비교 가능한 설명으로 정리한다. 다음으로 하나의 검증된 세계에 매니페스트를 붙이고 기존 `games.json` 카드와 비교한다. 정보가 맞는지 확인한 뒤 허브 로더에 버전 판별과 명확한 실패 표시를 더한다. 포털과 세션 연동은 별도의 검증 단계다. 한 번에 모든 저장소를 바꾸거나 검증하지 않은 월드를 추천 대상으로 추가하지 않는다.

---

# Connected world manifest

Status: proposal v1.0.0 / 2026-12-04. This is an interchange design, not a replacement already deployed for `games.json` or a shared runtime for every game.

The manifest separates a world's setting from its game modes and records a stable ID, Korean and English descriptions, development stage, verified entry URL, pinned source revision, usage terms, capabilities, saves, portals, references, attribution and review evidence. `world.schema.json` defines the proposed structure. The fictional example above demonstrates a valid proposal, not a deployed game.

A `published` record requires entry, source, save policy and review. Accepted or partially accepted decisions need a verification timestamp and evidence. Schema validity cannot prove deployment, permissions, safe code, real consent or trustworthy review. Confirm those separately before publication.

For submitted code, preserve the original repository and reviewed full commit SHA. Inspect dependencies, execution, network and storage behavior before running unfamiliar code. Choose an original contribution, fork, selective copy or external link explicitly. Record usage terms and the imported scope; do not invent a license when rights are unclear. Test in an isolated environment, then connect the proposal, implementation and actual deployment evidence.

`web-link` means navigation to a reviewed registry entry. `compatible-session` requires evidence that both games' protocols work together; the field itself does not implement live travel. Do not assume different origins share local storage. Do not transmit credentials or arbitrary player state in URLs. Preserve existing `univ.passport.v1` data and game save keys. Review migrations, backups and recovery separately.

Twenty shareable reference photos start a real-place request; reference counts cannot prove accuracy. Inspect distinct views, context, usage terms and factual support. Attribution records with `publicNameConsent: false` must omit `displayName`. Consent and contribution certificates need the original supporting evidence, not just a manifest assertion. Keep private, restricted and secret data out of public manifests.

Adopt incrementally: collect descriptive metadata, validate one world, compare it with existing hub records, add explicit version handling and failure states, then verify travel separately. Do not mass-migrate repositories or recommend unverified worlds.
