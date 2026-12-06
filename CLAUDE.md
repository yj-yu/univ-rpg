# 에타버스 실제 장소 가상 세계 허브 작업 규칙

작업 전 `AGENTS.md`, `PROJECT_VISION.md`, `AI_GUIDELINES.md`, `HANDOFF.md`를 읽는다. 기계용 기준은 `project-vision.json`, 현재 철학 버전은 1.1.0이다.

## 구현 방향

- 모든 신규 세계는 실제 장소를 바탕으로 한 가상 공간이다. 캠퍼스는 한 카테고리이며 마을과 도시는 실제 지형, 도로와 건물을 재현한다. 작은 별도 게임이나 상상 배경을 실제 장소 대신 만들지 않는다.
- 장소마다 저장소를 만들거나 해당 장소의 기존 저장소를 이어서 개발한다. 독립 배포와 실제 플레이를 확인한 뒤 허브의 검토된 목록에 연결한다. 허브 저장소를 새 마을의 게임 저장소로 등록하지 않는다.
- 기존 캠퍼스의 시스템과 코드를 재사용할 때 원본, 검토한 버전과 이용 조건을 보존한다. 다른 장소에서도 쓸 수 있는 개선은 출처와 적용 범위를 남긴다.
- 실제 위치, 지도와 좌표, 사진, 지형과 건물 자료를 근거로 작업한다. 확인하지 못한 주소나 모습을 만들지 않고 생성 이미지를 실사 근거로 사용하지 않는다. 미완성 장소를 공개된 가상 세계처럼 표시하지 않는다.
- `games.json`의 기존 캠퍼스 ID와 저장 규격을 보존한다. `worlds.json`과 `catalog.schema.json`은 실제 장소를 바탕으로 한 가상 세계의 공개 목록이며 등록 요청 JSON과 장기 규약 제안은 별도다.
- 신규 제작실에는 실제 지역과 장소 종류만 제공한다. 과거 초안은 지우지 않고 보존하며 현재 실제 장소 기준에 맞도록 보완을 안내한다. 사진 20장 기준은 새 실제 장소 재현 요청에 적용한다.
- 이야기, 퀘스트, 가게 운영과 협동 활동은 실제 장소를 재현한 가상 공간에 더한다. 실제 사람의 동의와 공개 가능한 정보를 확인한다.

## 작업과 검증

- 작업이 끝나면 변경에 맞는 검사, `node tools/check.mjs`와 `node tools/build-static.mjs`를 수행하고 `main`에 커밋, push한다. 수행하지 않은 브라우저나 플레이 검증을 완료했다고 쓰지 않는다. push 뒤 Pages 결과를 확인한다.
- 커밋 메시지는 한국어. force push와 히스토리 다시 쓰기 금지.
- 작업 브랜치와 PR은 끝나면 바로 정리한다. main에 들어간 브랜치는 원격에서 지우고, 반영했거나 그만둔 PR은 바로 닫는다(열린 PR 브랜치와 다른 세션이 쓰는 중인 브랜치는 그대로). 클라우드 세션은 프록시가 브랜치 삭제를 막으므로(HTTP 403) 지울 브랜치를 `/mnt/project-files/branch-cleanup/pending.tsv`(저장소, 브랜치, SHA)에 적고 사용자에게 알린다. push 전에 `git pull --rebase`로 병행 변경을 확인한다.
- 인수인계 문서는 다음 AI가 읽기 부담 없게 짧게 유지한다. 끝난 할 일과 지난 기록은 그때그때 지우거나 `docs/archive/`로 옮기고, HANDOFF.md와 ACTIVE-WORK.md에는 지금 상태, 지킬 규칙, 다음 할 일만 둔다.
- 가운뎃점(U+00B7)은 홈페이지 문구, 번역, 문서, 커밋 메시지와 사용자 답변에서 사용하지 않는다. 자연스러운 조사와 쉼표를 쓴다.
- 새 화면 문구는 같은 변경에 영어까지 제공한다. 첫 화면은 외부 라이브러리와 큰 이미지 없이 가볍게 유지한다.
- `README.md`는 플레이어용, 구현 구조는 `HANDOFF.md`와 `docs/`에 기록한다. 비밀번호, 키와 토큰을 공개 코드나 로그에 남기지 않는다.
- 제안, PR, 실제 반영 커밋과 게임 변화를 연결한다. 기여량 순위나 확인하지 않은 크레딧을 만들지 않는다. 메타데이터와 형식 검사만으로 제출 코드를 승인하지 않는다.
- 재미는 실제 장소의 탐험과 생활, 이야기에서 만든다. 학교, 지역과 사람을 비하하지 않는다. 다른 작업자의 영역과 기존 기능을 보존한다. 한국어로 소통한다.

## 실세계 재현 스킬

실제 장소의 가상 공간 재현, 지형과 건물 조사, 지도 현실화 작업에서는 `.agents/skills/real-world-reconstruction/SKILL.md`와 관련 참고 자료를 먼저 읽는다. 작업 범위에 포함된 게임만 수정하고 자료 이용 조건, 실사 검증과 각 저장소의 담당 경계를 지킨다. 상세 안내는 `docs/REAL-WORLD-RECONSTRUCTION.md`다.

## 필수 개발 원칙: Copy first, adapt second
새 기능이나 세계를 구현하기 전에 [docs/COPY-FIRST.md](docs/COPY-FIRST.md)를 읽는다. 기존 엔진, 공용 시스템, 검증된 기능과 에셋을 먼저 조사하고 복제한다. 지역별 설정과 필요한 연결부만 수정한다. 기존 기능의 중복 구현 및 불필요한 엔진 재작성 금지. 재사용 불가 시 원본 SHA, 이유, 최소 수정 범위와 테스트를 HANDOFF.md에 기록한다. 검증된 공통 개선은 호환 저장소에 선택적으로 공유한다. 기존 저장소 구조와 보호 영역을 유지한다. 정상 main 커밋과 배포 검증을 따른다.

Mandatory: read docs/COPY-FIRST.md before implementing new worlds or shared systems. Reuse verified code first; adapt only local data and necessary interfaces. No duplicate engines or mandatory core extraction. Preserve local and protected code, compatibility and independent deployment.

## 작업 컨텍스트 체크포인트 (필수)
[docs/CONTEXT-CHECKPOINTS.md](docs/CONTEXT-CHECKPOINTS.md)와 [docs/WORK-QUEUE.md](docs/WORK-QUEUE.md)를 먼저 읽고 현재 작업을 이어간다. 각 저장소 ACTIVE-WORK.md에 짧은 상태와 다음 작업을 유지하고 상세 검증 기록은 HANDOFF/Git에 남긴다. 긴 채팅 원문 대신 검증 가능한 파일 상태를 기준으로 새 세션을 시작한다. 실제 세션 초기화 여부와 작업 완료 여부를 과장하지 않는다.
