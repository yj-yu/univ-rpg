# 메인 개발 기록과 오픈소스 현황

## 화면

세계 목록 다음의 `#updates`는 작은 개발 현황과 접지 않은 최신 기록이다. 현황은 연결된 저장소 수, 이번 주 커밋, 누적 커밋, 열린 이슈와 PR만 간결하게 표시한다. 스타와 포크는 사용자 화면에서 제외하고 기존 수집 데이터의 호환성은 유지한다. 기본 세 건을 표시하고 이전 기록을 세 건씩 펼친다. 저장소 선택은 목록과 옆의 저장소 현황을 함께 바꾸며, 커밋 제목은 원문 코드 변경으로 연결한다.

목록에는 수집한 각 저장소의 최근 세 커밋이 들어간다. 전체 Git 기록이나 모든 PR 목록을 내려받는 기능은 아니다. 저장소 이름 버튼으로 해당 기록만 고를 수 있고, 전체 저장소를 선택하면 날짜순 목록으로 돌아온다. 기여 가이드와 저장소의 코드, 이슈, PR로 연결한다. 한국어와 영어 전환 시 저장소 선택을 유지한다.

`activity.css`가 새 두 영역의 배치를 담당한다. `hub.js`는 렌더링과 상호작용, `activity-core.js`는 데이터를 정리한다. 기존 캠퍼스 상세와 커뮤니티의 사진, 기여 기록 및 여권은 기존 위치와 계약을 유지한다.

## 수집 범위와 의미

`tools/status.mjs`는 기존 Pages 빌드에서 실행한다. 기존 시간별 일정과 push 배포 경로를 사용하며 새로운 예약 작업을 만들지 않는다. 대상은 `games.json`의 캠퍼스, `worlds.json`의 등록된 장소 저장소, `games.json`의 허브다. `owner/repo`를 소문자로 정규화하여 중복 제거한다. 2026-12-04 카탈로그에는 캠퍼스 34개, 용암동, 허브로 총 36개 저장소가 있다.

- `repositories["owner/repo"]`는 전체 범위의 정규화된 결과다.
- `repos[repo]`는 기존 캠퍼스의 호환용 별칭이다. `UOS-rpg` 같은 원래 철자를 유지한다.
- 커밋 수는 GitHub 기본 브랜치의 이력이다. 여러 저장소의 합이며 공유한 이력을 전역에서 중복 제거한 수치는 아니다.
- 이번 주의 시작은 한국시간 월요일 00:00이며 `weekStart`에 UTC ISO로 저장한다.
- `issues`는 GitHub의 `open_issues_count`로, 열린 이슈와 PR을 함께 센다.
- 기여자 수는 선택한 저장소에서만 표시한다. 같은 사람을 여러 번 더할 수 있는 전체 기여자 합계는 만들지 않는다.
- `generated`는 수집 시작 시각, 각 저장소의 `checkedAt`은 해당 수집을 마친 시각이다. 화면에는 수집 시각을 KST로 표시한다.

GitHub 공개 API 결과만 수집한다. 작성자 개인정보, 커밋 본문, 제안 본문이나 사진을 새 현황에 넣지 않는다. 기존 제안 집계는 검토용 필드만 유지한다. 요청별 제한 시간은 12초, 동시에 처리하는 저장소는 최대 세 개다.

## 미수집과 검증

지표별 합계는 `{value, known, total}`을 사용한다. 확인한 0은 0으로 보여 주고, 미수집은 `—`로 표시한다. 일부 저장소만 확인했으면 항목 아래에 수집 범위를 함께 표시한다. 한 API 요청이 실패해도 다른 요청으로 얻은 정상 수치와 커밋은 보존한다. `status.json` 로딩 실패는 빈 피드와 구분하며, 세계 목록 일부가 없으면 저장소 범위가 불완전함을 알린다.

커밋은 저장소별 SHA로 중복을 정리하고 날짜순으로 표시한다. 원문 제목은 그대로 보존하고 HTML로 해석하지 않는다. 검토한 설명은 `games.json.news`의 전체 SHA가 실제 수집한 SHA와 정확히 일치할 때만 원문 아래에 더한다. 설명만으로 새 기록을 만들어 넣지 않는다.

커밋은 구현 이력이며 배포 완료의 증거가 아니다. 옆의 Pages 기록도 수집 당시의 상태다. 실제 공개 버전이나 카탈로그의 검토 SHA를 자동으로 바꾸지 않는다. 모든 외부 링크는 검증한 GitHub 저장소, 커밋 또는 Actions 실행 경로에 한정한다.

## 확인 방법

```sh
node tools/check.mjs
node tools/build-static.mjs
```

공통 검사에 `tests/activity.test.cjs`와 `tests/status.test.mjs`를 포함한다. 다른 소유자의 동명 저장소, 기존 별칭, 잘못된 URL과 SHA 및 날짜, 원문 메시지, 부분 실패, 수집 범위, 페이지 수 계산과 요청 시간 제한을 오프라인으로 검사한다.

로컬 화면 확인은 기존 공개 현황과 용암동 및 허브의 실제 공개 API 결과로 진행했다. 데스크톱, 390px 및 320px 프레임에서 한국어와 영어 배치, 가로 넘침, 저장소 선택과 언어 전환, 더 보기 이후 첫 새 커밋으로의 키보드 포커스를 확인했다. 프레임 검사는 실제 모바일 기기 검증과 구분한다. 의도적으로 잘못된 미리 보기 JSON으로 로딩 실패와 언어 전환도 확인했다. 임시 검토 파일과 JSON은 배포 소스에 포함하지 않는다.

## English

The home page exposes a compact development status strip and a visible development feed after the world directory. Stars and forks are not displayed; the collected data remains backward compatible. It includes registered campus and independent-world repositories plus the hub, deduplicated by owner and repository. The existing Pages workflow collects the data on its current schedule.

The feed shows up to three collected commits per repository, three rows at a time. Repository selection also updates source, issue, pull-request and deployment links. Raw commit titles are preserved. Reviewed explanations require an exact full-SHA match. A commit is not deployment evidence and does not advance a reviewed catalog revision.

Missing values stay unknown instead of becoming zero. Partial aggregates show their coverage. Loading failures are distinct from empty histories. The UI is bilingual, preserves the selected repository and supports narrow layouts and keyboard focus after expansion. New tests are part of the existing offline release check. Browser checks use real collected records; temporary fixtures are excluded from deployment.
