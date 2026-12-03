# 공용 실세계 재현 스킬

원본: https://github.com/lastdefiance20/real-world-reconstruction-skill
고정 원본 커밋: `e782bbaae7a3a150d1b90a7c80039496e406e843`
라이선스: MIT (스킬 폴더의 LICENSE 보존)

## 사용 방법

관악, KAIST, POSTECH, UW 및 다른 대학 RPG의 실제 지도와 건물을 개선할 때 수정할 게임 저장소를 활성 프로젝트로 연 뒤 다음 스킬을 먼저 읽는다.

- [에타버스에 저장한 SKILL.md](../.agents/skills/real-world-reconstruction/SKILL.md)
- [고정 원본 SKILL.md](https://github.com/lastdefiance20/real-world-reconstruction-skill/blob/e782bbaae7a3a150d1b90a7c80039496e406e843/skills/real-world-reconstruction/SKILL.md)

다른 게임 저장소에서는 공용 저장소 `yj-yu/univ-rpg`의 `.agents/skills/real-world-reconstruction/SKILL.md` 및 같은 폴더의 references, assets, scripts를 읽는다. 작업 범위에 포함된 게임만 수정하며 허브를 다른 게임 지도 대신 수정하지 않는다.

원본 README의 호출 문구:

```text
Read https://github.com/lastdefiance20/real-world-reconstruction-skill and make the current map realistic.
```

## 작업 원칙

- 실제 위치, 전체 범위, 건물과 이동 경로를 파악한다.
- 지도, 항공영상, 지형 고도, 허용된 거리 사진과 공식 건축 자료를 용도에 맞게 비교한다.
- 수정 전후를 동일한 카메라에서 비교하고 출입구, 보행로, 계단, 경사와 충돌을 실제 플레이로 검증한다.
- 확인하지 못한 항목은 미확인으로 기록한다. 실제 건축의 근거로 생성 이미지를 사용하지 않는다.
- 기존 프로젝트 규칙과 외부 자료 이용 조건을 준수한다.

원본의 `scripts/audit_map.py`, `scripts/check_captures.py`, `scripts/intersect_bearings.py`를 함께 보관한다. 원본 README에 따르면 Python 3.8 이상과 표준 라이브러리를 사용한다. 이번에는 파일을 복사 보관했으며 스크립트를 실행하지 않았다.

Codex 프로젝트용 스킬 경로에 보관했다. Claude Code에서는 작업 규칙의 경로를 읽거나 원본 README의 설치 명령으로 설치할 수 있다. ChatGPT 계정 전역 설치는 아니다.
