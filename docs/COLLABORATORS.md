# 협업자 신청 처리

허브의 "협업자 신청하기"는 `.github/ISSUE_TEMPLATE/collaborator.yml` 이슈 양식으로 연결된다. 신청은 모두 `collaborator` 라벨이 붙은 공개 이슈로 모인다. 자동 초대는 없다. 관리자가 확인해야 한다.

## 라벨

| 라벨 | 뜻 | 허브 표시 |
|---|---|---|
| `collaborator` | 신청서 (양식이 자동으로 붙임) | 신청 |
| `approved` | 관리자가 확인함, 초대 대기 | 확인함 |
| `invited` | 초대를 보냄 (스크립트가 붙이고 이슈를 닫음) | 초대함 |

거절은 이슈를 "Close as not planned"로 닫는다. 허브 목록에서 빠진다.

## 한꺼번에 처리하기

1. https://github.com/yj-yu/univ-rpg/issues?q=label%3Acollaborator+is%3Aopen 에서 신청을 읽는다.
2. 받을 신청에 `approved` 라벨을 붙인다. "전체"를 고른 신청은 본문의 캠퍼스 칸을 원하는 저장소 이름(`kaist-rpg` 같은)으로 고친다.
3. 저장소 관리자 권한이 있는 `gh` 로그인 상태에서:
   - `node tools/invite.mjs --list` : 열린 신청 전체 보기
   - `node tools/invite.mjs` : 초대할 사람과 저장소 미리 보기 (아무것도 바꾸지 않음)
   - `node tools/invite.mjs --go` : 고른 저장소마다 push 권한으로 초대, 이슈에 안내 댓글, `invited` 라벨, 이슈 닫기

초대 대상 아이디는 양식의 "GitHub 아이디" 칸을 쓰고, 형식이 틀리면 이슈를 쓴 계정으로 대신한다. 저장소 이름은 `games.json`에 있는 것만 받는다.

## 개인정보

양식과 허브 모두 "공개된다, 이메일 전화 실명은 쓰지 말라"고 안내한다. 연락은 이슈 댓글로만 한다. 개인정보가 적힌 신청이 오면 그 부분을 지우고 댓글로 알린다.
