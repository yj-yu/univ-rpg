# ACTIVE WORK

## 2026-12-09 QA-001 (P1), RIG-003/004 (P0), verify
- 기준 허브 main `be768df3a8bb4cc8da781ac1fc467f5ae03fc6d0`, 열린 PR 0. [Pages #228](https://github.com/yj-yu/univ-rpg/actions/runs/48150371502) build 147775561199 / deploy 147776090920 success; 실제 로그 node tools/check.mjs JS 15/HTML 9, 한영 카드, 사진 시간 제한, 등록/기여, 저장 복구 및 cross-tab PASS, build-static.mjs 및 동일 SHA 배포 success(2026-12-08T20:09:57Z). 허브 브라우저 단계 없음. Node 20 액션 deprecation 경고는 실패 아님.
- 기존 용암동 카드와 진입 URL의 설명 불일치 확인. 용암동 저장소 main b56d53a47241ae668b3c7bb521f1766b065dc79f의 [HANDOFF](https://github.com/yj-yu/yongam-rpg/blob/b56d53a47241ae668b3c7bb521f1766b065dc79f/HANDOFF.md), [조립 스크립트](https://github.com/yj-yu/yongam-rpg/blob/b56d53a47241ae668b3c7bb521f1766b065dc79f/tools/build-cheongju-release.sh), [Pages](https://github.com/yj-yu/yongam-rpg/actions/runs/47632647911) build/deploy 실제 단계 및 로그 확인: 루트 청주 Three/Vite 정적 빌드, /yongam/ WORLD 및 /legacy/ 이전 판 유지. WORLD 하위판 브라우저 단계와 루트 청주 빌드를 구별. 루트 직접 플레이/저장 호환 재검증 없음.
- worlds.json의 해당 카드 한영 제목/설명 및 기존 캡처 설명 8개 문자열만 수정해 이전 이미지와 현재 진입 범위를 구분. 새 캡처/가짜 이미지 없음. 기존 입장 URL, ID, 지도 좌표, 저장, 검토·배포 고정 SHA 및 이미지 원본/경로 유지; 다른 항목 byte 변경 없음. 이전 검토와 현재 빌드를 설명에서 구분; 현재 루트의 새 검토 승격 보류. JSON 파싱 및 변경 범위/다른 항목/고정 메타데이터 보존 비교 통과. 변경 SHA는 본 파일 Git 이력 참조. JS 변경 없음, 변경 후 전체 CI 별도 확인.
- WORLD main f198ef7095e17a9e57e7a24dcea1684d4861f69d 유지, 이전 staging 48138203780 PC/mobile QA 및 두 캡처 검토 기록은 이전 체크포인트 Git 이력 참조. 공개 pin 변경 없음. 연속 모션, GLB 옷장, 모바일 하단 OSM 겹침 미확인. NEW-001 blocked, 신규 착수/타 저장소/워크플로/스케줄 변경 없음.
- 로컬 github.com / yj-yu.github.io DNS 실패, 공개 허브/청주 직접 접속, 변경 후 로컬 전체 검사/빌드 및 실브라우저, 실기기 FPS, 실서버 멀티플레이 미검증. 새 세션 초기화 확인 없음.
- 다음 한 가지: 청주 루트 최신 PC/mobile 실제 실행, 저장 계약 및 권리/고정 캡처를 검증한 뒤 카드의 현재 검토 SHA와 이미지 갱신 여부 판단. WORLD 담당의 downstream 검증과 충돌 금지.

이전 검증 상세는 Git 이력과 HANDOFF.md 참조.
