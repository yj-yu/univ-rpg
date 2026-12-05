# Dual-agent Ralph loop / 저용량 공동 개발

Codex와 Claude Code를 번갈아 구현자와 검토자로 사용한다. 한 회차에 임시 저장소 하나만 다운로드한다. 검토 거절 시 한 번 수정하고 다시 검토한다. 미완료 또는 검토용 작업은 보존하며, 검증 완료 및 정상 푸시 후 생성한 임시 디렉터리만 삭제한다.

저장소 단위 보호 제외 목록은 없다. KAIST, 공용 템플릿, rpg-core도 후보 작업 대상으로 등록된다. 기존 저장소 내부의 담당자 지침과 충돌하면 확인하고 중단한다. 사용자가 별도로 승인하지 않은 기존 담당자 코드 및 동시 작업을 덮어쓰지 않는다. 보안 파일, CI, 의존성 설정, 테스트 약화, 바이너리와 큰 패치의 자동 반영은 별도 검토 대상으로 유지한다.

## Windows PowerShell

Python 3.11+, Git, GitHub CLI, Node.js, Codex CLI, Claude Code 설치 및 각자 인증 필요. 두 CLI의 구독과 사용량은 별도이다. GitHub 쓰기 권한은 본인 계정의 gh auth login 및 gh auth setup-git으로 설정한다. 실행기를 신뢰한 뒤 아래 폴더만 sparse checkout 한다.

    git clone --depth 1 --filter=blob:none --sparse https://github.com/yj-yu/univ-rpg.git etaverse-control
    cd etaverse-control
    git sparse-checkout set tools/dual-ralph
    cd tools/dual-ralph
    python test_runner.py
    python run.py --doctor
    python run.py --list
    python run.py --repo army-rpg

처음에는 자동 푸시 없는 후보 모드로 실행한다. 보존된 체크아웃을 확인하고 실제 테스트를 진행한다. 동일 저장소의 앱, 예약 작업 및 다른 CLI 작성자가 중지되었음을 확인한 다음만 자동 푸시를 사용한다.

    python run.py --repo army-rpg --apply --exclusive --rounds 5
    python run.py --all --apply --exclusive --rounds 3

--all은 현재 검사 프로필이 등록된 ARMY, 허브만 순환한다. 다른 모든 등록 저장소는 --repo NAME으로 후보 작성과 교차 검토를 할 수 있다. 해당 저장소의 로컬 검사와 실제 릴리스 단계 검증을 완료한 뒤 targets.json에 검사 프로필을 추가한다. 공용 템플릿은 별도 릴리스 조건이 필요하다. 후보 모드는 자동으로 테스트 코드를 실행하지 않는다. 검증된 프로필도 로컬 테스트는 실제 브라우저 전체 검증을 대체하지 않는다. CI는 푸시 후 실행되므로 실패 시 즉시 정지하며 이전 성공 배포를 유지하는 대상 워크플로가 필요하다. 허브 Pages는 브라우저 검사가 없는 정적 검사 프로필이다.

--work-dir D:\EtaverseTemp --min-free-gb 3 옵션으로 다른 디스크와 최소 여유 공간을 설정한다. 깊이 1 복제라도 체크아웃 파일 및 모델 용량은 필요하다. 예약된 디스크 한도는 하드 캡이 아니다. CLI 캐시, 테스트 의존성은 별도 공간을 사용한다. 실패/검토 후보 보존 때문에 수동 정리가 필요할 수 있다. 로컬 잠금은 같은 작업 폴더의 실행기끼리만 유효하며 클라우드 잠금은 아니다. Ctrl+C로 중단한다. 비대화형 CLI가 설치된 OS별 실행 파일 형식과 인증은 --doctor와 후보 모드로 확인한다. 에이전트 도구 제한은 완전한 OS 격리가 아니며, 신뢰된 환경에서만 실행한다. 설치한 CLI/프로필과 실제 사용자 환경 검증 전 무인 장시간 실행 금지.
