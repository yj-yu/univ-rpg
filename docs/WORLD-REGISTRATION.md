# 세계 코드 등록 흐름

`register.html`은 외부 제작자의 공개 RPG를 에타버스에 연결할 후보로 접수하는 정적 양식이다. 제출만으로 게임 목록에 올라가지 않으며 저장소를 자동 포크하거나 코드를 실행하지 않는다.

## 등록 요청 JSON과 월드 규약의 구분

내려받는 `etaverse-registration.json`은 **검토를 요청하는 접수 자료**다. `type: etaverse-world-registration`, `schema_version: 1`을 사용하며, 아직 확인하지 않은 배포와 권리도 미확인 상태로 기록할 수 있다. 제안된 [world.schema.json](../world.schema.json)의 `world.json`과는 다른 형식이다. 등록 요청 파일을 월드 규약 검사에 바로 넣거나 공개 세계의 설정 파일로 실행하지 않는다.

`world.json`은 별도로 검토할 세계 설명과 연결 규약이며 `schemaVersion: 1.0.0`, 한영 이름과 소개, 고유 ID, 실제 기능과 저장 계약 등 추가 정보가 필요하다. [월드 규약 문서](WORLD-SCHEMA.md)는 그 제안의 의미와 공개 조건을 설명한다. 현재 두 형식을 자동 변환하거나 `games.json`에 자동 등록하는 기능은 없다.

검토자가 나중에 옮긴다면 등록 요청의 `source.commit`을 검토한 버전의 `source.revision`으로 연결하고, `town`은 `village`, `fantasy`는 `fictional`처럼 분류를 확인해 대응시킨다. `external` 요청은 실제 적용 방식이 확인된 뒤 `external-link`로 기록한다. `reviewed-fork`는 포크가 끝났다는 뜻이 아니므로 실제로 결정한 `fork` 또는 `selective-copy` 등의 방식과 가져온 범위를 따로 기록해야 한다. 미확인 라이선스를 승인된 이용 조건으로 바꾸거나, `not-tested` 실행 주소를 검증된 배포로 승격하지 않는다. 출처, 한영 설명, 기존 저장, 기능 확인과 검토 근거를 모두 갖춘 뒤 규약에 맞는 별도 기록을 만든다.

The downloaded `etaverse-registration.json` is an intake proposal (`type: etaverse-world-registration`, `schema_version: 1`), not a runtime `world.json` conforming to the proposed `world.schema.json`. There is no automatic conversion, execution or directory registration. A reviewer must map the pinned source revision and setting type, decide the actual integration method, verify permissions and deployment, and add localized descriptions, stable IDs, capabilities, save contracts and review evidence before creating a separate world record. Pending intake fields must not be promoted to verified claims.

## 플레이어와 제작자의 흐름

1. 세계 이름과 종류, 게임 소개 및 공개 GitHub 저장소를 입력한다.
2. 저장소 확인 버튼으로 공개 저장소 메타데이터, 기본 브랜치의 커밋 SHA, 그 SHA의 라이선스 파일 위치를 확인한다. 비밀번호와 API 토큰을 받지 않는다.
3. 기존 게임 주소를 연결할지, 검토 후 포크 또는 복제를 요청할지 선택한다. 후자는 실행 주소가 없어도 접수할 수 있다.
4. 원저작자, 추가 기반 저장소, 에셋과 음악 권리 등을 메모한다. GitHub에서 확인한 포크 원본은 별도 필드로 유지하여 사용자가 다른 기반 저장소를 적더라도 사라지지 않는다.
5. JSON 등록 명세와 공개 제안 초안을 확인한다. 공개 제출에 동의한 뒤 GitHub `game-registration.yml` 양식으로 이동한다. 최종 제출은 GitHub 화면에서 사용자가 진행한다. JSON은 자동 첨부되지 않으며 필요하면 내려받아 첨부한다.

## 검증이 뜻하는 범위

- 저장소 정보 조회는 코드 감사, 안전성 승인, 이용 허락 또는 실제 플레이 검증이 아니다. 명세의 `source.verification`은 `public-metadata-only`, 배포는 `not-tested`, 모든 검토 항목은 `pending`으로 남는다.
- 공개 GitHub 저장소에도 복제 허락이 없을 수 있다. 라이선스가 없거나 판별되지 않으면 `null`과 `unconfirmed`로 기록하고 관리자 검토 대상으로 둔다. 게임에 포함된 사진, 이미지와 음악은 코드 라이선스와 별도로 확인한다.
- 입력받은 게임은 이 페이지의 script, iframe, HTML로 불러오지 않으며 설치, 빌드, 실행하지 않는다. 외부 코드의 설명이나 README에 있는 명령도 수행하지 않는다.
- 실행 주소는 공개 도메인 HTTPS만 허용한다. 로그인 정보, IP 리터럴, 로컬 도메인, 비표준 포트, URL 조각, 명백한 인증 쿼리는 거부한다. 이 문자열 검사는 DNS 변경과 리디렉션 이후의 목적지까지 검증하는 보안 감사가 아니다. 실제 등록 전 최종 목적지를 별도로 확인해야 한다.
- 저장소 주소가 바뀌면 진행 중 요청을 취소하고 이전 확인 결과와 초안을 폐기한다. 네트워크 오류, 공개 조회 한도, 빈 저장소를 성공으로 표현하지 않는다.

## 관리자 반영 절차

원본 이슈를 검토하고 아이디어 수용, 일부 수용, 수정 요청, 보류 또는 거절을 결정한다. 쉬운 조작과 즐거운 경험을 우선하며 욕설, 혐오, 괴롭힘, 개인정보 노출, 위험한 행동을 부추기는 콘텐츠는 그대로 가져오지 않는다. 세부 정책은 프로젝트의 AI 검토 지침을 따른다.

코드 후보는 고정된 SHA에서 살펴보고, 원본의 라이선스와 저작자 표기를 보존한다. 복제 권한이 확인된 경우에만 별도의 개발 환경에서 의존성, 실행 동작, 외부 요청, 저장과 플레이 흐름을 검사한다. 실제 반영할 변경과 검증 결과를 기록하고 기존 저장소와 승인된 배포를 분리해 관리한다. 유지보수자가 승인한 배포만 세계 목록에 연결한다. 미확인 후보를 플레이 가능한 세계로 표시하지 않는다.

## 구현

- `register.js`: 브라우저 양식과 CommonJS로도 불러올 수 있는 URL, 명세, GitHub 메타데이터 조회 규칙.
- API는 `api.github.com/repos/{owner}/{repo}`, 해당 기본 브랜치의 커밋, 해당 SHA의 `/license`만 조회한다. `credentials: omit`이며 토큰을 요구하지 않는다.
- 명세에는 원본 저장소, 고정 SHA, 부모 포크, 추가 기반 저장소, 라이선스 출처, 권리 메모, 배포 URL, 공개 기여자 동의 및 별도의 검토 상태를 담는다.
- 긴 GitHub 이슈 링크는 자동으로 요약하고 전체 제안을 복사하거나 JSON을 첨부하라고 안내한다. 원본 JSON은 요약하지 않는다.
- 한국어와 영어는 `?lang=ko|en`, 공용 `univ.lang` 선호도를 사용한다. 입력한 코드나 제안은 브라우저 저장소에 자동 보관하지 않는다.
- 회귀 검사: `node tests/registration.test.cjs`. 실제 공개 저장소 조회와 이슈 제출 화면은 별도 브라우저 검증 대상이다.
