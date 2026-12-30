# 회귀 코드 작업공간

이 저장소는 오타마톤/현악기용 악보 편집기 `회귀 코드`의 작업공간이다. TypeScript + HTML + CSS 웹 앱을 구현해 GitHub Pages로 배포하고 있으며, Google Sheets + Apps Script 기반의 `이세계 코드`는 참고 구현체로 보존한다.

2026-12-24 최신 테스트 배포는 `f08dc35`다. 아래 1·2단계에 더해 활성 트랙 새로고침 보존과 Sensitivity/Reset을 반영했다. RMS 범위는 0.02~0.002, Reset은 0.01이며 두 슬라이더의 정렬도 통일했다. 1~4단계 배포를 마쳤고 다음 작업은 5단계 Sync UI 개선이다. 검증 범위와 재개 지점은 하네스 9절을 따른다.

2026-12-24 Practice 사용성 개선 1·2단계를 [테스트 사이트](https://b935342lys.github.io/spredtest/)에 배포했다. 완료 결과/리더보드 열람 종료 후 재연주 초기화, 일반 재생 중 Practice 진입 잠금·자물쇠, 일반 일시정지에서 진입 시 0초 초기화를 반영했다. 원본 구현은 `24d466d`, 테스트 배포는 `2f5ed1a`다.

2026-12-23 Practice 기록 저장·Leaderboard를 [테스트 사이트](https://b935342lys.github.io/spredtest/)에 배포했다. 브라우저 내 자동 저장, 악보·채점 버전별 Top 10, 상세 그래프 열람·삭제를 제공한다. 기록은 해당 사이트의 브라우저에만 보관되며 동기화·백업은 제공하지 않는다. 최신 검증 범위와 후속 실사용 점검은 [하네스 9절](docs/HARNESS.md#9-current-working-mode)을 우선 확인한다.

## 디렉터리 구성

- `docs/`
  - 현재 설계 및 구현 기준 문서 보관 영역
  - 우선 참조: `HARNESS.md`, `1.0-development-spec.md`, `1.5-note-cell-parser-spec.md`, `1.6-global-cell-parser-spec.md`, `1.7-analyzer-event-list-spec.md`, `1.8-parser-analyzer-pipeline-spec.md`
- `regression-code/`
  - TypeScript 기반 신구현 작업 디렉터리
- `0. 이세계 코드 (legacy)`
  - 기존 Google Sheets / Apps Script 구현체
  - 알고리즘과 기능 흐름 참고용 구버전

## 현재 문서 운용 원칙

- `docs/HARNESS.md`를 문서 허브로 사용한다.
- 설계 판단이 충돌하면 `회귀 코드` 문서를 `이세계 코드`보다 우선한다.
- 문서 본문은 필요 시에만 수정하고, 구현 작업은 가능한 한 `regression-code/`에서 진행한다.

## 현재 문서 체계

- `1.1-project-plan.md`
- `1.2-master-spec.md`

위 두 문서는 현재 separate reference 문서로 유지한다.
기존 transitional document였던 옛 `1.6`은 `docs/` 기준에서 제외되었고, parser 문서 번호는 `1.5`, `1.6`으로 정리하였다.

## 현재 주요 입력·저장 정책

- `cent_num`은 정수가 아니라 실수로 취급한다.
- 허용 범위는 `-100` 이상 `100` 이하로 확장한다.
- 소수점 이하 최대 1자리까지 허용한다.
- cell `rawText` 길이 제한은 `200`, score comment는 `500`이다.
- Score JSON `8 MiB`와 열 수 `10,000`은 경고 기준이다. 해당 파일 작업·열 확장은 건별 확인 후 초과할 수 있으며, 구조 검증과 localStorage `3 MiB` 제한은 유지한다.

상세 정책과 작업 규칙은 [AGENTS.md](AGENTS.md), 저장 계약은 [1.3 Score JSON 형식](docs/1.3-score-json-format.md)을 따른다.

## GitHub 공개 기준 정리

다음 항목은 저장소에서 제외한다.

- 로컬 reference 폴더 (`0. 이세계 코드 (legacy)/`, `1. 개발문서/`)
- DOCX 임시 추출물 (`.tmp_docx_*`)
- 압축 중간 산출물 (`.tmp_docx_*.zip`)
- 로컬 작업용 워크스페이스 파일
- 대용량 로컬 동영상 자산 (`*.mp4`)
- `node_modules`, `dist` 등 빌드 산출물

## 다음 작업

- 피아노의 Firefox/Safari/iOS 동작과 실기기 성능·최대 메모리 검증을 후속 점검한다. 구현·배포 결과는 [3.12 음색 확장 명세](docs/3.12-playback-timbre-spec.md)와 하네스 9절을 따른다.
- MIDI import와 셋잇단 미니 악보는 별도 후속 작업으로 유지한다.
