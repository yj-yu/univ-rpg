# 에타버스 기여 인증서

`certificate.html`은 반영된 공개 기여를 확인하고 인쇄용 PDF 또는 SVG로 간직하는 화면이다. `hall.html` 명예의 전당에는 같은 검증을 통과한 기여를 표시한다. 사진, 장소 조사, 이야기, 퀘스트, 블로그, 번역, 플레이 오류 수정과 AI를 활용한 코드 기여 모두 같은 절차를 따른다. 인증서는 커뮤니티의 기여 기록이며 학위나 공인 자격이 아니다.

## 참여자 흐름

1. 제작 요청이나 세계 수정 제안을 남긴다. 공개 크레딧에 동의하면 `공개 기여자 이름 (선택) / Credit name (optional)` 필드에 닉네임을 적는다.
2. 관리자가 기여를 검토하고 실제 변경을 반영한다.
3. 기여 현황 또는 `certificate.html?issue=123`에서 원본 제안과 실제 반영 근거를 확인한다.
4. 확인이 성공하면 인쇄 또는 PDF 저장, SVG 이미지 저장 버튼을 사용할 수 있다. 영어는 `?lang=en` 또는 화면의 언어 버튼으로 제공한다.

목록은 `status.json`의 `workshop.items`를 사용하지만, 목록 자체는 발급 근거가 아니다. 최신 공개 이슈와 실제 커밋 또는 PR을 다시 조회한다. 오래된 기여가 최근 300개 집계에서 빠졌어도 이슈 번호로 조회할 수 있다. 공개 이름을 비워 둔 기여는 이름이 있는 인증서를 만들지 않는다. 빈 결과, 검토 중, 오류, 조회 한도는 발급 성공으로 표현하지 않는다.

## 관리자 확인 형식

기존 제안 이슈를 다음과 같이 마무리한다.

- 이슈 상태를 완료로 닫고 `world-implemented` 라벨을 붙인다. `not_planned` 종료는 발급 대상이 아니다.
- 공개 닉네임은 기존 동의 필드에 있어야 하며, 1~32자의 문자, 숫자, 밑줄, 하이픈만 허용한다.
- 저장소의 OWNER, MEMBER 또는 COLLABORATOR가 아래 형식을 원본 이슈 본문 또는 댓글에 남긴다. 공개 동의 이름, 이슈 번호와 실제 반영된 커밋 전체 SHA로 바꾼다. `ETAVERSE-CREDIT-NAME`은 현재 공개 이름 동의 필드와 정확히 일치해야 한다. `ETAVERSE-CREDIT-TITLE`은 관리자가 검토한 전시 문구이며 생략하면 이슈 번호만 표시한다.

```text
ETAVERSE-CREDIT-NAME: 다온
ETAVERSE-CREDIT-TITLE: 도서관 추억 퀘스트
ETAVERSE-IMPLEMENTED #123: https://github.com/yj-yu/kaist-rpg/commit/0123456789abcdef0123456789abcdef01234567
```

병합된 PR도 사용할 수 있다.

```text
ETAVERSE-CREDIT-NAME: 다온
ETAVERSE-CREDIT-TITLE: 도서관 추억 퀘스트
ETAVERSE-IMPLEMENTED #123: https://github.com/yj-yu/kaist-rpg/pull/27
```

위 주소와 번호는 설명용 예시다. 실제 기여 기록으로 사용하지 않는다. 일반 문장에 임의의 커밋 링크가 있다는 이유만으로 인증하지 않는다. 정확한 마커, 원본 이슈 번호와 관리자 역할을 확인하고, GitHub에서 커밋의 존재 또는 PR 병합 상태와 대상 저장소를 조회한다. 허브, 공용 템플릿과 `games.json`에 등록된 yj-yu 저장소만 반영 근거로 허용한다.

지원하는 이슈 종류는 `[World update]`, `[World request]`, `[Quest request]`, `[Contribution]`, `[Game registration]` 제목 또는 `world-update`, `world-request`, `quest-request`, `contribution`, `game-registration` 라벨이다. 새 양식에도 공개 닉네임 동의 필드 머리말을 유지한다. 코드 PR, 블로그와 이야기 기여도 허브 기여 요청에서 실제 반영 근거를 연결하는 동일 절차를 사용한다.

## 명예의 전당과 공개 철회

- `hall.html`은 status.json을 후보 번호 탐색에만 사용한다. `stage: "done"`인 이슈 번호를 받고 집계 파일의 이름, 제목이나 `verificationCandidate`를 승인 근거로 사용하지 않는다. 이름이나 제목은 아직 전시하지 않고 사용자가 확인을 시작할 때 최대 5건씩 조회한다.
- 실제 승인된 이름과 관리자가 확인한 제목만 전시한다. 작성자가 승인 뒤 이슈 제목을 악의적으로 바꾸어도 전당과 인증서에는 반영하지 않는다. 닉네임을 바꾸면 새 이름에 대한 관리자 승인이 필요하다.
- 기여 수나 커밋 양으로 순위를 만들지 않는다. 최근 후보를 순서대로 확인하며 서로 다른 기여 형태를 같은 방식으로 인정한다.
- 공개 동의를 비우거나 `world-implemented`를 제거하거나 `credit-revoked`, `world-rejected`, `contribution-rejected` 라벨이 생기면 다음 원본 조회에서 발급과 전시를 거부한다. 표시한 기록 재확인 시 해당 배치를 먼저 제거하고 통과한 기록만 되돌린다.
- 전당과 인증서의 정보 수정 또는 공개 철회 링크에서 원본 이슈를 연결한 요청을 작성할 수 있다. 요청 화면을 여는 것만으로 메시지를 제출하지 않는다. 관리자는 이슈 작성자와 요청의 관계를 확인하고 표기 정정 또는 철회를 적용한다.
- 로컬 저장소에 승인 결과를 영구 저장하지 않는다. 이전에 내려받은 이미지나 이미 열린 탭을 원격으로 지우지는 못하므로 원본 조회가 현재 상태의 기준이다. 안전 문제 제보는 기여자에 대한 비난이나 공개 순위로 표시하지 않는다.

## 확인 범위

- 발급 번호는 `ETV-UNIV-RPG-<원본 이슈 번호>`로 고정한다. 이름이나 날짜를 URL에서 받지 않는다.
- 본문 및 댓글은 텍스트로만 읽는다. 명령어를 실행하거나 HTML을 넣지 않는다. SVG의 모든 외부 문자열은 XML escape를 거친다.
- 확인 시 GitHub 공개 API만 읽는다. API 키나 계정 로그인이 필요 없으며, 데이터를 수정하거나 메시지를 보내지 않는다.
- 댓글은 최대 300개, 근거 후보는 최대 5개까지 확인한다. 긴 스레드라면 관리자가 원본 본문에 승인 마커를 남기거나 추후 수집기를 확장한다.
- 온라인 확인이 불가능하면 다운로드를 잠근다. 실시간 API 조회 한도와 연결 실패는 구분한다.
- 다운로드는 당시 확인된 기여의 기념 기록이다. 이미지는 수정할 수 있으므로 서명된 자격 증명이라고 주장하지 않는다. 원본 이슈 링크에서 현재 승인과 공개 동의 상태를 확인한다.
- GitHub의 관리자 역할 표시는 실제 신원 인증이 아니다. 시스템은 공개 기여의 승인과 반영 근거를 확인하며, 대학이나 회사가 발급한 자격이나 실명 인증을 대신하지 않는다. 악성 요청은 프로젝트의 검토 지침에 따라 전체 또는 일부를 거절하고, 안전하게 반영된 부분만 관리자 확인 문구로 기재한다.
- 추후에는 서명된 공개 발급 목록과 폐기 상태를 도입할 수 있다. 비공개 저장소나 오프라인 확인을 임의로 우회하는 fallback은 제공하지 않는다.

## 구현과 확인

파일: `certificate.html`, `certificate.css`, `certificate.js`, `hall.html`, `hall.css`, `hall.js`. 배포 복사 목록에 여섯 파일 모두 포함한다. `certificate.js`의 `window.EtaverseCertificate`를 전당에서도 사용한다. 인증서 화면에는 초기 SAMPLE 미리보기만 있으며, 실제 미승인 이름이나 기여 데이터를 예시로 사용하지 않는다.

```sh
node tests/certificate.test.js
```

검사는 동의 없음, 검토 중, not_planned, 위조 관리자 역할, 이슈 번호 불일치, 허용되지 않은 저장소, 없는 커밋, 미병합 PR, 조회 실패, SVG escape를 포함한다.

공식 API 참고: [이슈 조회](https://docs.github.com/en/rest/issues/issues#get-an-issue), [이슈 댓글](https://docs.github.com/en/rest/issues/comments#list-issue-comments), [PR 조회](https://docs.github.com/en/rest/pulls/pulls#get-a-pull-request).

## English

The certificate acknowledges an implemented ETAVERSE community contribution. It is not an accredited qualification or identity verification. A recent workshop entry is only a discovery aid. Before enabling PDF printing or SVG download, the page reads the current public issue, checks public credit consent and the `world-implemented` completion state, requires an exact `ETAVERSE-IMPLEMENTED #<issue>: <implementation URL>` marker and matching `ETAVERSE-CREDIT-NAME` written by a maintainer, and verifies the commit or merged PR in a registered project repository. An optional `ETAVERSE-CREDIT-TITLE` supplies a reviewed display title; later edits to the request title cannot replace it. Names and dates are never taken from URL parameters. API errors keep issuance disabled. Exported images include their stable verification URL, original issue and implementation source. The hall checks at most five candidates on request, displays only passing records, offers correction and withdrawal links, and excludes withdrawn or rejected records on the next source check. No ranks, fabricated contributors or permanently cached approval records are used.
