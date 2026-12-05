# ETAVERSE 현재 작업 큐

갱신 기준: 2026-12-05. 장기 이력은 각 저장소 HANDOFF.md/Git history. 아래는 진행 우선순위이며 자동화별 소유 범위를 바꾸지 않는다.

| ID | 우선 | 상태 | 대상 | 다음 작업 |
|---|---|---|---|---|
| RIG-003 | P0 | in-progress | univ-rpg-template, world-rpg-template | 사용자 재보고: 보행/달리기 때 허벅지가 고간에서 빠져 보임. 실제 표면 연결 및 자연스러운 동작을 검사하고 수정. |
| RIG-004 | P0 | todo | 호환 대학 30개, 용암/ARMY/WILD 등 | RIG-003 통과 후 각 엔진 계열에 호환 패치, 실제 PC/모바일 캡처 및 배포 확인. |
| QA-001 | P1 | todo | 각 RPG 유지보수 작업 | 기존 핵심 경로 회귀: 시작/저장복구/이동/차량/퀘스트/네트워크/모바일/링크. 실패 원인 우선. |
| NEW-001 | P2 | blocked | 신규 후보 | 안정성 우선 기간에는 신규 세계 착수 보류. 후보 조사 기록만 유지. |

## 현재 확인된 사실
- 대학 원본 player.js blob f22901a535e8679ea3f90f564b765c559d428971은 이전 관절 중심 검사 통과판이지만, 사용자 실제 외관 결함 재보고로 완료 판정 취소. 경북대 포함 호환 대학에 해당 파일이 배포된 이력이 있음.
- WORLD upstream/player.js 및 WILD runtime/engine/player.js의 이전 blob 21472abe380ff9cd31e35fbc90d19d44f57a149a에는 낮은 다리 회전축 구현이 남아 있다. 대학과 동일 파일로 단순 덮어쓰지 말고 캐릭터 부분만 호환 검증.
- 이전 관절 수치 검사는 메시 표면의 연결과 실제 보행 외관을 증명하지 않는다. 골반/허벅지 표면 겹침 또는 연속 변형, 무릎/발목, 서기-걷기-달리기 전환, 승하차, NPC 및 모바일 장면을 검사.
- 원본 및 게임별 최신 상태는 작업 시작 시 다시 조회한다. QA가 미완료인 수정은 전체 배포하지 않는다. KAIST 종민 범위 유지.

## 참조
- [컨텍스트 운영 원칙](CONTEXT-CHECKPOINTS.md)
- [공용 대학 원본](https://github.com/yj-yu/univ-rpg-template)
- [WORLD 원본](https://github.com/yj-yu/world-rpg-template)
- [기존 허브 작업 이력](../HANDOFF.md)
