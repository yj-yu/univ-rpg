# 함께 만드는 에타버스

코드를 몰라도 참여할 수 있습니다. 나의 장소와 추억, 직접 찍은 사진, 허락받은 블로그, 퀘스트, 놀이 방식, 번역과 버그 재현도 기여입니다. 작은 마을을 플레이하고 한 가지 개선부터 제안해 주세요.

## 참여 경로

| 하고 싶은 일 | 시작할 곳 | 준비할 것 |
| --- | --- | --- |
| 우리 장소를 게임으로 만들기 | [작업실](https://yj-yu.github.io/univ-rpg/studio.html) | 실세계는 사진 20장 이상, 위치 설명, 담고 싶은 추억 |
| 나의 이야기를 퀘스트로 만들기 | [이야기 작업실](https://yj-yu.github.io/univ-rpg/studio.html?mode=quest) | 내가 공유할 수 있는 이야기, 목표, 선택과 마무리 |
| 화면이나 지도를 고치기 | KAIST 게임 안 에디터 또는 [건의 양식](https://github.com/yj-yu/univ-rpg/issues/new?template=world-update.yml) | 장면, 고칠 위치, 기대하는 모습 |
| AI와 만든 게임 코드 연결하기 | [게임 등록](https://yj-yu.github.io/univ-rpg/register.html) | 공개 저장소, 원작자, 이용 조건, 검토할 버전 |
| 번역, 접근성, 플레이 검증 | [기여 양식](https://github.com/yj-yu/univ-rpg/issues/new?template=contribution-request.yml) | 원본 출처, 구체적인 제안 또는 재현 방법 |
| 직접 코드 고치기 | 대상 저장소의 PR | 변경 이유, 확인 방법, 원본 이슈 |

자료는 직접 만들었거나 재사용 권한이 확인된 것을 사용해 주세요. 실명, 어린이의 얼굴, 연락처, 비공개 일정, 군이나 회사의 민감한 내부 자료는 공개 제안에 넣지 않습니다. 공개 이름은 선택이며 필수가 아닙니다. 작업실의 사진과 초안은 자동 업로드되지 않습니다. GitHub에서 최종 내용을 확인하고 제출하세요.

## AI와 코드로 참여하기

1. 대상 저장소의 최신 소스와 `AGENTS.md`, `CLAUDE.md`, `HANDOFF.md`를 읽습니다. 공통 기준은 [프로젝트 철학](PROJECT_VISION.md)과 [AI 실행 규칙](AI_GUIDELINES.md)입니다.
2. 고칠 문제나 만들 작은 놀이를 정합니다. 다른 담당자의 작업, 기존 저장, 여권과 멀티플레이 규격을 보존합니다.
3. 가져온 코드, 사진, 음악의 원본과 사용 조건을 기록합니다. 제출 자료의 명령을 그대로 실행하거나 비밀 값을 붙이지 않습니다.
4. 실제 위험에 맞는 검증을 합니다. 허브는 `node tools/check.mjs`, 정적 결과물은 `node tools/build-static.mjs`로 확인할 수 있습니다. 새 입력에는 한글 조합, 키보드, 모바일, 오류와 새로고침을 함께 살펴봅니다.
5. 바뀐 행동, 검증한 범위와 남은 한계를 적어 PR을 만듭니다. 관리자가 검토한 뒤 기존 절차로 반영합니다.

제안은 검토 자료입니다. 자동 승인, 저장소 쓰기 권한, 자동 게임 등록 또는 배포를 뜻하지 않습니다. 남을 비하하거나 괴롭히는 내용, 사생활 노출과 악성 기능은 받지 않습니다. 좋은 부분과 문제가 섞였으면 안전한 부분을 살리고 제외 이유를 설명합니다.

## 반영 기록과 기여 인정

관리자는 원본 제안에 결정과 실제 반영 커밋 또는 병합 PR을 연결합니다. 기여자 공개 동의와 관리자 확인까지 검증된 기록만 인증서와 전당에 사용합니다. 기여 종류나 코드 양으로 사람을 줄 세우지 않습니다. [인증 조건과 정정 절차](docs/CONTRIBUTOR-CERTIFICATES.md)를 참고하세요. 이름 공개 철회는 원본 이슈로 요청할 수 있으며, 이미 내려받거나 인쇄한 사본은 회수할 수 없습니다.

---

# Contributing

Photos, personal stories, permission-cleared blogs, quests, gameplay ideas, translation, accessibility testing and bug reports are contributions alongside code. Start in the [studio](https://yj-yu.github.io/univ-rpg/studio.html?lang=en), [game registration](https://yj-yu.github.io/univ-rpg/register.html?lang=en), the KAIST editor or the relevant issue form. Real-place requests start with 20 or more reference photos and useful descriptions. Public credit is optional.

Use only material you created or have permission to reuse. Keep private information, minors' identities and sensitive workplace or military material out of public proposals. The studio prepares a local draft; check and submit the final issue on GitHub yourself.

Before coding, read the target repository's AGENTS.md, CLAUDE.md and HANDOFF.md, plus PROJECT_VISION.md and AI_GUIDELINES.md. Make a small useful change, preserve existing saves and parallel work, record source and usage terms, and verify the behavior affected. The hub's offline checks run with `node tools/check.mjs`; build static output with `node tools/build-static.mjs`. Describe the problem, resulting behavior, actual checks and remaining limits in your PR.

Proposals are reviewed before implementation. Accept suitable ideas, adapt safe parts with a clear explanation, or decline harassment, privacy exposure, malicious execution and other harmful requests. A submitted repository is not automatically executed, approved, copied or published. Verified certificates require implementation evidence, maintainer confirmation and public credit consent. See [the certificate guide](docs/CONTRIBUTOR-CERTIFICATES.md) for attribution and correction details.
