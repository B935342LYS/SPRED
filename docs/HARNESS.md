# Docs Harness

## 1. Purpose

Hub / index / current-state summary for this repository.

## 2. Current Paths

Active implementation root:
- `regression-code/`

Local extension experiment root:
- `regression-code-extend/`
  - ignored by the root repository
  - used for the separate `B935342LYS/SPRED_extend` repository / third-extension experiments

Local deployment staging root:
- `regression-code-test-publish/`
  - ignored by the root repository
  - used for GitHub Pages user-test deployment through `B935342LYS/spredtest`
  - sync stable implementation changes here when updating the deployed test build

Local report commentary root:
- `regression-code-report-commentary-2026-10-15/`
  - current active implementation copied for a new commentary pass
  - commentary style is fixed in `docs/4.1-code-commentary-guide.md`: simplified declaration JSDoc plus detailed internal/field `//` comments
  - 2026-10-16: staged plan in `docs/4.2-code-commentary-plan.md`; all stages 1–13 completed (108/108 files); final hash/syntax/comment-contract/typecheck/build audit passed
  - previous commentary completion status does not carry over; current completion is tracked in README-commentary.md and the staged plan
- `regression-code-report-commentary/`
  - ignored by the root repository
  - copied from `regression-code/` for report-writing explanation comments
  - used only for dense code-reading comments, not for active product fixes

Archived implementation roots:
- `0. 이세계 코드 (legacy)/`
- `1. 개발문서/`
- `regression-code-2026-06-19/`

Primary spec roots:
- `docs/1.3-score-json-format.md`
- `docs/1.5-note-cell-parser-spec.md`
- `docs/1.6-global-cell-parser-spec.md`
- `docs/1.7-analyzer-event-list-spec.md`
- `docs/1.8-parser-analyzer-pipeline-spec.md`
- `docs/1.9-mvp-analyzer-renderer-ui-spec.md`
- `docs/2.0-ui-mvp-spec.md`
- `docs/2.1-canvas-renderer-module-spec.md`
- `docs/2.2-ui-state-edit-mode-spec.md`
- `docs/2.3-audio-playback-module-spec.md`
- `docs/2.4-layout-edit-ui-spec.md`
- `docs/2.5-layout-preset-format-spec.md`
- `docs/2.6-track-layer-ui-spec.md`
- `docs/2.7-youtube-sync-ui-spec.md`
- `docs/2.8-edit-invalidation-and-partial-rebuild-spec.md`
- `docs/2.9-range-selection-edit-spec.md`
- `docs/2.10-undo-redo-edit-history-spec.md`
- `docs/2.11-example-score-and-manual-support-spec.md`
- `docs/2.12-manual-content-spec.md`
- `docs/3.0-extendplan-game-mode.md`
- `docs/3.1-extension-roadmap.md`
- `docs/3.2-karaoke-game-mode-spec.md`
- `docs/3.3-third-extension-candidate-spec.md`
- `docs/3.11-midi-import-spec.md` — MIDI 확정 정책; 미확정 절은 협의 초안
- `docs/1.0-development-spec.md`

Memo roots:
- `docs/implementation-memo/`

Report writing guide:
- `docs/4.0-second-extension-report-guide.md`

Code commentary guide:
- `docs/4.1-code-commentary-guide.md`
- follow this guide for the new commentary copy; do not inherit the older copy's lower comment density or internal block-comment convention

## 3. Path Roles

`docs/HARNESS.md` : `hub`
- current baseline
- current state
- document operating rules

`AGENTS.md` : `agent-rules`
- agent behavior
- implementation procedure
- verification and conflict rules

`docs/1.0-development-spec.md` : `roadmap`
- long-term development roadmap
- stage goals and implementation direction

`docs/4.0-second-extension-report-guide.md` : `report-guide`
- 2026-06-19 이후 2차 구현 보고서 목차 구조
- 보고서 서술 원칙
- 보고서 원자료와 해설용 코드 스냅샷 사용 기준

`docs/4.1-code-commentary-guide.md` : `commentary-guide`
- 해설용 복사본의 선언 JSDoc·블록 내부 및 객체 필드 `//` 작성 기준
- 10월 3주차 4.2.2절과 10월 2주차 2.1.2절을 기준으로 한 상세 설명 밀도
- 동작 보존·검증·완료 기록 및 다음 대화 재개 절차

`docs/1.3-score-json-format.md` : `spec`
- score storage format

`docs/1.5-note-cell-parser-spec.md` : `spec`
- note parser structures and rules

`docs/1.6-global-cell-parser-spec.md` : `spec`
- global parser structures and rules

`docs/1.7-analyzer-event-list-spec.md` : `spec`
- analyzer result structures

`docs/1.8-parser-analyzer-pipeline-spec.md` : `spec`
- end-to-end runtime interfaces and pipeline boundaries

`docs/1.9-mvp-analyzer-renderer-ui-spec.md` : `spec`
- first analyzer / renderer / UI MVP scope

`docs/2.0-ui-mvp-spec.md` : `spec`
- first UI layout, state, and event-action MVP scope

`docs/2.1-canvas-renderer-module-spec.md` : `spec`
- canvas renderer module structure, layer input boundaries, and layout conversion scope

`docs/2.2-ui-state-edit-mode-spec.md` : `spec`
- UI state structure, edit mode action dispatch, and score mutation flow

`docs/2.3-audio-playback-module-spec.md` : `spec`
- audio generator, playback controller, scheduler, and Web Audio backend module structure

`docs/2.4-layout-edit-ui-spec.md` : `spec`
- layout editor UI, draft edit flow, apply flow, and cell deletion confirmation boundary

`docs/2.5-layout-preset-format-spec.md` : `spec`
- layout preset JSON format shared by Local Save/Load and File Save/Load

`docs/2.6-track-layer-ui-spec.md` : `spec`
- active track UI, inactive track 반투명 renderer 정책, playback filtering, draw order, track overlap 정책

`docs/2.7-youtube-sync-ui-spec.md` : `spec`
- YouTube mode, musicData youtube field usage, iframe player sync, offset/reload policy

`docs/2.8-edit-invalidation-and-partial-rebuild-spec.md` : `spec`
- note/global edit invalidation sets, layer redraw boundaries, partial rebuild staging

`docs/2.9-range-selection-edit-spec.md` : `spec`
- Ctrl + drag range selection, selection overlay, bulk delete, copy/paste policy

`docs/2.10-undo-redo-edit-history-spec.md` : `spec`
- edit history, undo/redo stack, Undo button and keyboard shortcut policy

`docs/2.11-example-score-and-manual-support-spec.md` : `spec`
- example score manifest/provider, lazy score loading, Supabase read-only extension boundary, Manual support, and user-test feedback items

`docs/2.12-manual-content-spec.md` : `spec`
- Manual content outline, writing template, screenshot/video policy, troubleshooting topics, and feedback guide structure

`docs/3.0-extendplan-game-mode.md` : `extension-plan`
- game mode expansion plan

`docs/3.1-extension-roadmap.md` : `extension-plan`
- MVP 이후 확장 후보와 우선순위 정리

`docs/3.2-karaoke-game-mode-spec.md` : `extension-plan`
- 노래방 모드와 게임 모드를 같은 기능으로 보고, 마이크 pitch detection, 판정, 점수, UI 상태를 구체화한 세부 초안

`docs/3.3-third-extension-candidate-spec.md` : `extension-plan`
- 노래방 / practice mode 안정화 이후 검토할 3차 확장 후보, 선행 조건, 포기 기준, 구현 순서 초안

`docs/1.1-project-plan.md` : `reference`
`docs/1.2-master-spec.md` : `reference`
`docs/1.4-note-string-spec.md` : `reference`
`docs/a1.0-open-source-reference-survey.md` : `appendix`
`docs/implementation-memo/` : `memo`
`regression-code/` : `active`
- stable SPRED implementation root for `B935342LYS/SPRED`
- 2026-12-24 최신 테스트 배포는 `f08dc35`다. 원본 `24d466d` 이후의 3·4단계 로컬 구현을 포함하며 원본 작업 트리는 미커밋 상태다. 구현·배포·검증 범위는 9절 최상단을 따른다.

`regression-code-extend/` : `local-extension-copy`
- local-only working copy for higher-risk third-extension experiments such as MIDI import
- root `.gitignore` excludes this folder so top-level `git add .` does not stage extension code into `B935342LYS/SPRED`
- publish this copy through the separate `B935342LYS/SPRED_extend` repository instead of the root `origin`

`regression-code-test-publish/` : `deployment-staging-copy`
- local-only staging copy for GitHub Pages user-test deployment
- remote deployment repository is `B935342LYS/spredtest`
- copy/sync stable `regression-code/` implementation changes here before publishing a new test build
- not part of the main `B935342LYS/SPRED` source repository
- root `.gitignore` excludes this folder so deploy staging files are not committed into the original workspace

`regression-code-report-commentary/` : `report-commentary-copy`
- local-only copy of `regression-code/` for dense explanatory comments used during report preparation
- root `.gitignore` excludes this folder so explanation-only comments are not committed into the active implementation repository
- preserve runtime behavior; do not use this folder for product fixes
- when continuing the commentary work, add Korean operation-level comments in the style of `regression-code-2026-06-19/`
- active `regression-code/` should remain the source of truth for behavior, tests, and deployment

`0. 이세계 코드 (legacy)/` : `archive`
`1. 개발문서/` : `archive`
`regression-code-2026-06-19/` : `interview-reference`
- 2026-06-19 commit snapshot restored for advisor meeting review
- use only for explanation and code-reading practice around renderer, audio, and UI layers
- not the active implementation target
- explanation-only comments may be added more densely in this snapshot
- do not backport explanation-only comments from this snapshot into active `regression-code/` unless explicitly requested

## 4. Current Implementation Baseline

Read in this order for implementation work:

Practice 저장 작업은 9절 최상단 → [3.20 통합 명세](3.20-practice-record-storage-spec.md) 순서로 재개한다. 저장 범위의 현행 기준은 3.20이며 확정 정책·구현 기본안·미결 사항(15절)을 구분한다. 3.17 §7·3.17.1·3.19·3.19.a의 저장 내용은 결정/구현 이력으로 보존하고 정책을 중복 갱신하지 않는다. 선행 판정 수정은 [3.2](3.2-karaoke-game-mode-spec.md)와 [현행 판정 코드](../regression-code/src/app/game/game_judge.ts)를 함께 확인한다. MIDI 후속 검증은 `3.11-midi-import-spec.md` 14.15를 따른다. 아래 공통 기준은 저장·parser/analyzer 등 기존 경계의 계약으로 함께 적용한다.

1. `docs/1.8-parser-analyzer-pipeline-spec.md`
2. `docs/1.9-mvp-analyzer-renderer-ui-spec.md`
3. `docs/2.0-ui-mvp-spec.md`
4. `docs/2.2-ui-state-edit-mode-spec.md`
5. `docs/2.1-canvas-renderer-module-spec.md`
6. `docs/2.3-audio-playback-module-spec.md`
7. `docs/2.4-layout-edit-ui-spec.md`
8. `docs/2.5-layout-preset-format-spec.md`
9. `docs/2.6-track-layer-ui-spec.md`
10. `docs/2.7-youtube-sync-ui-spec.md`
11. `docs/2.8-edit-invalidation-and-partial-rebuild-spec.md`
12. `docs/2.9-range-selection-edit-spec.md`
13. `docs/2.10-undo-redo-edit-history-spec.md`
14. `docs/2.11-example-score-and-manual-support-spec.md`
15. `docs/2.12-manual-content-spec.md`
16. `docs/1.5-note-cell-parser-spec.md`
17. `docs/1.6-global-cell-parser-spec.md`
18. `docs/1.7-analyzer-event-list-spec.md`
19. `docs/1.3-score-json-format.md`
20. `docs/1.0-development-spec.md`

Interpretation rules:

- `docs/3.8-viewport-partial-redraw-spec.md`는 미채택 실험/보고서 기록이다. 2026-09-30 코드 복원 후 active 구현 기준에서 제외한다. 기록에 있는 구현·정렬 보완을 자동 재적용하지 않는다. 사용자 결정에 따라 아이템 내부 텍스트/주법별 세분화도 후속 계획에 다시 넣지 않는다.

- runtime types and function signatures follow `1.8` first
- first analyzer / renderer / UI MVP implementation scope follows `1.9` first
- first UI layout, state, and event-action scope follows `2.0` first
- UI state, edit mode action dispatch, and score mutation flow follows `2.2` first
- canvas renderer module structure and layout conversion scope follows `2.1` first
- audio generator, playback controller, scheduler, and Web Audio backend module structure follows `2.3` first
- layout editor UI, draft edit flow, and apply flow follows `2.4` first
- layout preset save/load format follows `2.5` first
- active track UI, inactive track 반투명 renderer 정책, playback filtering, overlap 정책은 `2.6`을 우선한다
- YouTube mode, iframe player sync, offset/reload 정책은 `2.7`을 우선한다
- note/global edit invalidation, layer redraw scope, partial rebuild staging은 `2.8`을 우선한다
- Ctrl + drag 영역 선택, selection overlay, bulk delete/copy/paste 정책은 `2.9`를 우선한다
- undo/redo history, Undo button, keyboard shortcut 정책은 `2.10`을 우선한다
- Examples provider와 Manual 진입점은 `2.11`을 우선하고, Manual의 실제 내용 구조와 작성 양식은 `2.12`를 우선한다
- note parser details follow `1.5` first
- global parser details follow `1.6` first
- analyzer result structures follow `1.7` first
- score storage format follows `1.3` first
- current stage and next work items follow `1.0` first

## 5. Topic Entry Points

Practice 실사용 개선 협의 (2026-12-23):
- `docs/3.21-practice-usability-improvement-spec.md` — 1차 정책 확정. 1단계 U2 재연주 구현·자동 검사 완료, 2~7단계 미착수, 미배포. 도움말은 나머지 구현 후 논의, 다국어 보류.

Post-exhibition feature specifications (2026-12-09 current work):
- `docs/3.16.2-track-expansion-gpt-suggestion.md` — 2026-12-10 트랙 확장 보류 명세. 사용자 결정으로 먼저 기존 3트랙 기반 MIDI import 진행. 6트랙 기능은 미구현
- `docs/3.16-bounded-track-expansion-spec.md` — 초기 트랙 확장 협의 이력. 현재 작업 기준은 아래 9절의 3트랙 공용화 완료 기록
- `docs/3.15-hold-range-and-otamatone-timbre-spec.md` — Hold 1차 완료. 최종 동작·검증·배포 기록은 16절, 음색은 보류
- `docs/3.11-midi-import-spec.md` — 현재 MIDI 기준. 2~6절 및 7절 U/T/F 초기 범위 확정, 7.3 G 완료 기준, 12절 구현 연결·검증, 13절 준비도 점검·다음 대화 인계
- `docs/3.11.1-midi-library-evaluation.md` — 라이브러리 실행 비교·비용 근거; 제품 구현 명세와 구분
- `docs/3.11.3-midi-import-capacity-evaluation.md` — G1 합성 Chrome 처리량·Worker 해독/취소 측정과 재현 방법; 실제 DAW/제품 통합 검증은 잔여
- `docs/3.11.2-midi-import-discussion-archive.md` — 2026-12-11 정리 직전 원문 보존; 현재 기준이 아닌 논의 이력
- `docs/3.14-tuplet-popup-editor-spec.md` — 후순위. 독립 UI 시안·요구 협의 단계이며 제품 팝업/600자 제한은 미구현
- `docs/3.12-playback-timbre-spec.md` — VSCO·MP3 192 kbps 단일 배포 기준. 20~23절 확정 설계, 24~29절 구현, 30절 사용자 확인·배포 완료 기록
- `docs/3.13-practice-hit-effect-spec.md` — Practice 효과·Settings 배포 완료. 40×21px 띠·방사형 불티를 폭 73px 고정 Canvas와 sprite 캐시로 표시하고 Screen 합성. 최신 구현/배포 결과는 22~24절

Graduation exhibition / stable maintenance (previous phase):
- `docs/4.3-exhibition-maintenance-plan.md` — 작업 계획; 구현 완료 명세 아님. 3차 확장 중단, 전시 준비, 트랙 유지·싱크 검토·모바일 가설 검증 재개점
- `docs/4.4-performance-comparison-presentation.md` — 발표·보고용 성능 비교 자료. 산출물 재사용·viewport·네 조건 표와 측정 조건을 정리한 자료이며 구현 명세가 아니다. Pages 링크 접근 실패로 로컬 원본과 `.agents/tmp/performance-presentation/`의 HTML·PDF를 준비했다.

Project overview:
- `docs/1.0-development-spec.md`
- `docs/1.1-project-plan.md`
- `docs/1.2-master-spec.md`

Storage:
- `docs/1.3-score-json-format.md`
- `docs/3.20-practice-record-storage-spec.md` — Practice 기록 저장의 단일 검토 기준. IndexedDB·식별·레코드/포맷 4·완주·Top 10·조회/재시도/삭제·측정·미결 사항. ScoreFile 저장과 별개.

Note string / parser:
- `docs/1.4-note-string-spec.md`
- `docs/1.5-note-cell-parser-spec.md`

Global string / parser:
- `docs/1.6-global-cell-parser-spec.md`

Analyzer:
- `docs/1.7-analyzer-event-list-spec.md`

Pipeline:
- `docs/1.8-parser-analyzer-pipeline-spec.md`

MVP analyzer / renderer / UI:
- `docs/1.9-mvp-analyzer-renderer-ui-spec.md`

UI MVP:
- `docs/2.0-ui-mvp-spec.md`

UI state / edit mode:
- `docs/2.2-ui-state-edit-mode-spec.md`

Canvas renderer:
- `docs/2.1-canvas-renderer-module-spec.md`

Audio playback:
- `docs/2.3-audio-playback-module-spec.md`

Layout editing:
- `docs/2.4-layout-edit-ui-spec.md`
- `docs/2.5-layout-preset-format-spec.md`
- `docs/2.13-layout-bulk-pitch-remap-spec.md` — 1~4단계 구현·실사용 확인·배포 완료 (`9639ce1`)

Track layer:
- `docs/2.6-track-layer-ui-spec.md`

YouTube sync:
- `docs/2.7-youtube-sync-ui-spec.md`

Edit invalidation / partial rebuild:
- `docs/3.9-artifact-direct-render-implementation-plan.md` — 구현 해설·검증 기록; eventDiff/plan/patch 제거 완료, artifact 유지 및 병합 순서 보완
- `docs/3.8-viewport-partial-redraw-spec.md` — 미채택 부분 draw 실험/보고서 기록; active 구현 기준 아님
- `docs/2.8-edit-invalidation-and-partial-rebuild-spec.md`

Range selection / bulk edit:
- `docs/2.9-range-selection-edit-spec.md`

Touch edit / two-finger pan:
- `docs/2.14-touch-edit-and-pan-spec.md` — T1~T3 구현·Chromium 자동 검사·사용자 요청 배포 완료(`01a7cbc`). Android/iOS 실기기 확인은 남아 있다.

Undo / redo:
- `docs/2.10-undo-redo-edit-history-spec.md`

Examples / Manual:
- `docs/2.11-example-score-and-manual-support-spec.md`
- `docs/2.12-manual-content-spec.md`

Extensions:
- `docs/3.0-extendplan-game-mode.md`
- `docs/3.1-extension-roadmap.md`
- `docs/3.2-karaoke-game-mode-spec.md`
- `docs/3.17-practice-accuracy-graph-spec.md` — Practice 채점 개편, 결과 그래프, 기록 저장 설계
- `docs/3.17.3-practice-line-graph-revision-spec.md` — 고정 선형 Trend·대표점 축소·최신 UI 명세. 과거 포맷 3 이력을 포함하며 현행 계약은 포맷 4.
- `docs/3.17.4-practice-deviation-scatter-spec.md` — Trend/Pitch Deviation/Timing Deviation과 부호 오차 정책. 구현 완료 상태는 3.17.5·3.18 및 9절 최신 기록을 따른다.
- `docs/3.17.5-practice-graph-architecture-plan.md` — 공통 기록·종료 후 계산·공통 Canvas와 graph/data·calculate·render 구조 정리. 단계 0~6 완료.
- `docs/3.18-practice-pre-storage-refactoring.md` — 저장 전 구조 개선 적용 완료: Trend 세 배열, 검증/용량, 독립 결과, 모드 배율. 저장은 후속.
- `docs/3.20-practice-record-storage-spec.md` — 현행 저장 통합 명세. 1~5단계 구현·1차 점검·사용자 테스트 배포 완료. 잔여 안정화는 실사용 피드백으로 확인한다. 최신 범위는 9절 최상단의 배포 기록을 따른다.
- `docs/3.19-practice-storage-implementation-preparation.md` — 결과 불변성/그래프 검증 보강 및 저장 준비 이력. 저장 정책·순서·측정은 3.20으로 이관.
- `docs/3.19.a-practice-storage-suggest.md` — 전달문/판정 정합성 구현 기록(2·9절). 저장 지침은 3.20으로 이관.
- `docs/3.17.7-practice-graph-performance-report.md` — 단계 5 실측 보고. 기존/새 방식과 개선 전후 비교, 메모리·검증 한계·장시간 동기 지연을 기록하며 새 판정/저장 정책은 정의하지 않음.
- `docs/3.17.6-practice-graph-record-contract.md` — 필드/소유권·포맷 4 계약, 고정 DTO·점수 기준선·측정. 제품 적용 완료, 3.18의 최신 배열 계약을 함께 따른다.
- `docs/3.3-third-extension-candidate-spec.md`

Appendix:
- `docs/a1.0-open-source-reference-survey.md`

## 6. Document Status

`feature-draft`
- `3.21-practice-usability-improvement-spec.md` — 장시간 실사용 개선 1차 정책 확정. 1단계 U2 로컬 구현·자동 검사 완료. 다음은 2단계 U3이며 도움말/다국어는 후속이다.
- `3.17.5-practice-graph-architecture-plan.md` — 확정 아키텍처의 실행 계획. 단계 0~6 완료. UI 안정화 후 구포맷 지원 제거와 코드 정리까지 완료. 저장 미착수.
- `3.17.6-practice-graph-record-contract.md` — 확정 구현 계약·검증 기록. 공통 수집기/포맷 4 제품 적용 완료. 단계 0 당시 상태와 후속 완료 기록을 구분한다.
- `3.17.4-practice-deviation-scatter-spec.md` — 산점도 정책·협의 이력. 제품 적용 완료이며 현행 표본 전체 보관과 화면 구현은 3.17.5·3.18을 따른다.
- `2.13-layout-bulk-pitch-remap-spec.md` — 2026-11-03 사용자 요청. 일괄 레이아웃 매핑 이동 후 수동 조정; 미확정 정책을 기존 Apply 규칙 위에 자동 적용하지 않는다.

`active`
- `3.20-practice-record-storage-spec.md` — 저장 범위의 현행 통합 기준. 1~5단계·제품 활성화·테스트 배포 완료. 1,000건 상한·950건 경고. 최신 진행은 9절과 명세 최상단을 따른다.
- `3.17.3-practice-line-graph-revision-spec.md` — Trend 표시 기준. 포맷 1~3은 이력이며 현행 포맷 4 계약은 3.17.6·3.18을 따른다.
- `2.14-touch-edit-and-pan-spec.md` — 터치 입력·현재 제스처 복원·두 손가락 이동의 task-local 구현 기준. 기존 모바일 편집 제외 정책의 예외는 본 문서 범위로 한정한다.
- `1.0-development-spec.md`
- `1.3-score-json-format.md`
- `1.5-note-cell-parser-spec.md`
- `1.6-global-cell-parser-spec.md`
- `1.7-analyzer-event-list-spec.md`
- `1.8-parser-analyzer-pipeline-spec.md`
- `1.9-mvp-analyzer-renderer-ui-spec.md`
- `2.0-ui-mvp-spec.md`
- `2.1-canvas-renderer-module-spec.md`
- `2.2-ui-state-edit-mode-spec.md`
- `2.3-audio-playback-module-spec.md`
- `2.4-layout-edit-ui-spec.md`
- `2.5-layout-preset-format-spec.md`
- `2.6-track-layer-ui-spec.md`
- `2.7-youtube-sync-ui-spec.md`
- `2.8-edit-invalidation-and-partial-rebuild-spec.md`
- `2.9-range-selection-edit-spec.md`
- `2.10-undo-redo-edit-history-spec.md`
- `2.11-example-score-and-manual-support-spec.md`
- `2.12-manual-content-spec.md`

`reference`
- `3.17.1-practice-record-storage-design.md` — 저장 스키마·구포맷 용량 설계 이력. 현행은 3.20.
- `3.19-practice-storage-implementation-preparation.md` — 저장 준비 변경·결정·검증 이력. 현행 저장 정책은 3.20.
- `3.19.a-practice-storage-suggest.md` — 판정 정합성 구현 기록·저장 전달문 이력. 현행 저장 정책은 3.20.
- `1.1-project-plan.md`
- `1.2-master-spec.md`
- `1.4-note-string-spec.md`
- `3.11.1-midi-library-evaluation.md` — 합성 SMF 실행·소스/API 비교 및 예비 비용; 제품 검증 완료를 뜻하지 않음
- `3.11.3-midi-import-capacity-evaluation.md` — G1 처리량·응답성 1차 측정 근거; 제품 기능 명세와 구분

`appendix`
- `a1.0-open-source-reference-survey.md`

`extension-plan`
- `3.16.2-track-expansion-gpt-suggestion.md` — 2026-12-10 사용자 결정으로 보류. 재개 시 참고할 6트랙 명세이며 현재 3트랙 공용화 범위를 확대하지 않음
- `3.16-bounded-track-expansion-spec.md` — 트랙 확장 task-local 협의 명세. 확정 요구와 제안 구분; 현재 세 트랙 저장 계약은 구현 전까지 유지
- `3.11-midi-import-spec.md` — 2026-12-11 U1~U5/T1~T5 및 F1/F2 초기 범위 확정. G 검증 과제가 남아 있고 Pitch Bend 변환·SPB 자동 추천은 후속 기능이며 단계 2 정규화까지 완료, 양자화/ScoreFile/UI는 미구현
- `3.12-playback-timbre-spec.md` — 음색 확장의 task-local 명세. 10~23절 설계·24~30절 구현/배포 기록. Piano 제품 구현·2026-11-30 배포 완료; 초기 비교 이력과 구분
- `3.13-practice-hit-effect-spec.md` — 이펙트 유지보수 기준. 사용자 요구·시안 이력과 22~24절 고정 Canvas·Screen 합성·2026-12-05 배포 결과를 구분
- `3.14-tuplet-popup-editor-spec.md` — 잇단음 팝업 요구·시안 협의 초안. 확정 요구와 제안을 구분하며 기존 제품 입력 규칙을 아직 대체하지 않음
- `3.0-extendplan-game-mode.md`
- `3.1-extension-roadmap.md`
- `3.2-karaoke-game-mode-spec.md`
- `3.3-third-extension-candidate-spec.md`

`archive`
- `3.11.2-midi-import-discussion-archive.md` — MIDI 명세 정리 전 원문. 과거 확정/다음 작업 표기를 현재 기준으로 승계하지 않음
- legacy `0.x` text documents
- deleted transitional document formerly numbered `1.6`
- report-only folders such as weekly reports and submission-only materials

## 7. Active Tree Index

`regression-code/`
- `index.html`
- `package.json`
- `package-lock.json`
- `sheet.json`
- `tsconfig.json`
- `dev/`
- `styles/`
  - `app.css`
- `src/core/`
  - `common.types.ts`
  - `index.ts`
  - `score/`
  - `parse/`
  - `analyze/`

## 8. Path Use Rules

Default implementation target:
- `regression-code/`

Separate extension implementation target:
- `regression-code-extend/`
  - use only when explicitly working on `SPRED_extend` / third-extension experiments
  - do not rely on this folder for baseline SPRED implementation work

Open on explicit review request only:
- `docs/implementation-memo/`

Reference only, not current implementation target:
- `0. 이세계 코드 (legacy)/`
- `1. 개발문서/`

If memo content is explicitly adopted by the user for implementation order or structure planning:
- use it as task-local planning guidance
- still resolve rule conflicts in favor of the active specification documents

## 9. Current Working Mode

### 2026-12-24 작업 마감 — 1~4단계 배포 완료, 다음은 5단계

- 사용자 요청으로 3단계 트랙 선택 보존·4단계 RMS 감도와 후속 슬라이더 정렬/범위 수정을 배포했다. 배포 커밋은 `f08dc3567248813bbe57d99180178209af7aef80`, [Pages Actions 51381595986](https://github.com/B935342LYS/spredtest/actions/runs/51381595986)의 build/deploy 모두 성공이다. [공개 사이트](https://b935342lys.github.io/spredtest/)에 반영됐다.
- 최종 감도는 0.02~0.002의 단일 로그 매핑이며 Reset은 정확히 0.01, 표시/표식은 위치 30이다. 수동 위치 30의 미세한 차이를 허용하고 보정을 추가하지 않았다. Effects 큰 제목 제거·Effect 명칭·동일 슬라이더 시작점/길이·라벨 중앙 정렬·하단 −/+를 포함한다. 트랙 선택은 빈 배열 포함 새로고침 후 복원된다.
- 원본 `24d466d` 이후 미커밋 구현/검사 변경을 배포 사본에 복사했다. 대상 401개 파일의 바이트 일치를 확인했다. 배포 사본 build(타입·라이선스·자산 포함), npm audit(보고 취약점 0), diff 검사 통과. 의존성·잠금 파일·workflow 변경은 없다. 배포 사본은 clean이며 원본 코드/문서 변경은 로컬 미커밋으로 유지한다.
- 공개 JS `index-CPWLU7Fj.js`는 raw 악보 템플릿의 줄바꿈 차이를 정규화하면 로컬 빌드와 전체 일치하며 CSS `index-CehjWc8K.css`도 일치한다. 공개 사이트에서 `test:sensitivity-browser`와 `test:track-browser`를 실행해 모두 통과했다. 작은 합성 MediaStream의 감도/Reset 반영, Sync 시험·키보드·세 화면 폭·잠금·저장 실패·재로딩, 트랙 8개 조합·빈 선택·파일/Local/모의 Examples·로드 실패·탭 격리·저장소 오류를 확인했다. 페이지 실행 오류는 없었다. 격리 브라우저 데이터만 사용했으며 실마이크/실제 외부 Examples 서비스/장시간·다른 기기 검증을 대신하지 않는다.
- 오늘 작업은 여기서 종료한다. **다음 재개 범위는 5단계 U7: Sync Start/Stop 배치와 짧은 안내 문구**다. 6단계 아이콘/Range Practice 색, 7단계 통합 확인은 후속이며 도움말은 나머지 완료 후 논의를 재개한다. 아래 미배포 표기는 당시 이력이고 현재 상태는 이 마감 기록을 우선한다.

### 2026-12-24 사용성 개선 4단계 U1 완료 — 다음은 5단계

- 최종 감도 범위 수정: 0.002~0.02, `0.02 * 10 ** (-position / 100)` 단일 로그 매핑이다. Reset은 정확히 0.01을 적용·저장하고 표시/표식은 위치 30이다. 수동 위치 30과의 미세한 차이를 허용하며 보정은 추가하지 않았다. 아래 최초 범위·중앙 위치 설명보다 이 결정을 우선한다. 범위 밖의 기존 저장값은 기본값으로 복원한다.

- 후속 사용자 조정: 큰 Effects 제목을 제거하고 Effect로 표기를 줄였다. Sensitivity/Effect 슬라이더의 시작점·길이·라벨 수직 중앙을 통일하고 −/+도 아래쪽에 배치했다. 세 화면 폭의 정렬과 빌드를 확인했다. 5단계는 계속 미착수다.

- [3.21 §10.9](3.21-practice-usability-improvement-spec.md)의 RMS 감도를 로컬 구현했다. Settings의 Sensitivity는 0~100 정수 위치를 최소 RMS 0.05~0.002로 로그 매핑하며 중앙/Reset은 0.01이다. −/+·중앙 표식을 제공하고 숫자/백분율 안내·감도 전용 잠금은 추가하지 않았다.
- `game-min-rms` 사용자 설정을 즉시 적용·저장·복원하고 악보 교체에도 세션값을 유지한다. 실제 입력/Sync에서 매 프레임 최신 문턱을 사용한다. Pitchy 4.1.0의 기존 최소 음량 0을 확인했으며 clarity/음역·채점·기록 형식/버전은 변경하지 않았다.
- `typecheck`, `test:game`, `test:sensitivity-browser`, `test:practice-start-browser`, `test:practice-graph-browser`, `build`, `git diff --check` 통과. 합성 사인파·무음·잡음·문턱/저장 경계, 실제 브라우저 입력의 quiet/voice/Reset 전환, Sync 시험·키보드·세 화면 폭·기존 잠금·새로고침을 확인했다. 실마이크 인식 개선과 장시간 오인식은 후속 확인 대상이다.
- 3.2/3.13/3.21을 갱신하고 기존 변경을 보존했다. 3·4단계는 미배포이며 공개 사이트는 1·2단계 `2f5ed1a`다. 다음 범위는 **5단계 U7 Sync 배치·짧은 안내만**이며 아직 착수하지 않았다.

### 2026-12-24 사용성 개선 3단계 U4 완료 — 다음은 4단계

- [3.21 §10.8](3.21-practice-usability-improvement-spec.md)의 활성 트랙 영구 보존을 로컬 구현했다. `regression-code:active-track-ids`에 악보 공통 ID 배열을 저장하며 최초 초기화에서 복원한다. 사용자 토글만 저장하고 파일/Local/Examples 로드의 기존 유지 정책은 그대로다.
- 정상 빈 배열·빈 트랙 선택을 유지하고 중복/순서를 정규화한다. 부재·손상·읽기 실패는 basic 기본값, 쓰기 실패는 현재 세션 유지다. 다른 탭은 실시간 반영하지 않고 다음 로드에서 저장값을 읽는다. 최초 상태의 공통 선택을 기존 렌더·편집·재생에 전달하며 해당 알고리즘이나 기록 정책은 변경하지 않았다.
- `typecheck`, `test:track`, `test:track-browser`, `test:edit`, `build`, `git diff --check` 통과. 실제 Chrome에서 8개 조합 새로고침, 빈 선택, 악보 로드/실패, 로드 시 쓰기 없음, 탭 격리, 읽기·쓰기 오류를 확인했다. 기존 설치 환경만 사용했으며 페이지 실행 오류는 없었다.
- 2.6의 새로고침 초기화 규칙을 최신 U4 보존 결정으로 갱신했다. 기존 배포 기록 변경을 보존하고 커밋·푸시·배포하지 않았다. 공개 사이트는 아래 1·2단계 `2f5ed1a`다. 다음 범위는 **4단계 U1 RMS 감도/Reset/설정 보존만**이며 아직 착수하지 않았다.

### 2026-12-24 사용성 개선 1·2단계 테스트 배포 완료

- 사용자 배포 요청에 따라 원본 `24d466d`의 구현·검사 변경 15개 파일을 `regression-code-test-publish/`에 동기화하고 바이트 일치를 확인했다. 배포 README를 포함한 커밋은 `2f5ed1ad4fbe0392a1e1b8f4c41f991a941dbf6b`이며 `spredtest/main`에 푸시했다. 배포 전 사본과 원격 main은 일치했고 의존성·잠금 파일·workflow는 변경하지 않았다.
- [테스트 사이트](https://b935342lys.github.io/spredtest/)와 [Pages Actions 51371603323](https://github.com/B935342LYS/spredtest/actions/runs/51371603323)의 build/deploy 성공을 확인했다. 배포 사본의 `build`(타입·라이선스·피아노 자산 검사 포함), `npm audit`(취약점 0건), `git diff --check`가 통과했다. 직전 구현 단계의 기능 검증 결과는 아래 완료 기록을 따른다.
- 공개 JS `index-hdFrpi7T.js`는 로컬 산출물과 raw 악보 템플릿의 Windows CRLF 표현만 달랐으며 이를 정규화한 전체 내용이 일치했다. CSS `index-BtshZDwp.css`도 일치했다. 첫 대조의 일반 CRLF 처리로는 빌드된 템플릿의 이스케이프된 CR을 제거하지 못해 검사기를 수정했고 최종 대조를 통과했다.
- 새 Chrome 컨텍스트에서 공개 제품 코드 수정/서비스 주입 없이 JSON 로드 → 일반 재생 중 진입 잠금·자물쇠 → 일반 paused의 1초 위치에서 Practice 진입 후 0초 → 가상 마이크 완주·저장 → 같은 기록 Details 닫기 시 finished 유지 → 목록까지 닫으면 ready/0초 → Play 한 번 재연주·자동 저장 → 새로고침 후 두 기록 유지까지 확인했다. 페이지 실행 오류는 없었다. 합성 음원의 가상 마이크 검사이며 실마이크·YouTube 출력·타 기기 장시간 검증을 대신하지 않는다.
- 3.21 상태표와 루트 README를 갱신했다. 배포 사본은 clean이며 원본 저장소의 이번 배포 기록은 로컬 문서 변경으로 남긴다. 다음 구현은 **3단계 U4 활성 트랙 새로고침 보존**이며 아직 착수하지 않았다.

### 2026-12-24 사용성 개선 2단계 U3 완료 — 다음은 3단계

- [3.21 §10.6](3.21-practice-usability-improvement-spec.md)의 U3만 로컬 구현했다. 일반 playing/오디오 준비 중 신규 Practice 진입을 차단하며 흐림+불투명 자물쇠를 표시한다. 마이크 권한 대기 중 Play/Space를 막고 늦은 stream을 회수한다. 기존 Practice 종료 기능은 유지한다.
- 일반 paused에서 진입하면 controller·YouTube·seek·화면을 0초로 초기화한다. ready에서 직접 고른 탐색 위치, Range Practice의 설정 시작점, 기존 Practice pause/resume을 각각 유지한다. 과거 paused 이력은 0초 전체 연주의 기록 저장 자격에 영향을 주지 않는다.
- controller에 요청 세대 기반 `isStarting()` 조회를 추가했다. UI/이벤트는 공통 진입 조건을 사용한다. parser/analyzer·합성·DB/저장 서비스·채점/그래프 알고리즘은 변경하지 않았다. 3.2의 기존 ready 탐색 금지는 최신 3.21 확정에 맞춰 탐색 막대 예외로 갱신했다.
- `typecheck`, `test:game`, `test:audio`, `test:practice-start-browser`, `test:practice-records-ui`, `test:practice-graph-browser`, `build`, `git diff --check` 통과. 실제 UI의 밝은/어두운 테마·390px 자물쇠 표시를 확인했다. 합성 MediaStream과 통제된 오디오의 지연/실패/취소·시작점·재개·저장 자격 검증이며 실마이크·실제 YouTube 출력·타 브라우저 실사용은 미검증이다.
- 기존 1단계 변경을 보존하고 2.3/3.2/3.21을 갱신했다. 커밋·푸시·배포는 하지 않았다. 다음 요청의 범위는 **3단계 U4 활성 트랙 새로고침 보존만**이며 아직 착수하지 않았다.

### 2026-12-23 사용성 개선 1단계 U2 완료 — 다음은 2단계

- [3.21 §10.5](3.21-practice-usability-improvement-spec.md)의 U2만 로컬 구현했다. 완료 후 결과/리더보드 열람을 마쳐 연주 화면으로 복귀하면 Stop 공통 경로로 위치 0·ready가 되고 Play 한 번으로 새 연주를 시작한다. 저장 Details 닫기와 같은 최신 기록 재열람은 초기화하지 않는다.
- 기록 UI가 결과 데이터와 별도로 초기화 대기 runId를 관리하고 main이 playback control에 연결한다. 새 실제 시작·모드 종료·악보 변경으로 이전 대기를 무효화한다. 저장 진행·실패 재시도·마이크 연결·사용자 설정을 유지하며 DB/서비스/채점 알고리즘은 변경하지 않았다.
- `typecheck`, `test:game`, `test:practice-start-browser`, `test:practice-records-ui`, `test:practice-graph-browser`, `build`, `git diff --check` 통과. 격리 Chrome/DB와 통제된 오디오의 재연주·열람 전환·늦은 이벤트·저장/재시도·저장 제외·설정 보존을 확인했다. 실마이크·실제 YouTube·다른 브라우저/기기는 미검증이다.
- 3.2/3.20의 관련 설명과 3.21 상태표를 갱신했다. 기존 사용자 문서 변경은 보존했다. 커밋·푸시·배포는 하지 않았다. 다음 요청의 범위는 **2단계 U3 진입 잠금·자물쇠·paused 초기 시작점만**이며 아직 착수하지 않았다.

### 2026-12-23 실사용 사용성 개선 명세 — 후속 사용자 결정 반영

- **계획 수립 당시 기록:** 3.21 §10의 순서는 U2 → U3 → U4 → U1 RMS → U7 Sync → U5/U8 시각 정리 → 통합 확인이다. 한 단계 구현·검증·기록 후 보고하고 다음 단계로 자동 확대하지 않는다. 최신 완료 상태·재개 지점은 위 최신 단계 완료 기록을 따른다.
- 사용자 관찰을 [3.21](3.21-practice-usability-improvement-spec.md)에 정리했다. 기록 저장은 구현·1차 점검·배포 완료 상태로 두고, 남은 버그는 사용자 피드백으로 좁게 수정한다. 이번 작업에서 제품 코드·배포는 변경하지 않았다.
- 일반 playing 중 신규 진입은 잠그고 paused/stopped에서는 허용한다. 일반 paused에서 진입해도 일시정지 위치가 아닌 설정 Practice 시작점에서 새 연주를 시작한다. Practice 자체 paused/resume는 유지한다. 잠금 이유 문구는 추가하지 않으며 [비교 미리보기](assets/3.21-practice-lock-preview.html)의 흐림+자물쇠 B안을 사용자 확정으로 채택했다. 제품 미반영이다.
- U3 경계 추가 확정: 일반 paused → 신규 Practice 진입 때 구간 연습이 꺼져 있으면 초기 시작 위치는 0초다. 이후 Practice에서 사용자가 직접 시작 위치를 바꾸면 그 선택을 유지하며, 구간 On이면 설정 구간 시작점을 사용한다. 일반 Loop를 자동으로 Range Practice On으로 계승하지 않는다.
- 결과 초기화는 사용자 확정: 연주 직후 결과·리더보드 열람을 마쳐 연주 화면으로 돌아올 때 해당 완료 연주에 한 번만 수행한다. Leaderboard에서 같은 최신 기록 Details를 열어 닫아도 목록 복귀만 한다. 결과↔리더보드 전환은 초기화 대기를 유지하고, 새 연주·악보 변경·모드 종료는 이전 대기를 무효화한다. 이미 초기화한 뒤 재열람해도 다시 초기화하지 않는다. 저장 진행/재시도 수명은 보존한다.
- U4는 전체 제안 확정: 악보 공통 localStorage 설정으로 사용자 토글 변경 시 저장하고 초기화 때 복원한다. 빈 배열 보존, 부재/손상 시 basic 기본값, 저장소 실패 시 세션 유지, 다중 탭 실시간 동기화 제외를 포함한다. 악보 교체 유지 동작은 그대로 두며 제품 구현은 후속이다.
- 시각적 직관성과 간결한 문구를 우선한다. 후속 권장안 채택으로 Sync 공통 `▶ Start`/`■ Stop`은 첫 보정 제목 옆, 안내는 `Note at red line = beep` / `One short note per beep`로 확정했다. 큰 그림은 넣지 않고 작은 음표/화살표는 필요가 남을 때 후속 비교한다. 확정 범위는 사용자 시안을 필수 대기로 남기지 않으며 이후 시안을 화면 조정에 반영한다. 다국어·설명 중심 도움말은 자동 후속 구현 범위가 아니다.
- 도움말은 최후순위로 보류한다. 다른 개선 구현을 먼저 완료한 뒤 질문별 안내·단계별 강조·AI 상담의 논의를 재개하며 그 전에는 해당 설계/구현을 진행하지 않는다.
- U8 확정: Loop → Range Practice 전환 시 겉의 메뉴 버튼만 Practice Mode와 같은 색으로 표시한다. 내부 On/Off 토글의 기존 Practice 전용 녹색은 제거하고 일반 토글 표현을 유지한다. 일반 Loop 복귀·밝은/어두운 테마를 함께 확인한다. 제품 미반영이다.
- U1 확정: 최소 RMS 문턱 0.002~0.05 로그 매핑, 내부 슬라이더 0~100/중앙 50은 기본값 0.01. Sensitivity·−/+·중앙 위치 표시·Reset을 제공하고 기본 조절 UI에 RMS 숫자/백분율은 생략한다. Reset과 조절은 즉시 적용/localStorage 저장·복원한다. 감도 전용 잠금·기록 필드 추가·judgeVersion 변경은 없다. 수치는 첫 적용 범위이며 실측 최적값은 아니다.
- U5 확정: ×는 팝업 Close에만 적용하고 Settings는 톱니 아이콘만 사용한다. Local/File Save는 저장 아이콘+`(This browser)`/`(File)`로 확정했다. 접근성 이름과 기존 저장 동작은 유지한다.
- 3.21 §11.1에 확정 이후 진행 기준을 정리했다. U1~U5·U7·U8 1차 범위의 필수 정책 결정은 완료됐으며 제품 구현·검증은 후속이다. 도움말·다국어를 선행 조건으로 삼지 않는다.
- 하네스 5/6절의 저장 미완료 요약을 최신 배포 상태에 맞췄다. 기존 README·3.20·하네스의 로컬 변경은 보존했다. 문서와 정적 비교 미리보기만 변경했다. 미리보기는 현재 CSS와 자체 SVG를 사용해 격리 Chrome으로 캡처했으며 제품 빌드·기능 검사는 다시 실행하지 않았다.

### 2026-12-23 Practice 기록 저장 사용자 테스트 배포 완료

- 사용자 승인으로 `regression-code/`의 추적 구현 파일을 기존 `regression-code-test-publish/`에 동기화했다. 원본 구현 `3c3b46e`, 배포 커밋 `f209a02dff6eda3ccd03cb0dd7b4631146dbc28b`. 배포 전 원격 main과 사본의 차이는 없었으며 잠금 파일·의존성 버전은 변경하지 않았다. 배포 전용 workflow·Git 설정을 보존하고 README에 기록 보관 한계와 피드백 경로를 반영했다.
- [GitHub Pages](https://b935342lys.github.io/spredtest/) 배포 완료. [Actions #51096724979](https://github.com/B935342LYS/spredtest/actions/runs/51096724979)의 build/deploy 성공과 공개 `index-CyKskcc3.js`가 해당 CI 산출물임을 확인했다.
- 배포 사본의 `build`, `test:practice-records`, `test:game`, `test:practice-records-browser`, `test:practice-records-ui`, `test:practice-start-browser`, `test:practice-graph-browser`, `npm audit` 통과. CI는 지정된 Node 24.22.3으로 설치·audit·build를 통과했다. npm audit 보고 취약점은 0건이다.
- 공개 사이트의 새 Chrome 컨텍스트에서 짧은 JSON 악보를 불러오고 합성 음원의 가상 마이크로 정상 완주·저장 동의·기록 생성·Saved Result·새로고침 유지·Current 표시를 확인했다. 제품 코드/서비스 주입 없이 검사했고 페이지 실행 오류는 없었다. 초기 검사기의 Settings 교정음 버튼 선택과 무판정 가상 입력을 실제 재생 버튼·음원 입력으로 바로잡아 최종 검사를 통과했다. 실마이크 연주 검증을 대신하지 않는다.
- 하네스·루트 README·3.20 최신 상태를 갱신했다. 제품 코드는 배포 기준으로 고정하고 실마이크·장시간·다른 브라우저/기기 피드백을 받는 단계다. 오류는 기록 유실·잘못된 채점·실행 불가부터 우선 처리한다. 피드백 창구는 [테스트 저장소 Issues](https://github.com/B935342LYS/spredtest/issues)다. 원본 저장소 문서 변경은 로컬에 남겨 두었으며 원본 저장소를 별도로 push하지 않았다.

### 2026-12-23 기록 조회 실패·삭제 후 갱신 처리

- All records 로딩·실패 중에는 이전 묶음 목록을 비우고 검색어를 유지한 채 검색을 잠근다. 조회 성공 후 검색을 다시 허용하며 입력 이벤트도 조회 준비 상태를 검사한다.
- 목록 조회 결과에 성공·실패·무효화를 구분해 삭제 성공 또는 대상 변경 안내가 조회 오류를 덮어쓰지 않게 했다. 삭제 성공·재조회 실패는 두 결과를 함께 표시하고 Retry는 조회만 수행한다.
- 개별 삭제 확인은 새 DB `readSummary()`로 요약만 읽는다. 상세 열람의 `readPair()`, 실제 삭제의 재검증·원자성·저장 형식은 유지한다.
- 타입 검사 포함 `build`, `test:practice-records-browser`, `test:practice-records-ui`, `git diff --check` 통과. 검색 로딩/실패/복구, 삭제 성공 후 조회 실패와 조회만 재시도, 대상 부재/변경 뒤 선택 묶음 조회 실패, 상세 저장소 읽기 금지를 검사했다. 테스트 서버가 꺼져 있어 5199 포트로 기동한 뒤 브라우저 검사를 통과했다. 기존 AGENTS.md 변경을 보존했으며 커밋·배포는 하지 않았다.

### 2026-12-22 기록 상수 모듈 통합

- 전체 상한 1000건과 경고 기준 950건을 `practice_record_policy.ts`로 옮기고 main/UI 참조를 갱신했다. 상수 전용 `practice_record_limits.ts`는 제거했다. 동작·수치는 유지하며 타입 검사를 포함한 `build`를 통과했다.

### 2026-12-22 records 모듈 가독성 정리

- `regression-code/src/app/game/records/`의 7개 모듈에서 한 줄에 모인 문장·객체 필드·긴 조건을 나누고 함수 JSDoc의 설명·인수·반환값을 여러 줄로 정리했다. 저장 수명, 검증·복원, 순위·삭제 정책, 악보 식별, 화면 구성의 의미 단위마다 빈 줄과 한국어 블록 주석을 보강했다.
- 작업 직전 사본과 TypeScript 구문 트리를 비교해 코드 구조·값이 동일함을 확인했다. 타입 검사 포함 `build`, `test:practice-records`, `test:practice-records-browser`, `test:practice-records-ui`, `git diff --check`를 통과했고 빌드된 JS 자산 해시도 정리 전과 같다. 기능·저장 형식·UI 동작 변경은 없으며 커밋·배포는 하지 않았다.

### 2026-12-22 빈 활성 트랙 제외·All records Current 표시

- 신규 연주 시작 시 분석된 NoteEvent가 있는 활성 트랙만 결과/기록 스냅샷에 고정한다. 쉼표만 있거나 빈 트랙은 제외하고, 전부 Miss여도 음표가 있으면 포함한다. 토글·판정·그래프·악보 식별은 유지하며 과거 기록을 현재 악보로 보정하지 않는다.
- All records 묶음 이름에 아티스트를 추가하고 현재 열린 악보의 chartHash와 현행 judgeVersion이 모두 같은 묶음에만 Current 배지를 표시한다. 최대 한 묶음에 표시하며 다른 채점 버전이나 동명·다른 hash는 제외한다. 번호/계보/최신 버전 추정은 도입하지 않는다. 식별 실패 시 목록 조회는 유지한다.
- `typecheck`, `build`, `test:game`, `test:practice-start-browser`, `test:practice-records-ui`, `git diff --check`를 통과했다. 격리 DB 브라우저 검사에서 빈 두 트랙을 활성화한 실제 연주의 저장 목록, 토글 유지, 새로고침, 동명 다른 악보/같은 악보 다른 채점 버전의 배지를 확인했고 320/1280px에서 가로 넘침이 없음을 확인했다. 기존 로컬 변경을 보존했으며 커밋·배포는 하지 않았다.

### 2026-12-22 기존 기록 기반 자동 저장·정확도 보정 순위

- 사용자 확정: 같은 chartHash의 기록이 있으면 채점 버전과 무관하게 자동 저장한다. 없으면 `Automatically save results for this chart?` / Yes / No를 표시한다. 응답 뒤 질문·버튼은 제거한다. 별도 영구 설정은 없으며 모든 버전의 해당 곡 기록을 삭제하면 다시 묻는다. `byChart` 첫 인덱스 키만 조회하며 DB 버전/저장소는 유지한다.
- 최초 조회 실패는 승인이나 부재로 간주하지 않고 Retry로 조회부터 재시도한다. 모드 종료/악보 변경/새 실제 시작 뒤 늦은 조회로 저장하지 않는다. 승인 접수 후 저장·실패 재시도는 기존 runId와 수명을 유지한다.
- 순위는 Score × Pitch 비율 × Timing 비율, 동점은 Score/완료 시각/순번 내림차순이다. Easy와 사용자 확정한 미측정 Timing(null)은 계수 1, 실제 0%는 0이다. Easy ×0.8·표시 총점·판정/레코드 포맷은 유지한다. 목록과 Top 10 교체가 같은 비교 함수를 사용한다. 기존 기록도 새 순서로 조회하며 이미 삭제된 기록은 복구하지 않는다.
- `test:practice-records`, `test:practice-records-browser`, `test:practice-records-ui`, `test:practice-start-browser`, `test:practice-graph-browser`, 타입 검사 포함 `build`, `git diff --check` 통과. 새로고침 자동 저장, 다른 채점 버전의 존재 확인, 전부 삭제 후 재질문, 조회 실패/늦은 응답, 정확도 역전·실제 최하위 교체·표시 순위 일치를 검사했다. 개발 서버가 이전 정책을 제공한 문제를 재시작으로 해소하고 새 함수 제공 확인 후 브라우저 검사를 다시 통과했다. 실마이크·타 브라우저 실사용 검증은 별도다.
- 현행 기준은 3.20 §5.3/8.2이며 한영 매뉴얼을 갱신했다. 기존 로컬 변경을 보존했고 커밋·배포는 하지 않았다.

### 2026-12-22 리더보드 탐색·기호 버튼·950건 경고

- 사용자 결정으로 사전 경고를 900→950건으로 늦췄다. 공용 상수·현행 저장 명세·한영 매뉴얼·949/950 경계 검사를 갱신했다. 전체 상한은 1000건이다.
- 곡 제목과 아티스트를 `제목 - 아티스트` 같은 행에 표시한다. 리더보드 닫기는 ×, 조회 재시도는 ↻로 표시하며 접근성 이름을 유지한다. 저장 Details의 Back to leaderboard를 제거하고 ×/Escape로 목록·포커스에 복귀한다. 현재 연주의 Practice Result 버튼 구성은 유지한다.
- 별도 ← All records 버튼을 제거했다. 곡별 기록 진입 시 상단 All records 강조 해제, 해당 탭 재클릭 시 검색·스크롤·포커스 보존 복귀를 연결했다. `test:practice-records-ui`, 타입 검사 포함 `build`, `git diff --check` 통과. 커밋·배포는 하지 않았다.

### 2026-12-22 리더보드 시안 재대조·간결화

- 사용자 후속 결정으로 Scoring 버전과 트랙 난이도 배율을 목록에서 제거했다. 활성 트랙명만 표시하며 Details 복원을 위한 저장 필드는 보존한다. 곡 일괄 삭제는 All records 곡 목록의 Delete group에만 둔다. 현재 연주의 Practice Result UI는 이번 작업에서 수정하지 않았다.
- 시안의 밑줄형 탭·숫자 정렬·날짜 두 줄·25px 동작 버튼·곡 목록 구분선을 반영했다. 하단은 기본 건수/막대 한 줄, 경고/손상 안내는 해당 시에만 표시한다. 보존 상태는 툴팁, 한계는 기존 매뉴얼로 전달한다. 일반 조회 Retry는 실패 시에만 표시한다.
- `test:practice-records-ui`, 타입 검사 포함 `build`, `git diff --check` 통과: 데스크톱 10행 높이 각 45px 이하, 세 트랙명 한 줄, 1280×768 전체 표시·320/768/1280px 가로 넘침 없음, 곡 목록 전용 일괄 삭제·대상 변경 재확인·검색/스크롤/포커스 복귀. 캡처로 표시를 확인했으며 커밋·배포는 하지 않았다.

### 2026-12-22 Practice 기록 UI 시안 정합성 보완

- 사용자 요청으로 확정 UI 시안과 이후 변경 정책을 다시 대조했다. 근거 없이 달라진 카드형 순위/곡 드롭다운을 8열 표/곡별 목록으로 수정했다. 모드 배지·최신 연주 강조·Max combo·현재 곡 길이/노트 수·저장량 막대·Manage records·곡 목록 검색/스크롤/포커스 복귀·상세 닫기 포커스를 연결했다.
- 현지 시각·난이도·제목 검색·1,000/900건 정책·결과창 두 열과 짧은 저장 문구·↶/Retry/Don't Save는 유지한다. 현재 기준은 3.20 §10.1이며 저장 정책·DB·판정·그래프 계산은 변경하지 않았다.
- 격리 DB UI 검사에서 저장/재시도/삭제/늦은 응답/새로고침과 10행·긴 트랙명·320/768/1280px·20곡 검색/스크롤/포커스 복귀를 확인했다. `test:practice-records-ui`, `test:practice-graph-browser`, 타입 검사 포함 `build`, `git diff --check` 통과. 캡처로 표/좁은 화면/곡 목록을 확인했다. 실사용·타 브라우저 검증은 별도다.
- 기존 작업 트리는 확인 시 clean이었다. 이번 UI 변경은 로컬 작업이며 커밋·배포는 하지 않았다. 기존 실측의 UI 비용을 새 화면의 측정값으로 재사용하지 않는다. 다음은 사용자 실사용 피드백에 따른 좁은 수정이다.

### 2026-12-22 Practice 기록 저장 5단계 완료 — 새 대화 재개 지점

- **현재 상태:** 사용자 승인으로 전체 상한 1000건·900건 사전 안내를 확정하고 로컬 제품 저장을 활성화했다. `main.ts`의 `limit:null`은 `PRACTICE_RECORD_LIMIT`로 교체했다. `game/records/practice_record_policy.ts`가 main/UI의 공용 수치를 제공한다. 상한에서도 같은 곡 Top 10 교체를 허용하며 별도 곡 목록 캐시는 도입하지 않는다.
- **UI/매뉴얼:** 건수는 리더보드 하단에 `현재 / 1000`으로 표시하고 900/1000 경계 안내를 추가했다. 결과창 두 열 배치·Difficulty·짧은 저장 문구·미저장 결과 복귀 ↶·Retry/Don't Save는 유지한다. 한영 매뉴얼의 저장 미지원 문장을 제거하고 저장 자격·선택 수명·리더보드·삭제·보존 한계를 설명했다.
- **검증:** `test:practice-records`, `test:practice-records-browser`, `test:practice-records-ui`, `test:practice-start-browser`, `test:practice-graph-browser`, `build` 통과. UI 검사는 고유 시험 DB에서 제품 상한 설정 그대로 저장을 확인하며 899/900/1000 표시 경계는 조회 건수만 주입했다. 실제 사용자 DB를 시험용으로 채우거나 삭제하지 않았다.
- **재개 순서:** 이 항목 → `3.20` 최신 상태/정책 → `3.20.1` 실측 보고서를 읽는다. 앞 단계나 상한 미확정/저장 불가 분석을 다시 현재 상태로 취급하지 않는다. 주요 실측은 완료됐고 일반 기준은 3/5/10분, 장시간은 예외다. 타 브라우저·실기기·실 디스크 부족은 미검증 범위로 남긴다.
- **다음 작업:** 사용자의 실제 연주에서 저장·새로고침 재열람·삭제·재시도 피드백 확인, 필요 시 좁은 수정. 배포는 별도 사용자 요청이 있을 때 진행한다. 추가 실측/새 UI 개편을 자동으로 시작하지 않는다.
- **작업 트리:** 1~5단계와 후속 UI/측정 변경은 미커밋 상태다. 기존 변경을 보존한다. 커밋·푸시·배포는 하지 않았으며 검증 서버는 종료했다. 공식 명령은 `regression-code/package.json`, 브라우저 실행 환경은 아래 이전 인계의 Node/Playwright/Chrome 경로를 확인한다.

### 2026-12-22 주요 실측 완료·상한 결정 대기

- `bench:practice-identity-lifetime`로 식별 처리 100~10000셀과 미선택/실패/거절 결과의 종료·악보 변경·다음 시작 수명을 기본/CPU 4배 제한에서 검증했다. 각 수명 20회 뒤 강제 GC로 결과 객체/그래프 버퍼 WeakRef 잔존 0개를 확인했다. 상세는 [3.20.1 마지막 절](3.20.1-practice-storage-measurement.md)과 원자료를 따른다.
- 현재 Chrome에서 주요 측정은 완료했다. 반복해서 앞선 측정을 재개하지 않는다. 다음은 사용자에게 제시한 초기 상한 1000건·900건 사전 경고 권장안의 확정, 제품 활성화와 매뉴얼·통합 검사다. 곡 목록 캐시는 도입하지 않는 방향을 권장한다. 숫자는 아직 미확정이라 `limit:null` 유지, 배포 미수행. 타 브라우저/실기기/실제 디스크 장애 검증은 미수행으로 명시한다.

### 2026-12-22 목록·교체/롤백·저장 상세 메모리 실측 완료

- `bench:practice-record-flow`를 추가하고 실제 기록 UI/서비스·격리 DB 1000건+손상 요약 20건을 기본 CPU와 4배 제한에서 검사·측정했다. 상세는 [3.20.1 후속 절](3.20.1-practice-storage-measurement.md)을 따른다.
- 전체 목록 구성 p95 30.7/96.6ms, 곡 목록 6.6/12.9ms, 교체 1.5/3.1ms, 롤백 1.8/3.1ms. 정상 10+손상 20건의 선별과 롤백 보존 검사를 통과했다. 저장 상세 추가 90회 열람 후 강제 GC 힙/배열 backing storage는 안정화했지만 모든 수명의 누수 부재를 입증한 것은 아니다.
- 다음은 식별 경로 비용과 미저장/재시도 결과 참조 수명 보완, 이후 제품 상한/경고 결정·활성화·매뉴얼이다. 1000건은 검토 후보이며 아직 확정하지 않았다. UI 변경·제품 저장 활성화·배포는 하지 않았다. 검증 서버는 종료했다.

### 2026-12-22 Practice 기록별 상세 실측 완료·5단계 진행 중

- 사용자 결정: 일반 사용 기준은 3/5/10분, 30분 이상은 예외 검증이다. 1~2시간 사례를 평균 사용량이나 일반 최적화의 기준으로 삼지 않는다.
- `dev/benchmark_practice_record_details.cjs`로 길이별 정상 그래프와 희소/밀집 입력 12조건을 명시적으로 저장·선택하고 읽기/검증·복원/Trend 구성/음정·타이밍 산점도 draw를 각 21회 측정했다. 이전 빈/오류 상세 표본 문제를 보완했다. 제품 코드는 변경하지 않았다.
- 수치와 한계는 [실측 보고서](3.20.1-practice-storage-measurement.md)의 12월 22일 절, 원자료는 `docs/practice-detail-measurement-2026-12-22.json`이다. 다음은 실제 목록 화면 구성·손상 포함 조회·교체/롤백·메모리 등 남은 측정이다. 제품 상한/저장 활성화·배포는 아직 미확정이며 결과창 UI 작업은 중단 유지한다.

### 2026-12-21 Practice 저장 5단계 실측 진행 중

- 결과창 UI 작업은 사용자 지시로 중단하고 격리 DB 100/500/1000건의 일반/장시간 혼합 1차 실측을 수행했다. [실측 보고서 3.20.1](3.20.1-practice-storage-measurement.md)에 환경·수치·한계·원자료를 기록했다. 다음 작업은 보고서의 남은 측정 항목이다.
- 신규 도구는 `regression-code/dev/benchmark_practice_records.cjs`다. 제품 코드/상한은 변경하지 않았다. 1000건 전체 요약 조회 중앙값 약 21ms, 현재 곡 조회 p95 약 0.8ms지만, 상세/그래프 표본이 빈/오류 사례에 치우쳐 장시간 정상 상세 측정을 보완해야 한다. 5단계 완료 또는 제품 한도 확정으로 해석하지 않는다.

### 2026-12-21 Practice 저장 4단계 UI 완료

최신 후속: 저장 실패를 분석하여 `main.ts`의 제품 `limit:null` → 서비스의 capacity 미설정 예외 → `failed` 경로를 격리 브라우저에서 재현했다. DB 쓰기 전 실패이며 결과 이후 배경 재생과 독립적이다. 제품 저장은 여전히 5단계 상한 확정 전까지 비활성이다. 리더보드 하단에 미저장 결과 복귀 `↶`·Don't Save를 추가하고 Retry/Save failed.로 문구를 단순화했다. 미선택 복귀·실패 후 거절/복귀/재승인·재시도를 UI 검사로 검증했고 build도 통과했다. 복귀 참조는 새 실제 시작/종료/악보 변경/저장 확정 시 해제한다.

후속 UI 수정 완료: 사용자 스크린샷 피드백에 따라 결과창을 좌측 메타데이터/Full Combo/점수와 우측 그래프/저장 UI로 분리했다. 날짜·Scoring 버전 문자열을 없애고 Difficulty 메타데이터 상자를 추가했다. 저장 문구는 한 줄, 버튼은 Save Result / Don't Save / Retry로 단순화하고 본문/버튼 글자를 12px로 통일했다. 1920×1080·1366×768·1024×768·800×600에서 Full Combo 포함 내부 스크롤 없음, 390/320px에서 한 열 전환·가로 넘침 없음을 검증했다. 좁은 화면은 가독성을 위해 세로 스크롤을 허용한다. 기록 UI/그래프 Chrome 검사와 타입 검사 포함 build 통과. 저장 정책·제품 상한·배포 상태는 그대로이며 다음 작업은 아래 5단계 실측이다.

새 대화 재개 순서:

1. 이 항목 → `3.20` 12절(측정 계약) → 13.6절(완료 범위) → 15.2절(잔여 결정)을 읽는다. 아래 단계별 기록은 당시 이력이며 현재 지시로 되돌리지 않는다. 구현 메모를 읽지 않아도 이 경로로 재개할 수 있다.
2. 다음 작업은 5단계 실측이다. 격리 origin/DB에 다양한 100/500/1,000건을 적재하는 측정 도구를 준비한다. 일반 곡/장시간 혼합을 구분하고 저장량·현재/전체 조회·상세·쓰기·화면 구성의 중앙값/p95/최대를 기록한다. 정확한 구성과 범위는 `3.20` 12.2절을 따른다. 사용자 실제 DB를 측정용으로 채우거나 삭제하지 않는다.
3. 측정 근거로 제품 전체 건수 상한·경고 수치를 검토하고 매뉴얼을 정리한다. 현재 `main.ts`의 `limit:null`과 UI 시험 주입값 100을 구분한다. 100은 확정 제품 상한이 아니다. 미결 숫자를 임의 확정하거나 배포하지 않는다.
4. 1~4단계 변경은 작업 트리에 미커밋 상태로 남아 있으므로 기존 변경을 보존한다. 검증 서버는 종료되어 있다. `regression-code/package.json`의 공식 검사 명령을 사용한다. Node 24.22.3으로 검증했으며 브라우저 스크립트는 `PLAYWRIGHT_MODULE`, `CHROME_PATH`, `TEST_URL` 환경변수를 지원한다(기본 URL `http://127.0.0.1:5199/`). 이 환경에서 Playwright 경로는 `C:\Users\YeseoLee\AppData\Local\npm-cache\_npx\420ff84f11983ee5\node_modules\playwright`, Chrome은 `C:\Program Files\Google\Chrome\Application\chrome.exe`였다. 재개 시 경로 존재를 확인한다.

- `game/records/practice_records_ui.ts`와 기록 화면을 연결했다. 결과창 저장 의사/변경·재시도, 현재/전체 목록·제목 검색·곡/채점 버전 선택·저장 상세 재열람, 개별/곡 묶음/손상 삭제 확인을 제공한다. 모드/트랙 필터는 제외했다.
- 사용자 결정으로 리더보드 첫 열기에 영구 저장을 자동 요청한다. 한 탭의 최초 열기에만 요청하고 거절·미지원에도 조회/일반 저장 흐름을 유지한다. 결과와 보존 한계를 하단에 표시한다.
- 늦은 조회/상세 응답·저장 상태를 화면 세대로 구분하고 저장 상세에 현재 연주의 저장 조작이 붙지 않게 했다. 승인된 저장이 완료되면 열린 목록을 갱신한다. Easy 결과 숨김 항목의 CSS 문제도 수정했다.
- `typecheck`, `test:practice-records`, `test:game`, `test:audio`, 그래프 baseline 8개, 시작/그래프/DB/UI Chrome 검사, `build` 통과. UI 검사는 격리 DB와 시험 상한 100을 사용하며 320/768/1280px 표시, 새로고침 복원·삭제 재확인·재시도·첫 열기 persist를 포함한다. 실제 마이크/디스크 부족·Firefox/Safari·성능 실측은 미검증이다.
- 다음은 사용자 계획에 따른 5단계 실측과 제품 상한·매뉴얼 정리다. 제품은 `limit:null`이므로 쓰기를 아직 활성화하지 않았다. 실제 사용자 DB 쓰기/삭제·커밋·배포는 하지 않았다. 세부 사항은 [3.20 §13.6](3.20-practice-record-storage-spec.md#136-단계별-작업-단위와-진행-기록), [구현 메모 1.59](implementation-memo/1.59-practice-records-ui.md)를 따른다. 아래는 당시 이력이다.

### 2026-12-21 Practice 저장 3단계 완료

- `infra/practice_record_db.ts`에 지연 open/연결 공유, 실제 주키 기반 요약/상세 조회, 단일 트랜잭션 저장·교체·삭제, versionchange/blocked/close 통지와 persist 어댑터를 구현했다. infra는 app 정책을 import하지 않고 동기 결정 콜백을 받는다.
- `practice_record_service.ts`에 현재 곡 승인·해시·저장·최근 결과/재시도 수명·조회·삭제 재확인을 연결했다. 모드 종료/다음 실제 시작은 이전 UI/재시도를 해제하고 승인 접수된 저장은 계속한다. 철회는 tx 시작 전에만 취소한다. 거절한 현재 결과는 선택 변경용으로 유지하며 실패 재시도로 분류하지 않는다.
- main/playback/game binding에 지연 DB 인스턴스, await 전 식별 입력 고정, 실제 시작/모드 종료·JSON/MIDI 교체·문서 편집 무효화를 연결했다. 제품 승인 UI는 4단계이며 아직 쓰기 진입점이 없다. 제품 상한은 미결이라 `limit:null`로 두고 시험에만 상한을 주입한다.
- 신규 `test:practice-records-browser`에서 Chrome의 격리 DB로 실제 원자성·두 연결 중복/교체·삭제 재확인·오류 롤백·해시/승인/재시도 수명을 검증했다. 용량/권한/읽기 오류, close 이벤트, persist 응답은 주입 시험이며 실제 디스크 고장·브라우저 강제 종료·자동 보존 승인을 재현한 것으로 표현하지 않는다.
- `typecheck`, `test:practice-records`, `test:game`, `test:audio`, 그래프 baseline 8개, 시작/그래프/기록 Chrome 브라우저 검사, `build` 통과. [구현 메모 1.58](implementation-memo/1.58-practice-record-db-service.md)에 검사 범위와 후속 경계를 기록했다.
- 다음은 4단계 기록 UI·저장 의사 확인·상태 안내 연결이다. 5단계 실측/상한·브라우저 확대 검증은 남아 있다. 사용자 실제 DB 쓰기·삭제·배포는 하지 않았다. 아래 기록은 당시 이력이다.

### 2026-12-21 Practice 저장 2단계 완료

- [3.20 §13.6](3.20-practice-record-storage-spec.md#136-단계별-작업-단위와-진행-기록)의 악보 식별·요약/상세 계약·변환/검증/복원·순위 계획 순수 함수를 구현했다. 위치는 `game/records`이며 기존 PracticeResult와 parser/analyzer 계약은 유지한다.
- 실제 parser를 통한 고정 직렬화/digest·동일성·변경·부분 편집/복원 검사, 요약/상세/그래프 오류 분리·미지원 보존·UTF-8 축약·Top 10/상한/중복/삭제 정책 검사를 추가했다. 상세/그래프 오류가 유효 요약 순위를 바꾸지 않는다.
- 신규 `test:practice-records`, `typecheck`, `test:game`, 그래프 baseline 8개, `build` 통과(Node 24.22.3). [구현 메모 1.57](implementation-memo/1.57-practice-record-core.md)에 모듈 흐름과 참고 출처를 기록했다.
- 다음은 3단계 DB 어댑터·서비스 연결과 실제 IndexedDB 검증이다. 현재 순수 함수 검사를 실제 저장/브라우저 동시성 검증으로 간주하지 않는다. DB 생성·제품 저장 승인 UI·자동 저장·배포는 아직 진행하지 않았다. 아래 1B/1A 기록은 당시 이력이다.

### 2026-12-21 Practice 저장 1B 완료

- `game/records`의 실행 타입·자격 정책·최소 서비스와 실제 재생/모드 종료 경로를 연결했다. 실행 UUID·최초 조건·위치·구간 여부·전체 길이·전체 트랙 NoteEvent 수를 고정하고, 실제 시작된 실행만 한 번 완료한다.
- 완료 시각은 그래프 계산 전에 고정한다. 판정/효과 소진·구간 끝·controller 자연 종료를 구분하고, 기존 PracticeResult를 복사 없이 단일 완료 경로로 결과창에 전달한다.
- 중간 시작·0초 구간·무판정은 저장 자격에서 제외하고, 전부 Miss인 0점 결과는 포함한다. Pause/Resume은 같은 실행을 유지하며 Stop·실패·모드 종료는 폐기한다.
- 검증: `typecheck`, `test:game`, `test:audio`, 그래프 baseline 8개, 시작/그래프 Chrome 브라우저 검사, `build`. 브라우저 검사는 통제된 오디오 입력을 사용하며 실마이크·Firefox/Safari는 미검증이다.
- 다음 작업은 3.20 §13.6 단계 2(악보 식별·레코드 변환/검증·순위 정책)다. DB 저장·승인 UI·배포는 아직 진행하지 않았다. 아래 1A 기록은 당시 이력이다.

### 2026-12-21 Practice 저장 구현 착수 — 1A 완료

- 갱신된 [3.20.a](3.20.a-suggest-practice-record-storage-spec.md)를 재검토하고 [3.20](3.20-practice-record-storage-spec.md) 4/5/11/13/15절에 시작 위치·실제 성공, 결과/최종 레코드 검증 분리, 승인 후 해시 대기 요청의 종료/철회 처리 기준을 반영했다. 초기 수정안의 과거 절 참조는 갱신 전 이력임을 표시했다.
- 구현 순서는 3.20 §13.6의 1A 시작 확정 → 1B 실행 메타데이터 → 2 식별/검증/정책 → 3 DB/서비스 → 4 UI → 5 실측/한도/매뉴얼이다. 다음 작업은 1B이며 아직 저장 기능 전체가 구현된 것은 아니다.
- 1A 코드 완료: controller의 시작 위치 정규화를 공유하고 최초 scoreStartedAt/실행/요청 세대로 실제 시작을 확인한다. 취소·실패 복귀, 이전 paused 위치와 새 구간 시작 분리, 구간 연습 재개 시 audio loop off를 적용했다.
- `typecheck`, `test:audio`, `test:game`, 그래프 baseline 8개, 신규 `test:practice-start-browser`, 기존 `test:practice-graph-browser`, `build` 통과(Node 24.22.3/Chrome). 브라우저 검사는 실제 binding/controller와 통제된 오디오 준비를 사용했으며 실마이크 청감·Firefox/Safari는 미검증이다.
- 기존 미커밋 문서 변경과 사용자 3.20.a를 보존했다. DB 생성·실제 기록 저장·배포는 하지 않았다.

### 2026-12-21 Practice 저장 오류 처리 단순화·악보별 저장 의사 확인

- 현행 기준 [3.20](3.20-practice-record-storage-spec.md)에 [3.20.a 수정안](3.20.a-suggest-practice-record-storage-spec.md)과 후속 보완을 반영했다. 요약·필수 상세 집계·그래프 단위로 오류를 처리한다. 아래 2026-12-20 이력의 필드별 복원·부분 표시 타입·총점 손상 우선 교체·최하단 표시는 폐기된 정책이다.
- 손상 요약은 정상 목록·순위에서 제외하고 All records 원본 순회에서 발견해 사용자 확인 후 정리한다. 상세만 오류이면 유효 요약·순위를 보존하고, 그래프만 오류이면 기존 PracticeResult의 graph error를 사용한다. 기존 결과 계약과 game/records·infra 위치는 유지한다.
- 미지원/형식 판별 불가는 초기 버전에서 원본 보존·건수 안내만 하며 정리 대상에서 제외한다. 같은 runId의 손상은 정리 필요, 미지원은 확인 불가로 분리한다. 정리 재확인은 실제 주키 존재·지원 형식 손상 여부만 확인하고 객체 전체 비교는 하지 않는다.
- 유효 요약 Top 10과 실제 records.count()를 구분하고 물리적 첫 10행 제한을 없애는 처리는 3.20.a §4를 계승한 구현 기본안이다. 정리 대기 손상 행을 자동 교체하지 않으며 일반 묶음 삭제에 포함하지 않는다.
- 사용자 선택 확정: 모든 악보에서 첫 저장 가능 결과에 저장 여부를 한 번 묻고, 같은 악보에서는 선택을 유지한다. 악보 교체·내용 변경·새로고침 시 해제한다. 빈 악보/무판정은 확인과 저장에서 제외한다. 승인 전 DB 쓰기는 없으며 모드 종료 후에도 같은 악보의 선택은 유지하되 미저장 결과는 폐기한다(3.20 §5.3).
- 제품 구현·실행 테스트·DB 작업·배포는 하지 않았다. 다음은 3.20 §13의 모듈 연결·§15의 잔여 사항을 기준으로 구현을 준비하는 것이다. 3.20.a §6의 추가 최적화 제안은 §15.4에 미확정으로 보존했다.
- 문서 검증: 3.20의 로컬 링크와 HARNESS의 3.20 관련 링크 30개·절 앵커 10개 확인, 철회 지침 잔존 검색 및 git diff --check 통과. 3.20.a 원문과 3.17~3.19.a 이력은 수정하지 않았다.

### 2026-12-20 Practice 저장 모듈 위치 확정

- 사용자 결정: infra를 제외한 신규 저장 모듈과 부분 열람용 타입은 `src/app/game/records/`에 둔다. DB 어댑터는 `src/infra/practice_record_db.ts`에 둔다. 기존 result/playback/game binding은 이동하지 않는다.
- [3.20](3.20-practice-record-storage-spec.md) 2.1/13.2에 반영했다. 제품 구현은 아직 시작하지 않았다.

### 2026-12-20 Practice 저장 아키텍처 검토안

- 당시 총점 손상 우선 교체 권장안을 사용자 채택으로 확정했다. 이 정책은 2026-12-21 폐기됐으며 현행은 [3.20 §8.3](3.20-practice-record-storage-spec.md#83-손상-요약의-순위-제외와-확인-정리)의 손상 요약 확인 정리를 따른다.
- 같은 문서 13.1–13.5에 실제 main/playback/game/result 연결부를 대조한 모듈·호출 흐름 검토안을 추가했다. app의 types/identity/codec/policy/service/UI와 infra의 DB 어댑터를 구분하며, 트랜잭션 내부의 동기 정책 콜백으로 원자적 교체를 유지한다.
- 기존 PracticeResult와 결과 생성 경로는 유지한다. 부분 손상은 별도 표시 계약으로 처리하고, 실행/실패 참조는 서비스가 소유하며 AppState에 상세 그래프·DB 연결을 넣지 않는다.
- 아키텍처는 구현 전 검토안이다. 제품 코드·DB·배포는 변경하지 않았다. 다음은 모듈 구상 확정과 단계 1 실행 메타데이터 연결이다.

### 2026-12-20 Practice 손상 기록 교체 논의

- [3.20](3.20-practice-record-storage-spec.md)에서 이전 권장안 채택을 반영했다. 총점 손상 시 점수/Rank `-`·최하단 표시, 곡 목록 저장소 실측 후 결정, 브라우저 공통 오류 처리 유지·전용 우회 보류를 확정했다.
- 새로 제시된 두 교체안 중 총점 손상 기록 우선 교체를 8.3에 권장안으로 구체화했다. 같은 곡·버전이 10건 찼을 때 유효 신규 후보와 한 건씩 원자적으로 교체하고, 그래프/일부 집계 오류만으로 교체 우선순위를 낮추지 않는 제안이다. 조회 시 일괄 삭제는 제안하지 않는다.
- 자동 교체의 구체적 범위는 제안으로 남겼으며 제품 구현·실제 데이터 삭제는 하지 않았다.

### 2026-12-20 Practice 저장 단순화 후속 확정·브라우저 근거 재검토

- [3.20 통합 명세](3.20-practice-record-storage-spec.md)에서 재시도 수명을 Practice 모드 종료 또는 다음 새 연주 실제 시작까지로 단축했다. 진행 중 저장의 완료 처리는 별개이며 종료 후 실패 항목을 되살리지 않는다.
- 모드·트랙 필터 제외, 선택 곡·채점 버전 전체 묶음 삭제, persisted()/persist() 도입을 확정했다. 모드·트랙 표시는 유지한다.
- Total Score 손상 시 Rank `-`와 최하단 배치를 권장안으로 기록했다. 손상 기록 자동 교체는 별도 미결이다. 곡 목록 저장소는 조회 구현 후 공개 전 실측으로 재검토하는 안을 제시했다.
- 공개 WebKit/Mozilla 이슈와 API 문서에서 수정 완료·미해결 보고·표준 동작을 구분했다(3.20 §15.3). 오래된 Safari 전용 우회와 무응답 자동 복구는 보류 권장, 일반 트랜잭션/오류 처리는 유지한다. 최신 Safari 실기기 재현 검사는 수행하지 않았다. 문서만 변경했다.

### 2026-12-20 Practice 저장 명세 후속 검토

- [3.20 통합 명세](3.20-practice-record-storage-spec.md)의 6.3/10.2/15절에 후속 결정을 반영했다. 과거 기록 일부 손상은 정상 필드를 보존하고 해당 칸만 오류 표시한다. 신규 저장 검증은 유지한다.
- 모드 배율은 저장·표시 제외, DB 연결 공유/versionchange 닫기/blocked 안내, 정규화 시작 위치 공유를 채택했다. 한도·경고·지연 수치는 구현 후 실측으로 결정한다.
- 모드·트랙 필터 제외는 검토 중이다. Practice 종료 이후 재시도 수명, 부분 손상 순위 처리, All records 곡 목록 조회, persist 요청 시점과 브라우저 무응답 대응은 미결/제안으로 구분했다. 제품 구현·배포는 하지 않았다.

### 2026-12-20 Practice 저장 단순화 논의 반영

- [3.20](3.20-practice-record-storage-spec.md) 6절에 기존 PracticeResult에서 점수·집계·그래프를 추출하고 별도 실행/DB 정보만 결합한다는 방향을 명확히 했다. 저장용 점수 모델의 재설계가 아니다.
- 사용자 채택: 요약/필수 집계와 그래프 검증 분리, 기본 runId/byChart 이외 검색 인덱스·캐시 보류, 여러 창의 실시간 Leaderboard 동기화 제외, 레코드 1·그래프 4만 지원하고 미래 변환/마이그레이션 선행 구현 제외. 3.20의 3·6·8·10·15절에 반영했다.
- 100/500/1,000건은 측정 계획이며 제품 최대치·실측 성능이 확정된 것은 아니다. 기본 트랜잭션 원자성·중복 방지·삭제 대상 확인·오래된 응답 차단은 유지한다.
- 다음은 3.20 15.2의 남은 미결 사항이다. 이번에는 문서만 변경했으며 코드·빌드·배포는 진행하지 않았다.

### 2026-12-20 Practice 기록 저장·IndexedDB 명세 통합

- 사용자 요청으로 [3.20](3.20-practice-record-storage-spec.md)을 작성했다. 곡 식별·실행/완주·요약/상세 필드·포맷 4·IndexedDB·원자적 Top 10 저장/삭제·조회/재시도·용량 측정·검증을 한 파일로 모았다.
- 3.17 §7·3.17.1·3.19·3.19.a의 저장 정책은 통합본으로 이관하고 원문은 이력으로 보존한다. 저장 작업은 하네스 → 3.20 순서로 재개한다. 3.18은 완료된 구조 개선 기록으로 유지한다.
- 앞선 검토 제안은 승인하지 않았다. 상한 수치·식별 실패 수명·손상 요약 관리·모드 배율 표시·필터/삭제·DB 연결/탭 수명 등은 15절 미결 사항에 모았다. 이미 합의된 정책과 기존 구현 기본안도 구분했다.
- 문서만 변경했으며 제품 코드·테스트·배포는 변경하지 않았다. 영구 저장은 아직 미구현이다. 다음은 3.20의 미결 사항 검토 후 구현 범위 확정이다.
- 통합본과 새 진입 안내의 로컬 파일 링크 20개를 확인했고 `git diff --check`를 통과했다. 제품 코드 변경이 없어 빌드/제품 테스트는 실행하지 않았다.

### 2026-12-20 Gliss mid 도착음 재발음 면제·배포 완료

- 사용자 영상과 `millsage - Odd_Dice.json`의 Optional F#5(열 2860, 약 3:39.95~3:44.19)에서 연결된 mid가 Attack을 요구하여 Perfect 입력도 집계되지 않는 현상을 재현했다. 앞 Gliss가 실제로 같은 트랙·ID·첫 셀/slot에 도착하는 mid만 재발음을 면제한다. 기존 end·일반음·Gliss 보너스·parser/analyzer는 유지한다.
- `game_judge.ts`와 기존 판정 정합성 검사에 적용했다. 연결된 mid sustain·끝에서 다른 Gliss 시작·고립 mid·다른 ID/트랙·sustain 내부 mid·다음 일반음의 Easy/Standard/Pro 회귀를 추가했다. 수정 전 연결 사례 실패, 수정 후 통과를 확인했다.
- Node 24.22.3의 test:game·8개 그래프 기준선·build(TypeScript/라이선스/피아노 자산 포함) 및 Chrome 그래프 브라우저 회귀 통과. 첨부 악보는 로컬에서만 읽었고 저장소에 복사하지 않았다. 실제 악보의 220.1/221/222/223초 합성 F#5·onset 없음 입력에서 Standard/Pro 모두 Perfect 4회·콤보 4·원점수 28을 확인했다. 실제 마이크 재실연은 사용자 확인 대상이다.
- 영구 기록 공개 전 수정으로 judgeVersion 1을 유지한다. 앞선 늦은 롱노트 release/Miss 문제와 Practice 기록 저장 작업은 보류 상태 그대로다.
- 제품 소스 `846c039`, 배포 `2f3fccd`. 사용자 요청으로 아래 Pitch 문구 변경과 함께 [테스트 사이트](https://b935342lys.github.io/spredtest/)에 배포했다. [Pages 실행 50563397162](https://github.com/B935342LYS/spredtest/actions/runs/50563397162) 성공. 배포 사본 test:game·8개 그래프 기준선·build 통과 및 변경 파일 3개 원본 일치 확인. 공개 페이지 HTTP 200·Chrome pageerror 0, 공개 JS의 mid 연결 검사와 Pitch 표기를 확인했다. 검사 서버는 종료했다.

### 2026-12-20 Practice 연주 중 음정 정확도 표기 정리

- 연주 중 패널의 `Accuracy`를 `Pitch`로 변경해 `Pitch` / `Timing`으로 표시한다. 결과창의 `Pitch Accuracy` / `Timing Accuracy`와 계산 로직은 유지한다.
- 원본 build(TypeScript 포함) 통과. 당시 미커밋·미배포 상태였으며 이후 위 Gliss mid 수정 배포에 포함했다.

### 2026-12-20 Practice 채점 및 결과 분석 개편 배포 완료

- 사용자 실연 확인 후 [테스트 사이트](https://b935342lys.github.io/spredtest/)에 배포했다. 제품 소스 `bab78d6`(주 변경 `582c1fb`), 배포 `8673c22`(주 변경 `93d183c`, 커밋명 `Practice 채점 및 결과 분석 개편`). [Pages 실행 50558796006](https://github.com/B935342LYS/spredtest/actions/runs/50558796006) build/deploy 성공.
- Trend는 곡선 환산, 반감 기준 음정 80cent·타이밍 100ms다. 지속·반복 실패의 주황색 배경을 제거하고 대표점은 유지한다. 해당 점 조회에 `Sustained errors`/`Repeated errors`와 원곡 기준 시작·끝 시각을 표시한다. 채점·검출·평균 창·산점도는 유지한다.
- 원본/배포본 test:game·8개 그래프 기준선·build(TypeScript/라이선스/피아노 자산 포함), Chrome 그래프 검사 통과. 배경 미표시·유형/구간 조회·기존 포인터/터치/키보드 및 고정 높이를 검사했다. src/styles/public 240개 파일 일치, 공개 페이지 HTTP 200·Chrome pageerror 0 확인. 공개 JS는 원시 악보 fixture의 Windows/Linux 줄바꿈 차이를 제외하고 로컬 빌드와 일치한다.
- 다음은 아래 3.19.a의 저장 기능 구현이다. 이번 배포에는 연주 기록 영구 저장을 포함하지 않는다. 아래 미배포·실연 대기 기록은 각 작업 당시 상태로 보존한다.

### 2026-12-20 Practice 판정 정합성 구현 완료 — 저장 연결 전

- 실연·비교 검토 후 Trend 민감도 보완: 두 계열 모두 곡선 환산을 사용하며 반감 기준은 음정 80cent·타이밍 100ms다. 음정의 임시 600cent 선형 환산을 대체하고 타이밍 환산·평균 창·실제 채점·산점도는 유지한다. 수치 계약은 [3.17.3](3.17.3-practice-line-graph-revision-spec.md) 2절을 따른다.

- [3.19.a 9절](3.19.a-practice-storage-suggest.md#9-2절-판정-정합성-구현-완료--2026-12-20)에 변경·검증·후속 범위를 기록했다. Easy의 합성 timing onset/event ID와 타이밍 집계를 제거하고 Trem 음정 완화·점수·콤보·Standard/Pro 합성 OnTime은 보존했다.
- 후보 수집과 완전 동률은 TRACK_IDS 순서이며 같은 트랙 내부 순서는 유지한다. 먼저 최소 음정 오차/실제 구간/트랙으로 기준 후보를 고정하고, 비-Attack 실제 발음 후보에만 기존 조기 Attack 예외를 적용해 비교 방향과 세 후보 이상 순회 문제를 해소했다.
- Basic/Optional 역할 교환·원본 트랙 6개 순열·세 후보 전체 순열·onset 유무/소비/Miss 경계·음정 오차·일반음/Trem 2·3·4/3연타를 검사했다. test:game·8개 기준선·typecheck·build·Chrome test:practice-graph-browser 통과. expected.json은 보존하고 mixed-easy의 OnTime 16→0/내부 정확도 100→0만 승인 차이로 비교한다.
- Gliss Analyzer·효과 보너스 산식은 변경하지 않았다. 영구 저장 전 정합성 수정으로 judgeVersion 1 유지. 실제 마이크·저사양 성능 재측정은 하지 않았고 검사 서버는 종료했다.
- 다음: 3.19.a 3~5절의 곡 식별·실행 수명/완주 자격·레코드 계약 → IndexedDB/조회·재시도·삭제 → 측정 후 한도 확정. 저장 기능·커밋·배포는 이번에 진행하지 않았다.

### 2026-12-20 Practice 저장 보완안 검토 완료·명세 확정

- [3.19.a](3.19.a-practice-storage-suggest.md)를 사용자 검토 결과로 갱신하고 3.17 7절·3.17.1·3.19에 일치시켰다. 이번에는 문서만 수정했다. 아래 12월 19일 코드 보강 이후 저장·판정 코드는 추가 변경하지 않았다.
- 행 순서는 식별에서 제외한다. Reverse는 원본을 바꾸지 않고 정상 Layout UI는 고음→저음을 유지한다. 외부에서 순서를 바꾼 파일도 같은 키로 취급하며 Gliss 중복 선택 예외는 별도 보정하지 않는다. 실제 고음 우선으로 Analyzer를 바꾸는 안은 적용하지 않는다.
- Easy 합성 OnTime을 제거하고 기존 mixed-easy의 승인된 타이밍 차이만 검사한다. 나머지 점수/그래프 기준선은 보존한다. 트랙 동률 판정은 TRACK_IDS 순서를 사용하도록 후속 보완한다.
- chartHash는 기존 parsed/indexes의 작성 셀 구조·시간축 설정·적용 난이도로 식별한다. cent 생략/0과 기본 음정/동일 절대 음정 지정은 합친다. Gliss 명시 ID·열 배치·슬롯 순서는 보존한다.
- 채점 버전 통합 Top 10 제안은 철회했다. `[chartHash, judgeVersion]`별 상위 10건, 현재 버전 기본 표시, 전체 기록의 과거 버전 조회/삭제를 유지한다.
- 다음: 3.19.a 2절 판정 정합성 수정·회귀 검사 → 실행 수명/완주 자격·레코드/식별 → IndexedDB/조회·재시도·삭제 → 용량/속도 실측 후 한도 확정. 이번 문서 반영에서는 테스트·빌드·커밋·배포를 하지 않았다.

### 2026-12-19 Practice 저장 구현 준비·정책 확정

- [3.19](3.19-practice-storage-implementation-preparation.md)에 현행 구조 점검·준비 변경·저장 연결 순서·용량/조회 측정을 정리했다. 기존 결과 분리·TypedArray 소유권·대표점 캐시를 유지하며 대규모 리팩터링은 선행하지 않는다.
- 사용자 확정: 그래프 오류에도 유효 점수/집계는 저장하고 오류를 표시한다. 처음부터 구간 연습 없이 시작한 현행 정상 종료는 전체 완주로 인정한다. 저장 실패 결과는 최근 1건만 메모리에 유지하고 다음 새 연주 실제 시작 시 폐기한다.
- 결과 외피/판정 집계/그래프 상태를 freeze하고 그래프 최상위 미정의 필드를 거부한다. TypedArray 추가 복제나 점수/UI/재생 동작 변경은 없다. test:game·8개 기준선·build(TypeScript 포함) 통과. 브라우저·실제 마이크·DB 측정은 이번에 수행하지 않았다.
- 다음은 실행 정보/완주 판별 → 레코드 계약/곡 식별 → IndexedDB → 조회/재시도 UI → 측정 후 한도 확정이다. 전체 건수 상한·경고 수치는 미정이다. 저장 기능·커밋·배포는 미착수.

### 2026-12-19 Practice 코드 가독성 정리 완료

- 최근 추가·변경한 결과 생성/표시·점수·그래프 수집/계산/렌더 관련 14개 파일을 정돈했다. 사용자 후속 요청에 따라 `game_pitch_math.ts` 등의 기존 스타일을 기준으로 단문 분기/반복문의 중괄호, 변수별 선언, 긴 조건/호출/삼항식의 줄바꿈, 여러 줄 객체의 마지막 쉼표, 화살표 함수 인수 괄호까지 적용했다. 의미 단위 빈 줄과 핵심 블록 주석도 유지했다. 실행 로직·자료 구조·UI 동작은 그대로다.
- 단문 제어 블록과 변수 선언 분리를 정규화한 TypeScript 구문 비교를 통과했다. build(TypeScript 포함)·test:game·8개 그래프 고정 기준선 검사도 통과했다. 이번 가독성 작업에서는 브라우저/실제 마이크 검사를 반복하지 않았다.
- 다음 대화는 아래 3.18 완료 상태에서 저장 정책과 전체 레코드 경계를 구체화하면 된다. 저장 기능은 아직 구현하지 않았다.

### 2026-12-19 3.18 저장 전 구조 개선 완료

- [3.18 8절](3.18-practice-pre-storage-refactoring.md#8-구현-완료인계--2026-12-19)에 구현 파일·검사·배열 크기·후속 범위를 기록했다. 현재 Trend는 atMs/value/series로 11bytes/행이며 포맷 4만 지원한다. 명시적 필드 목록을 검증/용량 계산에 공유한다.
- 연주 시작마다 작은 스냅샷을 만들고 Pause/Resume 유지·Stop/완료 해제를 적용했다. `game/result/`에서 순수 결과 생성과 표시를 분리했으며 재열람은 현재 AppState를 읽지 않는다. 그래프 버퍼를 추가 복제하지 않고 결과가 소유한다.
- Easy 0.8 / Standard 1 / Pro 1.5 배율을 원점수에 마지막 한 번 적용한다. 원점수 100.4 → 80/100/151. judgeVersion은 첫 저장용 기준 1이며 결과에 확정한다. 원점수·정확도·보너스 산식은 불변이다.
- typecheck·test:game·8개 고정 기준선·build·Chrome 브라우저 회귀 통과. 악보 변경 후 결과 재열람·모드 숨김 복원·그래프 초기화 실패에도 점수 보존·스냅샷 수명을 검사했다. 한영 매뉴얼과 3.2/3.17/3.17.1/3.17.6을 갱신했다.
- 다음은 저장 정책/전체 레코드 경계 구체화 및 IndexedDB다. 실제 DB 크기·자동 저장·순위·재시도·배포·커밋은 미착수다. 이번 변경의 실제 마이크/장시간 성능 재측정은 하지 않았다. 과거 측정값은 보존했다.


### 2026-12-19 저장 전 구조 개선 정책 확정 — 구현 전

- [3.18](3.18-practice-pre-storage-refactoring.md)을 검토하고 사용자 승인을 반영했다. 다음 작업은 Trend 세 배열·검증기 동시 정리 → 모드 배율/최종 점수 확정 → 독립 결과 생성/결과창 연결이다. IndexedDB는 이후 단계다.
- 새 연주가 실제 시작될 때 작은 조건 스냅샷을 매번 만들며 비교 캐시는 두지 않는다. Pause/Resume에서는 유지한다. 그래프 실패와 독립적으로 연주 정보를 보관한다.
- 확정 그래프는 추가 깊은 복사 없이 결과가 소유한다. UI는 읽기만 하고 정상/자료 없음/오류를 구분한다. 당시 judgeVersion은 결과 생성 시 확정한다.
- 이번 갱신은 문서 확정이며 코드 구현·저장·배포는 하지 않았다. 현재 제품 구현 상태는 아래 단계 6 완료 기록을 따른다.


### 2026-12-19 Practice 단계 6 완료 — 안정화 확인·코드 정리

- 사용자 실연에서 체감 지연·메모리 문제가 없다는 피드백 및 최신 UI가 안정되었다는 평가를 기록했다. 구현/화면 상태는 아래 UI 조정 기록을 따른다.
- 최신 사용자 승인으로 **Practice 그래프 포맷 4만 지원**한다. 구포맷 1~3·보간·범위 압축·선 연결 헬퍼와 상수 0을 반환하던 호환 API를 제거했다. 이전 “구포맷 해독 보존” 요구는 폐기했다. 다른 악보/import 호환 정책은 변경하지 않았다.
- 표시 수집기에서 포맷 분기를 제거하고, 종료 계산 한 곳에서 최종 DTO를 조립한다. 현재 배열 계약·평균·특이점·점수는 유지한다. 기준선/성능 원자료는 dev에 보존한다.
- typecheck/build·test:game·8개 전체 DTO/점수 기준선·Chrome 브라우저 회귀 통과. 실제 사용자 관찰과 자동 검증의 범위를 구분한다. 상세는 [3.17.5 15절](3.17.5-practice-graph-architecture-plan.md#15-단계-6-완료--ui-안정화-기록구포맷-정리-2026-12-19).
- **다음: 저장 정책 구체화 및 IndexedDB 구현. 현재 저장 미착수, 커밋·배포 없음.** 긴 합성 부하의 동기 지연·저사양/자연 GC 한계는 3.17.7에 남긴다.


### 2026-12-19 Practice 그래프 UI 세부 조정 완료

- 추가 요청: 음정 선 2.5px/타이밍 1.5px, 특이점 툴팁을 시점·오차 종류·오차량으로 간소화, Trend 조회 세로선/실제 관측점 강조를 반영했다. 고정 DOM으로 강조하여 전체 Canvas 재그리기는 하지 않는다. 세 그래프의 틀 자체는 좌우 44px로 중앙 정렬한다. 3.17.3 마지막 절을 따른다.

- 사용자 실연에서 체감 지연이 없고 메모리도 괜찮다는 피드백 후 저장 구현 전 UI를 조정했다. Graph·영어 표기, 범례 행 우측의 작은 드롭다운, 산점도 하단 문구 및 y축 중복 단위 제거, 타이밍 첫 양·음 경계 파란색 통일을 반영했다.
- 선의 돌출은 Canvas clip으로 제한하고, 대응 Trend 값이 없는 특이점 띠를 테두리 내부로 옮겼다. 그래프 260px/조회 공간 36px 및 세 화면 높이는 유지한다.
- build·8개 그래프/점수 기준선·브라우저 회귀 통과. 320/768/1280px 배치/높이와 틀 외부 픽셀 부재를 검사했다. 상세는 [3.17.5 14절](3.17.5-practice-graph-architecture-plan.md#14-저장-구현-전-ui-조정--2026-12-19), 정책은 3.17.4 마지막 UI 조정을 따른다.
- 수집·계산·판정 계약은 유지했다. 저장 구현/단계 6·커밋·배포는 미착수다. 아래 단계별 기록은 당시 결과이며 이번 UI 결정이 이전 표시 정책보다 우선한다.


### 2026-12-19 Practice 그래프 단계 5 완료 — 성능 비교·병목 개선

- 같은 Chrome/입력에서 기존 streaming/SVG와 공통 기록/Canvas를 비교했다. 3분/1시간/2시간/6시간, CPU 제한 없음/4배 제한의 원자료를 보존했다. 비교 도구는 기준 커밋을 `.agents/tmp/practice-perf/`로 추출하며 사용자 작업 트리와 최초 기준선은 변경하지 않는다. [3.17.7 보고서](3.17.7-practice-graph-performance-report.md), [3.17.5 13절](3.17.5-practice-graph-architecture-plan.md#13-단계-5-완료--2026-12-19)을 따른다.
- 수집 누적은 기존 대비 약 9~10분의 1로 감소했다. 거대한 Canvas path 병목을 256점 묶음 그리기로 개선하여 2시간 음정 전환을 약 1351→15ms로 줄였다. 모든 표본을 유지한다. 종료 루프의 열 선택도 청크당 한 번으로 옮겼다. 기존 Trend/점수 결과는 동일하다.
- 2시간 기준 원본 배열 할당 약 2.69MB, 최종 DTO 약 1.13MB이며 JS heap은 별도다. 20회 열기/전환/닫기 후 결과 해제·강제 GC에서 backing/JS heap은 base 부근으로 돌아왔다. 개별 프레임/실제 마이크/자연 GC 지연과 동일한 검증이 아님을 보고서에 명시했다.
- typecheck·test:game·test:practice-graph-baseline·build·test:practice-graph-browser 통과. 표본 상한/샘플링·비동기 API·Worker는 추가하지 않았다. 남은 긴 결과 동기 지연은 6시간 기준 종료 약 145ms, CPU 4배 제한 약 857ms다. 분할 처리에는 세션/취소/완료 대기 계약이 선행해야 한다.
- 다음은 단계 6 정리·인계다. 장시간 비동기 분할과 실제 마이크/저사양 실기기 검증은 미완료로 유지한다. 커밋·배포 없음.

### 2026-12-19 Practice 그래프 단계 4 완료 — 다음은 통합 성능 비교

- 공통 Canvas에 Trend·Pitch Deviation·Timing Deviation을 구현하고 기본 Trend 드롭다운을 연결했다. 그래프 260px/조회 36px를 공유한다. 음정 ±240cent·타이밍 ±300ms의 고정 대칭 축에 모드별 판정 경계 숫자/색, 0선, 여백 안 선형 점과 초과 삼각형을 표시한다. 경계색은 상위 판정 목록에서 읽으며 타이밍 첫 경계는 Early/Late 방향을 구별한다.
- Trend 실제 점 조회와 특이점 포커스/설명을 유지했다. 산점도는 점 조회·점별 DOM 없이 전체 실측을 그린다. Easy 타이밍·구포맷 자료 부재·빈 계열은 기존 고정 영역 안에서 안내한다. 대표점 캐시를 전환/크기 변경에도 재사용하며 포인터 조회는 Canvas를 재그리지 않는다. close/교체 시 listener·observer·예약 프레임·Canvas 버퍼를 해제한다.
- typecheck·test:game·test:practice-graph-baseline·build·test:practice-graph-browser 통과. Canvas 명령/좌표/픽셀·구포맷·3분 밀집 자료·0/1점·Sync 및 완료/폐기 회귀를 확인했다. 320/768/1280px의 모든 그래프/Easy 안내에서 결과창 높이 불변, DPR 2와 viewport 변경의 backing store 갱신, 작은 화면/밀집 스크린샷을 확인했다. 상세 구현값·DPR 검증 한계는 [3.17.5 12절](3.17.5-practice-graph-architecture-plan.md#12-단계-4-완료--2026-12-19)을 따른다.
- 다음 단계 5는 기존/새 수집·종료·렌더·전환·폐기 성능 비교와 확인된 병목 개선이다. 실제 마이크·heap/GC·프레임 및 종료 대기 성능 비교는 미수행이며 기존 측정 원자료는 보존했다. 단계 5~6 미착수, 커밋·배포 없음.

### 2026-12-19 Practice 그래프 단계 3 완료 — 다음은 공통 Canvas·산점도 UI

- 제품 세션을 연주 중 숫자 청크 기록 → 정상 완료 시 한 번 계산 → 원본 해제로 전환했다. 기존 평균·특이점 알고리즘을 재사용하고 산점도 실측 결과를 같은 순회에서 생성한다. Stop/reset은 계산 없이 폐기하며 이전 streaming 세션을 제품 분기로 유지하지 않는다.
- 포맷 4·독립 산점도 버퍼·시작 모드/표시 끝 시각·검증/bytes 계산을 추가했다. 구포맷 1~3 해독은 유지한다. Trend 대표점 선정은 calculate에서 결과당 한 번 수행하고 SVG가 인덱스를 재사용한다. 상세 파일·검증은 [3.17.5 11절](3.17.5-practice-graph-architecture-plan.md#11-단계-3-완료--2026-12-19)을 따른다.
- typecheck·test:game·test:practice-graph-baseline·build·test:practice-graph-browser 통과. 기존 8개 Trend/점수 전 필드 불변, 산점도 전 값·원본 해제 후 결과 유효·대표점 캐시·포맷 거부 검사를 확인했다. 브라우저에서 연주 중 계산 0회, 자연/구간 종료 각각 1회, 중복 종료/Stop 추가 계산 0회를 확인했다.
- 다음 단계 4는 공통 Canvas·드롭다운·경계선·고정 높이·Easy 안내다. 현재 화면은 기존 SVG이며 산점도 데이터만 준비된 상태다. 실제 마이크·heap/GC·프레임 및 종료 대기 성능 비교는 미수행이다. 단계 4~6 미착수, 커밋·배포 없음.

### 2026-12-19 Practice 그래프 단계 2 완료 — 다음은 종료 계산·포맷 4

- Sync 공통 허용 조건을 버튼·창 진입·Input/Display 저장·캡처 단계에 적용했다. off/ready 외 요청은 pause·카운트다운·보정값·저장에 부수 효과 없이 차단한다. 판정 결과에 `[-600,600)` 부호 오차를 추가하고 기존 절댓값 판정·대상 선택·점수를 보존했다.
- 37bytes/슬롯 청크 기록기와 봉인 읽기 뷰를 `graph/data/practice_graph_record.ts`, `graph/practice_graph_record_types.ts`에 추가했다. 8개 기존 입력 fixture와 부호·상태·중복 제거·경계·용량·seal/dispose 검사를 통과했다. 상세 파일/검증 기록은 [3.17.5 10절](3.17.5-practice-graph-architecture-plan.md#10-단계-2-완료--2026-12-19)을 따른다.
- Node 24.22.3에서 typecheck·test:game·test:practice-graph-baseline·build, Chrome에서 test:practice-graph-browser 통과. 기존 8개 Trend DTO/점수 기준선 불변. Sync 차단/허용·저장·Pause/Resume·Stop 후 재설정과 기존 그래프 검사를 확인했다. 실제 마이크·heap/GC·프레임 성능은 미검증이다.
- 새 기록기는 아직 dev 비교 검사에서만 사용하며 제품의 기존 streaming/포맷 3/SVG는 유지한다. 다음 단계 3에서 종료 계산·포맷 4를 구현하고 제품 수집을 전환한다. 정상 완료 계산 1회·Stop/reset 계산 0회·원본 해제 후 결과 독립성도 이때 검증한다. 단계 3~6 미착수, 커밋·배포 없음.

### 2026-12-19 Practice 그래프 단계 1 완료 — 다음은 Sync 잠금·공통 기록

- 그래프 15개 파일을 `game/graph/`의 공유 타입/세션, `data/` 3개, `calculate/` 7개, `render/` 1개로 이동했다. 기존 파일명과 함수 본문을 유지했다. 매핑·검증은 [3.17.5 9절](3.17.5-practice-graph-architecture-plan.md#9-단계-1-완료--2026-12-19)을 따른다.
- 제품·dev의 import 경로만 수정했다. AST 대조에서 26개 대상 파일의 import 이외 본문과 실제 참조 대상이 보존되었다. 이전 경로 잔존·순환 import·calculate UI 의존·judge→graph 역참조가 없다.
- Node 24.22.3 typecheck·test:game·test:practice-graph-baseline·build 및 Chrome test:practice-graph-browser 통과. 8개 전체 DTO/점수 golden은 불변이다. 현재 제품은 기존 streaming/포맷 3/SVG이며 성능 개선을 주장하지 않는다.
- 다음 단계 2는 Sync 허용 조건·캡처/저장 방어를 먼저 구현·검증하고 부호 전달·청크 기록을 연결한다. 단계 2~6 미착수. 기존 로컬 작업을 보존했고 커밋·배포는 하지 않았다.

### 2026-12-19 Practice 그래프 단계 0 완료 — 다음은 경로 정리

- [3.17.6](3.17.6-practice-graph-record-contract.md)에 공통 기록 37bytes/관측, 필드 소유권·봉인/폐기·Sync 허용 전이, 포맷 4·대표점 인덱스 계약을 정의했다. 최종 산점도는 Float64 시각/오차 16bytes/점으로 정해 ±600 경계 반올림 예외를 피한다. 이전 Float32/12bytes는 후보 이력이다.
- `regression-code/dev/practice-graph-baseline/`에 실제 판정기 기반 8개 fixture·전체 DTO/점수 golden·측정 도구·원자료를 추가했다. 제품 src는 `b371e2c` 기준과 동일하며 파일 이동·기능 변경은 없다. 사용자의 기존 staged 문서 변경을 보존했다.
- Node 24.22.3 typecheck·test:game·test:practice-graph-baseline·build, Chrome 159.0.8154.108 test:practice-graph-browser 통과. 3분/1시간/2시간 수집·완료·폐기와 SVG render/layout 기준선 확보. 실제 마이크·frame/heap/GC·저사양 실기기는 미측정이다.
- 예열 1회+5회 Node 측정에서 1시간 합성 입력 observe 누적 중앙값 41.638ms, finish 0.216ms, 결과 배열 32,378bytes. 이는 기존 streaming의 고속 반복 합성 측정이며 실시간 지연이나 새 구조 성능이 아니다.
- 다음은 3.17.5 단계 1: graph/data·calculate·render 이동과 import 정리만 수행하고 8개 결과 및 공식 검사 재대조. Sync 잠금/공통 기록은 단계 2다. 단계 1~6 미착수, 커밋·배포 없음.

### 2026-12-19 Practice 그래프 — 3.17.5.a 최신 제안 본 명세 반영

- 3.17.4/3.17.5에 기록 쓰기·읽기 소유권 분리, 계산 단계의 Trend 대표점 선정, 정상 완료/폐기 분리, 세션 중 Input/Display Sync 잠금을 반영했다. 제안서 원문은 변경하지 않았다.
- Sync는 off/ready에서만 허용한다. 버튼·창 진입·값 저장·캡처 단계가 공통 조건을 검사하고 차단 시 자동 pause·카운트다운 취소·저장 변경을 하지 않는다. paused도 잠근다. 이전 역행 구간 분리안은 미채택이며 기존 시간순 검증을 유지한다.
- 단계 0~6은 모두 미착수다. 단계 2에서 Sync 잠금을 먼저 구현·검증한 뒤 단계 3의 새 기록 경로를 연결하고 단계 4에서 브라우저 회귀를 재확인한다. Stop/reset은 집계 0회, 정상 완료는 최대 1회다.
- 다음은 3.17.5 단계 0의 기준선·소유권/완료 전이/Sync 허용 계약 작성이다. 판정 인덱싱은 후속 별도 범위다. 이번에는 문서만 변경했으며 제품 코드·런타임 테스트·커밋·배포는 수행하지 않았다.

### 2026-12-19 Practice 그래프 — 공통 아키텍처·단계별 계획 확정

- 다음 작업은 [3.17.5](3.17.5-practice-graph-architecture-plan.md) 단계 0이다. 기존 로컬 작업본의 결과/성능 기준선과 공통 기록 계약을 확보한 뒤 단계 1 경로 정리를 진행한다. 단계 0~6은 모두 미착수다.
- 사용자는 변경 범위보다 성능·단순화·재사용을 우선했다. 연주 중 공통 숫자·상태 기록 → 종료 후 Trend 평균/특이점·산점도 실측 선별 → 선택 결과의 공통 Canvas 표시를 채택했다. 이전 Trend 스트리밍/SVG 유지 + 산점도 별도 수집안은 대체한다.
- `game/graph/data`, `calculate`, `render`와 graph 최상위 세션/공유 타입으로 구분한다. 파일 이동과 알고리즘 변경을 분리하고 기존 판정·Trend 의미·조회·구포맷 해독은 보존한다. 산점도 점 조회는 없다.
- 3.17.4의 점당 12bytes 추산은 최종 산점도 배열 후보이며 새 공통 기록 전체 예산이 아니다. 원시 계산 정밀도와 무효/경계 상태 보관 비용을 별도 산정한다. 전체 보관 시험 후 지연·메모리·종료 대기를 비교하며 자료 손실 정책은 미확정이다.
- 3.17.4 및 3.17.2/3.17.3의 재개 안내를 갱신했다. 문서만 변경했고 제품 이동·구현·성능 측정·테스트 재실행·커밋·배포는 하지 않았다.

### 2026-12-19 Practice 산점도 — 개별 조회 제외·최적화 경계 검토

- 사용자 결정으로 산점도 점별 호버·터치 선택·키보드 조회를 제외한다. 기존 Trend 조회와 드롭다운 조작은 유지한다. 범위 초과 표식은 유지하되 개별 원값 조회는 제공하지 않는다.
- 이후 최적화를 국소화할 수 있으면 전체 표본 보관 시험을 진행하는 방향을 사용자가 허용했다. [3.17.4 7.4절](3.17.4-practice-deviation-scatter-spec.md)에 입력 정규화 후 별도 숫자 수집기, TypedArray 청크, 종료 DTO 변환, 정적 Canvas, 자원 수명·계측 경계를 정리했다.
- 장시간 상한·자료 손실 정책은 미확정이다. 제한 보관은 수집기에 격리하되 축소 의미·DTO·검증도 함께 바뀐다. 이미지 단독 저장이나 Worker 전환을 간단한 리팩토링으로 보장하지 않는다. 실제 메모리·판정 지연은 측정 전이다.
- 코드 읽기와 문서 갱신만 수행했다. 제품 구현·테스트 재실행·커밋·배포는 하지 않았다. 다음은 위 경계에 따른 시험 구현 계획 구체화다.

### 2026-12-19 Practice 산점도 — 표시 정책 확정·구현 계획 대기

- [3.17.4](3.17.4-practice-deviation-scatter-spec.md) 1·3·4·7절에 최신 사용자 결정을 반영했다. 기본 Trend, 음정 녹색/타이밍 보라색 점, 모드 공통 기준 범위 ±200cent/±250ms, 음정 `[-600, 600)`, Trem 합성 타이밍 제외를 확정했다. 기존 채점·Trend의 Trem 100 처리는 유지한다.
- Easy도 Timing Deviation을 선택할 수 있으며 기존 그래프 영역에 사유를 표시한다. X축은 연습 시작부터 세 그래프의 마지막 유효 관측까지 통일하고 Trend의 Trem 합성 시각도 포함한다.
- 판정 색상 가로선과 수치만의 축 라벨을 사용한다. 최외곽 경계와 테두리 사이 여백은 동일한 고정 그래프 높이 안에서 확보한다. 전환 시 결과창 높이를 유지하며 필요하면 세 그래프의 공통 높이를 함께 늘린다. 10%·±220cent/±275ms는 확정값이 아니다.
- 다음은 3.17.4 7.2절: 전체 표본 보관 여부·장시간 상한/초과 정책, Canvas/DTO 구현안, 빈 자료·조회 규칙을 구체화한다. 표본 상한과 reservoir sampling은 아직 채택하지 않았다. 아래 수집률·용량 추산은 계속 참고한다.
- 문서만 갱신했다. 산점도·부호 전달·Canvas·IndexedDB 구현, 테스트 재실행, 커밋·배포는 하지 않았다. 기존 미커밋 제품 작업을 보존한다.

### 2026-12-19 대화 종료 인계 — 산점도 용량·수집 주기 확인

- 다음 대화는 [3.17.4 9절](3.17.4-practice-deviation-scatter-spec.md#9-2026-12-19-후속-논의다음-대화-인계) → 같은 문서 7절 미결 사항 → [3.17.1](3.17.1-practice-record-storage-design.md) 순서로 재개한다. 현재 사용자의 마지막 요청은 작업 기록이며 산점도 구현 착수는 하지 않았다.
- `app_playback_binding.ts/updatePracticeScoring`에서 **곡 진행 시간 기준 최소 0.1초 간격**을 확인했다. 음정은 대략 최대 10점/초, 타이밍은 같은 수집 경로에서 새 대상 판정만 중복 제거 후 추가한다. 둘 다 매 0.1초마다 반드시 저장되는 것은 아니다. 이전 20Hz/60Hz 예시는 실제 수집률이 아니다.
- 시각 Float64+오차 Float32(점당 12bytes) 가정으로 5분 음정 최대 근사 3,000점/35.2KiB, 두 계열 최대 70.3KiB다. 1시간은 각각 421.9/843.8KiB다. 실제 타이밍·음정 유효 표본은 더 적으며 기존 Trend·메타데이터·DB 비용은 별도다.
- 현재 순환 버퍼는 사용이 끝난 원표본 참조를 이미 해제한다. 위험은 새 산점도용 배열을 제한 없이 별도 추가하는 경우다. 기존 코드가 전체 원표본을 누적한다고 해석하지 않는다.
- Canvas에 그리고 원표본을 버리는 이미지 저장안도 논의했지만 정확한 호버/원오차 복원 손실이 있다. PNG가 숫자 배열보다 항상 작지는 않다. 최신 권장 방향은 **Canvas 표시 + 숫자 저장**, 일반 곡 전체 보관 가능성부터 검토하고 긴 곡 상한·축소를 정하는 것이다. Canvas·PNG·표본 상한·reservoir sampling 모두 구현/최종 채택 전이다.
- 로컬 제품은 3.17.3 포맷 3 Trend다(Analysis, 두 실선, 사각형 틀, 계열당 화면 대표점 최대 100개). 새 산점도·부호 전달·IndexedDB·배포는 미수행. 기존 미커밋 작업을 보존한다. 이번 후속은 코드 읽기·문서 갱신만 했으며 런타임 성능/DB 용량 실측이나 테스트 재실행은 하지 않았다.

### 2026-12-19 Practice 산점도 — 결정 정리·병목 정적 검토

- [3.17.4](3.17.4-practice-deviation-scatter-spec.md)에 3종 드롭다운, 부호·고정 대칭 축·경계 초과 호버를 정리했다. 새 산점도는 미구현이며 기존 Trend 동작은 유지한다.
- 기존 일반 rows는 평활화된 Precision이라 부호 오차 복원이 불가능하다. 별도 원시 오차 수집·DTO·버전 검증이 필요하다. 주요 위험은 무제한 표본 보관, SVG 점 수, 포인터 전체 탐색, 종료 시 복사다.
- 권장 축은 공통 ±200cent/±250ms이나 아직 미확정이다. 표본 상한·초과 정책·±600 동률 등도 문서의 미결 항목이다. 이번에는 문서와 코드 정적 대조만 수행했으며 성능 측정·제품 변경·테스트·배포는 수행하지 않았다.

### 2026-12-18 Practice 포맷 3 — 실제 점 연결·선형 축

- 후속 사용자 결정으로 그래프의 쉼/누락·보간 승인·혼합 연결 차단과 자동 비선형 축을 제거했다. 실제 유효 표시점은 모두 연결하며, 평균의 시간 범위와 기존 채점/특이점 검출 정책은 유지한다.
- 호버는 실제 관측점의 값·시각이다. 포맷 3은 실제 점만 저장하며 axisKind가 없다. 구포맷 값 해독은 유지하고 현재 화면은 실제 점만 선형 축으로 표시한다.
- 타입·게임·빌드·브라우저 검사 통과. 실제 마이크 실연·IndexedDB·배포는 미수행. 현행 명세는 3.17.3, 구현 이력은 3.17.2 6.6절이다. 아래 포맷 2 검토·압축 보완은 이전 이력이다.

### 2026-12-18 Practice 압축 후 곡선 단절 수정

- 반복된 승인 보간이 압축 후 넓은 혼합 범위·단절로 변해 정상 선을 차단하던 문제를 수정했다. 포맷 2의 실제 단절은 보존하며 같은 원래 연속 구간의 대표점 연결을 유지한다(3.17.3 7.1절).
- 3분 반복 누락 합성 입력의 음정 연결 56/264 → 263/264. 실제 쉼·혼합 내부 정상 부분·단절 보존과 브라우저 곡선 연결 회귀 검사를 추가했다. 공식 타입·게임·빌드·브라우저 검사 통과. 원연주 실측 재검증은 남아 있다. 자세한 이력은 3.17.2 6.5절.

### 2026-12-18 Practice 꺾은선 포맷 2 구현·자동 검사 완료

- 3.17.3의 50cent/100ms 연속 Precision·짧은 누락 평활화·공통 자동 축을 제품에 적용했다. 판정 관측 시각 통일로 긴 노트 정렬 대기를 제거했다.
- 특이점의 대표 시점 오차만 저장·조회한다. 음정은 절대 cent, 타이밍은 부호 있는 ms이며 대표 시각과 함께 병합·압축한다. 일반 곡선은 평활화한 Precision을 표시한다. 하단 표식 통일 제안은 철회했다.
- `typecheck`, `test:game`, `build`, `test:practice-graph-browser` 통과. Chrome headless 합성 입력 검사이며 실제 마이크 실연·IndexedDB·배포는 미수행. 자세한 구현/검증은 3.17.2 6.4절을 따른다. 아래 문서 최종 검토 기록은 이전 이력이다.

### 2026-12-18 Practice 3.17.3.a 검토 반영 — 문서 최종 검토

- [3.17.3 통합 명세](3.17.3-practice-line-graph-revision-spec.md)와 [3.17.3.a 제안서](3.17.3.a-SPRED-Practice-Graph-Revision-3.17.3.md)에 검토 결론을 반영했다. 실제 정시 오차 보존·연속 Precision·표시 평균 경계 분리·공통 자동 3종 축·포맷 2의 차기 계약이다.
- 단순화: 포맷 버전+axisKind만 저장, 마커는 최종 동일 시각 점 조회/없으면 하단 표식, 상반된 두 선은 합성 P90−P10 조건으로 처리해 중복 분기 제거. 기존 등급 집계기는 유지하고 표시 경로에 단기 평균만 추가하는 방향이다.
- 후속 사용자 결정: 반감 기준 50cent/100ms, 그래프 x좌표는 Input Sync 적용 후 판정 관측 시각으로 통일한다. 시작점 귀속·노트 길이 기반 정렬 대기는 차기 구현에서 제거한다. 쉼의 인정 타이밍은 독립점으로 표시한다. 추가 간소화 후보는 3.17.3 11절에 미채택 상태로 정리했다.
- 이번 변경은 문서에 한정했다. 포맷 2 구현·테스트·배포는 수행하지 않았다. 아래 미결 논의·포맷 1 완료 기록은 이전 이력이며 현재 차기 계약은 3.17.3을 따른다.

### 2026-12-18 Practice 그래프 수정 명세 추가 — 연속 오차·자동 축 협의

- 사용자 실연 스크린샷과 후속 대화를 [3.17.3 수정안](3.17.3-practice-line-graph-revision-spec.md)에 별도로 정리했다. 하위 등급의 평탄부를 줄이기 위한 연속 오차 지표와 상위/하위 밀집에 대응하는 자동 비선형 축이 방향이다.
- 최소·중앙값 등의 단순 분포 요약을 사용한다. 환산식·명칭, 평활화 경계, 통계 표본, 축 함수·강도, 특이점 대응, 저장 버전은 미결/권장안으로 구분했다. 고정 상위 확대나 누적 평균으로 확정하지 않았다.
- 이번에는 문서만 추가·연결했다. 제품은 기존 등급 기반 그래프이며 새 연속값·자동 축은 구현하지 않았다. 다음 계산 변경은 3.17.3 9절의 미결 사항부터 확정한다. 아래 3단계·실연 대기 기록은 당시 구현 이력이다.

### 2026-12-18 Practice 3단계 연결 완료 — 실제 마이크 확인 대기

- 실연 스크린샷 후속: 짧고 가파른 보간선·조회 세로선 숨김, 하단 안내 제거, 조회를 시각/음정/타이밍으로 축약하고 높이 고정. 시안의 합성 곡선과 등급 기반 실제 평균의 차이를 확인했다. 짧은 누락을 넘는 표시용 평균은 제안일 뿐 미적용이며 3.17.2 6.2절을 따른다.

- 후속 사용자 피드백: 하단 슬라이더 제거, 그래프 직접 호버/터치·키보드 조회, 타이밍 꺾은선만 보라색으로 변경(문구 색상 유지), 마지막 실제 판정점을 표시축 우측 끝에 배치. 저장 범위·집계는 유지하며 3.17.2 6.1절에 기록했다.

- [3.17.2](3.17.2-practice-implementation-plan.md) 6절에 재생 수집·결과창 그래프 연결과 검증을 기록했다. 현재 `regression-code/` 로컬 작업본에서 연주 후 결과창 하단 그래프를 확인할 수 있다.
- 입력 무효/득점 제외 반환 전 관측, 타이밍 귀속 시각 정렬, pause 유지·새 연습/리셋 폐기·종료 확정·결과창 close 해제를 구현했다. 그래프 오류는 점수 처리와 분리했다.
- SVG 단기 선·보간·쉼/미측정/혼합·특이점 요약, 원곡 시각·진행률·값 조회, 포인터/터치/키보드, Easy 타이밍 숨김을 연결했다.
- `test:game`, `test:practice-graph-browser`, 타입 검사 포함 `build` 통과. Chromium 합성 입력의 실제 binding 경로와 320/768/1280px를 검사했다. 실제 마이크 연주·오디오 실연은 사용자가 확인할 예정이며 자동 검사와 구별한다.
- 타이밍 정렬 대기는 최대 원래 노트 길이에 의존한다. 아주 긴 롱노트/동시 판정의 런타임 메모리까지 1,000개로 고정된 것은 아니다. 최대 노트 1초인 1시간 fixture의 대기 최대는 13개였다.
- 로컬 확인 주소는 `http://127.0.0.1:5199/`(Vite 실행 중일 때)다. 배포·커밋하지 않았다. 그래프는 아직 저장하지 않으며 다음은 실제 연주 피드백 후 4단계 배율·곡 식별, 5단계 IndexedDB다.

### 2026-12-18 Practice 구현 2단계 완료 — 다음은 재생·결과창 연결

- [3.17.2](3.17.2-practice-implementation-plan.md) 5절에 표시 보간·압축·최종 DTO 구현과 검증을 기록했다.
- 사용자 확정: 공백·보간 포함 전체 1,000개 안에서 요약하며 짧은 공백의 정확한 위치 손실을 허용한다. 별도 공백 목록은 두지 않는다. 특이점 256개 초과는 시간대·선·유형별 요약이며 범위 전체를 연속 실패로 표시하지 않는다.
- 1시간 합성 입력(두 선 총 72,000점, 각 선 2초마다 50ms 쉼): 표시 942개·특이점 27개, 배열 33,834 bytes. 저점 시각·실패 합계·연결 금지·복제 동등성과 참조 해제를 검증했다.
- Node 24.22.3 `test:game`, 타입 검사 포함 `build` 통과. 그래프 DTO 산식은 35N+32M으로 갱신했다. 실제 IndexedDB 용량·전체 상한은 5단계에서 측정한다.
- 다음은 3단계 재생 관측 연결·결과창 그래프다. 아직 제품 화면에 그래프가 표시되지 않으며 실제 마이크·브라우저 UI·기록 저장·배포 검증은 미수행이다.

### 2026-12-18 Practice 구현 1단계 완료 — 다음은 보간·압축 DTO

- [3.17.2](3.17.2-practice-implementation-plan.md) 4절에 집계 엔진 구현·검증을 기록했다. 음정/타이밍 중심 평균, 최소 표본, 순간·급락·지속·반복 실패, 구간 경계·병합을 구현했다. 원표본은 유한 시간 창과 후보 요약만 유지한다.
- 사용자 확인으로 음정 지속 실패는 연속 유효 관측 1초 이후 **최근 1초**의 Bad/Miss 비율(50% 이상, 5표본 이상)로 확정했다. 3.17 6.1절에 반영했다.
- `test_practice_graph_aggregate.ts`를 test:game에 연결했다. 단일 Miss 중복 급락 방지, 불규칙 간격 참조 평균 대조, 실제 실패 수, 300ms 병합·2초 연결 경계가 통과했다. 1시간 합성 입력의 집계 버퍼 참조는 음정 최대 92개/타이밍 142개이며 종료 후 0개다. 전체 앱 메모리 측정은 아니다.
- Node 24.22.3 test:game·typecheck·build 통과. 재생 입력의 귀속 시각 정렬·수명 연결은 3단계이며 이번에는 집계 API를 합성 입력으로 검사했다. 실제 화면·보간·압축·IndexedDB·실연·배포는 미진행이다.

### 2026-12-18 Practice 구현 0단계 완료 — 다음은 그래프 집계

- 단계별 기준을 [3.17.2](3.17.2-practice-implementation-plan.md)에 기록했다. 다음은 1단계 중심 이동평균·급락·지속/반복 실패 집계다. 저장 한도·그래프 초과 정책은 예정된 검증 단계에서 확정한다. `chartHashVersion`은 추가하지 않는다.
- `game_judge.ts`/`game_types.ts`에 최초 음정 `rawPitchLabel`과 대상 시작 `targetStartSeconds`를 추가했다. 기존 판정·점수·콤보·효과 보너스 동작은 유지한다.
- `practice_graph_types.ts`, `practice_graph_timeline.ts`, `practice_graph_input.ts`에 실제 NoteEvent 쉼과 세션별 입력 계약을 구현했다. 입력 무효·attack 제외·noOnset·Easy·유효 0%를 분리하고 Trem은 내부 hit별 타이밍을 한 번만 전달한다. 재생 binding 연결은 3단계다.
- 기존 판정기를 거치는 `test_practice_graph_input.ts`를 공식 `test:game`에 연결했다. Node 24.22.3에서 test:game·typecheck·build 통과. 현재는 입력 모듈과 회귀 검사 완료이며 평균·보간·그래프 화면·IndexedDB·실연·배포는 미진행이다.

### 2026-12-18 개인 연습용 기록 범위·트랙 난이도 표시 확정

- 현재는 개인 연습용 로컬 기록으로 한정한다. 트랙 난이도 표시와 해시는 조건 설명·분리 용도이며 조작 방지 기능을 구현하지 않는다. 향후 경쟁은 별도 검증 체계로 확장하고 로컬 기록을 검증된 경쟁 점수로 간주하지 않는다.
- 전 트랙의 실제 적용 난이도를 해시에 포함한다. 요약에 `effectiveTrackDifficulty`를 보존하여 활성 트랙을 `Basic (×1) + Optional (×2)`로 표시한다. 앞선 필드 제외 결정의 후속 변경이며 `baseScore`·`modeMultiplier`는 계속 제외한다. 상세에 배율을 중복 저장하지 않는다.
- 나머지는 사용자 요청에 따라 권장 방향을 채택한다. 이번 구현은 현행 타이밍 채점 경계를 유지한다. 저장 제목·아티스트는 각각 UTF-8 1,024 bytes 초과 시 축약 표시한다. 그래프 초과 처리와 기록 상한은 합성 검증·용량 실측 단계에서 확정하며 수치를 임의로 고정하지 않는다. 전체 상한에서는 건수 증가 없는 순위 교체를 허용하는 방향이다.
- 구현 순서는 계약·경계 사례 → 그래프 집계 → 보간·압축 DTO → 결과창 → 배율·해시 → 저장·용량 실측 → 기록 UI → 통합·실연·매뉴얼이다. 문서 정리만 진행했으며 구현은 아직 착수하지 않았다.

### 2026-12-18 Practice 짧은 입력 누락 표시용 보간 채택

- [3.17](3.17-practice-accuracy-graph-spec.md) 6.2절에 연속 입력 무효 1~3회이면서 양 끝 유효점 간격 500ms 이하인 경우 직선 보간을 채택했다. 실제 쉼·득점 제외·300ms 초과 수집 지연은 보간하지 않으며 시작·끝 외삽도 하지 않는다.
- 표시만 연결하고 평균·점수·콤보·특이점 계산 및 실제 미측정의 집계 단절은 유지한다. 정상 타이밍 판정 부재의 2초 연결 규칙과 구별한다. 조회에서는 보간 구간임을 알린다.
- 충돌 출처는 3.17.a와 기존 3.17의 입력 무효 일괄 단절 규칙이다. 최신 사용자 결정을 표시 예외로 채택하고 3.17.1의 저장 상태(bit 4 후보)·재열람·검증 항목까지 갱신했다. 원문 요청서는 이력으로 유지한다.
- 문서 적용만 완료했다. 제품 그래프 구현·테스트 실행·실연·배포는 아직 하지 않았다.

### 2026-12-18 Practice 그래프 변경 요청 반영 — 기본값 채택

- [3.17.a 변경 요청서](3.17.a-SPRED-Practice-Graph-Spec-Changes.md)에 따라 [3.17](3.17-practice-accuracy-graph-spec.md) 6.1절을 1차 구현 기본값으로 채택했다. 아래 권장안·미확정 기록은 이전 협의 상태다.
- 급락에 실제 실패 수 조건(음정 원표본 3개, 서로 다른 타이밍 판정 2개)을 추가했다. 정상적인 타이밍 판정 부재는 미측정·단절과 구분한다. 실제 쉼은 활성 NoteEvent 원래 구간의 합집합으로 구하며 ±120ms 채점 보정을 그대로 유지한다.
- [3.17.1](3.17.1-practice-record-storage-design.md)에 timingState bit 3 인코딩 후보와 정상 부재의 연결 예외·저장 전후 복원 검증을 반영했다. 쉼 내부 타이밍의 대상 시작 귀속과 단기 창 실패 집계는 요청서의 구현 제안으로 명시했다.
- 기존 판정·Attack·Trem 완화·총점·결과 요약·콤보·보너스는 변경하지 않는다. 7.8절 채점 경계 시험안, 기록 건수 상한, 저장 용량 예산은 이번 채택 범위 밖이다. 표시 위치 1,000개 목표와 특이점 256개 저장 후보도 구분한다.
- 이번 작업은 문서 반영과 현행 코드 연결점 대조다. 제품 구현·회귀 테스트 실행·실연·IndexedDB 실측·배포는 아직 하지 않았다. 구현 후 3.17.a 4절의 회귀 사례와 실연 검증을 진행한다.

### 2026-12-18 Practice 그래프 집계 대상 확정·계산 기준 권장안

- 사용자 결정: `scoreEligible === false`인 표본은 그래프에서 제외한다. 유효 Miss의 0점은 제외하지 않는다. Trem은 기존 타이밍 완화를 그래프에도 반영하며 실제 재발음을 추가 요구하지 않는다.
- [3.17](3.17-practice-accuracy-graph-spec.md) 3절에 반영했다. 기존 음 시작당 1회 집계 원칙을 유지하여 Trem 반복 합성 표본은 대상 음별로 중복 제거한다. 현행 결과 요약의 반복 집계와 그래프의 차이는 구분하며 기존 점수는 변경하지 않는다.
- 6.1절에 평균·최소 표본·공백·특이점·압축 권장안을 추가했다. 수치는 모두 미확정이며 사용자의 검토 후 채택한다. 현재 약 100ms 판정 경로를 확인했으며 제품 코드·배포 변경은 없다.

### 2026-12-18 Practice 기록 필드 정리

- 사용자 결정으로 `sequence`를 유지한다. 기록 연결 키와 점수·완료 시각까지 같을 때의 최종 정렬 기준이며 화면 순위 자체가 아니다.
- [3.17.1](3.17.1-practice-record-storage-design.md)의 상세 기록에서 `baseScore`, `modeMultiplier`, `effectiveTrackDifficulty`를 제외했다. 확정 결과를 저장하고 과거 산식을 재계산하지 않는다. 결과창에 표시하는 `effectBonusScore`는 유지한다. Trill 필드는 실제 도입 시 저장 형식과 과거 기록 해독 규칙을 확장한다.
- 그래프 계산 기준은 아직 미정이다. 다음 검토는 집계 대상·미측정 처리부터 평균·특이점·압축 기준으로 진행할 수 있다. 문자열 제한, 그래프 저장 개수·정밀도, 전체 기록 상한·경고 수치, 트랙 난이도의 해시 포함 여부도 미결로 남아 있다. 계산·저장 형식 검토 후 용량 예산과 건수를 재확인한다.
- 문서만 갱신했으며 제품 구현·배포·IndexedDB 실측은 하지 않았다.

### 2026-12-17 Practice 모드 배율 확정·저장 스키마와 용량 검토

- 모드 배율은 **Easy 0.8 / Standard 1 / Pro 1.5**로 확정했다. 고정 채점 규칙이므로 `chartHash`에 넣지 않고 로직 변경 시 `judgeVersion`을 올린다. 제품 코드는 아직 변경하지 않았다. 편집 가능한 트랙 난이도의 해시 포함 여부는 이 결정과 별개로 미정이다.
- 다음 협의는 **저장 스키마·자료형·제약 → 예상 용량·보관 건수 → 그래프 계산 기준** 순서다. 아래 이전 재개점의 타이밍 강화안은 미확정이며 이번 작업에서 수치를 채택하지 않았다.
- [3.17.1 저장 스키마·용량 검토안](3.17.1-practice-record-storage-design.md)을 추가했다. IndexedDB 요약/상세 2개 저장소, 원자적 교체·삭제, 당시 결과 보존, TypedArray 그래프 후보를 정리했다. 표시 지점·특이점·문자열 상한은 확정 정책이 아닌 용량 산정용 제안이다.
- 후보 형식은 논리 데이터 약 20~40 KiB/건, 비교 예산은 64/128 KiB/건이다. 1,000건이면 각각 62.5/125 MiB 예산이며 실제 IndexedDB 디스크 사용량 실측은 아직 하지 않았다. 총건수·경고 수치·제품 용량 예산은 미정이다.
- `테스터 확장본/점수 확장 UI 시안/`의 HTML과 변경 요청을 대조했다. 시안의 UTC 표시는 최신 결정인 현지 시각 표시로 해석한다. 1,000건·900건 경고는 예시다. 이번 변경은 문서에 한정하며 구현·배포는 하지 않았다.

### 2026-12-17 Practice 재개점 — 글리산도 수정 배포 완료, 채점 개편 논의 중

**다음 대화에서 확인할 순서**

1. 실연 피드백이 있으면 아래 재현 구간부터 확인한다. 문제가 재발하면 `game_judge.ts`의 `isAttackRequiredNoteEvent`와 `app_playback_binding.ts`의 `scoreEligible`에 따른 표시 생략을 함께 본다. 50ms 도달 판정은 사용자 요청으로 철회했다.
2. 리더보드 구현에 앞서 [3.17](3.17-practice-accuracy-graph-spec.md) 7.8절의 모드별 배율과 타이밍 강화안을 검토한다. 수치는 미확정이다. 트랙별 난이도 배율을 해시에 포함할지도 결정한다.
3. 이후 6절 그래프 수치와 7절 기록 상한·경고·상세 저장 형식을 정한다. 로컬 UI 참고 자료는 `테스터 확장본/점수 확장 UI 시안/`의 `SPRED-Practice-Details.html`과 `SPRED-Practice-UI-Spec-Changes.md`다. 시안과 이후 결정이 다르면 3.17의 통합 순위와 현지 시각 표시를 따른다.

**수정 및 배포 완료**

- 사용자 영상 `2026-12-17 10-23-30.mp4` 약 10~12초의 긴 G4는 `All_I_Want_for_Christmas_Is_You.json`의 악보 시각 약 54.09~56.94초, basic 트랙의 347~387열(내부 col)이다. 마지막 셀의 `start`가 첫 셀의 `end`를 가려 판정 표시와 득점이 차단됐다. [회귀 테스트](../regression-code/dev/test_game.ts)의 `chained-hold`가 이 구조를 재현한다.
- 개발판에서 사용자 악보의 같은 구조 63개를 Standard·Pro로 모의 입력해 모두 재발음 없이 득점하고 추가 타이밍 판정이 없음을 확인했다. 원본의 판정 코드·테스트·명세·하네스 변경은 미커밋 상태다. 공개 배포는 별도 저장소 `B935342LYS/spredtest`의 main에서 완료했다.
- 배포 사본 `3a03c8d`의 [Pages 배포](https://github.com/B935342LYS/spredtest/actions/runs/49951577791)가 성공했다. 개발판과 배포 사본의 test:game·build 통과, 공개 앱과 로컬 배포 빌드의 내장 악보 줄바꿈 정규화 후 JS 일치 확인. 실제 마이크 연주 검증은 남아 있다.

**설계 완료 범위와 미구현 기능**

- [3.17 Practice 결과 그래프와 점수 기록](3.17-practice-accuracy-graph-spec.md) 1~5절에 강등 전 음정과 타이밍 분리, 중심 이동평균, 특이점을 정리했다. 결과창 종료 시 임시 데이터는 해제하고 순위권 기록의 세부 판정 집계와 최종 그래프는 함께 재열람한다.
- 7절은 전 트랙 판정 이벤트의 단일 SHA-256 해시와 `judgeVersion`으로 조회한다. 모드·활성 트랙을 통합해 유효 판정이 있는 완주 기록을 표시 정수 총점순으로 10개까지 IndexedDB에 보관한다. 동점은 최신순이며 현지 시각으로 표시한다. 순위 교체 외 수동 삭제, 저장 실패 시 기존 기록 유지와 재시도를 적용한다. 전체 건수 상한과 6절 그래프 수치는 미정이다.

### 2026-12-15 YouTube 볼륨·상단 UI 개선 — 1.0.0-beta.1

- 원본 개발판의 Undo/Redo 표시는 `↶`/`↷`로 변경했다. YouTube 공식 API에 연결한 소리 버튼·호버/포커스 슬라이더, 세션 음량 유지, 균등 폭·외부 우측/내부 좌측 정렬, 오류 캡슐과 버튼 중앙 정렬, 한 줄 캡션을 적용했다. 악보 저장 형식과 Practice 판정은 변경하지 않았다.
- 한·영 Manual의 기준을 `1.0.0-beta.1` 및 2026-12-15로 갱신하고 볼륨 설명·Undo/Redo 표기·YouTube/편집 화면 캡처를 반영했다. 1.0.0 준비 중 후속 베타 배포는 `beta.1`, `beta.2`처럼 구분한다. 정식 이후 UI 수정은 보통 patch, 호환되는 기능 추가는 minor, 비호환 계약 변경은 major로 분류한다. [SemVer](https://semver.org/)의 API 호환성 원칙을 제품 배포 기준에 적용하며, 문서 갱신일과 제품 버전은 구분한다.
- 배포 사본 build·YouTube lifecycle 검사, 개발판 320–1920px의 9가지 화면에서 폭·행 정렬·긴 오류 중앙 정렬·팝업 검사, 한·영 Manual의 각 51개 앵커 검사를 통과했다. 실제 YouTube 청감 검증은 별도다.
- 사용자 배포 요청으로 `B935342LYS/spredtest` main에 `2590123`을 커밋·푸시했다. [Pages 작업 49425353529](https://github.com/B935342LYS/spredtest/actions/runs/49425353529) 성공, 공개 앱의 볼륨 버튼·Undo 문자, 한·영 Manual 버전·각 51개 앵커·이미지·1440/768/390px 검사를 확인했다. 원본 저장소 커밋·푸시나 Git 태그/Release 생성은 하지 않았다.

### 2026-12-14 MANUAL 검수 반영·배포 완료

- 후속 검수: 소개·상위 카드 설명을 기본 본문색으로 통일하고 MIDI 접이식 카드 사이에 기존과 같은 10px 간격을 추가했다(`278a872`). 목차 2.1·2.2 하위 11개 항목에는 14px 들여쓰기와 `-`를 추가했다(`d0e2c3d`). 한·영 모두 반영했으며 [Pages 작업 49149490700](https://github.com/B935342LYS/spredtest/actions/runs/49149490700) 성공과 공개 페이지의 실제 글자색·카드 간격·목차 표시를 확인했다. 배포 사본 build 및 한·영 51개 앵커·반응형 검사 통과.
- 사용자 검수에 따라 새 하위 카드에도 기존 깊이별 푸른 배경을 적용했다. Effect Setting은 다른 옵션과 같은 글머리표로 옮기고 일반 사용자용 한 문장으로 줄였다.
- 한·영 문서와 목차를 8장 MIDI Import → 9장 용어 정리 → 10장 보안과 개인정보 순서로 맞췄다. 기존 항목 ID는 유지하여 직접 링크가 끊기지 않게 했다. 내용의 추가 검수는 사용자가 이어간다.
- 사용자 배포 승인으로 Manual 파일과 안내 이미지 변경만 배포 사본에 동기화했다. `B935342LYS/spredtest` main의 `052daa3` (`매뉴얼 목차 및 최신 기능 안내 정비`) 커밋·푸시 및 [Pages 작업 49148909445](https://github.com/B935342LYS/spredtest/actions/runs/49148909445) 성공을 확인했다.
- 배포 사본의 Node 24.22.3 `npm run build` 통과. 공개 [한국어 Manual](https://b935342lys.github.io/spredtest/manual/index.html)과 영어판에서 각 51개 앵커, 최종 장 순서·번호, 이미지 로드, 직접 링크·뒤로 가기·재선택·키보드 포커스 및 1440/768/390px 가로 넘침 검사를 통과했다. 제품 버전 필드 변경이나 Git 태그/Release 생성은 하지 않았다.

### 2026-12-14 MANUAL 목차·현행 설명·화면 캡처 정비

- 사용자 결정: 사용 순서를 전면에 두지 않고, 위키처럼 필요한 항목 위치로 바로 이동하는 목차를 제공한다. 오래된 설명과 UI가 달라진 화면 캡처를 함께 교체한다.
- 한·영 Manual에 공통 ID의 51개 항목 목차, 넓은 화면의 고정 목차, 좁은 화면의 상단 목차, 목차 복귀 링크를 추가했다. `manual.js`는 fragment 이동 시 접힌 상위 항목을 펼치고 제목에 포커스를 둔다. 직접 주소 진입·뒤로 가기·같은 항목 재선택도 지원한다.
- Examples 공개 목록/베타 목록 중단, Loop, Trim/Clear All, 터치 편집, 공용 Layout 슬롯, 저장 용량 안내를 현행화했다. MIDI Import Beta의 배정·변환·옵션·취소/출력 복구를 9장으로 추가했으며 잇단음 팝업·트랙 확장은 포함하지 않았다.
- 현재 로컬 제품에서 메뉴·플레이어·Details·YouTube·편집 도구·Layout·Practice/Settings를 다시 캡처하고 MIDI 화면을 추가했다. 한·영 문서는 같은 이미지 자산을 참조한다.
- Chrome에서 한·영 51개 앵커/자동 펼침/키보드 포커스/직접 진입/뒤로 가기/재선택, 이미지 로드, 1440·768·390px 가로 넘침을 검사했다. Node 24.22.3 `npm run build`(타입·라이선스·피아노 자산 검사 포함) 통과. 변경은 로컬이며 커밋·배포·Release 생성은 하지 않았다.

### 2026-12-14 1차 기능 구현 마무리 — 1.0.0-beta 기준 및 MANUAL 정비

- 사용자 확인으로 1차 구현 목표 기능을 마무리하고 현재 제품을 **`1.0.0-beta` 기준 버전**으로 삼는다. MIDI Import Beta 공개를 포함한 현재 동작이 기준이며, 모든 입력·환경의 검증 완료나 정식 안정판 선언을 뜻하지 않는다.
- 셋잇단/잇단음 UI 개선과 잇단음 팝업 확장(`3.14`), 트랙 확장(`3.16.2`)은 이후 추가 확장 과제로 보류한다. 이번 마무리를 위해 해당 기능을 추가 구현하지 않는다.
- 다음 우선 작업은 **MANUAL을 현재 버전에 맞게 정비하여 첫 접속자가 기능을 쉽게 파악하도록 하는 것**이다. 실제 대상은 `regression-code/public/manual/index.html`, `en/index.html`, 공통 `manual.css` 및 필요한 안내 자산이다.
- 재개 순서: 현재 메뉴·버튼·기능과 기존 설명의 차이 확인 → 첫 사용 흐름(예제 열기·재생·기본 편집·저장) 정리 → MIDI Import 등 현재 기능의 설명 보완 → 한국어/영어 안내와 링크·화면 표시 대조. 기능별 상세 설명보다 처음 무엇을 해보면 되는지 먼저 알 수 있게 한다. `2.11`/`2.12`의 진입점·작성 원칙을 따르고, 과거 목차·경로 제안은 현재 실제 파일과 구분한다.
- 이번 작업은 진행 상태와 후속 순서 기록이다. MANUAL 본문 개편, 제품 버전 필드 변경, Git 태그/Release 생성 및 재배포는 아직 수행하지 않았다.
- 기존 검증 한계와 알려진 테스트 기대값 유지보수는 후속 항목으로 유지한다. 특히 MIDI의 전문 DAW/사람 연주 표본·대형 메모리 검증과 UI 검사 간헐 실패는 `3.11` 14.15를 따른다. 아래 날짜별 기록의 ‘다음 작업’은 당시 이력이며 현재 우선순위를 대체하지 않는다.

### 2026-12-11 MIDI Import Beta 공개 전환

- 사용자가 다양한 MuseScore 내보내기 파일의 수동 시험에서 문제가 없음을 확인했다. 전문 DAW의 다양한 출력은 미검증으로 남기고 Beta 공개 후 사용자 피드백으로 호환성 검증을 이어가기로 했다.
- 팝업 제목은 `MIDI Import (Beta)`다. File 메뉴 이름과 변환 정책은 유지한다. 세부 검증 범위는 `3.11` 14.15를 따른다.
- 배포 저장소 `B935342LYS/spredtest`에 `026211f`를 반영했다. 사용자 MIDI와 로컬 표본 파일은 배포에 포함하지 않았다.
- GitHub Pages 배포 성공 후 공개 주소에서 Beta 제목·실제 MIDI 두 그룹 배정/변환/Import·Worker HTTP 200·페이지 예외 없음을 확인했다.


### 2026-12-11 ScoreFile 공용 정의 통합

- 사용자 제안에 따라 `core/score/track_definition.ts`와 `default_music_data.ts`를 `score_definition.ts`로 통합하고 제품/개발 검사 import를 갱신했다. 이전 기록의 두 파일은 현재 이 모듈에 해당한다.
- 트랙 ID/타입/개수/허용값 검사와 새 musicData 생성 함수를 함께 관리한다. 향후 ScoreFile 자체의 공용 정의·생성 기본값을 추가하는 위치이며 UI/재생 정책·용량 제한·앱 상태 저장소로 확장하지 않는다. 기본값 함수는 호출마다 독립된 객체를 만든다.
- 저장 계약과 동작 변경 없음. Node 24.22.3에서 test:track, test:score, test:midi, build 통과.

### 2026-12-11 MuseScore MIDI 이름 복원·원본 트랙 모드

- 사용자 로컬 표본의 한글 이름은 UTF-8이었다. midi-file 바이트 문자열을 strict UTF-8로 복원하고 유효하지 않은 인코딩은 기존 문자열을 보존한다.
- 같은 파일의 피아노 채널에 콘트라베이스 트랙의 Program 44가 기록된 충돌을 확인했다. 기본 공유 채널 해석은 유지하고 사용자 승인한 `Group by → Original track / 원본 트랙별` 옵션을 추가했다. 트랙별 상태/종료 격리와 선율 그룹 통합, 드럼 별도 비활성 처리를 적용한다. 원본 트랙 모드에서 피아노는 991/906음으로 가져온다.
- 모드 변경은 배정/후보/승인/Worker 캐시를 초기화하고 파일을 다시 해석한다. 상세 계약/충돌 기록은 `3.11` 14.14. Node 24.22.3에서 test:midi-compat, test:midi, 실제 사용자 파일을 포함한 test:midi-ui, build 통과. 원본 파일 수정·배포 없음.

### 2026-12-11 MIDI Import 가독성 정리

- 사용자 요청으로 MIDI Import를 File 메뉴 마지막으로 옮겼다. 출력 복구 버튼이 표시될 때도 MIDI Import 앞에 둔다.
- 파일 선택/설정/파트 배정/요약 영역을 구분하고, 그룹명·악기/음 수·MIDI 식별값의 글자 위계를 나눴다. 배정 배지·선택 카드 강조·항목별 변환 요약·준비 완료 Import 강조와 기존 테마 변수 기반 스타일을 적용했다. 취소 버튼은 작업 중에 표시한다.
- 기존 전환/승인/가져오기 정책은 유지했다. Node 24.22.3 build와 실제 Chrome test:midi-ui 통과, 데스크톱 캡처·390px 가로 넘침 검사를 확인했다. 첫 브라우저 실행의 대상 버튼 클릭 timeout은 재실행에서 재현되지 않았다. 단계 7의 남은 실사용 검증은 아래 기록 그대로다.

### 2026-12-11 MIDI 단계 7 진행 — 공개 표본 4개·production 통합 검사

- Mutopia의 개별 페이지에서 Public Domain 표기를 확인한 원본 MIDI 4개를 `regression-code/dev/midi-samples/`에 준비했다. 인벤션 10·평균율 전주곡 1·Entertainer·월광 1악장 기타 2중주이며 README에 수동 시험 순서, manifest에 출처/취득일/담당자/hash를 기록했다. LilyPond 악보 출력으로, DAW/사람 연주 표본을 대신하지 않는다.
- Node 24.22.3에서 test:midi-samples 및 build, Chrome 159.0.8154.58에서 test:midi-samples-browser 통과. production 번들을 `/spred-midi-test/` 하위 경로에서 실행해 실제 Worker·Import·오디오 예약·중간 seek/재개/정지·JSON 왕복을 확인했다. 4곡 모두 normal/음 경계 오차 0ms, 월광의 잇단음 셀 1,061개.
- 상세는 `3.11` 14.13, `dev/midi-samples/README.md`와 `results-stage7-samples.json`/`results-stage7-production.json`. 제품 구현 변경 없이 표본/시험/기록만 추가했다. 다음은 사용자 직접 청음/편집, 실제 DAW 내보내기·사람 연주 표본, 대형 앱 적용/peak/RSS·저메모리 검증이다. 단계 7은 진행 중이며 배포하지 않았다.

### 2026-12-11 MIDI 단계 6 완료 — 다음은 단계 7 통합 검증

- 현재 기준은 `3.11` 14.12. File → MIDI Import에 좌측 그룹/우측 세 대상·layout/SPB/string·명시적 Convert/후보별 확인/Import를 연결했다. 현재 layout 유지 기본, 미배정 시작, 음정 제외 상세, busy/Practice/Layout 잠금·Escape·작업 취소를 제공한다.
- Worker의 parsed/analysis를 재사용하는 createInitialState 입력과 JSON/MIDI 공통 최종 적용 경계를 추가했다. MIDI 결과 트랙만 활성화하고 저장 슬롯을 보존한다. 준비 실패는 기존 문서 유지, 교체 후 출력 실패는 새 문서 유지 + Retry MIDI output, Piano 실패는 기존 Retry piano 경로다.
- Node 24.22.3에서 test:midi, test:midi-ui, test:score, test:edit, test:layout, test:examples, build 통과. 실제 Chrome에서 다중 string·제외·활성 트랙·JSON 왕복·교체 전후 오류·피아노 실패/재시도·대용량 취소·잠금·390px/키보드를 확인했다. build에 별도 Worker chunk가 포함된다.
- 다음은 실제 DAW/실사용 재생·대형 앱 적용/메모리와 배포 경로의 단계 7 검증. 단계 5의 큰 후보 복제 지연 및 단계 4의 test:view Fit Height 실패는 미해결로 남는다. 커밋/배포 없음.

### 2026-12-11 MIDI 단계 5 완료 — 다음은 단계 6 UI 및 앱 적용

- 현재 기준은 `3.11` 14.11. Worker의 해독/정규화 캐시·준비/생성 요청과 메인 세션의 세대/후보 ID·확인·취소·한 번의 후보 인계를 구현했다. 실행 중 취소는 terminate하며, 재시도는 보관한 원본 Blob을 다시 읽는다. 유휴 설정 변경은 정규화를 재사용한다.
- Node 24.22.3에서 test:midi, test:midi-browser, build 통과. 실제 Chrome에서 Map/공유 참조·대형 후보 전달·변환 중 취소 후 재시도·production Worker 번들 생성 확인. 약 34만 셀 생성/전달 약 1.95초, 메인 타이머 최대 간격 약 0.84초로 큰 후보 복제 부담은 남는다. 관측 heap은 정확한 peak/RSS 보장이 아니다. 수치는 `3.11.3` 7절 참조.
- 다음은 단계 6의 File/UI/승인 팝업·현재 문서 변경 invalidate·준비 산출물 적용 경계다. 실제 앱 교체/renderer·피아노 실패/Practice 잠금 검증은 아직이다. 단계 4의 test:view Fit Height 실패는 미해결로 유지한다. 커밋/배포 없음.

### 2026-12-11 MIDI 단계 4 완료 — 다음은 단계 5 Worker와 세션

- 현재 기준은 `3.11` 14.10이다. 현재 layout snapshot/전 음역·string/음정 제외·셀 직렬화·기본 metadata·세 트랙 ScoreFile 후보 및 구조/parser/analyzer 검증을 구현했다. 기존 앱 문서는 아직 교체하지 않는다.
- 긴 hold 구간을 펼치기 전에 정확한 셀 수/compact JSON UTF-8 byte 수와 확인 필요 플래그를 계산한다. 20분/10,000열/8MiB 초과는 계산 실패로 만들지 않으며 실제 사용자 승인 처리는 후속이다.
- Q/E 28개 실제 문자열·JSON 왕복, 896발음/87자, 다중 string/음정 제외·실패 보존, 20,000열 생성·200,000열 희소 사전 계산 통과. Node 24.22.3에서 test:midi, test:score, test:edit, build 통과. 추가 test:view는 Clear All 검사를 통과한 뒤 기존 Fit Height 기대값(test_view.ts:227)에서 실패했고 미해결이다.
- 다음은 14.4 **단계 5 Worker와 세션**: 작업 수명·세대 토큰·취소·캐시/후보 소유권과 대형 전달/메모리 측정. UI/앱 적용은 단계 6이다. 커밋/배포는 수행하지 않았다.

### 2026-12-11 MIDI 단계 3 완료 — 다음은 단계 4 ScoreFile 후보 생성

- 사용자 답변으로 인접 칸 비교 순서를 확정했다. 복잡한 분할부터 기존 우선순위로 비교 → 정규화 오차 합 → 앞 경계이며 fallback에서는 최대 경계 오차 최소화가 먼저다. 답변 대기는 해소됐다.
- `quantize.ts`에 선택 그룹의 행별 희소 경계 탐색·인접 칸 연결·fallback 상한 탐색·숫자 계획 반환을 구현했다. `timing.ts`의 원본 시간/칸 환산·출력 전역값/최소 종료 보완과 연결했다. rawText/ScoreFile 생성과 UI는 아직이다.
- `3.11` 14.9에 완료 범위와 알고리즘을 기록했다. Node 24.22.3에서 Q/E 28개 실제 계획, F01 실패, 한 칸 56회·인접 칸 7사례 완전 열거 대조, 20ms 경계·20,000열 장음·200개 연결 음 검사, 기존 test:midi-contract와 build 통과.
- 다음은 14.4 **단계 4: ScoreFile 후보 생성**. 계획을 실제 셀/전역값으로 직렬화하고 레이아웃/string/음정 제외·metadata·구조/parser/analyzer 검사 및 저장/재로드를 연결한다. 기존 UI 5.3/후속 구상 7.5 유지. 커밋/배포는 수행하지 않았다.

### 2026-12-11 MIDI 단계 3 진행 — 인접 칸 후보 비교 순서 답변 대기

- `3.11` 14.8에 부분 진행과 미확정 비교 규칙을 기록했다. `timing.ts`의 정확한 칸 좌표/원본 시간 적분·출력 전역값/최소 종료 보완, `quantize_cell.ts`의 한 칸 공동 배치 DP를 구현했다.
- Node 24.22.3에서 단계 0 E01~E07 시간축 기대값, 한 칸 DP/완전 열거 56회 비교, 기존 해독 137회·정규화 62사례 및 typecheck 통과. 행/그룹 전체 양자화·인접 칸 연결·fallback 탐색은 아직이며 단계 3 완료가 아니다.
- 사용자 질문 대기: 여러 인접 칸의 분할을 기존 우선순위가 뒤인 순으로 정렬해 비교하고 동률은 오차 합→앞 경계로 정할지. fallback은 최대 정규화 오차를 먼저 비교한다. 답변 전 제안을 계약으로 확정하지 않는다.
- UI 초안은 3.11의 5.3, 후속 Pitch Bend/SPB 추천 구상은 7.5를 재확인했다. 다음 작업은 답변 반영 후 인접 칸 연결과 Q/E 전체 실제 계산 검사다.

### 2026-12-11 MIDI 단계 2 완료 — 다음은 단계 3 양자화 계산

- 제품 src/import/midi/normalize.ts 및 정규화 타입을 추가했다. 전체 트랙 순서·port/channel 공유 상태·Bank Select 지연 적용·FIFO/CC 종료·출처 EOT 보완을 처리한다. 실제 중첩은 합치고 맞닿는 재발음은 보존한다.
- 입력 그룹은 시작 당시 출처/악기 숫자를 유지하고 채널 9는 배정 불가로 표시한다. 원본 tempo/박자 맵·누적 초·전체 곡 끝과 tick→초 조회를 제공한다. GM 이름표/UI 조립은 후속 UI 단계다.
- 3.11의 14.7에 완료 범위/출처를 기록했다. Node 24.22.3에서 test:midi(해독 137회 + 정규화 62사례), test:midi-contract, build 통과. 입력 불변성·반복 결정성·structuredClone도 검사했다.
- 다음은 14.4 **단계 3: 양자화 계산**이다. 연속 칸 위치·슬롯 공동 배치·전역값 양자화/종료 보완을 구현하고 단계 0 기대값을 실제 계산과 대조한다. ScoreFile 변환/UI·실제 DAW/브라우저 검증은 아직이며 커밋/배포는 수행하지 않았다.

### 2026-12-11 MIDI 단계 1 완료 — 다음은 단계 2 원본 정규화

- 제품 `src/import/midi/{types,validate,decode}.ts`에 순수 해독 경계를 추가했다. Format 0/1 PPQ, chunk/이벤트 완전성, running status, EOT·원본 timing 검사를 수행하고 부분 결과 없이 구조화된 실패를 반환한다. UI/앱 상태 적용은 아직 연결하지 않았다.
- `midi-file@1.2.4`를 직접 의존성으로 고정하고 lockfile·MIT 원문·license inventory/HTML/다운로드 고지를 반영했다. 기존 악보 parser/analyzer/renderer/audio 경계는 변경하지 않았다.
- `3.11` 14.6에 상세 결과/출처를 기록했다. 라이브러리의 잘림 수용은 사전 검사로 차단하고 큰 박자 분모의 32bit shift 오류는 원본 지수에서 복원한다. MIDI 길이/크기에 임의 하드 제한을 추가하지 않았다.
- 기존 24 입력을 자체 byte fixture로 재작성했다. Node **24.22.3**에서 `test:midi` **137회 해독 검사**, `test:midi-contract`, `build`(타입·라이선스·자산·번들) 통과. 음 연결/시간 환산/양자화 및 실제 DAW·브라우저 통합 검증 완료는 아니다.
- 다음은 `3.11` 14.4 **단계 2: 원본 정규화**. 절대 tick·결정적 순서·port/channel 상태·FIFO 종료·출처 EOT·그룹·tempo/박자 map을 구현한다. 이번 변경의 커밋/배포는 수행하지 않았다.

### 2026-12-11 MIDI 단계 0 완료 — 다음은 단계 1 해독 경계

- `3.11` 14.5에 단계 0 결과와 기대값을 기록했다. `regression-code/dev/midi-import-fixtures/contract_cases.ts`, `dev/test_midi_contract.ts`, 정식 `npm run test:midi-contract`를 추가했다. 제품 변환기를 구현한 것은 아니다.
- 사용자 추가 결정: fallback도 원본 경계가 속한 칸 안에서 양 끝까지 이동 가능하되 인접 칸 내부로 밀어내지 않는다. 정확한 정수 위치는 고정하며 공유 경계 연결은 유지한다. 근사 동률·EOT/끝 경계·BPM 직렬화의 기대값을 구체화했다.
- Node **24.22.3**에서 기대 출력 **28개와 JSON 왕복**, 주어진 후보 순위 **9개와 역순 입력**, MIDI 0~127·분할 2~7의 canonical 머리/연장 **1,536개** 검사를 통과했다. 제품 build 및 최종 typecheck도 통과했다. UI 실패/취소 시나리오 **10개는 목록만 준비**했으며 Worker/실제 변환기/DAW 검증은 남아 있다.
- 검사 중 음수 옥타브의 `-` escape 누락을 발견했다. rawText는 `C\-1` 등으로 생성해야 하며 문자열 상한은 기존 검토의 **80자가 아닌 87자**다. 현재 명세를 정정했다. 기존 parser·200자 제한·문자열 분해 생략 방침은 유지한다.
- 다음은 `3.11` 14.4 **단계 1: 해독 경계**. midi-file 실제 제품 의존성/고지·SMF 완전성 검사·해독 fixture·`test:midi`를 준비한다. 단계 0 완료를 G1~G3 전체 완료로 해석하지 않는다. 이번 변경은 개발 검사/명세이며 제품 src·의존성·배포 변경 없음.

### 2026-12-11 MIDI 권장안·단순화·단계 계획 채택 — 현재 재개점

- 사용자가 직전 권장안과 단순화 계획 모두를 승인했다. `3.11` 14절을 확정 구현 계약·단순화·단계 계획으로 전환하고 6.10/6.14/6.16 및 G 상태를 맞췄다. 아래 재검토 항목의 '권장/확인 필요'는 당시 상태이며 현재 승인 대기가 아니다.
- 음표 20ms는 양자화 전후 위치를 원본 tempo map으로 환산한 차이다. 전역값 정수화의 출력 오차는 별도 검증한다. 근사 오차 정규화·후보 동률 순서, 분수 음 끝의 ceil, BPM `String(value)`, 끝 경계 원칙과 대용량 조건 통합도 채택했다.
- 교체 전 실패는 기존 악보 보존, 교체 후 출력/피아노 준비 실패는 새 악보 유지·오류/복구·재시도 경로 제공. 전체 자동 rollback은 만들지 않는다.
- canonical 문자열 80자 상한·200자 검증 유지, 파일당 정규화 재사용, 경계 칸 중심 계산, rawText 지연 생성, 제품 JSON 왕복 생략, 좁은 준비/적용 경계와 검증 산출물 재사용을 작업 기준으로 채택했다. 바이너리 완전성 검사는 해독과 별도로 유지한다.
- 다음은 `3.11` 14.4 **단계 0: 경계 기대값·fixture 정리**. 이후 해독→정규화→양자화→ScoreFile→Worker→UI→통합 검증 순서다. 단계 0~7의 구현/검증은 아직 완료하지 않았다. 이번 작업은 명세·하네스·로드맵 반영이며 제품 코드·의존성·빌드·배포 변경 없음.

### 2026-12-11 MIDI 구현 전 재검토·단계 계획안 — 현재 재개점

- 사용자 요청으로 `3.11` 14절에 G2/G3 남은 계약, 동작 보존 단순화, 바이너리 검증 누락과 0~7단계 계획안을 추가했다. 권장안이며 새 사용자 동작을 확정하거나 제품 구현에 착수한 것은 아니다.
- 확인할 주요 해석은 20ms의 원본/출력 시간축 및 문서 교체 후 출력 실패 처리다. 권장: note 오차는 원본 tempo map에서 평가하고 전역값 정수화 오차는 별도 검증; 교체 전 실패는 기존 악보 보존, 교체 후 출력/피아노 실패는 새 악보와 재시도 경로 유지. 근사 오차 정규화·동률·끝 경계·경고 통합은 같은 절에서 제안으로 구분했다.
- canonical 음 이름·@n·hold·빈 슬롯만 생성하는 0~127/최대 7슬롯의 rawText 상한은 80자로 확인했다. 200자 validator는 유지하고 별도 긴 문자열 복구는 초기 범위에서 불필요하다는 근거다. 사용자 label/text를 복사하는 경우까지 적용하지 않는다.
- midi-file 1.2.4가 실제보다 긴 MTrk 길이 선언과 실제보다 많은 header 트랙 수를 오류 없이 반환하는 사례를 재현했다. 라이브러리 해독 성공만으로 잘린 파일 검증을 대신하지 않는다. 입력 경계 검사 추가가 필요하며 패키지 교체/포크는 채택하지 않았다.
- 제품 소스·의존성·배포는 변경하지 않았다. 이번 검증은 로컬 API 사례/문자열 상한 계산이며 제품 빌드는 실행하지 않았다. 다음은 14.1 권장안의 사용자 동작 해석을 확정하고 단계 0의 fixture 기대값을 정리하는 것이다.

### 2026-12-11 MIDI 양자화 초기 수치·쉼/재발음 정책 확정 — 현재 재개점

- 사용자 승인으로 `3.11` 6.14의 기본 후보 1→2→3→4→6, 기본 후보 실패 시 추가 5→7, 각 시작/종료 경계 0.1칸 및 20ms 이내를 확정했다. 평균이 아닌 모든 경계를 검사하며 기본 후보군·낮은 분할을 우선한다. import 자동 분할 상한은 7이며 parser 자체의 상한과 구분한다.
- 양수 음은 최소 한 슬롯. 별도 쉼 삭제 임계값 없이 경계 이동 결과 작은 쉼 소실은 허용하되 별개 음의 발음 순서·개수는 유지한다. 정상 후보가 없으면 상한 내 최대 경계 오차 최소 후보로 근사하고, 발음 개수를 표현할 수 없으면 임의 삭제 대신 변환 실패한다. 기존 '양자화 후 새 겹침 합침'은 재발음 보존과 충돌하는 범위에서 대체했다. 원본 실제 중첩 합집합은 유지한다.
- 개발 비교 비율 0.05/0.10/0.15 및 20ms 고정, 제품 기본 0.10. 200자 제한 유지. 첫/중간 쉼이 있는 /3 문자열의 기존 analyzer 해석 확인도 6.14에 기록했다. 이 수치는 MuseScore 수치 차용이나 인간 청각 임계값이 아니다.
- 다음 G2는 확정 수치의 테스트, 후보 배치·최대 오차 계산·동률·200자 초과 대응, BPM 정밀도·EOT/끝 경계다. G1 잇단음 생성량·실제 표본과 G3 앱 연결도 남아 있다. 이번에는 문서만 갱신했으며 제품 구현·빌드·배포 없음.

### 2026-12-11 MIDI 단순 리듬 우선·잇단음 양자화 원칙 채택 — 현재 재개점

- 사용자 동의: 허용 오차 안에서 가장 단순한 리듬을 선택한다. 정수 칸은 일반 note/hold, 필요한 부분만 낮은 분할의 잇단음으로 표현한다. 높은 분할은 오차 개선이 충분할 때 검토하며 0.01칸 정밀도를 일률 목표로 삼지 않는다.
- 기존 `3.11`의 정수 전용·자동 잇단음 후속 방침은 초기 note 변환 범위에서 대체했다. 6.6/6.9/6.14와 F2 연결·충돌 표를 갱신했다. SPB 자동 추천·Bend·팝업 확장·저장/parser 계약 변경은 포함하지 않는다.
- 기존 parser/analyzer 실행에서 `/2(|C4@n(60))`, `-`, `-`는 단일 C4 [0.5,3), `C4`, `-`, `/2(-@n(60)|)`는 단일 C4 [0,2.5)로 해석됨을 확인했다. 제품 변환기 구현/통합 재생 검증은 아니다.
- 다음 G2: 분할 후보·허용 오차·단순성 비교·짧은 음/쉼/재발음·최소 길이·200자 초과 대응을 정한다. 칸 비율과 실제 시간 오차를 함께 검토한다. 기존 최소 1칸 보정을 새 정책의 확정값으로 적용하지 않는다. G1의 생성량 추정도 잇단음 반영이 필요하며 이전 측정값은 일반 note/hold 사례로 유지한다.
- 이번 반영은 명세·하네스·로드맵만 수정했다. 제품 코드·의존성·배포 변경 없음. 이전 같은 날짜 기록은 당시 상태다.

### 2026-12-11 MIDI G1 합성 처리량·응답성 1차 검증 — 현재 재개점

- `3.11.3-midi-import-capacity-evaluation.md`에 실제 Chrome의 합성 ScoreFile 5조건 및 MIDI CC 1만/10만/50만 이벤트 비교를 기록했다. 각 3회·CPU 1배/4배 조건. 재현 도구와 원시 JSON은 `regression-code/dev/midi-import-evaluation/`이며 제품 변환기는 아니다.
- 20분·SPB 12·트랙당 4음 hold는 345,600셀/JSON 16.03 MiB. 생성→제품 검증/분석/렌더 입력→JSON 왕복의 동기 타이머 지연은 중앙값 약 403ms/1,556ms였다. 길이만으로 처리량을 제한하지 않고 셀 생성 전 예상량 계산과 Worker 경계를 권장한다. Worker의 4배 CPU 지연 적용은 보장하지 않으며 속도 배수 비교로 사용하지 않는다.
- 20분 초과 경고 후 승인, 기존 8 MiB/10,000열 확인 유지. 신규 byte/이벤트/셀 하드 상한은 도입하지 않았다. 실제 DAW·peak 메모리·Worker 대형 결과 전달과 앱 적용은 미검증이므로 G1은 일부 완료다. 다음은 G2 수치 경계와 G3 후보 소유권/앱 적용 정리이며 제품에서 G1을 재검증한다.
- 브라우저 assertion 및 제품 build 통과. 제어 Node는 26.13.1로 지정 Node 24 검증과 구분한다. 제품 소스·의존성·배포 변경 없음.

### 2026-12-11 MIDI 길이 경고 정책 확정 — 현재 재개점

- 사용자 결정: MIDI 전체 재생 시간 20분 초과는 경고 후 명시적 승인으로 계속 허용한다. 60분 하드 상한 제안은 채택하지 않는다. 자동 자르기 없음.
- tempo 변화를 반영한 전체 트랙 EOT 실제 시각을 사용하며 미선택 트랙·타악기·후행 무음도 포함한다. 기존 Score JSON의 8 MiB/10,000열 확인 및 localStorage 3 MiB 제한은 유지한다. 상세 계약은 `3.11` 6.10/7.3이다.
- G1의 처리량·메모리·응답성·취소 검증과 G2/G3는 남아 있다. 길이 경고 확정만으로 제품 검증 완료를 뜻하지 않는다. 명세·인계 문서만 변경했고 제품 구현·빌드·배포는 하지 않았다.

### 2026-12-11 MIDI 구현 준비도·인계 검증 — 현재 재개점

- **판정:** 사용자 기능 정책 U/T/F 초기 범위는 확정됐지만 기술 계약/제품 검증 전체가 완료된 것은 아니다. 현재 첫 작업은 `3.11` 7.3 G1~G3 검증이며 이번 요청은 제품 구현 착수 지시가 아니다.
- `3.11` 13절에 문서 읽는 순서, 현재/후속 범위, 코드 대조 결과, 평가 자산의 접근 한계와 다음 산출물을 추가했다. 이전 채팅/첨부 그림 없이 화면·기능 계약과 재개 작업을 이해할 수 있도록 보강했다.
- G2에는 원본 중첩 병합/양자화 순서와 짧은 쉼·재발음 소실의 수치 예시를 추가했다. 이 경계의 최종 기대값은 아직 정해야 하므로 '모든 세부 정책 확정'으로 보고하지 않는다. G3에는 기존 로더의 활성 트랙 유지와 MIDI U3의 차이, 세션/취소/진입점/출력 실패 검증을 명시했다.
- `3.11.1` 사례 13의 bank 변경 설명을 실제 fixture에 맞게 Program Change 포함으로 바로잡았다. 비교 결과나 제품 코드 변경은 아니다. 평가 스크립트/SMF는 현재 로컬 Git 제외 폴더에 있으며 새 clone에 포함되지 않는다. 저장소 문서로 맥락은 전달되나 실행 자산까지 자동 전달된다는 뜻은 아니다.
- 문서·코드 읽기, 문서 링크/상태와 경계 산술을 점검했다. 제품 테스트/빌드·브라우저·성능·실제 DAW 파일 검증은 하지 않았다. 제품 소스/package/lockfile·배포본 변경 없음.
- 다음 대화는 이 항목과 `3.11` 13절부터 읽는다. 이후 G 결과를 기록하고 필요한 사용자 동작 변경만 협의한다. 아래의 동일 날짜를 포함한 옛 '현재 재개점'은 당시 이력이며 최신 항목보다 우선하지 않는다.

### 2026-12-11 MIDI F1/F2 초기 범위 채택 — 현재 재개점

- 사용자가 두 초기 제안을 수락했다. `3.11` 7.5에 Pitch Bend 초기 제외·후속 단선율 gliss 근사 방향, SPB 기본 4와 수동 정수 입력(6/12 포함)·자동 추천 후속 분리를 확정했다. 별도 빠른 선택 UI나 후속 알고리즘의 세부값까지 채택한 것은 아니다.
- U/T/F 초기 범위 논의는 완료되었다. 다음은 G1~G3의 처리 규모/응답성, 시간 정밀도/끝 경계, 후보 검증/앱 연결을 조사하여 구현 준비를 마무리하는 것이다. 후속 Bend/자동 추천 설계를 초기 구현의 선행 조건으로 추가하지 않는다.
- 이번에는 명세·하네스·로드맵만 갱신했다. 제품 코드·의존성·배포는 변경하지 않았고 제품 빌드는 실행하지 않았다. 아래 이전 재개점은 당시 이력이다.

### 2026-12-11 MIDI U/T 정책 채택·Pitch Bend/SPB 추가 검토 — 현재 재개점

- 사용자가 `3.11`의 U1~U5와 T1~T5를 모두 채택했다. 7.1/7.2 표를 확정 계약으로 바꾸고 본문에 남은 미확정 참조를 정리했다. 현재 레이아웃 기본, 빈 결과 차단, 결과가 있는 트랙 활성화, 대상 string 하나 선택, 초기 표현 제외, FIFO/채널 종료 제어, 기본 출력값·수치 입력 정책이 확정되었다.
- 추가 질문은 7.5 F1/F2에 기록했다. Pitch Bend는 감도·채널 상태를 해석하여 후속 gliss anchor로 근사 가능하지만 초기 U5 제외는 유지한다. 현재 Hz/rate 선형 gliss와 bend 곡선 차이는 검증이 필요하다.
- SPB 6은 4/4의 3분할 및 2:1 스윙에 적합하고, 일반 16분음표 혼합에는 12가 적합하다. 확정 T5의 수동 6/12 입력은 가능하며 자동 감지/추천 도입은 미확정이다. 권장 확장은 선택 그룹의 4/6/12 적합도와 규모 비교 후 추천이며 자동 강제 변경이나 경고 팝업을 제안하지 않는다.
- MIDI Association 메시지 표 및 MuseScore 3 MIDI import 문서의 공개 설명을 비교했고 제품의 gliss 재생 경로를 읽었다. 외부 코드 복사·의존성 도입 없음. 다음은 F의 도입 범위와 G1~G3 검증이며 제품 구현·빌드·배포는 아직 하지 않았다. 아래 이전 재개점은 당시 이력이다.

### 2026-12-11 MIDI 명세 정리·잔여 결정 목록 작성 — 현재 재개점

- 사용자 승인으로 `3.11`을 폐기하지 않고 현재 확정 계약 중심으로 정리했다. 기존 6.1~6.24 절 번호는 유지하고, 정리 직전 원문 전체는 `3.11.2`에 보존했다. `3.11.1`은 라이브러리 비교·비용 근거로 유지한다.
- 초기의 모든 보정/손실 보고 문구는 나중에 확정한 최소 경고 정책으로 정리했다. 현재 기준·과거 논의·미확정 제안을 분리했으며 새로운 동작을 자동 채택하지 않았다.
- 남은 결정은 `3.11` 7절 한 곳에서 관리한다. U1~U5는 레이아웃 초기값·빈 결과·적용 후 활성 트랙·다중 string 대응·연주 표현 범위, T1~T5는 종료 연결/제어·빈 트랙/라벨·생성 기본값·수치 입력의 권장안이다. G1~G3는 규모/응답성·시간 정밀도/끝 경계·후보 검증/앱 연결 조사다.
- 다음은 U/T 권장안을 협의하고 G의 검증·제한을 정리하는 것이다. 정책 확정 후 변환기 검증 → UI 연결 순서를 권장한다. 사용자에게 MIDI 내부 규칙이나 성능 수치를 근거 없이 추측하도록 요구하지 않는다.
- 이번 변경은 문서뿐이다. 제품 코드·제품 의존성·배포본 변경 없음. 아래 같은 날짜의 이전 재개점은 진행 이력이며 이 항목을 우선한다.

### 2026-12-11 MIDI 구현 기반 채택 — 현재 재개점

- 사용자가 라이브러리 비교의 A안 `midi-file + TypeScript 정규화 계층`을 채택했다. `3.11` 6.24에 저수준 해독과 SPRED 이벤트 해석/ScoreFile 변환의 경계를 기록했다. 기존 악보 parser/analyzer의 책임을 변경하지 않는다.
- `@tonejs/midi`와 외부 .NET 변환기를 제품 필수 경로에 넣지 않고, Tonejs/DryWetMIDI의 정책·검증 사례를 참고한다. 평가 버전에서는 직접 의존 경로에서 `@tonejs/midi`·`array-flatten`을 제외할 수 있으나 실제 번들/속도 효과는 미측정이다.
- 다음은 공개 구현의 기본 정책을 근거로 음 종료 소속·채널 종료 제어·빈 입력·레이아웃/UI/규모 등 잔여 항목을 정리하는 것이다. FIFO 등 세부 미확정 규칙은 이번 아키텍처 채택만으로 확정하지 않는다. 제품 구현·패키지 설치·배포는 미착수다.

### 2026-12-11 MIDI 후보 실행·비용 비교 완료 — 현재 재개점

- `3.11.1` 8~10절에 DryWetMIDI 8.0.3 net45의 동일 24개 SMF 비교(기본/Store 설정), 통합 이벤트의 트랙 간 종료 연결, CSV의 EOT 제외 관찰과 예비 비용을 기록했다. Windows PowerShell에서 DLL을 격리 로드했으며 .NET SDK 설치는 하지 않았다.
- 현재 제품 범위 공통 작업 24~40시간, 추가 MIDI 계층은 midi-file+TypeScript 14~24, Tonejs+원본 보완 18~30, DryWetMIDI 외부 변환기 24~40시간으로 추정했다. 숙련 개발자 집중 작업의 예비 범위이며 실측 일정·확정 견적은 아니다. 실제 DAW 파일·대형 입력·브라우저 통합은 미검증이다.
- 브라우저 단일 배포와 기존 명세를 유지하는 경우 midi-file+좁은 TypeScript 정규화 계층을 우선 권장한다. DryWetMIDI의 명시된 기본 정책과 사례는 참고하되 FIFO 등 미확정 정책이나 구현 착수를 자동 승인한 것으로 보지 않는다.
- 다음은 비교 결과를 바탕으로 방향과 잔여 제품 정책을 확정하는 것이다. 사용자에게 내부 MIDI 알고리즘을 매번 독자 판단하도록 요구하지 않는다. 제품 코드·의존성·배포본은 변경하지 않았다.

### 2026-12-11 MIDI 라이브러리 적합성 1차 평가 — 현재 재개점

- 사용자 요청으로 MIDI 내부 예외를 추가 확정하기 전에 고수준 라이브러리 검토로 전환했다. 비교 문서는 [3.11.1](3.11.1-midi-library-evaluation.md)이며 active 계약을 대체하지 않는다.
- `@tonejs/midi@2.0.28`을 `.agents/tmp/midi-library-eval-20261211/`에 격리 설치해 합성 SMF 24사례를 실행했다. 중간 BPM 변화·변화를 가로지르는 음의 시간 계산·첫 트랙 외의 전역값 수집을 확인했다. 초기 tempo가 늦는 사례는 시간 오차가 있었고 공개 API의 초기 120 BPM 보충으로 보완 가능함을 확인했다.
- EOT 후행 무음, 종료 누락, 악기 변경 중의 음, 원본 트랙 간 상태/종료 공유, port/bank 그룹에서 명세와 차이가 있다. 현 명세 전체를 맡기는 기본 엔진 채택은 보류. 기대값 일치 개수는 실사용 성공률이 아니다.
- 제품 코드·package/lockfile·배포본 미변경. Node 26 로컬 API 평가이며 프로젝트 Node 24·브라우저·실제 DAW 파일·대규모 성능 검증은 미실시. 다음은 DryWetMIDI 등 후보의 정보 보존과 통합 비용 비교다. 사용자에게 내부 알고리즘을 매번 선택하도록 요구하기보다 기존 구현의 기본값과 제품 동작 차이를 정리한다.

### 2026-12-11 MIDI 채널·악기 상태 네 정책 확정 — 현재 재개점

- 사용자 채택에 따라 `3.11` 6.23에 port/channel 단위 공유 상태와 원본 트랙별 그룹 유지, 트랙별 port 기본값 0·이후 이벤트에 전환 적용, bank MSB/LSB·program 초기값 0을 반영했다. 미선택 트랙의 악기 변경도 해석한다.
- Bank Select는 보관하고 Program Change에서 적용한다. 이미 시작한 음의 출처·port·악기 소속은 유지한다. 원본 tick → 트랙 인덱스 → 트랙 내부 이벤트 순서로 처리하며 이벤트 종류별 재정렬은 하지 않는다. 기존 tempo/박자 충돌 선택 규칙은 유지한다.
- 직전 제안에서 검토한 Tonejs/Midi·Mido·CCARH·MIDI.org 출처와 비교 범위를 명세 10절에 기록했다. 문서만 수정했으며 제품 코드·의존성·배포 변경 없음.
- 다음은 같은 port/channel/pitch의 여러 시작에 대한 Note Off 종료 소속, 출처 EOT와 실제 종료의 관계, 채널 단위 종료 제어, 빈 트랙 등이다. FIFO/LIFO는 아직 미확정이며 기존 중첩 합집합·최소 경고 정책은 유지한다. 아래 날짜별 재개점은 당시 이력이다.

### 2026-12-10 MIDI 입력 오류 처리·최소 경고 확정 — 현재 재개점

- `3.11` 6.20에 사용자 채택 네 규칙을 반영했다. 완전히 해독된 트랙의 EOT 누락은 마지막 이벤트 시각으로 대체, EOT 중복/이후 이벤트는 파일 거부, 전체 상태 해석 후 시작 없는 Note Off는 무시, 원본 0길이 음은 제외한다. 양수 길이가 양자화 후 0칸인 경우는 기존 최소 1칸 유지다.
- 6.21은 통상 보정/중첩/무시/0길이 제외 등에 대한 개별 경고를 생략한다. 차단 오류와 중대한 문제만 짧게 안내하며 기존 레이아웃 음정 제외 확인·대용량 승인은 유지한다. UI용 상세 진단 배열·이벤트 로그를 별도 의무 구현하지 않는다.
- 6.22에 후속 오픈소스 사례 비교 방침과 Mido EOT 저장 사례를 기록했다. 직접 재사용과 정책 비교를 구분하며 라이선스/출처 확인을 따른다. 이번 작업은 기존 논의의 문서 반영이며 코드·의존성·배포 변경 없음.
- 다음은 채널/port/program과 종료 소속·동시각 순서, 빈 트랙 등 잔여 정책이다. 심각한 시간 오차 안내의 임계값은 아직 확정하지 않았다.

### 2026-12-10 MIDI 중첩·종료 보정·UI 채택 — 현재 재개점

- `3.11` 6.4를 변경했다. 같은 음정의 실제 겹침은 중간 재발음 없이 연속 합집합 하나로 만들고 Dynamics 100 유지. 맞닿는 연속 음의 재발음과 실제 쉼 보존은 기존 정책을 유지한다. FIFO 등 개별 종료 소속 해석은 자동 채택하지 않았다.
- 사용자 추가 답변으로 종료 누락 음은 **Note On 출처 원본 트랙의 EOT**까지 보정한다(6.19). 전체 악보 길이는 기존 모든 트랙 EOT 최댓값이다. EOT 자체 비정상 입력은 후속 협의다.
- 첨부 시안 기반 UI 권장안을 5.3에 채택했다. Layout radio·SPB·왼쪽 입력 목록·오른쪽 세 대상 카드·일대일 선택·Convert/요약/Import·후보 무효화. 복수 선택 그림은 다대일 재개 지시가 아니다.
- 문서만 수정했으며 제품 구현 없음. 다음은 채널/port/program 변화와 종료 소속, 비정상 EOT 등 남은 입력 해석 정책을 협의한다.

### 2026-12-10 MIDI 명세 본문 재검토 — 현재 재개점

- `3.11`의 상단 누적 인계를 11절 이력으로 이동하고 2·3·5·6절을 기존 세 대상·입력 그룹 일대일 정책으로 맞췄다. 6트랙 확장·다대일을 현재 정책으로 읽지 않는다. 전역 변화/곡 전체 길이·입력 내부 중첩은 유지한다.
- 타악기·박자 분모 환산·전역 동시각 충돌 등 이미 확정된 내용을 앞 절의 미확정 표기와 일치시켰다. 10,000열/8 MiB 경고 후 승인과 동일 string MIDI 행 중복 거부도 현재 코드에 맞게 명시했다.
- 12절에 코드 연결 지점, 목적지 중심 UI·명시적 Convert·셀 직접 생성 등의 미채택 단순화 제안과 잔여 정책 표를 추가했다. 일반 로드는 invalid global을 경고 후 수용할 수 있고 교체 후 출력 예외 rollback은 보장하지 않으므로 import 사전 검증과 실패 경계를 별도 정리한다.
- 다음은 원본 note 짝짓기·비정상 입력과 채널 상태부터 협의한다. 12절의 제안을 자동 구현하지 않는다. 이번에는 문서만 수정했으며 외부 문헌/패키지 재검증·제품 코드 변경·테스트·배포 없음.

### 2026-12-10 기존 3트랙 정의 공용화 완료 — 현재 재개점

- 사용자 결정으로 6트랙 확장은 보류하고 기존 3트랙·일대일 배정 MIDI import를 우선한다. 이번에는 MIDI 구현 없이 고정 ID 정의 중복만 정리했다.
- `src/core/score/track_definition.ts`에 TRACK_IDS, 유도 TrackId, MAX_TRACK_COUNT, isTrackId를 통합했다. 기존 types.ts/track_control.ts 공개 import 경로는 재수출로 유지한다. validator는 공용 허용 검사와 필수 목록을 사용하고 UI 순서·역순 draw 및 Practice 난이도 정규화는 목록에서 유도한다.
- 의도적 분리: `2.11`의 Examples catalog/SQL/manifest 계약은 ScoreFile과 별개이므로 ExampleTrackId와 목록을 유지한다. 기본 활성 basic, 난이도 1/2/3, 색상 분기·정적 버튼과 fixture의 기대값은 각 기능 정책으로 보존한다. parser/analyzer/audio 알고리즘·저장 포맷 변경 없음.
- 검증: test:score, test:track(허용값/잘못된 ID 및 순서 회귀 포함), test:game, test:examples, 타입 검사 포함 build와 라이선스/샘플 자산 검사 통과. 브라우저 실사용·배포는 이번 범위에서 수행하지 않았다.
- 다음은 `3.11`의 기존 세 대상 일대일 MIDI import 정책 협의다. 3.16/3.16.2의 6·8트랙 구현 안내보다 이 사용자 결정을 우선한다. 기존 작업공간 문서 변경은 보존했고 커밋·배포하지 않았다.

### 2026-12-10 6트랙 최종 명세 갱신 — 현재 재개점

- 사용자 권장안 채택과 정책 답변을 `3.16.2`에 반영했다. 최대 6개, 선택적 track-4~6, 고정 2열 슬롯 DOM, 공통 Edit Track 팝업과 네이티브 Fill/Border/Text 입력, 삭제 ID의 Undo/Redo patch 필터, 추가/삭제 공통 전체 재구성을 채택했다.
- Practice는 추가 트랙을 숨기지 않고 기존 비활성 표시로 처리한다. 유효 활성 목록을 기본 ID로 제한하여 재생·채점에서 제외하고 추가 버튼은 off/잠금. 일반 활성 상태를 보존하는 파생 방식으로 복귀를 처리한다. 여러 활성 트랙 동시 편집은 유지한다.
- 구조 변경 후 재생 위치 유지, 삭제 모드에서 +는 모드 종료, 색상 저장/Reset 실패는 기본색과 재시도 안내, 의미 없는 JSON 색상·추가 난이도는 무시, 최종 이름이 원문이면 변경 없음, 낮은 색상 대비 허용을 반영했다. 팝업 외부 클릭은 취소하지 않는다.
- 이전 3.16과 MIDI 문서에 최종 명세 링크를 추가했다. 현재 제품의 3트랙 구현과 차기 6트랙 계약을 구분한다. 다음은 최종 명세 검토이며 별도 구현 지시 전 제품 코드를 수정하지 않는다. 문서 검사만 수행, 빌드·배포 없음.

### 2026-12-09 트랙 데이터·UI 후속 결정 — 현재 재개점

- `3.16`에 초기 최대 8개, 필수 basic/optional/extra와 선택적 track-4~8 저장을 반영했다. 세 ID에 고정된 validator/track_control/game_judge 의존성은 공용 정책과 순회로 정리하는 설계안을 기록했다.
- UI는 기존 배치를 유지하고 Extra 아래 가로 +/- 행, 새 캡슐 위 이름 입력, 추가 트랙 오른쪽 연필을 통한 이름·단일 노트 색상 수정 구상이다. 기본 이름은 ID, 중복 이름 허용. 삭제 모드는 -로 켜고 끄며 추가 캡슐 hover X → 확인 후 트랙·귀속 데이터 삭제. 기본 세 트랙만 있으면 - 비활성화한다.
- 큰 번호를 먼저 그려 뒤에 표시한다. 초기 8개 상한은 성능 평가 후 조정 가능하다. 5개 트랙에 제시된 무채색은 4단계이므로 5색 HEX 배정과 이름 32자 상한은 제안으로 구분했다.
- 다음 협의: 3.16의 이름 길이·편집 수명·5색·저장 필드·슬롯 재사용·추가 난이도·삭제 상태/Undo 계약. 기존 세 트랙 이름 편집 진입점도 남아 있다. 문서만 수정했으며 제품 구현·빌드·배포는 하지 않았다.

### 2026-12-09 트랙 확장 명세 분리 — 현재 재개점

- 사용자 요청으로 `3.16-bounded-track-expansion-spec.md`를 작성했다. MIDI 다대일 병합 대신 입력별 일대일 배정과 제한된 추가 트랙을 준비한다. 아래 MIDI 재개 안내는 이 선행 명세 협의를 포함하는 것으로 읽는다.
- 확정: 기존 basic/optional/extra 삭제 불가, 추가 트랙은 상한 내 고정 ID로 추가/삭제, 기존·추가 트랙 모두 사용자 trackName을 버튼 문자열로 사용한다. 실제 상한·UI·색상·이름 제약·삭제/Undo·저장 상세는 미확정이다.
- 코드 정적 검토에서 타입·validator의 허용/필수 목록·트랙 정책·초기 DOM/listener·렌더 색/순서·Practice 난이도·Examples 별도 계약의 연결 지점을 기록했다. 추가 트랙의 선택적 저장과 정책 공용화 등은 제안이며 구현하지 않았다.
- 다음은 `3.16` 5절 Track 버튼/관리 UI부터 협의한다. 이후 상한·색상·상태·저장 계약을 확정하고 MIDI 배정 상세로 연결한다. 트랙별 음색 필드는 아직 도입하지 않는다.
- 문서만 변경했다. 제품 코드·의존성·배포 변경 및 빌드/런타임 검증은 수행하지 않았다. Hold 완료 상태는 아래 최종 인계 그대로 유지한다.

### 2026-12-09 최종 인계 — Hold 1차 완료, 다음 대화는 MIDI import

이 요약과 `3.15` 16절을 아래 같은 날짜의 누적 설계·구현 기록보다 우선한다.

- **Hold 범위 종료:** 사용자 실사용 피드백을 반영한 1차 확장을 완료했다. 추가 기능 작업은 이어가지 않고 추후 구체적인 버그가 발견되면 재개한다.
- **최종 동작:** Long 제목 옆 연결 아이콘 → 첫 점에서 행 고정 → 두 번째 점의 x좌표로 열 선택. 좌우 어느 방향이든 가능하고 첫 점은 기존 갭 보정을 사용한다. 생성 후 계속 활성화하여 다음 두 점을 받으며 각 구간은 독립된 Undo 한 건이다.
- **편집 정책:** 활성 트랙의 구간 안은 주석·잇단음·주법까지 덮어쓰고 바깥 셀은 유지한다. 주법 없는 일반 머리는 표시 내용을 보존하며 그 외는 새 머리로 생성한다. `- / ~`·Pitch 변경은 대기를 유지한다. Gliss/Trem 선택은 활성화 시 해제하고 Pitch·cent·AUTO◇는 머리와 모든 연장 토큰에 적용한다. 재클릭·Esc·우클릭과 기존 문맥 변경 취소는 유지한다. UI 안내는 영어다.
- **관련 정리:** `touch_edit_gesture.ts`의 else-if를 조기 반환형 if로 분리하고 경우별 주석을 추가했다. 동작 변경 없이 기존 터치 검사·타입 검사를 통과했다.
- **배포 완료:** `B935342LYS/spredtest` main에 `9082bf8` (`Hold 단축버튼 추가`) 커밋·푸시 완료. [Pages Actions 48304986415](https://github.com/B935342LYS/spredtest/actions/runs/48304986415) 성공 및 [공개 사이트](https://b935342lys.github.io/spredtest/)의 Chrome Hold 브라우저 검사 통과. 배포본의 Hold/edit/edit-transaction 검사, 타입 검사 포함 build, npm audit(취약점 0건)도 통과했다. 상세 결과는 `3.15` 16절을 따른다.
- **다음 대화 진입:** [3.11 MIDI Import](3.11-midi-import-spec.md)의 확정 정책, 6.18 레이아웃 선택, 7절 미확정 항목을 먼저 읽는다. 원본 note 짝짓기·비정상 입력, 채널/port/program 상태, 레이아웃 대응 등의 남은 정책을 정리한 뒤 구현 범위를 결정한다. 이번 대화에서는 MIDI 구현을 시작하지 않았다.
- **실험본:** `regression-code-extend/src/import/midi/`의 parse/normalize/quantize/scorefile/types와 `dev/test_midi_import.ts`는 재사용 비교 자료다. 제품 경로는 `regression-code/`이며 실험본 동작을 확정 명세로 간주하거나 통째로 병합하지 않는다.
- **보류 범위:** 고정 오타마톤 음색·잇단음 팝업 등 소규모 확장의 완료는 MIDI import 선행 조건이 아니다. 개발 서버 `127.0.0.1:5198`은 다음 대화에서 생존 여부를 다시 확인한다.

### 2026-12-09 Hold 작업 완료 — 다음 작업은 MIDI import 검토

- 최종 동작은 연속 입력이다. 생성 후 버튼을 유지하고 첫 점만 초기화하여 다음 두 점을 받는다. 무변경 입력도 유지하며 각 구간은 Undo 한 건이다. 재클릭·Esc·우클릭 및 기존 문맥 변경 취소는 유지한다. 연속 입력·무변경 반복·Undo Chrome 검사, Hold 계산·기존 edit·edit-transaction(18개)·analyze 및 build 통과. 미배포이며 아래 자동 해제 기록은 대체한다.

- Pitch 적용 범위 최종 보완: 머리와 모든 연장 토큰에 동일한 `@p / @m`을 적용한다. AUTO◇도 첫 점 행 기준으로 전체에 적용한다. 계산·브라우저 검사 및 빌드 통과. 아래 머리 전용 적용 기록보다 우선한다.

- 주법 연계: 구간 버튼을 켜면 Gliss/Trem 선택을 해제한다. Pitch는 첫 점 행 기준으로 해석하여 머리에 적용하고 지정 중 변경도 허용한다. 계산·Chrome 검사와 빌드 통과. 기존 Pitch 미적용 기록은 대체한다.

- Hold 종류 변경: 구간 지정 중 `- / ~` 선택·전환·해제는 대기와 첫 점을 보존하며 확정 시 선택값을 적용한다. 다른 도구 전환 취소·생성 후 자동 해제 유지. 브라우저 검사·빌드 통과.

- 마지막 입력 보완: 첫 점이 행을 고정하며 두 번째 점은 x좌표의 열만 사용한다. 다른 행을 클릭해도 첫 행에 생성한다. 동일 열·열 범위 밖 제한은 유지한다. 영어 안내·한영 매뉴얼 갱신, 다른 행에서의 양방향 지정 브라우저 검사와 빌드 통과.

- 사용자 요청에 따라 Hold 사용자 안내(첫/두 번째 지점, 잘못된 범위, 취소, 변경 없음, 완료)를 모두 영어로 통일했다. 툴팁·접근성 이름도 영어다. 한국어 개발 주석과 한국어 매뉴얼은 유지한다.
- 연결 아이콘 단일 버튼, 양방향 두 점 지정, 갭 보정, 모든 내용 덮어쓰기, 구간 밖 유지, Undo 복원까지 이번 Hold 범위를 완료했다. 최종 Chrome 브라우저 검사 및 타입 검사 포함 build 통과. 미배포이며 서버는 `http://127.0.0.1:5198/`다.
- 다음 작업은 MIDI import 검토다. 아래 Hold 구현 중 기록은 누적 이력으로 보존한다. 오타마톤 음색 등 다른 소규모 확장을 선행 조건으로 삼지 않는다.

### 2026-12-09 Hold 구간 입력 구현 — 다음은 MIDI import 검토

- 최신 정책: 구간 안 주석·잇단음·주법·잘못된 구문도 덮어쓴다. 왼쪽 머리는 주법 없는 일반 음이면 보존하고 그 외에는 행 음높이로 생성한다. 구간 밖 연결 의미 변화는 자동 복구하지 않는다. 특수 셀 덮어쓰기·Undo·외부 연결 보존 검사와 빌드 통과. 아래 내용 제한 기록보다 우선한다.

- 최종 버튼 표시: Long 제목 옆의 작은 `●─●` 연결 SVG 아이콘(버튼 28×18px). 양방향 화살표 문자열을 제거했고 1920×1080에서 Long 카드 높이는 70px다. 단일 버튼 입력·취소 동작은 유지한다.

- 최신 UI: Long 제목 옆 `A ↔ B` 단일 버튼 → 두 지점 지정으로 간소화했다. `Set points`·Start/End 제거, 재클릭 취소. 1920×1080에서 Hold 버튼이 편집 패널 높이를 늘리지 않음을 확인했고 브라우저 검사·빌드 통과. 아래 이전 UI 설명보다 우선한다.

- 양방향 지정: 오른쪽을 먼저 찍어도 두 열을 정렬하여 왼쪽 머리부터 정방향 Hold를 생성한다. 구간 밖 셀 유지. 역방향 계산·브라우저 입력·Undo 검사 및 빌드 통과.

- UI 후속: `Start / End` 버튼 위에 `Set points`를 상시 표시한다. 동적 안내는 기존 상태줄로 이동했고 갭 행 지정은 기본 편집의 인근 note 행 보정을 재사용한다. 갭 시작·끝 입력을 포함한 Chrome 검사와 빌드 통과.

- 사용자 경계 정책은 **구간 안만 덮어쓰고 바깥 셀 유지**로 확정했다. `3.15` 15절에 구현을 기록했다. 기존 Long 카드에서 시작·끝을 지정하며 기존 시작 음을 보존하고 구간 내부 일반 노트를 `- / ~`로 채운다. 바깥 연장이 이어져도 삭제하지 않는다.
- 기존 batch/Undo와 포인터·UI 갱신 경로를 재사용했다. parser/analyzer/audio/ScoreFile 및 배포 사본은 변경하지 않았다. 음색 추가는 보류한다.
- typecheck·Hold 계산·기존 edit·edit-transaction(18개)·build 및 Chrome Hold 입력 브라우저 검사 통과. 한영 매뉴얼을 갱신했다. 미커밋·미배포이며 사용자 실사용 확인은 별도다. 개발 확인 서버는 `http://127.0.0.1:5198/`로 실행했다.
- 다음은 **MIDI import 검토**다. 잇단음 팝업·음색 등 작은 확장을 모두 완료하는 조건을 두지 않는다. 아래 구간 밖 정책 확인 중 기록은 이 확정으로 대체한다.

### 2026-12-09 우선순위 변경 — Hold 도입 후 MIDI import 검토

- 사용자 결정으로 다음 순서는 **Hold 시작·끝 입력 도입 → MIDI import 검토**다. 연말결산을 목표로 소규모 확장을 모두 끝낸 뒤 MIDI로 넘어가던 순서를 변경한다. 고정 오타마톤풍 음색과 잇단음 팝업 등 나머지 확장은 MIDI 검토의 선행 조건이 아니다.
- [3.15](3.15-hold-range-and-otamatone-timbre-spec.md)의 자동 채우기 구간에서 다른 노트와 좌표가 겹치면 덮어쓰기로 변경한다. 구간 밖 기존 연장을 유지할지 연결 꼬리까지 삭제할지는 확인 중이다. 제품 구현·MIDI 검토는 아직 완료되지 않았다.
- 아래 과거 확장 중단 및 다음 작업 기록보다 이 사용자 결정을 우선한다. MIDI import는 Hold 도입 후 검토를 재개하며 곧바로 기존 실험본 전체를 병합한다는 뜻은 아니다.

### 2026-12-08 테스터 확장판 최소 이식 명세 — 검토 중

- 현재 검토 문서는 [3.15 Hold 구간 입력 및 고정 오타마톤풍 음색](3.15-hold-range-and-otamatone-timbre-spec.md)이다. 사용자 확정 범위는 시작·끝 지정 Hold와 고정 음색 하나이며, 보컬·입 벌림·세부 음색 설정·패널 접기·연필·마디 단위 추가는 제외한다.
- 문서 후반에 추가 모듈·함수·기존 연결 지점과 검증 계획을 정리했다. `- / ~` 재사용, 시작 셀 제한, 기존 음 축소 제외 등 세부 규칙은 제안이며 최종 파형은 청취 선정 전이다. 제품 코드는 미구현이다.
- `3.15`는 task-local 검토 초안이며 기존 active 명세를 대체하지 않는다. `3.14` 잇단음 팝업 계획은 별도로 유지한다. 아래 12월 6일의 다음 작업 표기는 당시 체크포인트로 읽는다.

### 2026-12-06 코드·문서 대조 체크포인트 — 다음 대화 재개 기준

이 항목을 이전 작업 당시의 미구현·미배포 표기보다 우선한다.

- **소스와 배포:** 로컬 개발 HEAD는 `cf5e7fd 일괄 반영`, 배포 사본 HEAD는 `dead7f0 이펙트 레이어 분리 및 시각 개선`이다. 이펙트 개발 커밋은 `432236b`이며 이후 `cf5e7fd`에 Arial·Trim 공용 집계 모듈·검사와 잇단음 명세/시안을 반영했다. 최신 배포 성공은 12월 5일 기록을 따른다. [게시 사이트](https://b935342lys.github.io/spredtest/), [Pages 성공 기록](https://github.com/B935342LYS/spredtest/actions/runs/47488719802). 이번에는 로컬 Git/코드를 대조했으며 원격 배포를 새로 검증하지 않았다.
- **완료한 제품 작업:** Piano 음색, Practice 집계 Arial 700, Trim 전 삭제 셀 집계 안내, Practice 이펙트의 폭 73px 고정 Canvas·sprite 캐시·Screen 합성까지 배포했다. 이펙트는 사용자가 버벅임 해소와 합성 개선 결과를 확인했으며 현재 상태를 유지한다. 세부 변경·검증 한계는 아래 날짜별 기록과 `3.13` 22~24절을 따른다.
- **오디오 논의 종결:** 동일 음정 중복 보정과 화음 감쇠는 사용자 확인 후 유지했다. DEFAULT_MASTER_VOLUME 0.7은 기본값이고 최대 상한은 1이다. UI 초기값 70, master gain은 볼륨의 제곱이며 클릭 미리듣기에는 별도 0.65 배율이 있다. 이 확인 과정에서 오디오를 수정하지 않았다.
- **다음 작업:** [3.14 잇단음 팝업 편집 명세](3.14-tuplet-popup-editor-spec.md)의 남은 설계를 협의한다. 제품 구현은 아직 시작하지 않았다. 시안은 `regression-code/dev/tuplet-popup-preview.html`, 개발 서버 실행 후 `/dev/tuplet-popup-preview.html`에서 확인한다. 이전 대화의 개발 서버가 계속 실행 중이라고 가정하지 않는다.
- **잇단음 확정 사항:** 1열당 슬롯 문자열 하나, On/Off·2~20 plets 숫자 입력·Open editor·Extend. 기존 7개 슬롯 입력·Insert Mode 드롭다운·Finalize·작은 안내문 제거. 본 악보 행 레이아웃 공유, 기존 Edit 도구를 미니 악보에 적용, Apply로 초안 확정 후 본 악보 클릭 배치. 내부 Hold는 `-`, 팝업 밖 Tuplet On은 `/&`. 일반 200자/잇단음 머리 600자 계획. 미리보기는 y좌표 차이를 생략하고 고정 폭(시안 240px)에 전체 슬롯을 축소하며 가로 스크롤하지 않는다. 확대 기능은 검토만 했고 구현하지 않는다.
- **잇단음 미결정:** 기존 잇단음에서 초안 가져오는 진입 방식, plets와 확정본 개수 불일치 시 배치 정책, 팝업 중 On/Off·plets·Extend 잠금, Cancel 시 공유 도구 설정 처리, 주법/gliss 도형의 평탄화, 여러 현·전역 행 표시, 20초과 기존 파일과 슬롯당 30자 제한 처리. 제안을 사용자 확정으로 간주하지 않는다.
- **현재 제품과 계획의 경계:** `index.html`은 2~7 plets 선택·7개 슬롯(`maxlength=30`)·Insert Mode·Finalize Value를 유지한다. `score_limits.ts`와 `edit_tuplet.ts`의 머리 문자열 상한도 200자다. 2~20 팝업·600자는 신규 계획이며 기존 제품 사양으로 기록하지 않는다.
- **작업공간 보존:** 이번 갱신 시작 시 개발 working tree 변경은 `docs/HARNESS.md` 하나였고 배포 사본은 clean이었다. 잇단음 명세/시안과 Arial·Trim 변경은 `cf5e7fd`에 포함되어 있다. `src/app/cell_deletion.ts`는 추적 중인 제품 필수 모듈이다. 배포 사본의 설정/CI 차이와 시안 포함 여부는 별개이므로 두 저장소 전체가 같다고 가정하지 않는다.
- **이번 갱신:** 하네스·로드맵·음색/이펙트/잇단음 작업 문서의 현황을 코드와 대조했다. 과거 날짜별 검증 기록은 보존하며 이번에 build/테스트·커밋·배포를 수행한 것으로 해석하지 않는다.

### 2026-12-05 이펙트 레이어 분리 및 시각 개선 배포

- 사용자가 Canvas 전환의 부드러운 동작과 Screen 합성 결과를 확인하고 개발·배포 저장소 커밋 및 배포를 승인했다. 두 저장소 커밋 제목은 `이펙트 레이어 분리 및 시각 개선`이다.
- 배포 main `dead7f0`, [Pages Actions 47488719802](https://github.com/B935342LYS/spredtest/actions/runs/47488719802) 성공. 개발·배포 build 통과 및 로컬 산출물 일치. 게시 CSS `index-Cp0RqPwF.css` 바이트 일치, Chrome의 score-viewer 직속 Canvas 1개·screen 합성·pointer-events none·pageerror 없음을 확인했다.
- 이펙트 제품 코드·관련 검사·문서는 개발 main `432236b`에 커밋·푸시했다. 개발 작업공간의 잇단음 시안과 이전 작업의 별도 미커밋 변경은 보존했다. 아래 이펙트 미배포 설명은 구현 당시 기록이다.

### 2026-12-05 Practice 이펙트의 좁은 고정 Canvas 전환

- 사용자 실사용에서 버벅임 해소와 부드러운 동작을 확인했다. 후속으로 밝은 노트 위에서 반투명 효과가 어둡게 섞이는 현상을 보고해 효과 overlay에만 `mix-blend-mode: screen`을 적용했다. Canvas 크기·수명·캐시·루프는 유지한다. Chrome 픽셀 검사에서 밝은 배경 RGB(220,230,255) 위 반투명 녹색의 기존 합성 (171,240,209)이 screen (225,240,255)로 바뀌어 어두워짐이 없어짐을 확인했다. build 통과. 합성 방식 변경 후 실연과 배포는 아직 하지 않았다.
- 사용자 요청으로 효과 overlay를 스크롤 stage에서 score-viewer의 독립 레이어로 옮겼다. 최대 불티 이동 거리·크기·번짐·여유분으로 폭 73 CSS px를 계산하고 높이는 scoreArea.clientHeight에 맞춘다. DPR backing을 사용하며 scrollbar를 덮지 않는다.
- DOM 입자 48개+띠 1개를 Canvas 1개로 교체했다. 스크롤/ResizeObserver/줌 변경 때 viewport를 갱신하고 평소 RAF에서는 캐시된 음정 좌표·viewport를 사용한다. 가로 스크롤은 화면 기준 X에 영향을 주지 않으며 세로는 음정 행에 맞춰 보정한다. 프레임 중 glow blur 대신 색상/모양/DPR별 sprite를 재사용한다.
- 입자 수명·속도·방향·48개 상한·중복 억제·성공/실패·off/simple/glow 규칙은 유지한다. 불티 지름은 캐시를 위해 기존 1.5~3.5px 범위에서 0.5px 단위로 표현한다. 판정/점수/오디오 변경 없음. 아직 배포하지 않았다.
- build·test:game, Chrome/Edge Settings+Canvas 검증과 Chrome DPR 2 검사를 수행했다. 제어 시계의 20분 분량 합성 성공에서 수명 정리·Canvas 1개·RAF 1개·스크롤/레이아웃 추적·취소/모드 경계 등을 확인했다. 실제 마이크 실연/FPS·Firefox/Safari는 미검증이다.
- 비교: 동일한 200,000px stage/800×400 viewport, 60Hz 가상 프레임·10Hz 명중·매 프레임 후반 가로 스크롤, 워밍업 120 뒤 1,200프레임, 실행 순서 교대 4회. DOM 174.8~179.8ms, Canvas 55.4~66.9ms. JS+강제 레이아웃 벽시계 비용이며 GPU paint/실제 FPS 수치가 아니다. `.agents/tmp/compare-hit-canvas.cjs`, `hit-canvas-comparison.json`에 로컬 비교 기록. 상세 `3.13` 22절.

### 2026-12-04 Trim 삭제 셀 사전 안내

- 사용자 승인 후 배포 저장소 main `ebd8323`에 배포했다. [Pages Actions 47328203420](https://github.com/B935342LYS/spredtest/actions/runs/47328203420) 성공 및 배포본 build 통과. 게시 Chrome에서 전역/트랙 셀 2개 안내, 취소 후 동일 안내 유지, 승인 후 삭제, 이후 빈 영역의 기존 확인 문구, pageerror 없음까지 확인했다. 아래 미배포 기록은 구현 당시 상태다.
- Trim Right의 기존 확인창에 삭제될 저장 셀의 전체 수와 행별 수를 추가했다. 모든 트랙(비활성 포함)과 전역 셀을 대상으로 `col >= 다음 columnCount`를 집계한다. 삭제 0개는 기존 문구를 유지하며 취소 시 변경하지 않는다.
- `app/cell_deletion.ts`로 레이아웃의 집계·행 정보 포맷을 추출해 Trim과 공유한다. 레이아웃은 기존처럼 트랙 셀만 검사하며 기존 안내 형식을 유지한다. parser/analyzer/audio 및 실제 Trim 삭제·이력 초기화 동작은 변경하지 않았다.
- build 및 test:layout 통과. 추가 검사는 경계 전/후 셀, 모든 트랙·전역 셀, 안내와 실제 삭제 수 일치, 집계의 원본 불변, 빈 영역 Trim을 포함한다. 로컬 구현이며 커밋·배포하지 않았다.

### 2026-12-03 Practice 집계 숫자 Arial 적용·배포

- 사용자 수정 CSS를 검토하고 `Arial Bold, Arial` 중복 family 지정은 `Arial, sans-serif` + `font-weight: 700`으로 정리했다. `playback.css`의 실시간 집계와 `practice-dialog.css`의 결과 숫자에 적용했으며 크기·캡슐 배치·tabular-nums는 유지한다.
- 원본·배포본 build 통과. Chrome에서 computed style과 상세 캡슐 28px 숫자 영역 내 `8888`(22.25px) 수용을 확인했다.
- 배포 저장소 main `c962fbb`, [Pages Actions 47043976978](https://github.com/B935342LYS/spredtest/actions/runs/47043976978) 성공. 게시 CSS `index-DMppKhHO.css`가 로컬 산출물과 일치함을 확인했다. 배포에는 CSS 두 파일만 반영했으며 잇단음 명세/시안은 포함하지 않았다.

### 2026-12-01 잇단음 팝업 편집 — 공유 Edit 도구와 확정 미리보기

- 후속 결정: 패널 미리보기는 슬롯 수와 무관하게 고정 폭에 전체를 맞춘다. 기존 가로 스크롤 제안을 폐기하고 시안에 잠정 240px/슬롯 균등 축소를 반영했다. 높이는 유지하며 좁은 부모 영역에서는 폭을 줄인다. 확대 미리보기는 비용 검토만 했고 구현하지 않았다. 상세 `3.14` 3.1절.
- `3.14`와 독립 HTML 시안을 갱신했다. 사용자 확정: 팝업 내부 더블클릭 Hold는 `-`, 팝업 밖 Tuplet On은 `/&`. 기존 Edit 도구를 활성화해 미니 악보에 적용한다. Apply는 초안 확정이며 본 악보 클릭으로 배치한다.
- 기존 슬롯 입력칸 위치에 y좌표를 평탄화한 확정 잇단음 미리보기를 추가했다. Apply 시 갱신하고 Cancel은 이전 미리보기를 보존한다. 시안은 사각형·Hold·빈 슬롯만 표현하며 전체 주법 도형과 실제 악보 배치는 아직 제품에 연결하지 않았다.
- 기존 전면 모달/포커스 가두기 제안을 폐기했다. 본 악보만 딤·입력 차단하고 외부 공유 도구를 사용한다. 팝업 중 On/Off·plets·Extend 잠금, 설정 변경의 적용 시점과 Cancel 시 도구 설정 유지 등은 제안 사항으로 기록했다.
- 제품 코드·배포본은 변경하지 않았다. 다음 협의는 기존 그룹에서 초안 가져오기, plets와 확정본 개수 불일치 시 배치 정책, 주법 도형의 평탄화 범위다.

### 2026-11-30 잇단음 팝업 편집 — 명세 초안과 UI 시안

- 새 협의 진입점은 [3.14 잇단음 팝업 편집 명세](3.14-tuplet-popup-editor-spec.md). 제품 구현 기준으로 확정하기 전의 요구·제안·미결정을 구분한다.
- 사용자 요구: 1열 1슬롯, Tuplet On/Off·plets 숫자 입력(2~20)·팝업 열기·Extend, 기존 슬롯 7개/드롭다운/Finalize/안내문 제거. 악보 중앙 모달과 Apply/Cancel, 배경 어둡게·조작 잠금, 동일 행 레이아웃·divNum열. 일반 200자/잇단음 600자로 완화할 계획이며 제품 제한은 아직 변경하지 않았다.
- `regression-code/dev/tuplet-popup-preview.html`에 독립 시안을 작성했다. 기본 템플릿 레이아웃을 본 악보와 미니 악보에 공유한다. 실제 parser/renderer/audio/이력 연결이나 배포는 하지 않았다.
- 협의 필요: Apply의 실제 배치 시점, 기존 그룹 재열기, 팝업 내 주법 도구, 분할 감소·초안 보존, 20초과 기존 파일 처리. Tuplet On의 Hold→`/&`는 본 악보 한정으로 검토하고 팝업 Hold는 `-`를 유지한다.

### 2026-11-30 피아노 배포 완료

- 사용자가 실사용에서 각 주법 효과·루프·정상 재생을 확인하고 배포를 승인했다.
- 배포 저장소 `B935342LYS/spredtest` main `4ae394f`에 반영했다. [Pages Actions 46282772549](https://github.com/B935342LYS/spredtest/actions/runs/46282772549)의 build/deploy 성공을 확인했다.
- 원본·배포본 build와 자산/라이선스 검사 통과. 게시 사이트 Chrome에서 Tone → Piano 선택, 기본 샘플 9개 HTTP 200 로딩, 선택 저장, pageerror 없음 확인. 게시 MP3 23개 SHA-256이 manifest와 일치하며 한영 매뉴얼·출처 고지 HTTP 200을 확인했다.
- 무손실 원본과 개발용 청감 파일은 배포하지 않았다. 원본 작업공간의 누적 변경은 미커밋 상태로 유지했다. Firefox/Safari/iOS 및 최대 메모리 실측은 별도 후속 검증이다.

### 2026-11-30 피아노 6단계 — Tone UI·선호·전역 준비 잠금 연결

- `Tone`에 `Piano`를 노출했다. `app_timbre_binding.ts`가 확정 source/lease·단일 준비 작업과 전역 loadingSamples를 소유하며, `audio_preferences.ts`가 선호 검증/저장을 담당한다. 기본 sine는 음원 요청이 없고 선택 또는 저장된 피아노 복원에서 준비한다.
- 재생/preview runtime을 함께 생성한 뒤 성공 시 교체·선호 저장·이전 lease 해제한다. 기존 reset 경로도 확정 source를 전달하며 paused tick/loop를 보존한다. 같은 레이아웃의 셀/트랙 편집은 재준비하지 않는다. 준비 여부는 bank/현재 레이아웃 key를 조회하며 별도 ready 플래그는 없다.
- 파일/레이아웃 변경은 샘플 준비로 잠금을 인계한다. main setter/Examples 완료 경로의 keepBusy가 이전 작업의 idle 처리를 막는다. 실패 시 잠금은 해제하지만 새 레이아웃에 샘플이 부족하면 Play/preview를 차단한다. Retry 또는 다른 음색 선택으로 복구하며 자동 재시도는 없다. 초기 피아노 복원 실패는 sine를 사용하되 저장 선호를 보존한다.
- Chrome의 `test:timbre-ui`: 초기 9개 요청·동시 준비 잠금·cache/LRU 재사용·실제 피아노 Play/pause/음색 교체 후 offset 재개·Normal Score 추가 1개·파일 읽기 완료 뒤 잠금 유지·503 복구/재시도·저장 복원 실패·60,001ms 가상 시계 timeout·후보 생성 실패 정리·저장소 거부를 통과했다. Edge도 기본 UI 흐름/파일/복원/timeout 검사를 통과했다. 세부 추가 항목은 Chrome에서 검사했다.
- build·test:audio·test:youtube·test:game·test:edit-transaction·test:layout 통과. 한영 매뉴얼의 Volume/Tone 안내를 갱신했다. 다음은 7단계 사용자 청취와 남은 브라우저/실기기·성능/메모리 검증이다. 현재 로컬 UI에서 선택 가능하며 커밋·배포하지 않았다. 상세 `3.12` 29절.

### 2026-11-30 피아노 5단계 — scheduler 원본 전달·재개 연결

- `audio_scheduler.ts`의 일반 시작/중간 재개 두 예약 경로 모두 clip 전 queue 원본을 `scheduleEvent`의 세 번째 인수로 전달한다. loop hard clip에도 같은 참조를 유지하며 기존 clip DTO와 oscillator 보간은 변경하지 않았다.
- `test_sample_scheduler.ts`를 `test:audio`에 연결했다. note/gliss/chain의 원본 객체 동일성·첫 root 유지·감쇠 offset·hard clip·cycle 중복 방지·소진 생략·원본 불변과 controller pause/resume/seek/setLoop를 검사했다. 벽시계 정지 시간이 offset에 포함되지 않음을 확인했다.
- `test:sample-backend`에 controller→scheduler→실제 Web Audio sample 경로를 추가했다. Chrome/Edge 158에서 세 이벤트의 재개/seek offset, loop 현재/다음 cycle 시작·종료와 중복 방지·노드 회수를 통과했다. 기존 24개 oscillator 회귀도 유지된다.
- build·test:audio·test:youtube·test:game 통과. 다음은 6단계 앱/UI/선호 연결이다. Piano 선택·저장 복원·전역 loadingSamples·60초 오류 복구·파일/레이아웃 작업의 잠금 연결은 아직 미구현이다. 제품 UI는 oscillator만 사용하며 커밋·배포하지 않았다. 상세 `3.12` 28절.

### 2026-11-30 피아노 4단계 — 공통 backend의 sample source 구현

- `oscillator_backend.ts`에 `createWebAudioBackend`와 oscillator/sample source 분기를 추가했다. 기존 `createOscillatorBackend`는 얇은 wrapper로 유지하고 note/gliss/chain의 출력·주법 연결을 `connectVoice`로 공유한다. `ActiveVoice`가 발음 source와 보조 LFO의 정리를 담당한다.
- sample은 준비된 lease만 조회하며 원본 이벤트별 rate 경로를 WeakMap으로 재사용한다. 실제 offset부터 시작하고 sample gain을 적용하며 출력 종료를 늘리지 않는다. 자연 소진 시 source와 LFO를 정리한다. lease 소유/해제는 호출자 runtime 책임이다.
- `AudioBackend.scheduleEvent`에 선택적 원본 sourceContext 계약을 추가했지만 scheduler 호출부 전달은 아직 미구현이다. 다음 5단계에서 일반/재개/hard clip 경로를 연결한다. Piano UI는 계속 미노출이다.
- `test:sample-backend`를 추가했다. Chrome/Edge 158에서 이전 배포 기준 `137b710` 대비 4파형 × 3이벤트 × 주법 유무 24개 offline 출력 차이 0. synthetic/실제 MP3 note/gliss/chain, 재개 offset·5ms 종료·자연 소진/LFO 회수·256 voice 상한·dispose·미준비 거부를 통과했다. sample gain 비율 검사는 Edge에서 확인했다.
- build·test:audio·test:youtube·test:game 통과. Firefox/Safari/iOS와 사용자 실청취는 남아 있다. 커밋·배포하지 않았다. 상세는 `3.12` 27절.

### 2026-11-30 피아노 3단계 — 공유 bank·60초 제한 구현

- 사용자 지시로 제품 준비 제한을 120초에서 60초로 줄였다. 최신 계약/현황은 `3.12` 23.3·26절이다. 이후 과거 120초 기록은 이 결정으로 대체한다.
- `sample_bank.ts`에 공유 fetch/decode Promise·지연 OfflineAudioContext·동시성 3/1·전체 준비 timeout·형식 검증·실패 제거/재시도·소유권 lease·미사용 PCM LRU 32 MiB·dispose를 구현했다. 준비/사용 중 버퍼는 보호하며 실제 decode는 timeout 후에도 슬롯을 유지해 중복 실행을 방지한다.
- `test:audio`에 bank의 수명·캐시·실패·timeout 검사를 연결했고 build 통과. Chrome/Edge 158에서 실제 3개 MP3의 동시 준비 공유·버퍼 동일성·해제/재준비·dispose와 기존 23개 자산 검사를 통과했다. Firefox/Safari/iOS는 미검증이다.
- 다음은 4단계 기존 backend의 sample source 확장, 이어 scheduler·앱/UI 연결이다. 아직 Piano 옵션·실제 샘플 발음·busy 해제는 연결 전이다. 커밋·배포하지 않았다.

### 2026-11-30 피아노 2단계 — 샘플 선택·재개 계산 구현

- `sample_bank.ts`에 검증된 manifest 기반 고정 목록, layout note 행만 읽는 준비 집합/음정 키, 준비 후보 내 nearest root 선택을 구현했다. 동률은 낮은 root이며 @p/cent도 현재 집합만 사용한다. 이 파일의 fetch/decode/cache 책임은 아직 미구현이다.
- `sample_playback_path.ts`에 원본 note/gliss/chain의 고정 샘플·구간별 rate/누적 면적·이진 조회·실제 출력 범위의 재생 계획을 구현했다. hold와 구간 공백은 상수 음정으로 계산하고 vibrato/tremolo는 offset 계산에서 제외한다. 실제 버퍼 길이 이상의 재개는 null로 발음 생략한다.
- `test:audio`에 전체 MIDI/cent·동률/빈 집합·레이아웃 중복/표시 불변·상하 gliss·hold/chain·clip/소진·수치 적분 비교와 실제 builder 산출물 검사를 연결했다. `test:audio`와 build 통과. manifest를 직접 타입 추론해 중복 catalog를 피하도록 tsconfig에 resolveJsonModule을 추가했다.
- 사용자 UI·backend·scheduler 계약은 아직 변경하지 않았다. 다음은 3단계 공유 SampleBank의 부족분 fetch/decode·동시성·캐시/소유권·120초 준비 제한 구현이다. UI 잠금/해제는 이후 앱 연결 단계다. 커밋·배포하지 않았다. 상세는 `3.12` 25절.

### 2026-11-29 피아노 구현 착수 — 전체 자산·검사 기반 준비

- 사용자 승인으로 첫 구현 단계에 착수했다. 진입점은 기존 파형 선택 UI의 Piano 선택이며 저장된 피아노 복원도 같은 준비 흐름을 사용한다. UI/runtime 연결은 아직 하지 않았다.
- `3.12` 23.3에 전체 준비 120초 제한(대기열/본문/decode 포함), timeout 후 잠금 해제·수동 재시도, 늦은 결과 무시, 실제 decode 동시성 유지 조건을 추가했다. 제품 timeout 코드는 로더/앱 연결 단계에서 구현한다. 20.3의 vibrato 포함 적분 문구를 기본 pitch/cent/gliss 면적으로 수정했다.
- `scripts/prepare-piano-assets.mjs`로 고정 VSCO 원본 23개·MappingChart·고지를 blob 검증하고 MP3를 생성했다. 원본은 ignored `dev/timbre-assets/`, 제품은 `public/audio/vsco-upright/v1/` 및 `public/licenses/vsco-upright/`다. manifest에는 고정 gain·프레임·해시·변환 정보를 기록한다. 제품 manifest는 전체 완료 후 한 번에 교체한다.
- MP3 전체 8,229,577 bytes / decoded float32 stereo PCM 120,436,768 bytes. 기본 악보는 9개 3,108,129 / 45,482,400 bytes, Normal Score 프리셋은 10개 3,670,537 / 53,722,256 bytes다. PCM 수치는 버퍼 합계이며 앱 peak 메모리가 아니다.
- `check-piano-assets.mjs`를 build 전/후 연결했다. 누락/해시/고지와 WAV·FLAC·개발용 폴더 배포 혼입을 검사한다. build 통과. Chrome/Edge 158에서 23개 decode 길이·시작 에너지 좌표·중간 offset 재생 검사 통과. Firefox/Safari/iOS, 실제 네트워크 첫 로딩·최대 메모리는 미검증이다. 현 실행 Node는 26.13.1이며 프로젝트 지정 Node 24 환경 검사는 남아 있다.
- 다음은 20.3의 2단계 레이아웃 샘플 선택·감쇠 위치 계산, 이어 공유 bank·timeout과 기존 backend 연결이다. 제품 Piano 옵션·loadingSamples는 미구현이다. 커밋·배포하지 않았다. 상세 산출물·재실행 절차는 `3.12` 24절을 따른다.

### 2026-11-29 샘플 준비 전역 busy 단순화 — 명세 반영 완료

- 최신 음색 준비 계약은 `3.12` 23절과 `2.2`의 AppBusyState를 따른다. `loadingSamples`를 `loadingScore`와 같은 전역 busy 유니온에 추가하고 기존 입력 잠금으로 편집·음색/악보/레이아웃 변경·재생/Practice를 차단한다.
- 별도 자산 상태 머신·ready 플래그·준비 중 취소/선택 변경·대상별 세대 카운터를 제외한다. 요청 선택은 지역 값, 준비 여부는 bank 조회, 진행/실패는 기존 busy/status message를 사용한다. 단일 준비 토큰과 기존 playback/preview 종료 검사는 유지한다.
- 파일 로드에서 준비까지 잠금을 이어가고 최상위 작업만 해제한다. 실패 시 편집/재시도를 복구하지만 불완전한 피아노 재생은 차단한다. bank/source 경계·캐시 기본값·레이아웃 기반 집합·@p 변조·vib/trem 재시작은 유지한다.
- 문서만 수정했다. 제품 `loadingSamples`와 음색 확장은 미구현이며 다음 착수점은 기존 7단계 중 전체 자산/MP3 검증이다. 빌드·실행 검사·커밋·배포는 하지 않았다.

### 2026-11-29 레이아웃 기반 샘플 준비·주법 재시작 단순화

- 사용자 지시로 준비용 이벤트 음정 순회를 제거하고 레이아웃 전체 note 행에서 샘플 집합을 결정한다. 재생/preview 집합 구분, 셀 편집·트랙·preview 설정 변화에 따른 샘플 재준비도 제외한다. 현재 기준은 `3.12` 22절이다.
- vib/trem은 재개 시 다시 시작한다. 감쇠 위치는 기본 음정/cent/gliss 경로의 면적으로 계산하고 vibrato 미세변동은 제외하는 근사 기본안이다. 과거 위상 복원·1ms 수치 적분 요구를 제거했다.
- 사용자 후속 확정: @p도 이벤트 순회/추가 다운로드 없이 현재 레이아웃 준비 집합 내 nearest root를 음정 변환한다. cent 경계에도 같은 규칙을 적용하며 동률이면 낮은 root다. 이전 레이아웃의 LRU 잔여 샘플이나 다운로드 완료 순서는 선택에 영향을 주지 않는다. `3.12` 11.2·14.1·22.3의 선택/검사 기준을 갱신했고 확인 대기는 해소됐다.
- 문서만 변경했으며 제품 구현/테스트/자산 추가/커밋/배포는 하지 않았다. 음원 자산/MP3·캐시 기본값·기존 backend 재사용은 유지한다.

### 2026-11-29 음색 구현안 단순화 — 명세 반영 완료

- 사용자 요청으로 `3.12` 16·20절의 파일 표와 신규 21절에 기존 backend 확장/재사용 기준을 반영했다. 신규 런타임 TS 파일은 sample_bank·sample_playback_path·app_timbre_binding·audio_preferences 4개를 기준으로 한다. 자산/검사 파일은 별도이며 절대 최소 파일 수 보장은 아니다.
- 별도 timbre_catalog는 bank에 포함하고 sample_backend/audio_backend_factory는 만들지 않는다. 기존 oscillator_backend 안에서 source 종류를 분기하고 context·출력/gain·voice 수명을 공유한다. 기존 생성 진입점과 oscillator 동작은 보존하며 전역 AudioContext 통합은 제외한다.
- 실제 코드 대조 결과 vib LFO와 trem gate는 재개 구간에서 원래 위상 보완이 필요하다. sample 최소 길이/hard end·source 자연 소진 정리 및 재생/preview 동시 후보 교체도 확인 대상으로 명시했다. 기존 함수를 그대로 복사해 완료로 보지 않는다.
- 7단계 순서는 유지하고 4단계에서 oscillator 회귀 확인 후 sample 경로를 추가한다. 다음은 여전히 전체 자산 준비다. 이번은 명세/계획 판단만 수행했고 구현·테스트·커밋·배포는 하지 않았다. 2.3과 개발 로드맵의 재개 안내도 연결한다.

### 2026-11-29 VSCO MP3 배포 기준·구현 계획 수립

- 사용자 청취에서 FLAC/MP3/Opus의 큰 차이가 없음을 확인했고, 호환성 우선 MP3 방향으로 구현 계획을 요청했다. `3.12` 20절에 VSCO dyn2/rr1 23개·MP3 192 kbps CBR/44.1 kHz/stereo 단일 배포, 무손실 원본 보관, 파형 fallback·재시도 및 7단계 계획을 정리했다. 이전 포맷 미결정/청취 대기는 이 결정으로 대체한다.
- 순서: 자산 검증 → 선택/재개 경로 계산 → 공유 bank → sample backend → scheduler 원본 이벤트 전달 → 앱/Tone/선호/preview → 실연/배포 준비. 1단계가 다음 착수점이다. 현재 재생/preview의 oscillator 직접 생성, 즉시 wave 변경, 잘린 scheduler 이벤트를 실제 코드에서 대조했다.
- 필요한 샘플만 준비, fetch 3/decode 1, 미사용 PCM 32 MiB, 준비 중 시작 차단·편집 허용과 늦은 preview 생략을 유지한다. 초기 23개 전부 준비 가능성과 전체 메모리 별도 계측을 명시했다.
- 이번은 문서 계획만 작성했으며 제품 구현/전체 음원 준비/테스트/커밋/배포는 하지 않았다. 제품 기준은 glow 최적화 원본 `137b710` / 공개 배포 `aed2688`을 유지한다.

### 2026-11-29 glow 최적화 실연 확인·배포 완료 / 음색 청취 재개

- 사용자가 지연 소멸을 확인하고 즉시 배포를 요청했다. 원본 main `137b710`, 배포 저장소 main `aed2688`에 제품/검사 3파일을 커밋·푸시했다. [Pages Actions 46208805717](https://github.com/B935342LYS/spredtest/actions/runs/46208805717)의 build/deploy 모두 success다. 아래 로컬 미배포 기록은 이전 상태다.
- 배포 사본 build·test:game·test:audio·test:youtube 통과. 공개 JS `index-BQ6h6qvr.js`와 CSS `index-BFH_hHNI.css`는 raw 템플릿 줄바꿈 차이 정규화 후 로컬 검증 산출물과 일치한다. 공개 Settings 키보드 선택·3개 화면 폭·저장 복원·한영 매뉴얼과 브라우저 예외 없음도 확인했다. 롤백 기준은 직전 배포 `a63b6ea`다.
- 현재 다음 작업은 VSCO 손실 압축 사용자 청취다. 로컬 `/dev/timbre-audition/codec.html` HTTP 200 확인, 서버 없는 `codec-portable.html`도 유지한다. 청취본·음색 구현은 이번 제품 배포에 포함하지 않았다. 기존 미커밋 문서/음색 도구를 보존했다.

### 2026-11-29 Practice glow 성능 수정 — 로컬 검증 완료·미배포

- 사용자 요청으로 음색 청취 작업에서 잠시 돌아와 악보 후반 glow 프레임 드랍을 조사했다. 현재 후속 기준은 `3.13` 20절이다. 파티클 만료/48개 제한은 정상이며, 입자별 DOM 읽기·쓰기 교차에 따른 반복 동기 레이아웃과 상태/스크롤 중복 draw를 확인했다.
- `game_hit_effect.ts`는 화면 값을 한 번 읽어 공유하고 명중 전후 draw를 한 번으로 줄였다. scroll/resize는 RAF에 합친다. `main.ts`는 pitch/점수만 바뀌는 setState에서 위치 갱신을 반복하지 않는다. 외형·수명·발생 빈도·판정/저장 계약은 유지한다.
- 합성 1,200프레임 비교에서 glow LayoutCount 59,685→1,400, 처리 시간 약 2.1초→0.26초. 실제 연주 FPS가 아니며 시작/후반만의 악화는 재현되지 않았다. build·test:game 및 Settings/117개 표시 검사 통과. 20분 분량의 가상 판정에서도 DOM 49/RAF 1 이하, 마지막 만료 후 모두 회수됐다.
- 중복 판별 이력은 이벤트별 숫자 기록이며 파티클 잔존과 구분한다. 실제 문제 악보·기기에서 후반 재검증이 남아 있다. 제품 로컬 수정만 완료했고 커밋·배포하지 않았다. 음색의 사용자 청취 대기는 아래 기록대로 유지한다.

### 2026-11-29 손실 압축 청취본 준비 완료 — 사용자 청취 대기

- 기존 `dev/timbre-audition/index.html`에서 `codec.html`로 이동해 동일 VSCO A2~A5의 FLAC / MP3 192 CBR / Ogg Opus 목표 128 VBR을 비교할 수 있다. `codec-portable.html`은 음원·고지를 내장해 직접 열린다. 아래 비교본 미준비 기록은 이전 이력이다.
- 기존 설치 FFmpeg 8.1로 원본 WAV에서 각각 인코딩했다. 사용자 WAV/FLAC을 보존했고 4개 합계는 FLAC 7,328,717 / MP3 1,675,356 / Opus 1,033,297 bytes다. 설정·해시는 `codec-manifest.json`, 재준비는 `prepare-codecs.mjs`에 기록했다.
- FLAC 기준 동일 gain, 개별/순차/역순/두 형식 재생, 기존 6주법과 ±2반음/±1옥타브 이동을 제공한다. Chrome 12파일 decode·72개 주법 출력·정지/순서·4개 화면 폭·오프라인 실행, 기존 악기 비교 48개 출력 및 정식 build 통과.
- 다음은 사용자 청취 후 포맷/bitrate 후보를 좁히고 대상 브라우저·padding/재개 좌표를 검증하는 단계다. 포맷 채택·전체 23개 준비·제품 구현·커밋·배포는 하지 않았다. 이후 아래 인수인계의 유지 결정과 `3.12` 10~19절을 따른다.

### 다음 대화 재개점 — 2026-11-29 음색 배포 포맷 비교 대기

아래 날짜별 기록은 이력이다. 현재 작업은 Practice 배포 이후의 **VSCO 피아노 음색 확장 명세/청취 비교**이며 제품 구현은 아직 시작하지 않았다. 먼저 [3.12](3.12-playback-timbre-spec.md)의 10절 확정 범위·18절 재개점·19절 손실 압축 검토를 읽는다.

**그대로 이어받을 결정**

- VSCO 2 CE Upright Piano 채택, CC0. dyn2/rr1 23개로 A0~C8을 매핑한다. 사용자가 언급한 36개는 향후 규모 가정이며 실제 채택 세트를 늘린 결정은 아니다.
- 기존 파형 유지, 악보 전체/편집 미리듣기 공통 음색, 모든 기존 주법 지원, 피아노 자연 감쇠 유지.
- 최초 sine·선택 저장, 정지/일시정지에서만 변경, 감쇠 위치를 보존한 pause/seek 재개, 현재 악보/미리듣기에 필요한 샘플만 준비.
- 배포 포맷은 FLAC으로 확정된 상태가 아니다. 무손실 원본을 유지하면서 MP3/Opus와 용량·주법 청감·브라우저 호환성을 비교한다. MP3 192 kbps / Ogg Opus 128 kbps는 다음 비교 권장안이며 채택 완료가 아니다.

**준비된 파일과 검사 범위**

- `regression-code/dev/timbre-audition/`의 README·manifest·원본 고지·청취 페이지. 현재 UI는 VSCO 대 Salamander 비교용이며 codec 간 비교 UI는 아직 없다.
- `samples/`에는 VSCO A2/A3/A4/A5 WAV 4개와 사용자가 만든 같은 이름의 FLAC 4개, Salamander 원본 FLAC 4개가 있다. MP3/Opus는 없다. VSCO 4개는 18.40→7.33 MB(60.18% 감소), 원본 rate/bit depth/channels/길이 및 디코딩 PCM 전체 일치를 검증했다.
- `portable.html`은 FLAC 8개와 고지를 내장한 약 18.08 MB의 오프라인 청취본이다. 파일 직접 열기가 가능하다. 로컬 서버는 세션 간 유지된다고 가정하지 않는다. `regression-code/`에서 `npm.cmd run dev -- --port 5197 --strictPort`, URL `/dev/timbre-audition/`. 포트가 사용 중이면 기존 서버를 먼저 확인한다.
- `prepare.mjs`는 검증된 수동 VSCO FLAC이 있어야 portable을 다시 만든다. 음원과 portable은 해당 폴더 `.gitignore`로 추적 제외되므로 다른 checkout에 자동 복원되지 않는다. 사용자 변환본을 삭제하거나 덮어쓰지 않는다.
- 이전 검사: 원본/FLAC PCM 동일성, 48개 오디오 출력 조합, A/B/B/A·정지·4개 화면 폭·오프라인 실행 및 정식 build 통과. 손실 압축 청감·decode/padding·재개 위치·Safari/iOS 검증을 마친 것은 아니다. 임시 검사 스크립트/JSON은 `.agents/tmp/`에 있으며 참고용 로컬 산출물이다.

**다음 작업 순서**

1. 현재 4개 WAV/FLAC과 새로 추가된 압축 파일 유무를 확인한다. 사용자는 변환 프로그램을 보유하지만 제품명/설정은 아직 확인하지 않았다. ffmpeg/opusenc 등을 설치하거나 손실 변환한 상태로 가정하지 않는다.
2. 무손실 원본에서 각각 MP3 192 kbps와 Ogg Opus 목표 128 kbps를 만드는 비교안을 구체화한다. 인코더/버전/설정/실제 용량을 기록하고, 동일 VSCO 음원에서 codec만 바뀌도록 청취본을 확장한다. 다른 손실 파일을 다시 손실 변환하지 않는다.
3. 같은 음량의 기본음·주법·감쇠·음정 변조 청취와 실제 Web Audio decode/타건 시작점/padding/seek 위치를 확인한 후 사용자와 배포 포맷/bitrate/fallback을 정한다. 필요 샘플 로딩과 PCM 캐시는 손실 압축 여부와 무관하게 유지한다.
4. 그 뒤 나머지 19개 자산 준비·전수 검증 → 순수 발음 계획 → bank/backend → scheduler → 앱 연결 → 청취/배포 검증 순서로 진행한다. MIDI import 전체 구현이나 셋잇단 미니 악보로 자동 전환하지 않는다.

**Git/배포 상태**

- 원본 main HEAD `488af02`, 제품 구현 커밋 `64d0f7e`. 음색 관련 문서 변경과 `dev/timbre-audition/` 청취 도구는 현재 미커밋이다. 이 인수인계 갱신도 커밋/푸시하지 않는다.
- 공개 배포는 `spredtest` main `a63b6ea`(Practice 효과·Settings·점수 패널)이며 배포 작업 트리는 clean이다. 음색은 미배포다. 사용자 요청에 따른 다음 대화 재개를 기다린다.

### 2026-11-29 VSCO FLAC 채택·상세 구현 명세 정리

- 최신 후속: 사용자 요청으로 배포 포맷을 MP3/Opus까지 재검토한다. VSCO와 사용자 흐름 4건은 유지하며, 다음 단계는 현재 4개 음원의 FLAC / MP3 192 kbps / Ogg Opus 128 kbps 비교다. 23개 전체 추가 준비는 포맷 선정 뒤 진행한다. 36개는 향후 규모 가정이며 현재 23개 세트를 바꾼 결정이 아니다. 원음/주법·decode 지원·padding과 재개 위치 검증은 `3.12` 19절을 따른다. 손실 인코딩/제품 구현은 아직 하지 않았다.
- 사용자가 VSCO 2 CE Upright Piano FLAC을 첫 음색으로 채택했다. dyn2/rr1 23개로 A0~C8을 매핑하고, 기존 파형·악보 전체 공통 음색·모든 주법·피아노 자연 감쇠를 유지한다. 현재 변환/검증 완료 자산은 A2~A5 4개이며 나머지 19개는 준비 전이다.
- 사용자 답변 4건 확정: 최초 sine·선택 저장, pause/seek 시 진행된 감쇠 위치에서 재개, 정지/일시정지에서만 음색 변경, 현재 악보/편집 미리듣기에 필요한 샘플만 준비. 자세한 계약·파일/함수 책임·실패/캐시/검증 순서는 `3.12` 10~18절이다.
- 구현 경계는 audio backend/scheduler 내부 계약·app 재생/preview/UI·선호 저장·정적 자산이다. 원본 schedule event를 sourceContext로 전달하여 샘플 위치를 계산하고 parser/analyzer/ScoreFile은 유지한다. 기존 oscillator의 Hz 선형 재생과 scheduler의 MIDI 선형 중간 진입 차이는 `3.12` 13.3절에 기록했으며 oscillator 보간 교정은 별도 범위다.
- 상세 명세 정리 시점에는 제품 구현/자산 추가 다운로드/커밋/배포를 하지 않았다. 후속 결정으로 현재는 4개 샘플의 손실 압축 비교가 우선이며, 포맷 선정 뒤 23개 전수 준비 → 순수 발음 계획 → bank/backend → scheduler → 앱 → 청취/배포 준비 순서로 진행한다. 공개 배포는 `a63b6ea`를 유지한다.

### 2026-11-29 샘플 음색 확장 논의·피아노 후보 청취 준비

- 후속: 사용자 VSCO 선호 및 수동 WAV→FLAC 변환본 4개 확인. 18.40→7.33 MB(60.18% 감소), 44.1 kHz·24-bit·스테레오·길이 보존과 디코딩 PCM 전체 일치를 검증했다. 청취본/portable은 VSCO FLAC을 재생하며 원본 WAV는 보존한다. 변환본 해시·출처와 재준비 규칙은 `3.12` 9.1절 및 청취본 README를 따른다.
- 사용자 선택: PeriodicWave 대신 샘플 기반 음색, 악기별 물리적 제한과 무관한 공통 주법 지원, 피아노의 자연 감쇠 유지. 다음은 두 후보 기본음/주법의 비교 청취 후 자산 선정이다. 악보 전체 공통 음색 범위를 유지하며 셋잇단 미니 악보는 후속 논의로 둔다.
- `regression-code/dev/timbre-audition/`에 VSCO 업라이트(CC0) / Salamander 그랜드(CC BY 3.0)의 같은 A2~A5 음을 비교하는 로컬 페이지를 준비했다. 6개 모드·2/4마디·템포·고정 음량 보정·A/B/B/A·정지 지원. `prepare.mjs`로 음원/고지를 검증하고 서버 없이 여는 `portable.html`을 생성한다. 실제 음원 8개는 로컬에만 두며 제품 코드·배포본·의존성을 변경하지 않았다.
- Chrome에서 48개 오디오 렌더·음역/주법·예약/정지·4개 화면 폭·오프라인 실행을 검증했다. 감쇠의 청감과 최종 후보는 사용자 확인 대기다. 상세 확정 요구와 출처·검증 한계는 `3.12` 9절 및 청취본 README를 따른다. 공개 배포는 아래 `a63b6ea`를 유지한다.

### 2026-11-29 Practice 판정 이펙트·Settings·점수 패널 배포 완료

- 사용자 배포 승인에 따라 원본 `SPRED` main `64d0f7e`, 배포 저장소 `spredtest` main `a63b6ea`에 커밋·푸시했다. [GitHub Pages Actions 46162682095](https://github.com/B935342LYS/spredtest/actions/runs/46162682095)의 build/deploy 모두 성공했으며 [공개 사이트](https://b935342lys.github.io/spredtest/) 반영을 확인했다.
- 최종 효과는 40×21px 우측 그라데이션과 glow의 느린 방사형 불티다. Perfect/Ok는 성공 장식, Bad/Miss는 띠만 표시한다. Settings의 off/simple/glow·offset 즉시 저장, 한영 매뉴얼과 점수 패널 고정 크기·계열별 행 분리를 함께 배포했다. 현재 명세는 `3.13` 15~19절이며 아래 로컬·미배포 기록은 당시 이력이다.
- 배포본 build·test:game·test:audio·test:youtube 통과, npm audit 취약점 0개. 효과 브라우저 검사 110개와 Settings 4개 화면 폭 검사, 점수 패널 504개 조합 검사를 통과했다. 동기화한 제품 파일 18개와 양쪽 로컬 JS/CSS 산출물은 일치한다.
- 공개 JS/CSS는 이번 Actions 산출물과 바이트 단위로 일치한다. 로컬/CI JS 파일명 차이는 raw 악보 템플릿의 CRLF/LF 차이이며 이를 정규화하면 전체 일치한다. 공개 사이트에서 Settings 키보드 선택·즉시 저장·새로고침 복원·320/390/1280px 배치, 한영 매뉴얼/이미지 HTTP 200 및 브라우저 예외 없음을 확인했다.
- 직전 배포는 `0411d26`이다. 되돌릴 경우 배포 저장소의 `a63b6ea`를 revert해 재배포한다. 실제 마이크·YouTube 병행·저사양 성능 전반을 검증한 결과는 아니다. 잇단음 미니 악보는 후속 논의 대상이다.

### 2026-11-29 Practice 작은 파동·Settings 첫 버전 — 로컬 구현 완료

- 최신 판정 표시 확장: Bad/Miss도 기존 문자 색상의 빛 띠를 표시한다. 두 모드 모두 실패 판정에는 그라데이션만 사용하며 새 불티/밝은 성공 명중점을 붙이지 않는다. 이전 성공 불티는 원래 수명대로 남는다. off·scoreEligible=false 제외는 유지한다. 브라우저 110개 검사 통과. 현재 발생 기준은 `3.13` 18절.
- 최신 불티 조정: 밝기 1·번짐 4px로 복원, 수명 800~1200ms(전반 55% 선명/후반 45% 감쇠). 초기 속도 24~60px/s는 유지하고 감속 계수를 1로 낮춰 이동 거리를 늘렸다. 최대 48개·중력 없는 방사형은 유지한다. 작업본의 별도 띠 길이 40px 변경을 보존했으므로 현재 40×21px다. 브라우저 88개 검사 통과, 상세는 `3.13` 17절.
- 최신 외형 조정: 띠는 96×21px, 양끝과 위아래 가장자리를 그라데이션으로 감쇠한다. 불티의 중력을 제거하고 초기 속도 24~60px/s로 낮춰 사방으로 천천히 퍼지며 감속하게 했다. 수명·개수 상한은 유지하며 브라우저 85개 검사 통과. 현재 외형 기준은 `3.13` 16절이다.
- 최신 수명 변경: 사용자 Embers 이미지와 시도 승인에 따라 판정 주기와 표시 수명을 분리했다. 띠는 명중마다 밝기 갱신(60ms 유지+160ms 감쇠), glow 불티는 개별 250~400ms·4~6개 발생·최대 48개로 겹쳐 남는다. RAF 하나로 표시만 갱신하고 만료/모드 전환/정지 시 회수한다. 브라우저 81개 검사 통과. Embers 공식 저장소는 이슈용, EmbersX는 AGPL-3.0이어서 코드 복사 없이 독립 구현했다. 현재 규격·참고 출처는 `3.13` 15절이며 아래 100ms 전체 삭제 규칙은 이전 이력이다.
- 현재 최종 형태: 사용자 요청으로 우측 그라데이션(simple) / 같은 그라데이션+떨어지는 불티(glow)로 변경했다. 공통 96×10px·100ms이며 롱노트 별도 크기와 hold 성공 이력 처리를 제거했다. glow의 불티 5개는 부모와 함께 교체·만료된다. 최신 기준은 `3.13` 14절. 브라우저 63개 효과 검사 및 기존 Settings 검사를 통과했다.
- 최신 형태: 원형 확산이 산만하다는 사용자 피드백으로 세로 빛기둥으로 교체했다. 일반 10×96px·hold 후속 6×48px, 100ms·판정색·glow/simple/off는 유지한다. 구체적인 폭·높이는 첫 구현 조정값이며 `3.13` 13절을 따른다. 아래 원형 파동 기록은 이전 시안 이력이다.
- 최신 크기 조정: 사용자 요청으로 파동 지름을 두 배로 늘렸다. 일반/gliss·hold 첫 성공은 96px, hold 후속 성공은 48px다. 아래 초기 구현 기록의 48/24px를 대체하며 수명 100ms·선명도 설정은 유지한다.
- 실연 가시성 피드백 반영: 파동 선 두께 3px·초기 배율 0.55·어두운 외곽선 1px, 처음 70ms 불투명/마지막 30ms 감쇠로 조정했다. 전체 100ms·48/24px·판정 색상과 발생 조건은 유지한다.
- 후속 UI 조정: Effect Setting은 왼쪽 `off` → 가운데 `simple` → 오른쪽 끝 `glow` 순서다. 기본 glow·기존 저장 모드는 유지한다.
- 사용자 후속 구현 승인에 따라 `3.13`의 작은 파동을 구현했다. 기존 최종 scoreEligible Perfect/Ok 문자 표시 직후 100ms 파동을 표시하며 일반/gliss 48px·동일 hold 후속 24px다. 단일 노드 교체, pause/숨김 정리, 새 연습/악보 교체의 이력 초기화를 연결했다. 판정·점수·parser/analyzer·ScoreFile 계약은 변경하지 않았다.
- Settings에 glow/simple/off 3단 슬라이드를 추가했다. 기본 glow·브라우저 저장·즉시 적용이며 저장 실패 후 악보 교체도 현재 선택을 유지한다. Effects→Display offset→Input Sync 순서, Apply·진입 ms 제거, 좁은 화면 배치 보완 및 한영 매뉴얼/실제 스크린샷 갱신을 완료했다.
- build·test:game 통과. 새 `dev/test_game_hit_effect_browser.cjs`로 실제 앱의 설정 저장/재방문/키보드/저장 실패 후 악보 교체/4개 화면 폭과 파동 표시·수명·정리 경계를 검사했다. 자동 검사는 합성 판정 입력을 포함하며 실제 마이크·YouTube 병행·저사양 성능 검사는 남아 있다.
- 다음 작업은 사용자의 실연에 따른 수명·크기·glow 조정이다. 잇단음 미니 악보는 후속 논의만 진행하며 자동 구현하지 않는다. 기존 문서 변경을 보존했고 커밋·푸시·배포 사본 수정·배포는 하지 않았다. 상세 구현 기본값과 검증 범위는 `3.13` 12절을 따른다.
- 최종 검사: build·test:game, 새 파동/저장 fallback 60개, Settings 4개 화면 폭·키보드·재방문·저장 실패 유지, 기존 점수 패널 504개 조합 통과. 실제 마이크 입력으로 효과의 체감 강도를 확인하는 단계는 남아 있다.

### 2026-11-28 이펙트 명세 정리 완료 / 다음 대화 구현 재개점

- 사용자 최종 확인: gliss도 기존 scoreEligible Perfect/Ok에만 일반 48px 파동을 띄운다. Gliss! 보너스나 별도 추종 판정으로 파동을 추가하지 않는다. hold 첫 성공 48px·후속 24px, glow/simple 모두 100ms 확산, glow만 약한 빛 번짐을 유지한다.
- 사용자 요청으로 이번 대화는 문서 정리만 수행했다. `3.13` 0절 확정표·4절 연출·7절 설정·8절 모듈/함수·9절 구현 기본안·10절 충돌 정리·11절 재개 절차를 기준으로 다음 구현을 시작한다. 오래된 체크박스/boolean·250ms 중첩·gliss 별도 판정 제안은 재적용하지 않는다.
- Settings는 Effect Setting의 glow/simple/off 3단 슬라이드→Display offset→Input Sync 순서, 전부 즉시 적용·저장, Apply·진입 ms 제거다. 기존 점수 패널 소형화·계열별 줄 분리와 높이 안정성을 유지한다.
- 초기 glow 대응·단일 노드 교체·OS 자동 전환 미추가 등은 사용자 확정과 구분한 구현 기본안이다. 실제 코드에서 hold 식별 입력·session 소유권·pause/clear 수명을 점검한 뒤 연결한다. 기존 sample DTO에 hold 속성이 있다고 가정하지 않는다.
- 제품 기준 HEAD는 `5f6c6c6`이다. 이펙트 controller·Settings 3단 UI는 미구현이고 비교 HTML은 제품이 아니다. 이번 작업은 문서만 변경했으며 빌드/테스트·커밋·배포를 하지 않았다. 다음 대화에서는 현재 git 상태를 다시 확인하고 설정→controller/CSS→sample/수명→검증/매뉴얼 순으로 진행한다.

### 2026-11-28 simple 확산·hold 반복 크기 확정 — 명세 갱신

- 사용자 답변: simple에도 최소한의 확산을 적용한다. glow만 제외하고 기존 100ms 수명은 유지한다. hold 첫 성공 최대 48px·후속 성공마다 24px 반복안을 승인했다.
- gliss 중간은 일반 파동과 같게 한다는 후속 답변을 `3.13`에 반영했다. 크기는 일반 48px로 해석하고, 발생은 일반 Perfect/Ok만인지 별도 Gliss! 보너스도 포함하는지 확인 중이다. 새로운 gliss 성공 판정 로직을 임의로 추가하지 않는다.
- 문서만 갱신했으며 제품 구현·빌드/테스트·커밋·배포는 하지 않았다.

### 2026-11-28 Effect 3단 모드·glow·긴 이벤트 반복 방향 확정 — 명세 갱신

- 사용자 결정: 약한 glow, 화면 기준 최대 지름 48px, Effects→Display offset→Input Sync 배치, Settings 진입 ms 제거를 채택했다. 체크박스 대신 `Effect Setting : glow / simple / off` 3단 슬라이드로 동작 줄이기 선택을 통합한다. 선택 즉시 적용·저장과 Apply 제거는 유지한다.
- hold·gliss 모두 긴 이벤트의 작은 파동 반복을 추가한다. `3.13`을 갱신하고 boolean 설정/함수 계획을 mode 타입·load/save·setMode 계약으로 대체했다. simple의 정적/확산 여부, 반복 크기, gliss 중간의 별도 성공 경로는 추가 협의한다.
- 기존 일반 sample은 NoteEvent 대상이고 Gliss!는 별도 보너스 경로이므로 기존 DTO만으로 모든 gliss 중간 파동이 자동 해결된다고 단정하지 않는다. 제품 구현·빌드/테스트·커밋·배포는 하지 않았다.

### 2026-11-28 파동 100ms·판정 색상·Settings 즉시 적용 확정 — 명세 갱신

- 사용자 결정: 파동은 우선 100ms에 사라지고 실사용 후 조정한다. 색상은 기존 판정 문자와 동일하게 한다. glow 여부는 검토 중이다. 이전 250ms·3개 중첩안은 미채택이다.
- Effect뿐 아니라 Practice의 Input Sync·Display offset도 변경 즉시 적용·저장하고 Apply를 제거한다. 현재 코드의 두 offset setter는 이미 즉시 저장하며 Apply는 시험 종료·닫기만 수행함을 확인했다. YouTube offset 정책 변경은 포함하지 않는다.
- `3.13` 발생/설정/모듈/검증 항목과 `3.2` 13.3절의 후속 정책을 갱신했다. 크기·glow·동작 줄이기·Settings 세부 배치 등 잔여 협의를 이어간다. 제품 코드·빌드/테스트·커밋·배포는 수행하지 않았다.

### 2026-11-28 명중 이펙트 모듈 계획·발생 주기 확정 — 명세 갱신

- 사용자 커밋 완료 보고와 로컬 HEAD `5f6c6c6 Practice Mode UI 줄바꿈 문제 개선`을 확인했다. 아래 UI 변경의 미커밋 기록은 당시 상태이며 배포는 이번 작업에서 하지 않았다.
- 사용자가 전용 `game_hit_effect.ts` controller·DOM/CSS·기존 설정 저장 확장·판정 연결 방향에 동의했다. `3.13` 8절에 함수/책임/기존 수정 모듈/구현 순서를 기록했다.
- 새 결정: 최종 성공 판정의 문자 갱신 시점과 파동 발생을 일치시킨다. 기존 약 0.1초 score-time 판정 간격과 문자 유지 500ms는 별개다. 긴 음만 독립 주기로 줄이거나 200ms 제한을 두는 이전 제안은 대체했다. Perfect/Ok 파동, Bad/Miss·보너스는 기존 문자 유지 방향이다.
- 남은 협의는 지속 시간/중첩, 크기/색상, Effect 저장 적용 시점, 동작 줄이기 대응, Settings 세부 배치다. `3.13` 9절에 기록했다. 제품 구현·테스트 실행·커밋·배포는 하지 않았다.

### 2026-11-28 Practice 상세 판정과 주법 보너스 줄 분리 — 로컬 구현 완료

- 사용자 확인 후 Perfect/Ok/Bad/Miss와 Gliss/Vib/Trem을 별도 행 그룹으로 나눴다. 제품 변경은 `index.html`의 그룹 분리뿐이며 기존 10px·4자리·78×20px 캡슐과 핵심 표시 크기는 유지한다.
- `build`(타입·라이선스 포함)와 기존 브라우저 504개 조합 검사 통과. 두 그룹의 4/3개 구성과 세로 분리도 검사했다. 숫자 갱신에 따른 크기 변화는 없다.
- 직전 배치와 비교해 320/390/1024/1280/1920px에서는 높이가 같았다. 768/900px에서는 이전에 같은 줄을 공유하던 두 계열이 분리되어 메뉴가 약 13px 높아졌다(기존 compact 배율 적용 후). 모든 화면에서 줄 수가 같다고 보장하지 않는다.
- 로컬 구현이며 커밋·배포는 하지 않았다.

### 2026-11-28 Practice 상세 표시 소형화 — 로컬 구현 완료

- 사용자 후속 결정: 진단 정보는 표시하지 않고 상세 판정 7개는 유지하되 작은 고정 캡슐로 줄인다. `index.html`에서 진단 행을 hidden으로 숨기고 Perfect/Ok/Bad/Miss/Gliss/Vib/Trem을 한 그룹, Accuracy/Timing/Combo/Score를 핵심 그룹으로 모았다.
- 상세는 10px 글자·4자리(28px) 숫자 공간·78×20px 캡슐·4px 간격이며 핵심은 12px와 이전 예약 폭을 유지한다. 숫자가 넘으면 전체 값을 유지하며 글자만 축소한다. 이전 단계의 모든 횟수 6자리 정책은 상세 7개에 한해 대체된다. 마이크 분석·판정·결과창은 유지한다.
- `build`(타입·라이선스 포함), `test:game` 통과. `.agents/tmp/check-practice-panel-size.cjs`에서 7개 폭·2테마·3난이도·12값의 504개 모의 UI 갱신 조합 통과. 고정 치수·진단 숨김·전체 문자열·숫자 넘침 없음·메뉴/악보 경계 불변·pageerror 0 확인.
- 높이 900px의 동일 브라우저 조건에서 직전 구현 대비 악보 영역 높이는 390px 폭에서 582.625→635.109px(약 +52px), 1280px에서 560→646px(+86px). 390/1280px 화면도 확인했다. 실기기/실제 마이크 연주 검증은 아니며 작은 화면은 기존 compact 배율을 유지한다.
- 변경 경계는 HTML/CSS 및 app/game 표시 인자뿐이다. 사용자 확인 전 로컬 상태로 두었으며 커밋·배포는 하지 않았다. 이펙트/Settings는 별도 미구현이다.

### 2026-11-28 Practice 점수 표시 폭 안정화 — 로컬 구현 완료

- 사용자 보고: 숫자 모양·자릿수 증가로 캡슐이 넓어져 줄바꿈되고 메뉴·악보 높이가 연주 중 변했다. 사용자 선택은 전체 숫자 유지·표시 공간 사전 예약이다.
- `playback.css`에서 숫자 고정 폭·캡슐 내부 줄바꿈 방지·줄 높이를 설정했다. `game_ui.ts`는 6문자(총점 10문자) 예약보다 긴 문자열만 글자 크기를 줄이며 작은 값에서는 복구한다. 숫자 축약이나 점수 계산 변경은 없다. 마이크 진단 표시도 같은 폭 변화 원인을 방지하도록 예약했다.
- 영향 경계는 app/game 표시 및 CSS다. parser/analyzer/renderer/audio/저장 계약과 Practice 판정은 변경하지 않았다. 이펙트·Settings는 여전히 미구현이다.
- `build`(타입·라이선스 포함), `test:game` 통과. `.agents/tmp/check-practice-panel-size.cjs`로 320~1920px 7개 폭·두 테마·세 난이도·8개 숫자 조합 총 336개를 확인했다. 실제 UI 갱신 함수를 호출한 모의 Practice 상태에서 캡슐/진단/메뉴/악보 영역 경계 불변, 전체 숫자 보존, 텍스트 넘침 및 pageerror 없음을 검사했다. 실제 마이크 연주·실기기 검증과는 구분한다.
- 작은 숫자일 때도 공간을 선점하므로 기존 초기 화면보다 메뉴가 높아질 수 있다. 극단적으로 긴 값은 축소 표시한다. 커밋·배포는 하지 않았으며 다음은 사용자 화면 확인이다.

### 2026-11-28 Practice 시안 선택과 설정 정책 — 최신 재개점

- 파동/입자/음표 강조의 무음 비교 시안을 만들었다. 호스트 전환 버튼이 보이지 않는 사용자 보고에 따라 시안 상단에 직접 전환 버튼을 추가했다. 파일은 `.agents/visualizations/practice-hit-concepts.html`이며 제품 코드와 별개다.
- 사용자가 작은 파동을 선택했다. 기존 Sync 팝업에 Effect 활성/비활성 체크박스를 추가하고 범용 이름으로 변경하도록 요청했다. 후속 답변은 기본 켜짐·선택 저장이다.
- `3.13` 7절에 요구를 기록했다. 이름은 Settings를 권장하며 진입 버튼/제목 통일, Effect 즉시 적용·저장, 기존 판정 문자/dot 및 보정 시험 유지, 설정 수명·저장 오류·검증 항목은 상세 제안으로 구분했다.
- 이번에는 문서만 갱신했다. 제품 코드·빌드/테스트·커밋·배포는 하지 않았다. 다음은 남은 연출·UI 세부 정책 확정 후 구현이다. 아래 시안 미선택 기록은 당시 이력이다.

### 2026-11-28 졸업전시 종료 / 사용자 피드백 기반 명세 작성 — 최신 재개점

- 사용자 확인으로 졸업전시회가 종료되었으며 구현 준비를 위한 명세 작업을 재개한다. 이번 요청은 MIDI 보충·공통 음색·Practice 명중 이펙트 세 문서 작성이다. 과거 후보 전체를 자동 착수하거나 제품 코드를 변경하지 않는다.
- MIDI `3.11` 6.18: 현재 레이아웃 유지/전 음역 생성 선택권을 추가했다. 사용자 답변으로 기존 레이아웃에 없는 음은 제외 내역 확인 후 가져오기로 확정했다. 현재 레이아웃 유지의 기본 선택·snapshot·다중 string/행 대응·전부 제외 시 처리 등은 제안으로 구분했다. 기존 note 짝짓기·입력 오류 등 미확정 정책도 남아 있다.
- 음색 `3.12`: 사용자 답변으로 전체 트랙 공통 음색부터 추가한다. 피아노를 중심으로 합성/샘플/backend 비교, 재생·미리듣기 일치, 로딩 수명·주법 지원·자산 라이선스·검증 기준을 작성했다. 실제 음색 목록·자산·backend는 미선정이다.
- Practice `3.13`: 사용자 답변에 따라 시안 비교 초안만 작성했다. 작은 파동·짧은 입자·음표 강조를 비교하며 판정/점수 유지, sample 중복 방지·긴 음·수명·부하 제한은 제안이다. 최종 시안이나 기본값을 확정하지 않았다.
- 2026-11-02 전시 준비 중단 지시와 10절 요약의 당시 다음 작업은 이번 명세 재개 범위에서 대체한다. `1.0`, `3.1`, `3.3`, `4.3`에 새 방향을 연결했다. 제품 기준은 아래 11월 22일 배포 기록이며 새 구현·의존성 설치·빌드/테스트·커밋·배포는 수행하지 않았다.

### 2026-11-22 터치 지우개와 Tuplet 슬롯 너비 조정 배포 완료 — 최신 재개점

- `Default` 카드에서 터치 환경용 `Eraser` 버튼을 모드 드롭다운 오른쪽에 배치하고 높이와 글자 크기를 맞췄다. 한 번 탭하면 기존 지우개 도구가 선택되고 버튼에 선택 상태가 표시된다.
- `Tuplet` 카드의 슬롯 7개가 카드 너비를 균등하게 나누도록 고정 최소 너비를 제거했다. 창을 줄여도 마지막 슬롯이 `Edit Actions` 영역에 겹치지 않는다.
- 작업본 `ed76898`, 배포본 `0411d26`. 사용자가 작업본 동작을 확인했고 배포 사본에서 `build`와 `test:edit`를 통과했다.
- Pages 배포 성공 후 공개 사이트에서 Chrome 터치 모사(320·390·1024px)로 버튼 위치·높이, 탭 후 지우개 전환과 선택 상태를 확인했다. 마우스 환경(1280·1920px)에서는 단축 버튼이 숨겨지고, 다섯 너비 모두 슬롯 7개가 카드 안 한 줄에 배치됐다. [배포 기록](https://github.com/B935342LYS/spredtest/actions/runs/45003377418)

### 2026-11-19~21 빌드 보안 업데이트와 레이아웃 행 추가 배포

- 11월 19일 빌드 환경을 Node.js 24.22.3에 맞추고 개발 의존성을 갱신했다. 당시 `npm audit` 결과는 0건이었고 Pages 빌드에도 검사를 추가했다. 작업본 `1388b68`, 배포본 `ecc25b7`. 기존 `test:view`의 Fit Height 검사는 당시에도 실패했다. [배포 기록](https://github.com/B935342LYS/spredtest/actions/runs/44459661760)
- 11월 21일 Layout Settings의 `Add Row at Top`과 `Add Row at Bottom`으로 현재 편집 중인 string의 양끝에 바로 행을 추가하도록 변경했다. 공개 사이트에서 중간 행을 선택한 상태로 양쪽에 추가하고 새 행이 선택되는 동작을 확인했다. 작업본 `6221d29`, 배포본 `5c61d49`. [배포 기록](https://github.com/B935342LYS/spredtest/actions/runs/44896328629)

### 2026-11-17 Info 안내 및 베타 목록 잠금 배포 완료 — 최신 재개점

- 사용자 즉시 배포 요청으로 Info 안내·Examples 입력/요청 잠금과 관련 검사·서버용 소스 10개 파일을 배포 사본에 동기화했다. 복사 직후 hash 일치를 확인했고 배포용 package/lock/CI는 유지했다. 성능 측정 도구·발표 자료·기존 YouTube 문서 변경은 배포에 포함하지 않았다.
- 배포 저장소 `B935342LYS/spredtest` main에 `7e712df` (`저작권 안내 강화 및 베타 목록 접근 중단`)를 커밋·푸시했다. [Pages 실행 44021932624](https://github.com/B935342LYS/spredtest/actions/runs/44021932624)의 build/deploy 모두 success.
- 배포 사본 `build`(타입·라이선스 포함), `test:examples`, Chrome 잠금 검사 통과. 공개 주소 `https://b935342lys.github.io/spredtest/`에서도 Info 한영 상단 안내, 390px 가로 넘침 없음, 베타 입력/버튼 잠금, 재개방·통신 실패 뒤 잠금 유지, disabled 제거 후 클릭/submit 요청 차단, 공개 목록 선택과 pageerror 0을 확인했다. 공개 사이트 검사에서도 외부 manifest는 fixture로 대체했으며 실제 Supabase 차단 검증이 아니다.
- 실제 Supabase Edge Function·DB·Storage 정책은 변경하지 않았다. 배포 사본의 서버용 txt는 소스 보관이며 Supabase 자동 배포가 아니다. 기존 공개 악보 URL 차단은 별도 서버/Storage 작업으로 남는다. 직전 배포는 `701e72a`; 아래 로컬 구현 상태는 배포 전 이력이다.

### 2026-11-17 Info 안내 강화 및 베타 목록 제공 중단 — 로컬 구현

- 사용자 요청으로 Info 최상단에 한영 강조 안내를 추가했다. 저작권 있는 곡의 악보/데이터 공유·게시·배포를 금지하고 허용 범위 내 개인 연습 용도로 사용할 것을 안내한다. 개인 이용 자체가 이용 허락을 부여하는 것은 아니라는 문구를 함께 둔다.
- Examples의 Access word와 Load Beta Test List를 초기 HTML·busy 해제·재개방에서 잠근다. dialog 클릭/submit, binding, provider의 베타 요청을 차단하고 보관 접근 단어 재사용도 막는다. 공개 예제 자동 로드·선택은 유지한다. DB 구조·데이터는 삭제하지 않았다.
- `dev/supabase_get_example_manifest_edge_function.ts.txt`에도 비공개 목록 요청을 403 BETA_ACCESS_DISABLED로 거부하는 중단 정책을 반영했다. 이것은 서버용 소스 준비이며 실제 Supabase 서버 변경이 아니다. UI/목록 잠금으로 기존 공개 Storage/외부 URL을 차단할 수는 없다. 실제 Edge Function 반영과 파일 접근 정책 확인은 남아 있다.
- `test:examples`(직접 provider 베타 요청의 fetch 미실행·공개 목록 유지), `build`(타입·라이선스 포함) 통과. `dev/test_examples_lock_browser.cjs`의 Chrome 검사에서 재개방·실패 후 잠금, disabled 속성 제거 후 클릭/submit 요청 차단, 공개 목록 선택, 한영 Info 상단·390px 가로 넘침 없음 및 pageerror 0을 확인했다. 외부 manifest는 fixture로 대체했다.
- 제품 경계는 Info HTML/CSS·Examples UI/binding/provider다. parser/analyzer/audio/저장 형식은 변경하지 않았다. 2.11에 중단 정책과 서버 적용 한계를 반영했다. 커밋·배포 및 실제 DB/Storage 변경은 하지 않았다.

### 2026-11-17 viewport 및 산출물 재사용 2×2 비교 — 로컬 검증

- `npm run bench:render`와 `dev/benchmark_render_browser.cjs`, `benchmark_render.ts/html/md`를 추가했다. 기존 Node 도구와 합성 악보·편집 명령을 `benchmark_edit_fixture.ts`로 공유한다. 제품 코드·기존 profiler·배포본은 변경하지 않았다.
- 전체 폭/viewport 렌더 단독 비교와 산출물 재사용×viewport의 네 조건 비교를 headless Chrome에서 수행했다. 부분 갱신은 산출물 재사용만 뜻하며 모든 조건에서 `renderCanvasScore`를 호출한다. layer 선택 재그리기·DOM UI·audio·이력·화면 표시 완료는 제외한다. Canvas 호출 반환 시간과 layer별 1픽셀 읽기 비용을 분리했다.
- 같은 해상도를 유지하기 위해 합성 100/500/1,000열, zoom/DPR 1, viewport 1,008px·overscan 252px를 사용한다. 9,000열 전체 Canvas의 해상도 축소가 개입하는 비교는 하지 않는다. 4회 워밍업·조건별 32회 순서 회전 측정, 결과 동일성·원본 보존·비축소·화면 근사 비교를 통과했다. 화면 픽셀은 완전 동일하지 않다. 1,000열에서 평균 0.056/255 수준의 차이를 발견해 PNG를 확인했고, 검증 기준과 한계를 안내 문서에 기록했다.
- 결과 경로: `.agents/tmp/render-benchmark-2026-11-16T23-37-11-684Z/`(UTC 폴더 시각). viewport/네 조건/둘 다 없음 대 둘 다 있음 CSV와 원시 JSON을 생성했다. 1,000열 렌더 단독 시작 위치 중앙값은 3.55→0.50ms, 단일 셀 편집+Canvas 명령 제출은 6.05→1.30ms였다. 해당 편집의 최소 읽기 포함 중앙값은 43.80→4.10ms이며 실제 화면 지연으로 해석하지 않는다.
- `build`(타입·라이선스 포함), `test:partial` 통과. 측정 중 다른 빌드/테스트를 실행하지 않았다. 실제 곡·시연 노트북·사용자 입력 지연은 미측정이며 이전 Node 수치와 합산하지 않는다. 커밋·배포하지 않았다.

### 2026-11-17 발표용 편집 산출물 비교 도구 추가 — 로컬 검증

- `regression-code/dev/benchmark_edit_rebuild.ts`와 `npm run bench:edit-rebuild`를 추가했다. 실행·해석 안내는 같은 디렉터리의 `benchmark_edit_rebuild.md`다. 제품 동작·기존 profiler·배포본은 변경하지 않았다.
- 현재 코드의 전체 재계산과 산출물 재사용을 비교한다. 양쪽 모두 셀 변경·인덱스 생성·파싱/분석/renderInput 생성까지 포함하고 Canvas draw·DOM·audio·이력·초기 로드는 제외한다. Node 계산 시간이며 과거 버전 대비 개선 또는 화면 반응속도로 해석하지 않는다.
- 합성 100/1,000/9,000열, 동일한 세 트랙의 gliss/tuplet/hold/vib/trem 패턴에서 단일 셀·32셀·전체 트랙·BPM 편집 12조건을 검사한다. 전체/재사용/실제 앱 경로의 산출물 동일성, 원본 보존, 무변경·fallback 거부를 확인한 뒤 10쌍 워밍업·51쌍 AB/BA 교대 측정한다. 원시 표본·중앙값·P95·환경을 JSON, 비교표를 CSV로 저장한다.
- `build`(타입·라이선스 포함), `test:partial` 통과. 첫 검증 실행 이후 다른 검사와 겹치지 않게 재측정했다. 결과: `.agents/tmp/edit-rebuild-2026-11-16T23-27-54-908Z/`(폴더 시각 UTC, 한국 날짜 11월 17일). 9,000열 중앙값 전체/재사용은 단일 셀 148.294/38.110ms, 32셀 148.827/38.006ms, 전체 트랙 153.378/157.209ms, BPM 149.565/1.938ms였다. 전체 트랙에서는 느려지는 결과도 그대로 기록했다.
- 위 수치는 현재 PC의 합성 입력 측정이며 실사용 악보·브라우저·시연 노트북 측정이 아니다. 발표에 사용할 때 범위를 명시하고 시연 환경에서 재측정한다. 실제 악보 비교는 그 악보에 맞는 고정 편집 사례 선정이 필요하다. 커밋·배포하지 않았다.

### 2026-11-16 첫 사용 안내 UI — 배포 완료

- 사용자 승인 문구로 한국어·영어 첫 사용 안내를 구현했다. 한국어는 “SPRED 고유 형식”으로 명시하며, 전용 JSON, 예제 또는 직접 편집 시작, 저장/불러오기, 매뉴얼 경로를 안내한다.
- 브라우저 언어로 초기 언어 선택, 안내 안의 언어 전환, Help → Introduction 재열기 지원. 닫기 또는 Escape 시 localStorage 확인 기록을 남기며 다음 방문부터 자동 표시를 생략한다. 저장소 차단 시에도 앱을 사용할 수 있다.
- 변경 경계는 앱 UI 및 안내 확인 여부 저장에 한정한다. parser/analyzer/renderer/audio 및 악보 형식은 변경하지 않았다. 상세 동작은 2.11의 첫 사용 안내 추가 절을 따른다.
- 개발본 build(타입 검사·라이선스 검사 포함)와 Chrome의 최초 표시, 한영 전환, 확인 후 새로고침 생략, Help 재열기, Escape, 375px 모바일, 안내 저장소 차단 검사를 통과했다. 사용자 확인 후 창 폭을 820px로 확대하고 Help 메뉴명을 Introduction으로 확정했다. 개발본 `ea9715b`, 배포본 `701e72a`에 `첫 사용 안내 추가` 커밋·푸시 완료. Actions `43887455730` 성공 및 공개 사이트에서도 동일 브라우저 검사를 통과했다. 양쪽 빌드의 JS/CSS 파일명이 일치한다.
- 직전 라이선스 페이지의 내부 개발명 제거는 개발본 `fdf7bff`, 배포본 `1e0a714`로 배포 완료했다. Actions `43791360884` 성공과 공개 페이지 문구 반영을 확인했다. 전송 패키지는 이전 시점 스냅샷으로 이 변경들과 첫 사용 안내를 포함하지 않는다.

### 2026-11-16 발표 제출 완료 / 전시용 노트북 준비 — 최신 재개점

- 사용자 확인: 최종 발표 영상의 준비와 제출을 완료했다. PPT 31쪽과 대본의 기술 검토를 진행했고, 사용자가 약 14분 발표를 목표로 대본을 축약했다. 실제 발표 시간은 별도로 측정하지 않았다. 에이전트는 PDF 원본을 수정하지 않았으며, 마지막 교정 제안의 최종 반영 여부는 확인하지 않았다.
- 발표 자료 경로: `1. 개발문서/졸업전시 준비/최종발표 ppt/`. 이전 패키지에는 `1. 개발문서/졸업전시 준비/영상/`의 `전시회 발표 1920p.mp4`, `최종발표.pdf`, `최종발표 풀대본.pdf`를 넣었다. 이 파일들과 실제 제출본의 동일성은 사용자 확인 사항이다.
- 성능 설명: 코드·과거 대화·실험 자료를 조사했으나 서로 다른 측정 구간을 단일 전후 수치로 합치지 않았다. 최종 검토 대본은 구체적 ms 비교 대신 부분 갱신의 분석 결과 재사용과 viewport/overscan 기반 그리기 범위 축소를 설명한다. 이번 작업에서 성능을 새로 측정하지 않았다.
- 주간 보고서 후속: 사용자가 갱신한 11월 2주차 보고서를 검토하고 5.3절의 검출기 비교·롤백 및 Easy 판정 설명 등에 교정안을 제안했다. 보고서 제출 완료 여부는 미확인이다. 아래 11월 12일 기록은 당시 초안 검토 상태이며 자동으로 보고서 작업을 재개하지 않는다.
- 전시 환경 전환: 대학 부지에서 기존 데스크탑을 사용할 수 없어 새 노트북으로 이전한다. 사용자 확인 기준 Chrome, VS Code, Git 설치 완료. Node.js 설치와 제품 실행 완료는 아직 확인되지 않았다.
- 2026-11-15 전송 패키지 생성: `D:\SPRED-노트북-전송-2026-11-15`(약 184 MiB). 현재 제품 코드, `.env.local`, SQL Generator, `regression-code-report-commentary-2026-10-15/`, 개발 문서, 발표 자료, 작업 폴더의 `sheet.json`을 복사했다. 1,120개 복사 파일의 원본·복사본 SHA-256 일치를 확인했다. `node_modules`, `dist`, `.git`, 실행 로그는 제외했다. 원본 파일은 변경하지 않았다.
- 패키지 안내: `먼저 읽기 - 노트북 설치 및 전시 준비.md`에 Node.js 설치, `npm.cmd ci` → `npm.cmd run build` → `npm.cmd run preview`, 개발 실행, Git 재연결, 전시 점검 절차를 기록했다. `복사 검증.json`에 파일 해시·크기·당시 커밋과 원격 주소를 기록했다. 이 패키지는 환경 설정이 포함된 개인 이전용이며 공개 배포 대상이 아니다. 패키지 안의 하네스는 복사 당시 스냅샷으로, 이번 갱신은 포함하지 않는다.
- 다음 확인 범위: 노트북 전송·Node.js 설치·의존성 설치·빌드·로컬 실행, 실제 시연 악보와 레이아웃 슬롯의 파일 내보내기/가져오기, 마이크·음향·Practice·YouTube 싱크 및 전시장 네트워크 점검. 브라우저 localStorage와 로그인 정보는 복사되지 않았고, 배포 주소와 로컬 주소의 저장 공간은 별개다. 파일 복사 검증을 노트북 실행 검증으로 간주하지 않는다.
- 제품 코드 변경·커밋·배포는 이번 발표 검토 및 이전 준비 범위에서 수행하지 않았다. 3차 확장 구현이나 과거 대기 작업을 자동 재개하지 않고 전시 준비와 필요한 안정판 유지보수를 우선한다.

### 2026-11-12 주간 보고서 재개 / 5.3절 초안 검토 — 최신 재개점

- 추가 대조: `7_11_3.md`와 `3.4-practice-pitch-detector-backend-spec.md`의 2026-07-12 롤백 기록까지 확인했다. pYIN/SwiftF0 비교를 5.3에 포함할 경우, 일부 녹음의 개선과 실시간 적용 실패를 구분하고 SwiftF0를 고전 알고리즘으로 분류하지 않는다. 현재 제품의 `game_pitch_input.ts`는 `pitchy`를 직접 사용한다. 10월 3주차 보고서의 CREPE 상세 실험은 반복하지 않는다.
- 최근 개발 상태: 개발 저장소 `668c747`, 배포 저장소 `720177e`에 `용량 제한 해제 및 경고로 변환` 커밋·푸시 및 Pages 배포 완료. 대용량 승인 정책과 Add Row note/gap 버튼이 반영되어 있다. 극단적인 대용량 입력의 지연·표시 좌표 어긋남은 사용자 확인 후 추가 최적화 없이 알려진 제한으로 남겼다. 자세한 검증·배포 이력은 아래 항목을 따른다.
- 대용량 JSON의 들여쓰기/줄바꿈 생략은 현재 8 MiB 초과 시 적용된다. 하드 제한 해제 후 필수는 아니지만 파일 크기 감소 효과가 있어 유지하는 방향을 제안했으며, 제거 작업은 요청받지 않아 구현은 그대로다. 기존 `test:view` Fit Height 실패와 별도 YouTube 문서 미커밋 변경도 남아 있다.
- 제출 요구로 주간 보고서 작업을 재개한다. 대상은 `1. 개발문서/주간보고서/11월 2주차 보고서.pdf`(12쪽)이며, 5.3절 `초기 음정 개선 시도`가 11~12쪽에서 미완성 상태다. 이번에는 원본 PDF를 수정하지 않고 대화로 본문 초안을 제안한다.
- 근거는 `docs/코덱스 로그/6_27_4.md`, `6_27_5.md`, `6_27_6.md`, `6_27_7.md`, `7_11_1.md`, `7_11_2.md`와 관련 작업 메모 `1.43`, `1.44`, `1.54`, 활성 명세 `3.2` 및 현재 pitch 입력 코드다. 사용자 요청의 작업 문서 검토 범위에서 관련 메모를 읽었다.
- 5.3절 서술 방향: 6월 target 기반 octave/harmonic/hysteresis 보정의 판정 왜곡과 제거 → 7월 harmonic/low-pass 검증, 저음 후보 선택, 최저 에너지 주파수 탐색의 실사용 실패와 롤백 → 원시 입력 수집·동일 입력 기반 검출기 비교로 전환. 합성 테스트 통과와 실제 마이크 개선 여부를 구분하며, 현재 구현에 실패한 보정이 남아 있다고 서술하지 않는다. 특정 마이크의 기음 성분 소실은 확인된 원인으로 단정하지 않는다.

### 2026-11-11 Add Row 종류 버튼 / 대용량 경고 후 허용 — 배포 완료, 최신 재개점

- 후속 검토: `main.ts` 전체 변경처럼 보인 것은 LF→CRLF 변환 때문이었다. 원래 LF로 복원했으며 실제 Git diff는 6줄 추가/2줄 삭제(승인 인자·전달·주석)뿐이다. 이번 검토에서 중대한 기능 오류는 발견하지 않았다. `build`, `test:score`, `test:layout`, `test:audio`와 대용량 승인/취소 브라우저 검사를 재실행하여 통과했다. 기존 `test:view` 실패는 아래 기록대로 남아 있다.
- 수동 테스트 자료: `.agents/tmp/large-score-examples.zip` 및 같은 이름의 폴더에 01 일반, 02 10,001열, 03 공백으로 8 MiB+1바이트, 04 10,000열/40,009개 음표 셀, 05 12,000열/40,009개 음표 셀 JSON과 README.txt를 생성했다. 04/05는 약 9.43 MiB이며 셀별 허용 길이까지 공백을 채운 합성 음표다. 실제 개발 서버 Chrome에서 5개 모두 로드, 정상 열/셀 수, 01 경고 없음·02~05 경고 각 1회, pageerror 0 확인. 복잡한 효과 악보의 성능 상한을 입증하는 자료는 아니다. 생성물은 로컬 검사 자료이며 배포 대상에 포함하지 않는다.
- 레이아웃 Add Row의 note/gap 드롭다운을 작은 단일 선택 버튼 두 개로 교체했다. 기본 note, 재클릭 시 선택 유지, gap에서만 개별 높이 입력 활성화 및 기존 삽입 규칙을 유지한다. 변경 경계는 HTML/CSS·app DOM 타입/조회·layout dialog binding이며 parser/analyzer/저장 형식 변경 없음.
- 개발본 `build`(타입·라이선스 포함), `test:layout` 통과. 로컬 Chrome에서 선택·재클릭 유지·Space 키 선택·높이 입력 잠금·상단 note 추가 및 pageerror 0을 확인했다. 개발본 로컬 수정 상태이며 커밋·배포하지 않았다.
- 사용자 확정: 로드·파일 저장·열 확장 모두 경고 후 허용한다. 기존 AGENTS/1.3의 8 MiB 하드 제한과 구현의 10,000열 거부는 이 결정으로 대체했다. `AGENTS.md`, `1.3`, `2.4`에 새 정책을 반영했다. 아래 과거 하드 제한 기록은 당시 이력이다.
- `SCORE_JSON_WARNING_BYTES`(8 MiB), `SCORE_COLUMN_WARNING_THRESHOLD`(10,000)를 경고 기준으로 사용한다. 파일은 읽기 전 크기를 확인하고 파싱·구조 검증 후 열 수를 확인한다. 한 로드에서 두 기준을 모두 초과해도 확인은 한 번이며 다음 작업에 승인을 이어가지 않는다. 다운로드는 기존 공백 생략을 유지하고 최종 크기/열 수가 초과하면 확인한다. 열 확장 취소 시 재생 재생성도 하지 않는다.
- 대용량 승인과 구조 검증을 분리하여 승인한 악보의 layout 적용을 허용했다. 열 수의 양의 safe integer 조건, 참조·좌표·문자열·행 수 제약과 localStorage 3 MiB 제한은 유지한다. 승인 경고는 브라우저 멈춤/메모리 부족과 미저장 변경 손실 가능성을 안내하며, 성능 보장을 의미하지 않는다.
- 추가 검증: `build`, `test:score`(대용량 승인/취소·정확한 경계·다중 바이트·8 MiB 초과 다운로드/재로드·구조 오류 거부·열 확장·layout 적용), `test:layout` 통과. 로컬 Chrome `dev/test_large_score_browser.cjs`에서 실제 파일 입력·한 번 확인·취소 시 문서 보존·열 확장·다운로드 승인/취소·pageerror 0 확인. `test:view`는 열 확장 검사를 통과한 뒤 기존 Fit Height footer assertion에서 동일하게 실패한다.
- 사용자 실측에서 극단적인 대용량 악보의 입력 지연과 표시 문자열 좌표 어긋남을 확인했다. 사용자는 경고 후 허용 정책을 유지하고 추가 최적화는 하지 않기로 결정했다. 메모리 부족·탭 멈춤·미저장 변경 손실 가능성도 남는다. 이번 범위의 승인 우회·취소 시 데이터 보존·구조 검증·UI 문자열 출력 경로 검토에서 배포를 막을 새 결함/취약점은 발견하지 않았다. 전체 프로그램의 무취약점을 보장하는 보안 감사는 아니다.
- 사용자 요청으로 `용량 제한 해제 및 경고로 변환` 커밋·배포를 진행했다. 배포 저장소 main `720177e`, [Pages 실행 42895573043](https://github.com/B935342LYS/spredtest/actions/runs/42895573043)의 build/deploy 모두 success. 19개 제품/검사 파일을 개발본과 동기화하고 배포본 `build`, `test:score`, `test:layout`, `test:audio` 통과. 공개 Chrome에서 약 9.43 MiB·12,000열 파일의 취소/승인·중복 경고 없음·다운로드 내용 보존·note/gap 선택·pageerror 0 및 줄바꿈 정규화 후 공개 JS와 로컬 빌드 일치를 확인했다(`.agents/tmp/test-large-score-public.cjs`). 기존 YouTube 문서 변경과 로컬 대용량 예제는 이번 커밋에서 제외했다.

### 2026-11-11 Loop On/Off 즉시 반영 — 배포 완료, 최신 재개점

- 직전 버튼 개선은 개발 저장소 `56b40f8`, 배포 저장소 `43f106f`에 `버튼 추가 개선`으로 커밋·푸시했고 Pages 배포를 완료했다. 상세 검증은 아래 배포 기록을 따른다.
- 사용자 발견: 재생 중 Loop Off를 눌러도 일시정지·재개 전까지 반복이 계속됐다. 원인은 toggle이 AppState/marker/UI만 변경하고 playback controller의 loop를 갱신하지 않는 것이었다.
- app toggle 연결과 audio playback controller에 즉시 동기화를 추가했다. 현재 반복 위치를 새 재생 기준점으로 삼고 기존 선행 예약을 취소·재예약하여 Off 후 이전 구간 끝을 넘어 진행한다. On도 즉시 반영하며 구간 밖이면 시작점으로 이동한다. 게임의 단회 연습 범위는 이 반복 경로에 전달하지 않는다. parser/analyzer/저장 형식 변경 없음.
- `2.0`, `2.3`에 재생 중 toggle 정책을 명시했다. `test:audio`(여러 cycle 후 Off·위치 유지·이전 예약 취소·끝점 통과·On 재활성화·paused 유지), `build`(타입·라이선스 포함), `test:youtube` 통과. Chrome `dev/test_loop_toggle_browser.cjs`에서 실제 Off/On 클릭과 기존 끝점 통과, pageerror 0 확인.
- `test:view`는 기존 Fit Height footer 높이 assertion에서 실패했다. 이번 수정을 반영하지 않은 배포 작업본에서도 동일하게 재현했으며 이번 loop 범위에서는 변경하지 않았다.
- 사용자 정상 동작 확인 후 `루프 개선` 커밋·배포를 진행했다. 배포 저장소 main `dc60eb9`, [Pages 실행 42880524477](https://github.com/B935342LYS/spredtest/actions/runs/42880524477)의 build/deploy 모두 success. 배포본 `build`, `test:audio`, `test:youtube` 통과. 공개 Chrome에서 On/Off 버튼, pageerror 0 및 줄바꿈/JS raw template CR escape 정규화 후 공개 JS와 로컬 빌드 일치를 확인했다(`.agents/tmp/test-loop-public.cjs`). 기존 YouTube 관련 문서 변경은 보존했다.

### 2026-11-11 버튼 추가 개선 배포 — 최신 재개점

- 사용자 확인 후 개발본·배포본에 `버튼 추가 개선` 커밋을 요청받았다. 배포 저장소 `B935342LYS/spredtest` main에 `43f106f`로 커밋·푸시했다. 제품·검사 9개 파일의 개발본/배포본 hash가 일치하며 배포용 lock/CI는 유지했다.
- 배포본 `build`(타입·라이선스 포함), `test:edit`, `test:edit-effects` 통과. [Pages 실행 42879088152](https://github.com/B935342LYS/spredtest/actions/runs/42879088152)의 build/deploy 모두 success.
- 공개 Chrome에서 Long/Trem/Gliss의 rawText preview·단일 선택·재클릭 none·기존 충돌/holdStart 규칙·id·키보드·보기/comment/eraser 잠금·dark 선택 표시를 확인했다(pageerror 0). 1920/1280/900/390px에서 Long 59px / Trem 88px, 버튼 28px 및 글자 넘침·추가 세로 잘림 없음 확인(기존 compact 배율 적용 전 치수). busy 검사는 로컬에서 완료했다.
- 공개 HTML·JS·CSS HTTP 200 및 줄바꿈/JS raw template CR escape 정규화 후 로컬 산출물 일치 확인. 공개 검사 도구는 `.agents/tmp/test-long-trem-public.cjs`다. 실기기 터치 검증은 아니다.
- 직전 배포는 `98278e1`이며 필요 시 배포 저장소에서 `43f106f`를 revert한 새 커밋으로 롤백한다. 아래 로컬 구현 기록은 배포 전 이력이다.

### 2026-11-11 Long/Trem 소형 분할 버튼 — 로컬 구현

- 사용자 요청으로 Long `- / ~`, Trem `2 / 3 / 4`를 한 줄 분할 버튼으로 구현했다. 그룹별 단일 선택·재클릭 none이며 Gliss와 동일한 버튼 binding/선택 표시를 사용한다. 한 칸 28×26px, 경계 포함 전체 폭 Long 59px / Trem 88px(기존 compact 배율 적용 전)이다. 카드·전체 패널의 열 너비는 변경하지 않았다.
- 변경 경계는 HTML/CSS·app DOM/입력 binding/UI sync다. parser·analyzer·renderer·audio·저장 형식과 composer 의미는 유지했다. 외부 코드·의존성을 추가하지 않았다.
- `build`(타입·라이선스 포함), `test:edit`, `test:edit-effects` 통과. 기존 `dev/test_gliss_buttons_browser.cjs`에 Long/Trem 입력·재클릭·단일 선택·독립 합성·키보드·선택 보존·잠금·dark 표시 검사를 추가했고 Chrome에서 통과했다. `~`+Trem 거절과 holdStart 우선 동작도 보존 확인(pageerror 0).
- 1920/1280/900/390px에서 그룹 폭 59/88px와 각 버튼 28px, 글자 넘침·추가 세로 잘림 없음을 확인했다. 기존 compact 배율과 가로 스크롤은 유지하며 실기기 터치 검증은 아니다. 실제 화면: `.agents/tmp/long-trem-buttons-editor.png`.
- 다음은 사용자 사용감 확인이다. 커밋·배포본 동기화·배포는 하지 않았으며 공개 배포 기준은 `98278e1`이다.

### 2026-11-10 Gliss 분할 버튼 배포 — 최신 재개점

- 사용자 확인·즉시 배포 요청에 따라 Gliss 2×2 버튼과 Edit Actions 폭 재배분을 배포했다. `B935342LYS/spredtest` main 커밋은 `98278e1` (`Gliss 분할 버튼 및 편집 패널 공간 개선`)이다. 제품·브라우저 검사 9개 파일을 동기화했고 배포용 lock/CI는 유지했다.
- 배포본 `build`(타입·라이선스 포함), `test:edit`, `test:edit-effects`, `test:edit-transaction` 통과. [Pages 실행 42677122115](https://github.com/B935342LYS/spredtest/actions/runs/42677122115)의 build/deploy 모두 success.
- 공개 Chrome에서 4종 rawText preview·재클릭 none·단일 선택·id·Enter/Space·보기/comment/eraser 잠금·dark 선택 표시와 1920/1280/900/390px 배치를 확인했다(pageerror 0). 공개 HTML·JS·CSS HTTP 200, 줄바꿈/JS raw template CR escape 정규화 후 로컬 산출물 일치. 공개 검사는 `.agents/tmp/test-gliss-public.cjs`이며 busy 상태 검사는 로컬의 `dev/test_gliss_buttons_browser.cjs`에서 수행했다.
- 직전 배포는 `c7fc9f4`다. 필요 시 `98278e1`을 revert한 새 커밋으로 롤백한다. 아래 로컬 시험 기록은 배포 전 이력이다.
- 사용자 요청에 따라 Long의 `- / ~`, Trem의 `2 / 3 / 4`를 한 줄 분할 버튼으로 바꾸는 이미지 시안을 제안했다. 선택된 버튼 재클릭으로 none을 표현하는 검토안이며 아직 구현하지 않았다.

### 2026-11-10 Gliss 분할 버튼 및 Edit Actions 공간 재배분 — 로컬 시험 구현

- 사용자 단계별 시도 요청에 따라 Gliss 종류 드롭다운을 start / -start / curve / end의 2×2 버튼으로 교체했다. 단일 선택이며 선택된 버튼 재클릭은 none이다. id는 제목 옆에 배치하고 none에서는 비활성화하되 값을 유지한다. `-start`는 기존 holdStart composer 의미 그대로다.
- Gliss 최소 폭 118→142px, Edit Actions 190→166px로 24px를 재배분했다. fr도 0.68→0.82, 0.95→0.81로 조정해 총 최소 폭·총 비율은 유지했다. Actions의 오른쪽 86px 고정 여백을 제거하고 Pending을 제목 행에 배치했다. 다른 카드의 폭 설정은 유지한다.
- 변경 경계는 HTML/CSS·app DOM/입력 binding/UI sync이다. parser·analyzer·renderer·audio·저장 형식은 변경하지 않았다. 기존 composer와 버튼 패턴을 사용했으며 외부 코드·의존성은 추가하지 않았다.
- `build`(타입·라이선스 포함), `test:edit`, `test:edit-effects`, `test:edit-transaction` 통과. `dev/test_gliss_buttons_browser.cjs`로 Chrome 실제 클릭·Enter/Space, 종류별 rawText preview, id 변경, none/선택 보존, 보기·busy·comment/eraser 잠금, 어두운 테마 선택 표시를 확인했다(pageerror 0).
- 1920/1280/900/390px에서 버튼 텍스트 넘침·편집 패널 추가 세로 잘림 없음. 1280px에서 Gliss 142px / Actions 166px, 1920px에서 약 176px / 174px였다. 좁은 화면의 기존 가로 스크롤·0.55 compact 배율은 유지한다. 이는 데스크톱 브라우저 viewport 모사이며 실기기 터치 검증은 아니다.
- 실제 화면 기록: `.agents/tmp/gliss-buttons-editor.png`. 다음은 사용자 사용감 확인 후 필요 시 폭·표시 조정이다. 커밋·배포본 동기화·배포는 하지 않았다. 공개 배포 기준은 `c7fc9f4`다.

### 2026-11-08 레이아웃 흐름 수정 배포 — 최신 재개점

- 사용자 정상 동작 확인 및 커밋·배포 요청에 따라 공통 3슬롯과 악보 로드 성공 시 Default 선택 초기화를 배포했다. `B935342LYS/spredtest` main의 커밋은 `c7fc9f4` (`레이아웃 흐름 수정`)이다. 제품·검사 8개 파일을 동기화했으며 원본/배포본 hash가 일치한다. 배포용 lock/CI는 유지했다.
- 배포본 `build`(타입·라이선스 포함), `test:layout`, `test:score`, `test:examples`, `test:edit` 통과. [Pages 실행 42457608266](https://github.com/B935342LYS/spredtest/actions/runs/42457608266)의 build/deploy 모두 success.
- 공개 HTML·JS·CSS HTTP 200 및 줄바꿈/JS raw template CR escape 정규화 후 로컬 산출물 일치 확인. 공개 Chrome에서 실제 ex.json, custom/다른 ID, 파일·Local·Examples 로드, 저장 슬롯 유지, 성공 시 Default·같은 슬롯 재적용, 실패 시 선택 보존, 새로고침 및 손상 슬롯 덮어쓰기 취소/승인 확인(pageerror 0). Examples는 fixture 응답이며 `.agents/tmp/test-shared-layout-slots.cjs`를 사용했다.
- 구 데이터 이전 기능과 축소 시 Settings 잘림 수정은 사용자 결정대로 제외했다. 직전 배포는 `e637307`이며 롤백이 필요하면 배포 저장소에서 `c7fc9f4`를 revert한 새 커밋으로 배포한다. 아래 미배포 기록은 당시 작업 이력이다.

### 2026-11-08 악보 로드 후 레이아웃 선택 Default 초기화 — 미배포

- 사용자 요청으로 공통 `loadScoreJsonText`의 성공 경로에서 toolbar 선택값만 `default`로 초기화한다. 새 악보의 기본 레이아웃과 표시를 맞추고, 이전과 같은 저장 슬롯을 바로 재선택하여 적용할 수 있게 했다. change/Apply를 자동 실행하거나 저장 슬롯을 변경하지 않는다. 실패 경로는 기존 선택을 유지한다.
- 2.4·2.5에 성공 시 선택 초기화 및 실패·취소 시 선택 보존 정책을 반영했다. 사용자 판단에 따라 축소 시 Settings 잘림은 수정하지 않는다.
- `build`(타입·라이선스 포함), `test:layout` 통과. `.agents/tmp/test-shared-layout-slots.cjs`로 실제 ex.json 및 다른 ID 악보의 파일·Local·Examples 로드 성공 후 Default, 같은 슬롯 재적용, 잘못된 파일 로드 후 기존 선택·저장 bytes 보존을 Chrome에서 확인했다(pageerror 0). Examples는 fixture 응답이며 메뉴 포커스를 해제하고 hover → 실제 클릭으로 검사했다.
- 원본 작업본만 수정했으며 커밋·배포하지 않았다. 배포 기준 `e637307` 유지.

### 2026-11-08 레이아웃 공통 슬롯 구현 — 미배포

- 사용자 후속 확정으로 구 데이터 이전·복구 기능을 제외했다. 발표 전이며 이전이 필요한 사용자가 없다. AGENTS.md와 2.4·2.5에 반영했으며 이전 key는 조회·복사·삭제하지 않는다.
- 작업본은 `layout-slot:shared:v1:{1|2|3}`를 사용한다. toolbar/dialog의 슬롯 조회에서 현재 악기 ID 의존성을 제거했다. 파일·Local 악보·Examples 교체 후에도 저장 슬롯을 유지하며, 프리셋 metadata는 저장 대상 draft에서 얻는다. Slot 1 기본 제공 Normal Score도 악기 ID와 무관하다.
- 슬롯별 읽기 오류는 Read error로 표시하고 원본을 자동 삭제하지 않는다. 손상된 값은 명시적 Local Save 덮어쓰기 확인 후 교체할 수 있으며 저장소 접근 실패는 저장을 중단한다. 정상 슬롯은 다른 슬롯의 오류와 독립적으로 표시한다.
- `build`(타입·라이선스 포함), `test:layout`, `test:score`, `test:examples`, `test:edit` 통과. 정식 layout 테스트에 다른 악기 ID의 로드·Apply·저장 bytes 보존, draft metadata, 단일 슬롯 덮어쓰기, 구 key 무시, 손상·접근·용량 오류 사례를 추가했다.
- 로컬 Chrome에서 실제 `D:/ex.json`, custom/다른 ID, 파일·Local·Examples, 잘못된 파일, toolbar Apply, dialog Load/Reset/Cancel, 새로고침, 손상 슬롯 덮어쓰기 취소/승인을 확인했다(pageerror 0). Examples는 fixture 응답이다. 검사 스크립트는 `.agents/tmp/test-shared-layout-slots.cjs`이다.
- Settings 후속 진단: 최초 자동 검사는 hover로 열리는 toolbar에 hover 없이 클릭을 요청했다. 100%에서도 toolbar의 `opacity: 0`, `pointer-events: none` 때문에 label canvas가 hit 대상이었다. `.layout-area`에 먼저 hover하면 100/75/50%에서 보이는 버튼 중심의 실제 클릭은 정상이다. 슬롯 통합 검사도 DOM click 우회를 제거하고 hover → 실제 클릭으로 재실행하여 통과했다(pageerror 0).
- 사용자 스크린샷의 축소 잘림은 별도 CSS 현상이다. 50%에서 label 영역은 71px로 줄지만 toolbar 최소 폭은 92px이며, 부모 `.layout-area`의 `overflow: hidden`으로 오른쪽이 잘린다. 버튼 우측 hit 대상은 옆 악보 canvas로 확인했다. 일반 배율의 클릭 장애는 확인되지 않았고, 축소 잘림은 미수정이다. 진단 도구: `.agents/tmp/diagnose-settings-hit.cjs`. 제품 코드 변경 없이 진단 및 검사 절차만 보완했다.
- parser·analyzer·renderer·audio 및 ScoreFile 형식은 변경하지 않았다. 커밋·배포본 동기화·푸시는 하지 않았으며 배포 기준은 `e637307`이다. 아래 명세만 변경한 기록은 구현 전 이력이다.

### 2026-11-08 레이아웃 공통 저장 슬롯 명세 정정 — 구현 대기

- 사용자 확정: 기존 악기 프리셋별 슬롯 정책은 의도와 다르게 기록된 실수였다. 슬롯은 악보·악기 ID와 무관한 사용자 공통 3개로 유지하며, 어떤 악보에서도 저장된 슬롯을 선택하여 레이아웃을 교체할 수 있어야 한다.
- 진단: `ex.json`은 선택 필드 `instData.presetId`가 없다. 현재 구현은 `custom` 슬롯을 조회하여 `otamatone-basic`에 저장된 값이 Empty로 보인다. 실제 저장/조회 함수와 메모리 저장소로 기존 3개 → Empty 3개 → 원래 ID 재조회 시 복원, 저장 내용 불변을 확인했다. 사용자 브라우저 저장소 직접 검사는 아니다.
- AGENTS.md, 1.3, 2.0, 2.4, 2.5를 정정했다. 공통 key, 기존 데이터 보존·충돌 시 사용자 선택 복구, 기본 제공 Slot 1, 읽기 오류 시 원본 보존과 회귀 검증 기준을 2.5에 기록했다.
- 다음 구현 경계는 infra 슬롯 저장소와 app 레이아웃 UI/프리셋 생성이다. parser·analyzer·renderer·audio 및 ScoreFile 형식 변경은 필요하지 않다. 기존 Apply 검증·삭제 확인을 유지한다.
- 이번 작업은 명세 변경과 구현 방향 설명만 수행한다. 제품 코드·배포본 변경 및 빌드/테스트 실행은 하지 않았다. 공통 슬롯 전환 구현은 미완료이며 아래 배포 기준 `e637307`은 그대로다.

### 2026-11-08 모바일 YouTube UI·즉시 동기화 배포 — 최신 재개점

- 문서 정리 완료: `2.7-youtube-sync-ui-spec.md`의 버튼·player 수명·검증 기준을 ready 즉시 seek / error 재시도 정책으로 맞추고, `3.7-youtube-local-offset-spec.md`에 입력 크기·범위 유지·중복 실행 방지·검증·배포 기록을 모았다. 이전 Reload 재생성 설명과 과거 배포 번호는 최신 정책과 구분하여 읽는다.
- 사용자 배포 요청으로 입력 크기 축소·원형 화살표 동기화/재시도 버튼·관련 검사·한영 매뉴얼 6개 파일을 배포 사본에 동기화했다. `B935342LYS/spredtest` main에 `e637307` (`모바일 YouTube UI 및 즉시 동기화 개선`) 커밋·푸시 완료. 배포용 lock/CI는 유지했다.
- 배포본 `test:youtube`, `test:audio`, `build`(타입·라이선스 포함) 통과. [Pages 실행 42431240274](https://github.com/B935342LYS/spredtest/actions/runs/42431240274)의 build/deploy 모두 success. 원본·배포본 동기화 파일 6개 hash 일치, 배포 저장소 clean 확인.
- 공개 페이지와 JS/CSS HTTP 200. JS raw template CR escape·줄바꿈 정규화 후 공개 산출물이 로컬 build와 일치한다. 공개 Edge headless에서 정사각형 SVG 버튼, 360/390/900px 두 offset 동일 행, 1280px 버튼, ready에서 player 수 유지·seek 증가, error 재시도·off 숨김 및 pageerror 0 확인. `.agents/tmp/test-youtube-resync-public.cjs` 사용. YouTube API는 대역이므로 실제 영상 재생·실기기 싱크 검증을 뜻하지 않는다.
- 직전 배포 `01a7cbc`. 문제 시 배포 저장소에서 `e637307`을 revert한 새 커밋으로 복구한다. 원본 제품·문서 변경은 로컬 미커밋 상태로 보존했다. 아래 미배포 기록은 구현 당시 이력이다.

### 2026-11-08 YouTube 동기화 아이콘 버튼 구현 — 최신 재개점

- 사용자 확정에 따라 Reload 텍스트를 원형 화살표 SVG의 정사각형 버튼(PC 30px / compact 28px, 메뉴 zoom 전)으로 변경했다. ready에서는 player 재생성 없이 현재 악보 시간과 두 offset으로 즉시 seek하며 재생 상태를 따른다. error에서는 기존 저장 ID 로드 재시도를 유지한다. loading/예약 중 및 영상 없는 idle/off에서는 비활성화한다.
- `youtube_binding.ts`의 기존 입력 확정·요청 수명을 재사용했다. 클릭 중 Video 변경은 새 요청 하나만 생성하고, 활성 offset 확정으로 이미 정렬했으면 중복 seek하지 않는다. 상태별 title/aria-label, HTML 도움말, 한·영 매뉴얼과 2.7 정책을 갱신했다. 기존 3.7의 항상 Reload 설명은 이 사용자 후속 정책으로 대체한다.
- `test:youtube`(ready 무재생성·강제 seek·재생/일시정지·offset 확정 단일 seek·loading 중복 차단·오류 재시도), `test:audio`, `build`(타입·라이선스 포함) 통과. 로컬 Chrome + YouTube API 대역에서 기존 metadata/요청 수명·재생/drift 회귀와 정상 버튼 클릭의 player 수 유지·seek 증가, 오류 복구, 390/1000/1280/1920px 배치를 확인했다(pageerror 0). `.agents/tmp/test-youtube-resync.cjs` 사용. 실제 모바일/외부 YouTube 재생 검증은 아니다.
- 이전 입력칸 축소와 함께 원본에만 반영했다. 커밋·배포본 동기화·푸시는 하지 않았으며 공개 배포 기준은 `01a7cbc`다.

### 2026-11-08 모바일 YouTube 입력 크기 보완 — 최신 재개점

- 사용자 스크린샷 및 입력칸·라벨 축소 요청에 따라 `regression-code/styles/playback.css`만 제품 수정했다. viewport 900px 이하에서 Offset/Local 폭 68/76px, 입력·버튼 높이 28px, 라벨 10px, 간격 4px 및 Video 폭 96px 기준을 적용했다. 기존 상단 zoom·영상 영역·PC 스타일은 유지한다.
- 사용자 설명의 네 자리 전제와 기존 명세의 곡 ±60000ms가 달라, 범위 변경 없이 부호 포함 다섯 자리까지 보이도록 해석했다. 2.7에 표시 정책을 기록했다. parser/analyzer/audio/저장 형식 및 YouTube 동기화 로직 변경은 없다.
- build(타입·라이선스 포함) 통과. 로컬 Edge headless의 320/360/390/414/768/900/1280px에서 입력 영역 넘침·영상 겹침·토글 off 숨김·페이지 오류 없음을 검사했다. 360~900px의 두 offset 동일 행 및 음수 최댓값 표시를 확인했다. 영상 ready 상태는 DOM 대역이며 실제 모바일/YouTube 재생 검증은 아니다. 검사 도구·화면: `.agents/tmp/check-youtube-mobile-size.cjs`, `youtube-mobile-compact.png`.
- 이번 크기 보완은 로컬 미커밋·미배포. 배포 기준은 `01a7cbc`(모바일 스크롤 개선)이며 기존 터치 구현·사용자 문서 변경은 보존했다.

### 2026-11-06 모바일 스크롤 개선 배포 — 최신 재개점

- 사용자 요청에 따라 배포 사본에 터치 편집·두 손가락 이동과 관련 검사를 동기화했다. `B935342LYS/spredtest` main에 `01a7cbc` (`모바일 스크롤 개선`)로 커밋·푸시했다. 배포용 lock/CI는 유지했다.
- [Pages 실행 42086122389](https://github.com/B935342LYS/spredtest/actions/runs/42086122389)의 build/deploy 모두 success. 공개 페이지 및 JS/CSS HTTP 200, JS의 raw template CR escape·줄바꿈 정규화 후 로컬 빌드와 일치 확인(바이트 동일 주장은 아님).
- 배포본 `test:edit`, `test:edit-transaction`, `test:edit-effects`, `test:layout`, `test:audio`, `test:youtube`, `build` 통과. 공개 사이트 Edge headless/CDP에서 한 손가락 입력, 두 번째 접촉 시 복원, 두 손가락 스크롤, 다운로드 셀 보존, Undo, 편집/보기 touch-action 전환, pageerror 0 확인. 로컬 보조 검사 `.agents/tmp/test-touch-public.cjs` 사용.
- 직전 배포 기준 `faddfb2`. 문제 시 배포 저장소의 `01a7cbc`를 revert한 새 커밋으로 복구한다. 배포 저장소 작업 트리는 깨끗하며 원본 제품·문서 변경은 로컬 미커밋 상태다.
- T5는 이번 명시적 요청으로 완료했다. T4의 Android Chrome·iOS Safari 실기기 확인은 여전히 남아 있으며 이번 공개 브라우저 검사를 실기기 검증으로 간주하지 않는다.

### 2026-11-06 터치 편집·두 손가락 이동 구현 — 최신 재개점

- 사용자 구현 요청으로 2.14의 T1~T3을 `regression-code/`에 반영했다. `touch_edit_gesture.ts`는 접촉 수명·복원 확인·중심 이동을 순수 판정하고, `edit_pointer_binding.ts`는 터치만 해당 경로로 전달한다. 첫 편집 전 transaction을 확보하고 두 번째 접촉에서 미반영 RAF를 폐기한 뒤 현재 제스처의 적용된 셀만 복원한다.
- `main.ts`에 터치 소유 토큰·문서 세대·rollback 재시도 계약을 추가했다. 이전 Undo/Redo 보존, 새 문서의 오래된 이벤트 거부, 복원 실패 시 pan/추가 편집 차단을 구현했다. 외부 명령은 먼저 터치를 정리하며, 늦은 비동기 구조 후보가 터치 도중 도착하면 해당 명령 재시도를 안내한다.
- 편집 악보 stage에만 `touch-action: none`, 터치 환경에 간단한 안내를 추가했다. 기존 scroll listener의 라벨·viewport·seek 연결을 재사용한다. 미리듣기 runtime에는 취소 전 비동기 시작이 뒤늦게 음을 예약하지 않도록 세대 검사를 추가했다. parser/analyzer/renderer/audio 엔진·저장 형식 변경이나 새 의존성은 없다.
- 검증: `test:edit`, `test:edit-transaction`(18개 시나리오), `test:edit-effects`(preview 취소 포함), `test:layout`, `test:audio`, `test:youtube`, `build`(타입·라이선스 포함) 통과. `dev/test_touch_browser.cjs`로 실제 Edge headless/CDP touch 입력 및 보충 합성 이벤트 검사 통과(pageerror 0). 390×844 터치 환경의 안내/CSS 범위도 확인했다.
- **T4 일부 완료 / 다음 작업은 Android Chrome·iOS Safari 실기기 확인.** 기기별 A2~A6·A9·A11 및 회전/큰 악보/재생 상호작용 확인을 남긴다. 자동 검사는 실제 모바일 안정화 완료를 뜻하지 않는다. 상세 결과·실행 방법은 2.14의 9절을 따른다.
- 작업 HEAD `6ce2cc3`, 배포 기준 `faddfb2` 유지. 기존 사용자 문서 변경을 보존하고 진행 상태를 갱신했다. 커밋·푸시·배포본 동기화는 하지 않았다. T5는 사용자 확인 이후다. 아래 미착수 기록은 이전 명세 작성 시점의 이력이다.

### 2026-11-06 터치 편집·두 손가락 이동 명세 고정 — 최신 재개점

- [2.14 터치 편집과 두 손가락 이동](2.14-touch-edit-and-pan-spec.md)을 작성했다. 한 손가락 편집, 두 번째 접촉 시 현재 제스처 전체 복원 후 이동, 한 손가락 잔류·세 번째 접촉 시 모두 뗄 때까지 중단으로 고정했다. 마우스·펜은 접촉 개수 판정에서 제외한다.
- `touch-action` 범위, 가로·세로 이동, pending RAF 폐기, 원래 셀 값 복원, 이전 Undo/Redo 보존, 문서 세대 확인과 실패 처리를 명시했다. 기존 cancel transaction은 악보를 복원하지 않으므로 새 rollback 경계가 필요하다.
- **제품 구현 미착수. 다음은 T1 제스처 판정 순수 모듈과 테스트.** 이후 T2 복원 → T3 UI 연결 → T4 통합·실기기 확인 → T5 사용자 확인 후 배포 순서다.
- 재개 시 본 문서 9절의 진행 기록과 git diff를 대조한다. 요약만으로 완료 여부를 추정하지 않는다. 각 단계에서 변경 파일·계약·검증·다음 작업을 갱신한다.
- 기준 HEAD: 작업본 `6ce2cc3`, 배포본 `faddfb2`. 이번에는 명세와 안내 문서만 변경했으며 코드·테스트 실행·커밋·배포는 하지 않았다.

### 2026-11-05 코드 리뷰 보완 배포

- 배포 저장소에 `faddfb2` (`저장 용량·레이아웃 입력 보존·삭제 집계 경계 보완`)로 커밋·푸시했다. 직전 배포 기준은 `9639ce1`이며 문제 시 `faddfb2`를 revert하여 복구한다.
- 배포본 `test:score`, `test:layout`, `test:edit`, `build` 통과. Pages 실행 `41897747387` 성공. 공개 사이트에서 이름 입력 후 높이 변경·행 선택 시 보존, Pitch Shift 왕복, JSON 다운로드와 페이지 오류 없음을 확인했다.

### 2026-11-05 코드 리뷰 후 세 경계 보완

- 삭제 집계의 rowId별 사전을 프로토타입 없는 객체로 변경했다. 유효한 외부 ID `__proto__`·`constructor`·`toString`도 행별 수량과 확인창에 정확히 반영된다.
- Layout Editor의 일반 편집을 callback 방식으로 통일했다. 이름·악기 설정을 DOM에서 읽은 최신 draft로 행 선택·높이·추가·삭제·Shift·드래그 시작을 실행하며, Reset·Cancel·Load는 기존 교체 동작을 유지한다.
- 파일 다운로드 전 `prepareScoreJsonExport`로 UTF-8 8 MiB를 검사한다. 들여쓰기 때문에 초과하면 공백 없는 JSON으로 저장하고 그래도 초과하면 다운로드하지 않는다. 실패 시 score·timestamp·origin·history는 보존한다. localStorage의 3 MiB 정책과 기존 직렬화 함수는 유지한다.
- 정식 score/layout 테스트에 재현 사례를 추가했다. 일반·공백 생략 저장 왕복, 정확히 8 MiB와 +1 바이트, 다중 바이트 문자열, 버튼 저장 실패 시 상태 보존 및 특수 ID 집계·승인·취소를 검증했다. 로컬 Edge headless에서 이름·악기 종류 보존, 행 선택·높이·gap·Shift·드래그, 실패·Reset·Cancel·File/Local Load와 실제 JSON 다운로드를 확인했다.
- 외부 코드·의존성 추가 없이 기존 도구와 모듈을 재사용했다. 이번 변경은 작업본만 수정했으며 커밋·배포하지 않았다. 배포 기준은 여전히 `9639ce1`이다.
- `test:score`, `test:layout`, `test:edit`, `build` 통과. 브라우저에서 행 추가·삭제 후 입력 이름 보존도 확인했다.

### 2026-11-03 레이아웃 노트 일괄 변경 기능 배포

- 사용자 실사용 확인 후 배포본에 기능을 반영했다. 배포 저장소 커밋 `9639ce1`의 이름은 사용자 지정 `레이아웃 노트 일괄 변경 기능 최초 추가`이다.
- 직전 배포 기준은 `001ccb1`. 문제 시 배포 저장소의 `9639ce1`을 revert하는 새 커밋을 배포하면 기능 추가 전 상태로 복구할 수 있다.
- 배포본 `test:layout`, `build` 통과. Pages 실행 `41489723130` 성공. 공개 사이트에서 +/- 왕복 이동·툴팁 갱신·페이지 오류 없음을 확인했다.

### 2026-11-03 Pitch Shift UI 간소화

- 후속 요청: 요약 전용 줄을 제거하고 `Pitch Shift` 라벨의 hover 툴팁으로 옮겼다. draft 변경 시 갱신되며 빌드와 브라우저 DOM 확인을 통과했다. 미배포 상태다.

- 사용자 요청으로 반음 입력·실행 버튼을 String 왼쪽의 `Pitch Shift [+] [−]`로 대체했다. 클릭마다 1반음 이동하고 MIDI 0/127 경계에서는 해당 방향을 비활성화한다. 음역과 삭제 대상 수 요약은 간략히 유지한다.
- MinMidi·MaxMidi는 악기 음역 metadata와 경고 기준이므로 자동 변경하지 않는다. 실제 악기 음역 변경은 기존 수동 편집을 사용한다.
- `build`, `test:layout` 통과. 배포하지 않았다.

### 2026-11-03 레이아웃 일괄 음정 매핑 이동 3단계 완료

- Layout Editor Rows에 `Semitones` 입력과 `Shift mapping` 버튼을 연결했다. 현재 score를 ID 기준으로 사용하고 이동 후 기존 행 목록·preview를 다시 그린다. 음역·허용 이동량·전체 트랙 삭제 셀 수를 표시하며 실제 적용은 기존 Apply에서 수행한다.
- 성공 후 입력은 0, 실패 시 입력·draft 유지. Enter는 전체 Apply가 아닌 이동만 실행한다. Reset·재개방·프리셋 로드·string 변경 시 입력을 초기화한다. 성공한 이동은 대기 중인 파일 읽기를 무효화한다.
- `test:layout`, `build` 통과. 로컬 Edge headless에서 왕복 이동, 잘못된 입력, 삭제 확인 취소, Reset·Cancel/재개방·Local/File Load·string 변경 초기화를 검증했고 페이지 오류는 없었다. 화면 배치도 확인했다.
- 배포하지 않았다. 다음 4단계는 최종 실사용 확인 및 배포본 반영이다. parser·analyzer·audio·저장 형식은 변경하지 않았다.

### 2026-11-03 레이아웃 일괄 음정 매핑 이동 2단계 완료

- 기존 ID 기반 Apply와 삭제 정책은 유지하고 `layout_confirmation.ts`에 dialog·toolbar 공용 확인 경계를 추가했다. 삭제 총수와 원본 행의 ID·string·음정·셀 수를 표시한다. 순수 Apply는 승인 없이는 여전히 삭제를 거부한다.
- `dev/test_layout_pitch_apply.ts`에서 실제 Apply 후 분석 결과·오디오 스케줄 보존, ScoreFile 왕복, 전체 트랙 삭제 집계, 미승인 시 document·analysis·history·저장 슬롯 보존, 승인 후 대상 셀만 삭제, 수동 삭제 및 File/Local 프리셋 재적용을 검증했다.
- `test:layout`, `test:score`, `test:analyze`, `test:audio`, `test:edit`, `build` 통과. 2.4·2.5의 오래된 악기 음역 내 제한을 최신 1.3의 MIDI 0..127 허용 정책에 맞췄다. 저장 형식과 parser·analyzer·audio 구현은 변경하지 않았다.
- 다음은 3단계 반음 입력·이동 버튼·preview 연결이다. 실제 브라우저 조작·청취는 4단계이며 이번 단계에서는 배포하지 않았다.

### 2026-11-03 레이아웃 일괄 음정 매핑 이동 1단계 완료

- `layout_draft.ts`에 `shiftLayoutDraftPitch(draft, semitones, sourceRows)`를 구현했다. 선택 string의 음정 매핑과 gap 경계를 이동하고 높이·물리적 순서·악기 정보·비대상 string은 유지한다.
- 원본 score 행 목록을 기준으로 같은 음정의 ID를 보존한다. 임의 ID의 왕복 복원과 사라질 원본 ID의 잘못된 재사용 방지를 포함한다. 실패 시 입력은 수정하지 않는다.
- `dev/test_layout_pitch_shift.ts`를 기존 `test:layout`에 연결했다. 양방향·반복·왕복 이동, MIDI/gap 경계, 다중 string, ID 충돌, 입력 불변성을 검증했다. `npm run test:layout`, `npm run build` 통과.
- 변경 경계는 Layout Editor draft 변환이며 parser·analyzer·renderer·audio·저장 형식은 변경하지 않았다. UI·Apply에는 미연결이며 배포하지 않았다.
- 다음은 2단계 Apply·삭제 안내·프리셋 경로 검증이다. 실제 Apply 이후 원곡 음정·분석·재생 보존 검증은 아직 수행하지 않았다. 상세 단계는 `2.13` 10절을 따른다.

### 2026-11-03 레이아웃 일괄 음정 매핑 이동 명세 초안

- 사용자 요청으로 `2.13-layout-bulk-pitch-remap-spec.md`를 작성했다. 기존 물리적 간격을 보존하고 note mapping을 정수 반음 단위로 이동한 뒤 기존 수동 편집으로 미세 조정하는 기능이다. 모델·개체별 간격이 동일하다고 가정하지 않는다.
- 사용자 후속 확정: 반음 이동량 입력, 남는 음표의 원곡 음정 유지, 수용할 음정 행이 없어지는 셀은 기존처럼 삭제 안내·확인 후 Apply. 앞선 Apply 차단 안은 폐기했다. 프리셋 재적용도 기존 삭제 확인 흐름을 유지한다. 악보 조바꿈·rawText 일괄 치환·개별 MIDI 편집 추가는 범위 밖이다.
- 같은 음정의 ID를 보존하여 남길 셀까지 잘못 삭제되지 않게 하는 설계 초안을 유지한다. 최종 결과에서 모든 트랙의 삭제 셀을 집계하고 취소 시 원본을 보존한다. 삭제 승인 시 연결 이벤트 분석 결과까지 불변이라고 보장하지 않는다. 음역 밖 행은 최신 1.3의 허용+경고 정책을 따른다.
- 문서 작업만 수행했다. 제품 구현·테스트 실행·커밋·배포는 하지 않았다. 기존 3차 확장 전체 재개가 아니며 본 기능의 구현도 별도 요청 전에는 착수하지 않는다.

### 2026-11-02 다국어 지원 3차 확장 후보 등록

- 사용자 요청으로 다국어 UI 지원을 `3.1` 후보 목록과 `3.3` 14절에 기록하고 `1.0`에 연결했다. 한국어/영어는 초기 검토 후보이며 지원 언어·기본값·선택 보존·구현 방식·기존 후보 대비 우선순위는 미확정이다.
- 모바일 추가 지원은 현재 수준에서 마무리하며, 전시 전에는 안정판 유지보수와 안내·체험 개선을 검토한다. 3차 확장 구현은 계속 중단 상태이며 이번 후보 등록으로 재개하지 않는다.
- 문서만 수정했다. 제품 코드·의존성·배포는 변경하지 않았고 빌드/테스트는 재실행하지 않았다.

### 2026-11-02 YouTube 허용 오차 250ms 복원 — 최신 상태

- iPad 0~1초 반복은 재현 불가로 원인을 확인하지 못했다. 사용자 결정으로 drift threshold를 100ms에서 250ms로 복원했다. 검사 주기 1초·seek cooldown 500ms·재개 seek 생략 50ms는 유지한다. Local offset은 Android 미설정 -220ms, iOS/iPadOS·Windows 등 0ms, 저장값 우선 정책 그대로다.
- 원본·배포본 build(타입·라이선스 포함), test:youtube 통과. 양방향 249/250/251ms 경계, 200ms 재동기화 생략 및 binding/player 수명 검사를 확인했다. 반복 현상의 원인 확정이나 실기기 해결 검증으로 간주하지 않는다.
- 배포 사본의 sync 상수와 YouTube 테스트 두 파일만 `001ccb1`로 커밋·푸시했다. [Pages 실행 41437721031](https://github.com/B935342LYS/spredtest/actions/runs/41437721031)의 build/deploy 모두 success. 공개 페이지 HTTP 200, 공개 JS는 CR escape·줄바꿈 정규화 후 로컬 build와 일치한다. 원본은 로컬 수정 상태이며 2.7·3.7·4.3에 복원 정책을 반영했다.
- 다음은 실제 사용에서 반복 현상 재발 여부 관찰이다. 재발 시 악보 커서·영상 위치·AudioContext 시계 진행을 구분한다. 과거 100ms 적용 기록은 당시 이력이다.

### 2026-11-02 Local offset Android 한정 보정 배포 — 최신 상태

- 사용자 후속 보고에서 iOS는 0ms일 때 싱크가 맞는 것으로 관찰되었다. 사용자 요청에 따라 저장값 부재 시 Android만 -220ms, iOS/iPadOS·Windows·그 외는 0ms로 변경했다. iPhone/iPad/iPod 및 Macintosh+멀티터치 기반 보정 분기를 제거했다. 기존 사용자 저장값(0 포함)은 계속 우선하며 자동 초기값은 저장하지 않는다.
- 원본·배포본에 동일 정책 반영, 2.7·3.7·4.3과 배포 README 갱신. 이전 -220ms 기본값을 직접 저장하지 않은 iOS 사용자는 재방문 시 0ms, 직접 저장한 경우에는 0을 입력·확정해야 한다.
- 원본·배포본 build(타입·라이선스 포함), test:youtube 통과. 로컬·공개 Chrome 환경 모사에서 Android -220ms, iPhone/iPad/데스크톱 UA iPadOS·Windows 터치·macOS 0ms, 저장값 보존 및 재방문 검사 통과(pageerror 0). `.agents/tmp/test-mobile-local-offset.cjs` 사용. 실제 기기 계측은 아니다.
- spredtest `cc84588`, [Pages 실행 41437124197](https://github.com/B935342LYS/spredtest/actions/runs/41437124197) build/deploy success. 원본 변경은 로컬 수정 상태다.
- iPad에서 보고된 0~1초 반복은 별도 미확정 문제다. 악보 커서와 영상 중 무엇이 반복/정지하는지 아직 확인되지 않았다. 오디오 시계 정지와 반복 drift seek는 후보이며 이번 기본값 변경을 해당 문제 해결로 단정하지 않는다. 아래 모바일 전체 -220ms 기록은 이전 정책이다.

### 2026-11-02 모바일 Local offset 기본값 제품 정책 확정 — 최신 상태

- 테스터 휴대폰에서도 -220ms로 싱크가 정상이라는 사용자 보고가 추가되었다. 사용자는 모바일 미설정 -220ms, Windows 0ms, 이후 사용자 변경값 보존을 제품 정책으로 확정했다. iOS/iPadOS 실제 청감이나 모든 기기의 보편 지연이 검증된 것은 아니다.
- 원본·배포본 `youtube_preferences.ts`에 동일 정책을 적용했다. 저장값(0 포함)을 우선하고 키 부재에만 Android/iPhone/iPad/iPod UA 또는 Macintosh+멀티터치(iPadOS 추정)를 적용한다. Windows는 터치 여부와 관계없이 0ms다. 오염·저장소 실패·판별 불가는 0ms, 기본값은 자동 저장하지 않고 사용자 확정값만 저장한다. 키 부재는 실제 첫 방문과 다르다.
- Android 배포본 한정 임시 예외는 종료했다. 2.7·3.7·4.3과 배포 README에 최신 정책 및 판별 한계·관찰 근거를 반영했다. 과거 Android만 허용·원본 기본0·모바일 보류 기록은 당시 이력이다.
- 원본·배포본 build(타입·라이선스 포함), test:youtube 통과. 로컬·공개 Chrome 환경 모사에서 모바일/Windows 터치/macOS/iPadOS 데스크톱 UA 기본값, 저장값 보존, 재방문·수동0 저장 확인(pageerror 0). 스크립트 `.agents/tmp/test-mobile-local-offset.cjs`. 실기기 지연 측정은 아니다.
- 배포 커밋 `58df8d9`, Pages 실행 [41435419998](https://github.com/B935342LYS/spredtest/actions/runs/41435419998)의 build/deploy 모두 success. 원본 제품·문서는 로컬 수정 상태이며 원본 커밋·푸시는 하지 않았다.

### 2026-11-02 Android 미설정 Local offset -220ms 시험 배포 — 최신 상태

- 사용자 후속 요청 및 Android 한정 확인에 따라, 테스트 배포 사본에만 임시 초기값을 적용했다. `localStorage` 키가 없고 UA에 Android가 있으면 -220ms, 기존 저장값(0 포함)은 우선한다. 오염·접근 실패·비Android는 0ms다. 기본값은 자동 저장하지 않으며 수동 조절값만 저장한다. 키 부재는 실제 첫 방문 판별이 아니다.
- 원본 `regression-code/`는 0ms 정책 그대로다. 배포본 `src/infra/youtube_preferences.ts`, `dev/test_youtube.ts`, README의 의도적인 차이를 추후 동기화 시 보존하거나 사용자 결정에 따라 종료한다. 기존 테스터는 -220ms를 직접 입력해 비교할 수 있다.
- spredtest main `1aa07d9` 커밋·푸시 완료. [Pages 실행 41433898994](https://github.com/B935342LYS/spredtest/actions/runs/41433898994)의 build/deploy success. 로컬 build(타입·라이선스 포함), test:youtube 통과. 공개 Chrome UA 모사에서 Android 미설정/저장0/사용자값/오염, iOS·PC 기본값, 재방문·수동0 저장 검사 통과(pageerror 0). `.agents/tmp/test-android-local-offset.cjs` 사용.
- 실제 Android 기기의 지연·싱크는 아직 측정하지 않았다. 테스터 관찰 후 유지·조정·종료를 판단한다. 이전 3번 보류 기록은 이번 명시적 시험 범위에서 대체되며 제품 원본·타 플랫폼 확대는 승인되지 않았다.

### 2026-11-02 트랙 유지 및 YouTube 100ms 배포 완료 — 최신 상태

- 사용자 요청으로 원본 `09caa25`의 제품·검사 5개 파일을 배포 사본에 동기화하고 spredtest main `dfa88cf`로 커밋·푸시했다. 배포용 lock/CI 및 해설본은 변경하지 않았다.
- [Pages 실행 41399494012](https://github.com/B935342LYS/spredtest/actions/runs/41399494012)의 build/deploy 모두 success. 배포 사본 build(타입·라이선스 포함), test:track/youtube/score/edit/layout/examples 통과. 동기화한 5개 파일의 원본/배포본 hash 일치 및 배포 사본 clean 확인.
- 공개 사이트 Chrome에서 파일/Local/Examples 트랙 유지, 검증 실패 보존, 모두 비활성 유지 및 새로고침 basic 기본값 확인(pageerror 0). Examples는 fixture 응답이다. 공개 페이지·JS HTTP 200, JS는 내장 악보 문자열의 CR escape와 줄바꿈 정규화 후 로컬 build와 일치한다(바이트 동일 주장 아님).
- 1·2번 배포 완료. 실제 YouTube 버벅임은 사용자 관찰 후 필요 시 수치를 조정하며 실제 영상·청감 검증은 이번 자동 검사에 포함하지 않았다. 모바일 자동 보정은 계속 보류한다. 아래 미배포 표시는 당시 기록이다.

### 2026-11-02 YouTube 허용 오차 100ms 적용 — 최신 재개점

- 사용자 요청으로 4.3 유지보수 2번까지 진행했다. `YOUTUBE_DRIFT_THRESHOLD_SECONDS`를 0.25에서 0.1로 변경했다. 검사 주기 1초·seek cooldown 500ms·재개 시 seek 생략 50ms는 유지하며, 실제 사용 중 버벅임이 있으면 수치를 재조정한다.
- test:youtube(양방향 99/100/101ms 경계·200ms 보정 전환·binding/player 수명 포함), build(타입·라이선스 포함) 통과. 실제 외부 영상·청감 검증은 하지 않았다.
- 2.7 명세와 4.3 진행 상태를 갱신했다. 1번 트랙 유지와 2번 100ms는 원본 로컬에 반영되었으며 커밋·배포하지 않았다.
- 3번 Android 자동 보정은 보류한다. 별도 재개 요청 전에는 진행하지 않으며 Local offset 기본값 0ms를 유지한다.

### 2026-11-02 악보 교체 시 트랙 활성화 유지 구현

- 파일·Local·Examples의 공통 loadScoreJsonText에서 기존 activeTrackIds를 초기 상태 생성에 전달한다. 빈 배열을 포함한 선택을 첫 renderer 입력·편집·재생에 적용하며 최초 실행은 basic 기본값을 유지한다. ScoreFile/localStorage 계약 변경 없음. 2.6 명세를 갱신했다.
- build(타입·라이선스 포함), test:track/score/edit/layout/examples 통과. 트랙 8개 조합의 로드·alpha·audio 필터 검사 및 Chrome 파일/Local/Examples 로드·검증 실패 보존·모두 비활성·새로고침 기본값 검사 통과(pageerror 0). Examples는 fixture이며 실제 외부 서비스·청감 검증은 아니다. 로컬 스크립트: `.agents/tmp/test-score-tracks.cjs --verify`.
- 원본 작업본만 변경했으며 커밋·배포·해설본 동기화는 하지 않았다. 공개 안정 기준은 아래 기존 배포 기록을 유지한다.
- 사용자 확인: 전시 제출 형식·기한은 이미 정해져 있으며 사용자가 진행하다 필요 시 질의한다. 추가 제출물 확인을 선행 과제로 삼지 않는다.
- 다음 검토 후보는 YouTube 100ms threshold다. 현재 250ms/검사 1초/seek cooldown 500ms는 유지했다. Android 실측이 어려우므로 -220ms 공통 초기값은 미확정·미적용이다.

### 2026-11-02 졸업전시 준비 전환 — 다음 대화 최우선 재개점

- 학과 주간보고서 제출 요구가 종료되었다. 앞으로는 졸업전시 자료와 전시 준비에 집중하며 주간보고서·report-prep 동시 갱신을 자동 재개하지 않는다. 기존 기록은 보존한다.
- 사용자 요청으로 MIDI 등 3차 확장 개발을 임시 중단한다. 정책·실험 자료는 보존하되 별도 재개 요청 전에는 과거 MIDI 다음 작업을 진행하지 않는다.
- 졸업전시 전까지 2차 안정판 유지보수를 우선한다. 현재 안정 기준: 원본 `88cb20a`, 배포본 `583a7a8`(악보 로드 시 테마 유지까지 배포 완료).
- 현재 작업 문서: [4.3 졸업전시 준비 및 안정판 유지보수 계획](4.3-exhibition-maintenance-plan.md). 전시 제출물 종류·기한은 아직 미지정이다.
- 유지보수 순서: (1) 악보 교체 후 트랙 활성화 상태 유지 (2) YouTube 싱크 허용 오차를 검토 후 안전한 범위에서 축소 (3) Android -220ms 관찰을 검증한 뒤 공통 오차가 확인된 모바일 범위에 한해 최초 Local offset 초기값 자동 설정 검토.
- 1번은 미구현, 2번의 새 수치는 미정이다(현재 threshold 250ms, 검사 주기 1초). 3번은 검증 전 가설이며 현재 Local offset 기본값 0ms를 바꾸지 않았다. 기존 사용자 보정값 보존·Android 외 적용 범위·최초 접속 판별은 별도 검토한다.
- 다음 대화는 본 항목과 4.3을 읽고 트랙 활성화 유지부터 이어간다. 이번에는 문서만 갱신했으며 구현·가설 실험·빌드·커밋·배포는 하지 않았다.

### 2026-11-02 악보 로드 테마 유지 배포

- [Pages 실행 41357426529](https://github.com/B935342LYS/spredtest/actions/runs/41357426529)의 build/deploy 모두 success. 공개 사이트 Chrome에서 파일/Local/Examples의 Dark 유지, 잘못된 파일 로드 시 기존 악보·Dark 유지, Light 정상 로드 유지를 확인했다. Examples는 fixture 응답으로 공개 앱의 로드 경로를 검사했으며 pageerror 0개다.
- 사용자 요청으로 main.ts의 menuTheme 보존 변경을 배포본에 반영하고 spredtest main `583a7a8` (`11.02 악보 로드 시 사용자 테마 유지`)로 커밋·푸시했다. 배포용 lock/CI와 해설본은 변경하지 않았다.
- 배포본 build(타입·라이선스 포함), test:examples/score 통과. 원본은 직전 작업에서 같은 검사와 Chrome 로드별 테마 검증을 통과했다. 아래 미커밋·미배포 표시는 당시 이력이다.

### 2026-11-02 악보 로드 시 테마 유지 수정

- 새 악보의 initialState가 menuTheme를 Light로 초기화하여 Dark 선택이 사라지는 현상을 Chrome 파일 로드로 재현했다. 공통 loadScoreJsonText에서 기존 menuTheme를 보존하도록 main.ts를 수정했다.
- JSON 파일·Local Load·Examples 모두 같은 경로를 사용한다. 최초 실행 기본 Light 및 새로고침 시 초기화는 유지하며 ScoreFile/localStorage에 테마를 추가하지 않는다. parser/analyzer/renderer/audio 계약 변경 없음.
- build(타입·라이선스 포함), test:examples/score 통과. Chrome에서 Dark의 파일/Local/Examples 로드 유지, 실패 시 악보·Dark 유지, Light의 정상 로드 유지를 확인했다. Examples는 fixture 응답으로 공통 로드 흐름을 검증했고 pageerror 0개다. 로컬 스크립트: `.agents/tmp/test-score-theme.cjs --verify`.
- 원본 작업본만 수정했으며 이번 변경의 커밋·푸시·배포·해설본 동기화는 수행하지 않았다.

### 2026-11-02 예제 기본 정렬 최신순 변경

- [Pages 실행 41346172970](https://github.com/B935342LYS/spredtest/actions/runs/41346172970)의 build/deploy 모두 success. 공개 사이트 Chrome에서 수정일 내림차순의 실제 목록 순서와 수동 정렬 변경 후 재개방 시 최신순 복귀를 확인했다. pageerror 0개. 로컬 검사 스크립트: `.agents/tmp/test-example-default-sort.cjs`.
- 사용자 요청으로 Examples 최초 열기·재개방의 기본값을 `Recently Updated` / `Descend`(updatedAt 내림차순)로 변경했다. HTML 기본 선택과 dialog 초기화 값을 함께 갱신했다. 수동 정렬과 기존 날짜 누락/동률 비교는 유지하며 DB·Storage 변경은 없다.
- 원본·배포본 build(타입·라이선스 포함), test:examples 통과. 배포본 main `6c0b080` (`11.02 예제 악보 기본 정렬을 최신순으로 변경`)를 커밋·푸시했다. 제품 변경은 index.html과 example_dialog.ts 두 파일이다.

### 2026-11-01 예제 캐시 수정 배포 및 2차 구현 안정판 운영

- [Pages 실행 41272436671](https://github.com/B935342LYS/spredtest/actions/runs/41272436671)의 build/deploy 모두 success. 공개 사이트 Chrome에서 공개 예제 Cradles를 같은 URL로 두 번 정상 로드하고 두 요청 모두 `cache: "no-cache"`임을 확인했다. pageerror 0개. 로컬 검사 스크립트는 `.agents/tmp/test-published-example-cache.cjs`이며 Storage 파일을 실제로 수정한 검사는 아니다.
- 사용자 확인과 판단에 따라 2차 구현 범위는 안정판으로 유지하며, 이후 유지보수는 확인된 결함 수정과 제한적인 구조 개선을 중심으로 한다. MIDI 등 3차 확장 설계·구현은 별도 범위다. 알려진 test:view 기대값 미갱신과 실제 장치·외부 서비스의 검증 한계는 안정판 판단과 구분하여 유지한다.
- 예제 Score JSON GET의 `cache: "no-cache"`를 배포본에 동기화하고 spredtest main `b015d4e` (`11.01 예제 악보 갱신 시 HTTP 캐시 재검증`)로 커밋·푸시했다. DB/Storage·배포용 lock/CI·해설본은 변경하지 않았다.
- 배포본 build(타입·라이선스 포함), test:examples 통과. 원본도 직전 작업에서 같은 검사 및 Chrome 캐시 갱신 재현/실제 Supabase 읽기를 통과했다. 아래 미커밋·미배포 표시는 당시 이력이다.

### 2026-11-01 예제 JSON 동일 URL 갱신 캐시 보완

- 사용자 신고: Storage의 예제 JSON에서 YouTube 주소를 갱신하고 catalog upsert했지만 앱에는 이전 주소가 표시됨. 대상은 `example-scores/ryo-worldismine.json`이다.
- 실제 공개 JSON과 cacheNonce 추가 요청 모두 videoId `qrwVthk38b0`, updatedAt `2026-11-01T04:04:58.790Z`, 응답 `Cache-Control: public, max-age=3600`을 확인했다. 공개 manifest에는 이 항목이 없어 추가 목록의 score_url 일치와 사용자 브라우저 캐시는 직접 확인하지 않았다. 로드 완료 시 YouTube 입력은 새 ScoreFile에서 다시 읽으므로 로컬 videoId 보관 경로는 원인으로 확인되지 않았다.
- 기존 provider의 기본 fetch가 브라우저의 유효한 이전 응답을 재사용하는 동작을 Chrome+로컬 HTTP fixture로 재현했다. 서버 변경 후 old/old/old(네트워크 1회)였고, `cache: "no-cache"` 적용 후 old/new/new(매회 검증, 마지막 304)로 통과했다.
- 수정 경계는 `example_supabase_provider.ts`의 개별 악보 GET이다. 실제 Supabase URL도 수정된 provider를 통해 새 videoId를 읽었다. build(타입·라이선스 포함), test:examples 통과. 로컬 검사: `.agents/tmp/test-example-http-cache.cjs --verify --remote`.
- 사용자 브라우저에서 발생한 정확한 캐시 계층을 확정한 것은 아니다. CDN 무효화까지 보장하지 않으며, Supabase/MDN 문서의 참고 및 한계는 2.11에 기록했다. 코드 재사용·의존성 추가 없음. DB/Storage 변경, 커밋·푸시·배포는 수행하지 않았다.

### 2026-10-31 사용자 확인 후 포커스 수정 배포

- 사용자 정상 동작 확인 후 원본의 제품 변경 4개 파일(index.html, edit_pointer_binding.ts, main.ts, app_playback_binding.ts)을 배포본에 동기화했다. 버튼 포커스와 키보드 접근성은 유지하며, 악보 조작 시 포커스 이동·dialog 단축키 격리·버튼의 Space 기본 동작 보존을 적용한다.
- 배포 저장소 spredtest main `9759014` (`10.31 악보 편집 포커스 및 단축키 충돌 수정`)를 커밋·푸시했다. 배포용 lock/CI와 해설본은 변경하지 않았다.
- [Pages 실행 41163412102](https://github.com/B935342LYS/spredtest/actions/runs/41163412102)의 build/deploy 모두 success. 공개 사이트 Chrome에서 기존 복사·붙여넣기·Undo·스크롤/입력 보호 검사와 28개 포커스 경로·7개 dialog 격리·Escape·Space 검사를 모두 재통과했다. pageerror 0개. 실제 마이크·외부 YouTube 영상·청감 재검증을 뜻하지 않는다.
- 배포본 build(타입·라이선스 포함), test:edit/audio/game 통과. 원본의 직전 검사도 동일 항목을 통과했다. 원본/배포본 추적 제품 src/styles/public/scripts/index.html hash 차이는 0개다.
- 원본 커밋에는 제품 수정과 관련 UI 명세, MIDI 6.17 확정 정책, 보고서 및 하네스 갱신을 함께 포함한다. MIDI 코드는 미착수다. 아래 미커밋·미배포 문구는 당시 작업 이력이다.

### 2026-10-31 포커스 및 전역 단축키 추가 점검 완료

- Edit Mode만의 문제가 아니다. input/select에 남은 포커스가 악보 단축키 보호 조건에 걸리는 공통 구조다. 앞선 score-area 포커스 이동으로 숫자·CUSTOM·주법·음정·레이아웃·Expand·View·음량/파형·seek·잇단음·YouTube 및 버튼을 포함한 28개 경로에서 재선택 후 복사를 확인했다. 입력/선택 메뉴는 값 변경 전체를 재검증한 것이 아니라 포커스 배치 후 실제 pointer/keyboard 흐름을 검사했다.
- 추가 결함 재현: Details Cancel 버튼에 포커스가 있으면 Ctrl+C가 뒤쪽 악보를 복사했다. Details 버튼의 Space는 창 열기 대신 재생을 시작했다.
- 열린 dialog 및 defaultPrevented keydown에서 범위 편집·Undo/Redo·전역 Space를 무시하도록 보완했다. Space는 버튼/summary/링크 기본 조작도 보존한다. 변경 경계는 앱 키보드 이벤트 조율이며 renderer/audio 생성 알고리즘은 변경하지 않았다.
- Chrome 검증: Info/Examples/Details/Practice Sync/Rules/Result/Layout의 7개 dialog에서 C/X/V/Z/Y/Shift+Z/Delete/Backspace가 배경 악보를 조작하지 않음, dialog 배경 Space 재생 차단, Escape 닫기, Details 버튼 Space 열기 및 악보 Space 재생/일시정지 확인. 실제 dialog DOM을 열어 키 이벤트를 검사했으며 Examples 원격 요청·Practice 마이크 세션까지 재실행한 것은 아니다.
- build(타입·라이선스 포함), test:edit/audio/game 통과. 기존 복사·붙여넣기·Undo·텍스트 입력 보호·스크롤 유지 브라우저 검사도 재통과했고 pageerror 0개다. 로컬 검증 스크립트: `.agents/tmp/test-focus-audit.cjs`, `.agents/tmp/test-range-focus.cjs`.
- 원본 작업본만 수정했으며 이번 변경의 커밋·푸시·배포는 수행하지 않았다. MIDI 확정 사항과 잔여 정책은 아래 기록을 유지한다.

### 2026-10-31 MIDI 두 정책 확정 및 범위 복사 포커스 UX 수정

- 사용자 확정으로 3.11 6.17의 동일 출처/bank/program 재등장 항목 통합과 초기 GM 채널10 타악기 판별·비활성화를 채택했다. 일반 선율 채널의 실로폰·마림바는 악기명으로 제외하지 않는다. 명세와 추적 중인 보고서 기록에 반영했다. MIDI 구현은 미착수이며 사용자 요청으로 UX 수정에 전환했다.
- Ctrl+드래그 후 숨겨진 Edit Mode checkbox에 포커스가 남아 Ctrl+C가 입력 필드 보호 조건에서 무시되는 증상을 실제 Chrome에서 재현했다. pointerdown의 preventDefault가 기본 포커스 이동을 막는 것이 원인이다.
- `regression-code/index.html`의 score-area에 tabindex=-1을 부여하고 edit pointerdown에서 preventScroll 옵션으로 해당 영역에 포커스를 옮긴다. 실제 입력 필드의 단축키 보호는 유지한다. 수정 경계는 앱 편집 UI이며 parser/analyzer/renderer/audio·저장 계약은 변경하지 않았다.
- 검증: build(타입·라이선스 포함), test:edit 통과. Chrome에서 Edit Mode → Ctrl+드래그 → Ctrl+C 수정 전 실패/수정 후 성공, Ctrl+V/Undo, 텍스트 입력 단축키 보호, 입력 필드에서 악보 재선택 시 포커스 회수, 스크롤 유지 확인. pageerror 0개. 재현 스크립트는 로컬 `.agents/tmp/test-range-focus.cjs`다.
- 제품 수정은 원본 작업본에만 반영했다. 이번 변경의 커밋·푸시·배포 및 해설본 동기화는 수행하지 않았다. MIDI 재개 시 note 짝짓기·악기 상태 잔여 상세·비정상 입력 등 미확정 정책을 이어서 협의한다.

### 2026-10-30 노트북 정책 브랜치 main 병합 — 현재 재개 지점

- `origin/docs/midi-import-checkpoint-2026-10-30`의 `8ae0e09`를 로컬 main에 fast-forward 병합했다. 하네스·3.11 명세·보고서 기록의 최신 사용자 결정을 이어받으며, 제품 코드는 안정화 기준과 동일하다.
- 이 PC의 이전 미커밋 하네스·명세는 `Preserve desktop MIDI policy notes before laptop checkpoint merge` stash에 보존했다. 기존 로컬 보고서를 포함한 세 문서는 `.agents/tmp/midi-before-laptop-merge-20261030-231848/`에도 보존했다. 미확정 상태였던 이전 내용을 최신 확정 정책 위에 재적용하지 않는다.
- 현재 확정: 다대일·출처별 악기 구분, 화음 유지와 같은 음 재발음/발음 구간 합집합 유지, 정수 양자화·SPB 기본 4, 전역 4행+note 128행/21px, Format 0/1+PPQ, midi-file 채택(설치 전), Dynamics 100, 원본 전체 EOT 길이, 템포·박자 전체 변화/분모 환산·충돌 정책, 모두 미선택 및 검증 요약 후 Apply.
- 다음 협의는 3.11 6.17의 두 미확정 제안이다: 같은 출처에서 같은 bank/program으로 돌아온 음들을 동일 목록 항목으로 묶기, 초기 타악기 판별을 GM 채널10 드럼 맵 파트로 한정하기. 이후 note 짝짓기·비정상 입력·규모 제한·출력 실패 복구 등 잔여 정책을 정한다.
- 보고서 파일 하나는 이제 Git 추적 대상이다. 폴더 전체 ignore 규칙은 유지한다. 이번 병합·현황 정리는 문서 변경만 포함하므로 제품 build/test·배포는 재실행하지 않았다.

### 2026-10-30 MIDI 명세 중간 저장 및 작업 중단

- 사용자 일정으로 설계 협의를 잠시 중단하고 하네스·3.11 명세·보고서 기록 세 파일을 GitHub `B935342LYS/SPRED`의 별도 문서 브랜치 `docs/midi-import-checkpoint-2026-10-30`에 중간 저장한다. 제품 구현 착수·배포를 뜻하지 않는다.
- 확정 정책은 아래 최신 재개점과 3.11 각 절의 확정 표시를 따른다. 마지막 확정은 초기 입력 모두 미선택, 변환·검증 요약 확인 후 Apply, Apply 전 취소/실패 시 현재 악보 유지다.
- 다음 대화는 3.11 6.17절의 두 질문부터 재개한다: 같은 출처에서 악기가 바뀌었다 돌아오면 같은 악기 항목으로 묶을지, 초기 타악기 판별을 GM 채널10 드럼 맵 파트로 한정할지. 두 항목은 제안 상태이며 아직 승인되지 않았다.
- 보고서 기록 `docs/report-prep/2026-10-week5-midi-policy.md`는 원래 ignore 대상이나 이번 명시적 요청으로 이 파일만 추적하여 저장한다. 폴더 전체의 제외 규칙은 변경하지 않는다. 아래 과거의 로컬 전용 표시는 당시 상태다.

### 2026-10-30 MIDI 후속 정책 협의 — 최신 재개점

- 다대일 배정을 사용자 확정했다. 아래 이전 기록의 일대일/다대일 미확정 표현은 당시 상태다.
- 다른 악기는 원본 트랙·채널 경계와 무관하게 구분하여 ScoreFile 레이어에 배정한다. 같은 악기도 출처별로 따로 표시하기로 확정했으며 bank/program 변경 처리 상세는 협의 중이다.
- 타악기는 목록에 표시하되 비활성화하여 변환 후보에서 제외한다. 판별 범위는 미확정이다.
- 화음 유지·동일 시작 병합·같은 음의 다른 시작에서 재발음 및 발음 구간 합집합 유지를 채택했다. 상세 확정 규칙은 3.11의 6.4절이다.
- 정수 SPRED tick(한 칸) 양자화, 시작·끝 각각 최근접 반올림(반 칸은 뒤쪽), 최소 1칸 보정 및 보정 보고를 확정했다. SPB 기본 4 및 변환 전 변경 허용을 확정했다. 원본 시간·출처를 중간 데이터에 보존하고 정수 변환 검증 후 잇단음을 확장한다.
- SMF Format 0/1 + PPQ 지원, Format 2/SMPTE time division 거부를 확정했다.
- MIDI 바이너리 파싱에는 midi-file을 채택했다. 설치는 아직 하지 않았다. 해독은 라이브러리, 음 짝짓기·출처/악기 상태·양자화·충돌·ScoreFile 생성은 SPRED import 경계에서 담당한다(3.11 6.7절).
- 레이아웃은 전역 4행 + MIDI 0~127 note 128행, gap 없음, 모든 행 높이·열 너비 21px로 확정했다. 최초 0~128 note만이라는 표현은 사용자 추가 답변으로 위 구성으로 확인했다. 선택 음역으로 축소하는 제안은 미채택이다.
- 루트 `10월 5주차 보고서.pdf` 5~6쪽 대응표를 검토했다. noteNumber 용어 수정, col·박자/SPB 추가, BPM 분모 환산이 필요하다. PDF는 수정하지 않았으며 상세 기록은 3.11 6.9절과 report-prep에 있다.
- Dynamics는 가져오기 시 100 고정으로 확정했다. 곡 길이는 선택 여부와 관계없이 원본 전체 종료를 유지한다. 선택 음표 종료까지만 줄이는 이전 제안은 사용자 반주 동기화 요구에 따라 폐기했다.
- 모든 원본 트랙 EOT의 최댓값으로 후행 무음을 포함하고 곡 끝 경계는 올림하기로 확정했다. 최소 길이 보정 음이 이를 넘으면 종료 칸까지 수용하고 보정 보고한다. EOT 비정상 입력 처리는 추가 협의한다(3.11 6.10절).
- 곡 전체 템포/박자 변화 반영과 분모 음표를 SPRED 한 박으로 환산하는 정책을 확정했다. BPB=n, BPM=(60,000,000/u)×d/4, 구간별 칸 증가량=(원본 tick 길이/PPQ)×d/4×SPB다(3.11 6.11절).
- 전역 변화 위치 최근접 반올림, 다른 원본 시각이 같은 칸에 모이면 마지막 결합 상태 적용 및 손실 보고, 실제 종료 부족 시 최소 빈 칸 추가를 확정했다(3.11 6.12절). 초기값은 quarter-note BPM120·4/4로 확정했다. 동시각 원본 충돌·BPM 범위 및 악기/타악기 식별·오류 복구는 후속 협의한다.
- 하네스에 연결된 report-prep/2026-10-week5-midi-policy.md가 현재 작업공간에는 없어 이번 정책 기록을 새로 작성했다. 과거 파일 내용의 복원으로 간주하지 않는다.
- PPQ 고해상도 안은 폐기했으며 SPB4·21px 및 정수 변환 후 잇단음 확장 순서를 유지한다. 후속 잇단음은 노트 시작/끝에만 적용하고 전역 변화는 정수 col 최근접 반올림을 유지하기로 확정했다(6.14절). 원래 잇단음 표기를 확정 복원할 수는 없으며 후보 선택은 후속 설계한다. 비정렬 전역 변화의 오차 보고·종료 보완은 유지한다. 최대공약수 탐색은 구현 범위에 추가하지 않는다.
- 사용자는 note 겹침의 기존 6.4 정책 유지를 재확인했다. 같은 음은 재발음·합집합 길이 유지, 다른 음은 화음 유지다. 원본 동시각 전역 충돌은 첫 트랙 우선, 해당 값이 없으면 충돌 후보 중 낮은 트랙 번호 우선 및 경고 후 계속으로 확정했다(3.11 6.15절). 같은 트랙 내 종류별 마지막 값, 동일 값 중복 통합을 적용한 뒤 양자화 충돌을 처리한다.
- 초기 입력 모두 미선택, 변환·검증 요약 확인 후 Apply로 악보 교체, Apply 전 취소/파싱·변환·검증 실패 시 현재 악보 유지를 확정했다(3.11 6.16절). 상태 교체 이후 출력 실패 복구와 세션/UI 상세는 후속 결정한다.
- 다음 질문은 악기 변경 전후의 출처별 목록 구분(동일 출처에서 같은 악기로 돌아오면 같은 항목), 초기 GM 채널10 타악기 판별 및 비활성화 범위다(3.11 6.17절 제안, 미확정). 일반 선율 채널의 실로폰 등은 드럼 맵 파트와 구분한다.
- 문서만 갱신했으며 제품 코드 변경·빌드·배포는 수행하지 않았다.

### 2026-10-30 MIDI 구현 전 안정 상태 고정

- 제품 기준은 `regression-code/`의 `b73dda6`이다. MIDI import 활성 작업본 구현은 미착수이며, 정책 기준은 `3.11-midi-import-spec.md`다. 후속 정책 협의 상태는 위 최신 재개점을 우선한다.
- 최신 ScoreFile 구조 검증·비차단 경고·날짜 보완·레이아웃 허용 정책과 관련 UI/검사 16개 파일을 배포본에 동기화했다. 배포용 package-lock.json과 CI 설정은 유지했다.
- 배포 저장소 `B935342LYS/spredtest`의 `main`에 `1d8d7d4` (`10.30 MIDI구현 시도 전 안정적 상태 고정`)를 커밋·푸시했다.
- [Pages 실행 40931291538](https://github.com/B935342LYS/spredtest/actions/runs/40931291538)의 build/deploy 모두 success. 공개 페이지와 연결된 JS/CSS HTTP 200 및 새 로드 경고 UI 마크업을 확인했다. 브라우저 상호작용 재검증은 수행하지 않았다.
- 원본과 배포본의 추적 대상 `src/`, `styles/`, `public/`, `scripts/` 파일 hash 차이는 0개다. 배포 사본 작업 트리는 커밋 후 깨끗하다.
- 원본 및 배포본에서 `npm run build`(타입·라이선스 검사 포함), `test:score`, `test:layout`, `test:edit`, `test:parse`, `test:analyze`, `test:examples`가 모두 통과했다. 두 로컬 빌드의 JS/CSS 산출물 이름도 일치한다.
- `test:view`의 알려진 과거 기대값 문제는 이번 범위에서 수정·재검사하지 않았다. 실제 마이크·청감 검증은 수행하지 않았다.
- MIDI 명세와 후보 문서·하네스 변경은 원본 안정화 커밋에 포함한다. `docs/report-prep/2026-10-week5-midi-policy.md`는 `.gitignore`의 `docs/report-prep/` 규칙에 따라 로컬 전용으로 유지한다.
- 아래 날짜별 기록의 미배포·미커밋 표시는 당시 상태이며, 현재 상태는 이 체크포인트를 우선한다.


### 다음 대화 재개 지점 — 2026-10-30

- 졸업전시 팜플렛 작성·검토를 마치고 MIDI import 설계 논의로 복귀했다. 팜플렛 메일의 실제 발송 여부는 확인하지 않았다.
- 현재 읽을 문서: [3.11 MIDI Import 명세](3.11-midi-import-spec.md), [10월 5주차 보고서용 문단·표](report-prep/2026-10-week5-midi-policy.md). 실험본 한계는 3.10의 29절 참고.
- 확정 정책: 기존 악보에 병합하지 않고 새 ScoreFile 생성; 제목·아티스트·장르 Unknown, 작성자 Anonymous, 코멘트 빈 문자열; MIDI 텍스트/파일명의 곡 metadata 자동 대입 제외; 생성 후 Details에서 직접 입력; 기존 생성·저장 시각 정책 사용.
- 확정 UI 방향: MIDI import 버튼으로 파일 입력 → 원본 트랙 목록 표시 → 사용자가 basic/optional/extra 대상 레이어 지정.
- **첫 논의 항목은 일대일 유지 또는 다대일 병합 허용 여부이다.** 사용자는 최초 일대일을 선택한 후 여러 MIDI 트랙을 같은 대상에 배정하는 경우의 구현 난도를 질문했다. 다대일의 구현 가능성과 충돌 문제를 설명했으나 최종 선택은 아직 없다.
- 기존 악보와 MIDI를 합치는 기능은 제외로 확정했다. 여러 MIDI 트랙을 새 악보의 한 레이어로 합치는 다대일 여부와 혼동하지 않는다.
- 그 다음은 채널/음표 없는 트랙, layout, 양자화·동일 음 중첩·충돌, 템포/박자, 지원 범위와 손실 보고·적용 절차 순으로 협의한다. 기존 제안이나 실험본 기본값을 승인된 정책으로 간주하지 않는다.
- 사용자 작업 방식: 정책을 순서대로 논의·확정할 때마다 명세와 10월 5주차 보고서용 문단·표를 함께 갱신한다. 설계 결정과 구현 완료 표현을 구분한다.
- 원본 코드 기준 커밋: b73dda6 (ScoreFile 명세구현 구멍 메우기). MIDI 활성 작업본 구현은 미착수이며, 이번 세션은 문서만 수정했다. 커밋·배포는 하지 않았다.
- 이번 문서 변경: docs/3.11 신규, docs/HARNESS 및 docs/3.3 갱신, docs/report-prep/2026-10-week5-midi-policy.md 신규. report-prep 파일은 로컬에는 존재하나 현재 git status에 표시되지 않으므로 이후 커밋 시 추적/ignore 여부를 별도로 확인한다.


### 2026-10-30 MIDI Import 정책 명세 초안 작성

- [3.11 MIDI Import 명세](3.11-midi-import-spec.md)는 현재 확정된 정책의 기준이다. 미확정 절은 구현 승인으로 해석하지 않는다.
- 확정: 새 ScoreFile 생성, 곡 메타데이터 자동 추출/추정 제외 및 기존 기본값 사용, Details 수동 입력, 전용 MIDI import UI에서 원본 트랙 목록과 대상 레이어 수동 배정.
- 배정 관계: 최초 일대일 선택 이후 다대일 병합 가능성을 질문·검토한 상태다. 다대일 채택도 일대일 최종 고정도 아직 확정하지 않는다.
- 다음 협의: 배정 관계 → 채널/전역 전용 트랙 → layout → 양자화·중첩·충돌 → 템포/박자·지원 범위 → 경고·적용·검증.
- [10월 5주차 보고서용 문단·표](report-prep/2026-10-week5-midi-policy.md)를 함께 작성했다. 이번 작업은 문서 정리이며 MIDI 제품 구현·배포는 하지 않았다.


### 2026-10-26 ScoreFile 검증·허용 정책 보강 완료

- 사용자 확정 정책에 따라 spred-sheet/0.0.1 지원 목록, 중첩 객체·배열, ID·행 종류·전역 종류 유일성, 악기 MIDI·열 너비, 트랙 note 행 참조 검사를 보강했다.
- 날짜 누락/오류/역전, 개방현 정보 불일치, 악기 설정 음역 밖 note 행, 전역 parser 오류는 로드를 허용하고 비차단 경고로 모아 표시한다. 전역 시작 셀의 존재는 여전히 필수다.
- 작성 시각은 원본 보존 후 명시 저장에서만 필요 시 보완한다. 정상 날짜·선택 난이도·presetId 생략은 보존한다. Details는 비문자열 날짜를 안전하게 표시한다.
- 행 추가와 별도 레이아웃 프리셋도 음역 밖 MIDI 및 빈 표시명을 허용한다. 읽기 전용 openMidi는 레이아웃 적용만으로 생성·삭제하지 않는다.
- 새 score_warnings.ts는 시각 판별과 비차단 경고 수집을 담당한다. parser/analyzer/renderer/audio 알고리즘 변경이나 외부 소스 재사용은 없다.
- 검증: build(타입·라이선스 포함), test:score/layout/edit/parse/analyze/examples 통과. test:score에 구조 거부·경고 원본 보존·저장 보완·프리셋 왕복 회귀 검사를 연결했다.
- Chrome: 경고 펼치기, Details, 레이아웃 개방현 누락 보존, JSON 저장 시 날짜 보완, 손상된 현 객체 거부 확인; pageerror 0개.
- 작업본 regression-code와 명세 1.3/2.4/2.5 반영. 해설본·배포본 갱신과 커밋·배포는 이번 작업 범위에 포함하지 않았다. 상세 기록: 3.10의 31절.


### 2026-10-22 MIDI 선행 구조 개선 배포 완료

- 사용자 요청으로 원본 `5b0b526`의 선택 metadata/명시적 로드 결과 변경을 배포 사본에 반영했다. 제품 9개·관련 검사 4개 파일을 동기화하고 배포용 lock/설정 및 해설본은 유지했다.
- spredtest main `63ac629c05a4bbccd03fb0e0aa4a320007202974` 커밋·push 완료. [Pages 실행 39775046650](https://github.com/B935342LYS/spredtest/actions/runs/39775046650)의 build/deploy success. 아래 10월 20일 미커밋·미배포는 당시 기록이다.
- 배포본 build(타입·라이선스 검사 포함), test:score/layout/game/examples 통과. test:view 기존 Fit Height 기대값 문제는 이번 배포에서 수정하지 않았다.
- 공개 사이트 Chrome 검사: 선택 metadata 없는 JSON 로드, Details의 0 표시, 레이아웃 창 열기, 다운로드의 필드 생략 유지, 잘못된 JSON 로드 후 기존 악보 보존, pageerror 0개 확인. 공개 JS는 raw 템플릿 CRLF escape 정규화 후 로컬 배포 bundle과 일치한다. 실제 마이크·청감 검증을 뜻하지 않는다.
- 배포 저장소 작업 트리는 깨끗하다. 원본의 이번 변경은 이미 사용자 커밋에 포함되어 있었으며, 에이전트는 배포 현황 문서만 추가 갱신했다. MIDI 설계는 이후 작업이다.

### 2026-10-20 선택 metadata·명시적 로드 결과 반영

- 사용자 결정으로 난이도 객체/개별 트랙 값과 ScoreFile presetId는 선택값으로 변경했다. 누락 난이도는 Details 0, Practice 기존 1/2/3 기본값; presetId는 custom 계열로 취급한다. 로드·단순 저장은 생략 상태를 보존하며 별도 프리셋 생성 시 custom을 기록한다. 1.3/2.5 갱신.
- R1의 필수 검사 강화 권고는 위 결정으로 대체한다. R2 로드 함수는 boolean 결과를 직접 반환하고 Examples가 이를 사용한다. 기존 출력 예외 전파 정책 유지. R3 객체 진입점은 보류한다.
- build 및 score/layout/game/examples 검사, Chrome 로드 계약·선택 metadata UI·기존 비동기 수명 검사 통과. 상세는 [3.10 30절](3.10-code-structure-review.md#30-선택-metadata-정책-변경-및-로드-결과-계약-구현--2026-10-20). 이번 제품 변경은 미커밋·미배포이며 해설본은 변경하지 않았다.

### 2026-10-20 MIDI 검토·구조 개선 후보 선정

- 사용자 채택 순서: MIDI 요구사항/실험본 검토 → 제한된 구조 개선 → MIDI 구현 → 음정 개선.상세는 [3.10 29절](3.10-code-structure-review.md#29-midi-import-재검토와-다음-구조-개선-후보--2026-10-20).
- 실험본 test:midi/typecheck 통과. 템포 변화·박자 분모 미반영, 같은 시작 칸만 단선율 처리하는 한계, 단일 target 할당·고정 UI·진단 누락을 확인했다. 제품 전체 병합 대신 변환 모듈과 fixture를 선별 검토한다.
- 우선 후보 R1은 presetId/난이도 필수 필드 검증 누락 보완, R2는 악보 로드 명시적 결과 계약이다. R3 객체 입력 공통 진입점은 이후 필요성 판단. 대형 파일 일괄 분리·Practice 전면 개편은 선행 범위에서 제외한다.
- MIDI 선택/할당·양자화·layout·템포/박자 및 실패 복구 정책은 구현 전 확정해야 한다. 이번에는 검토와 문서 기록만 수행했으며 제품·실험본 코드는 수정하지 않았다.

### 2026-10-20 라이선스 변경 검사 및 배포 완료

- 사용자 결정: Examples 등록 전 권리 검토는 소유자가 직접 수행하며, 매뉴얼 이미지는 직접 촬영한 프로그램 스크린샷만 사용한다. 권리 metadata 등록 강제·이미지 출처 관리 기능은 추가하지 않는다. 이번 후속 범위는 의존성 고지 누락 검사와 배포다.
- `scripts/license-inventory.json`에 사용 중인 pitchy/fft.js 및 Vite helper의 버전·라이선스·원문 구간 SHA-256을 기록했다. `check-licenses.mjs`는 lock의 전이 runtime 의존성, 설치 버전/원문, HTML/다운로드 고지, 실제 번들 목록과 dist 고지 일치를 검사한다. npm run build 전후에 실행되어 CI에서도 누락 시 배포를 막는다. 외부 라이선스의 적합성을 자동 판정하는 도구는 아니다.
- 의존성 갱신 시 원문과 사용 조건을 사람이 검토하고 고지 HTML/텍스트 및 inventory의 버전·원문 hash를 함께 갱신해야 한다. 새 runtime 라이브러리는 inventory 등록 및 고지가 필요하다. README 원문과 Vite helper 누락은 정적 고지로 계속 보완한다.
- 검증: 제품 및 배포 사본 build(TypeScript 검사 포함) 통과. 격리 임시 fixture에서 새 runtime 의존성·버전 변경·HTML 고지 누락·원문 변경·새 번들 의존성·dist 고지 누락 6개를 모두 차단하고 원상 복구한 fixture의 통과를 확인했다.
- 배포 저장소의 lock과 기존 변경은 보존하고 이번 11개 파일만 커밋했다. spredtest main `1592c1f6ed644efa32c471fa9377dfddf467238c` push 완료. Pages 실행: https://github.com/B935342LYS/spredtest/actions/runs/39336772367 . Pages build/deploy 모두 success. 공개 Help > Licenses 새 탭·opener 차단·고지 3개·390/1280px 넘침 없음·원문 다운로드·pageerror 0개를 Chrome에서 확인했다. 고지 HTML/CSS/텍스트/자동 목록은 HTTP 200 및 LF 정규화 후 로컬 dist와 일치한다. 공개 JS는 번들에 포함된 raw 악보 템플릿의 CRLF escape를 정규화한 뒤 로컬과 일치한다(바이트 동일 주장 아님). 배포 저장소 작업 트리는 깨끗하며 원본 작업공간의 기존 미커밋 문서·해설 계획은 보존했다.

### 2026-10-20 오픈소스 고지 페이지 구현 완료

- 사용자 선택으로 Help > Licenses를 추가했다. `public/licenses/index.html`을 별도 탭으로 열며 pitchy 4.1.0, fft.js 4.0.4, Vite 8.0.14의 번들 보조 코드에 관한 MIT 원문·저작권·출처 및 다운로드용 THIRD-PARTY-NOTICES.txt를 제공한다. 악보 데이터/파서/분석기/렌더러/오디오 동작 변경 없음.
- 설치된 버전의 pitchy/LICENSE, fft.js/README.md LICENSE 절, Vite/LICENSE.md core 절을 원문으로 복제했다. 라이선스 고지 텍스트 재배포이며 외부 알고리즘 코드를 복사·수정한 작업은 아니다. Pitchy 최신 브랜치의 0BSD와 사용 중인 4.1.0의 MIT를 구분한다.
- Vite build.license로 `dist/licenses/bundled-dependencies.md`를 추가 생성한다. 자동 수집은 fft.js README의 원문과 Vite 가상 모듈 고지를 완전히 포함하지 않으므로 수동 고지 파일을 대체하지 않는다. 의존성 갱신 시 목록·버전·원문을 재검토해야 한다.
- 참조: https://github.com/ianprime0509/pitchy/blob/v4.1.0/LICENSE , https://github.com/indutny/fft.js/blob/v4.0.4/README.md#license , https://github.com/vitejs/vite/blob/v8.0.14/packages/vite/LICENSE.md , https://vite.dev/config/build-options.html#build-license . Vite 문서는 설정 참조이며 코드 차용 없음.
- 검증: 정식 build(TypeScript 검사 포함) 통과. 설치된 Chrome headless로 `/spredtest/` 하위 경로의 Help 버튼→새 탭, opener 차단, 고지 3개, 390/1280px 가로 넘침 없음, 원문 다운로드, 자동 생성 파일 HTTP 200, 앱 pageerror 0개 확인. 최초 루트 디렉터리 build 호출 및 검증 도구의 Windows import/미설치 Chromium 시도는 실패했으며 제품 디렉터리와 설치된 Chrome으로 최종 검증했다.
- 공개 배포/커밋은 하지 않았다. 배포 사본·해설본은 변경하지 않았다. Examples 권리 출처/허락 근거 표시와 공개 전 검증, 이미지 출처 관리, YouTube 약관·개인정보 안내 정비는 제안이며 아직 구현하지 않았다. 고지 페이지가 악보·음원·이미지의 이용 허락을 대신하지 않는다.

### 현재 재개 기준 — 2026-10-20

- 2차 구현 이후 구조 개선과 2026-10-16 테스트 사이트 배포를 완료했다. 새 해설본도 13단계, src TS 108/108개 파일의 해설 및 종합 검증을 완료했다. 제품 동작 기준은 `regression-code/`다.
- 아래 날짜별 기록은 누적 이력이다. 당시의 다음 작업·미완료·미배포·최신이라는 표현은 현재 지시가 아니다. 현재 요약은 10절을 우선한다.
- `test:view`의 Fit Height/footer 실패는 사용자가 2026-10-20 재확인한 대로 수정된 제품 코드에 과거 테스트 기대값을 갱신하지 않아 발생한 문제다. 제품 결함이나 새 구조 개선의 회귀로 분류하지 않는다. 기대값 갱신은 별도 유지보수 항목이며 이번에는 테스트 수정·재실행을 하지 않았다.
- 다음 후보는 구조 개선 재개, 오픈소스 라이선스 고지 페이지, 배음이 강한 입력 개선 실험, MIDI import 등 3차 확장이다. 이후 사용자 선택으로 오픈소스 고지 페이지를 구현했다(위 완료 기록). 나머지 후보는 후속 선택 대상으로 유지한다.
- 구조 개선을 선택해도 대형 파일 일괄 분리·설정 공용화·Practice 전체 상태 전이 개편·패턴 도입을 자동 승인된 범위로 해석하지 않는다. 확인된 문제와 최소 변경안을 먼저 검토한다.

### 해설 작업 누적 이력

- 2026-10-16: 4.2 해설 계획 전체 108/108 완료. 제품 원본 167개 hash·전체 TS 구문 동일성·주석 계약·typecheck/build 종합 검증 완료. 과거 아래 기록의 다음/미완료 표시는 당시 상태이다.

- 2026-10-16: 12H-4 main 전체 해설 완료. 누적 105/108. 다음은 13단계 세 파일과 전체 검증.

- 2026-10-16: 12H-3 main 드래그 이력・Undo/Redo・악보 로드 해설 완료. 전체 완료 104/108 유지. 다음은 session/기능 연결 12H-4.

- 2026-10-16: 12H-2 main 편집 확정/출력 복구 해설 완료. 전체 완료 104/108 유지. 다음은 드래그 이력/Undo/Redo 12H-3.

- 2026-10-16: 12H-1 main 부팅~위치 보존 재생 reset 해설 완료. 전체 완료 104/108 유지. 다음은 편집 실패 복구/확정 12H-2.

- 2026-10-16: 12G UI sync 전체 완료(104/108). 원본 hash·구문 동일성·typecheck/build 통과. 다음은 12H main.

- 2026-10-16: 12G-2 control~트랙 표시 해설 완료. 전체 완료 103/108 유지. 다음은 syncLayoutScroll부터 12G-3.

- 2026-10-16: 12G-1 UI 안내~붙여넣기 overlay 해설 완료. 전체 완료 103/108 유지. 다음은 syncUiControls부터 12G-2.

- 2026-10-16: 12F 화면 연결 전체 완료(103/108). 원본 hash·구문 동일성·typecheck/build 통과. 다음은 12G app_ui_sync.

- 2026-10-16: 12F-1 view binding 계약~applyTextOff 해설 완료. 전체 완료 102/108 유지. 다음은 toggleLoop부터 12F-2.

- 2026-10-16: 12E 화면 조작 helper 해설 완료(102/108). 원본 hash·구문 동일성·typecheck/build 통과. 다음은 12F app_view_binding.

- 2026-10-16: 12D 트랙 연결 해설 완료(101/108). 원본 hash·구문 동일성·typecheck/build 통과. 다음은 12E app_view_actions.

- 2026-10-16: 12C 파일/브라우저 저장 이벤트 해설 완료(100/108). 원본 hash·구문 동일성·typecheck/build 통과. 다음은 12D app_track_binding.

- 2026-10-16: 12B DOM 수집 해설 완료(99/108). 원본 hash·구문 동일성·typecheck/build 통과. 다음은 12C app_file_binding.

- 2026-10-16: 12A UI 보조 함수 세 파일 해설 완료(98/108). 원본 hash·구문 동일성·typecheck/build 통과. 다음은 12B app_dom.

- 2026-10-16: 11I Examples binding/11단계 전체 완료(95/108). 원본 hash·구문 동일성·typecheck/build 통과. 다음은 12A UI 보조 함수.

- 2026-10-16: 11H Examples dialog 전체 해설 완료(94/108). 원본 hash·구문 동일성·typecheck/build 통과. 다음은 11I Examples binding.

- 2026-10-16: 11H-1 Examples dialog 계약~resetExampleDialog 해설 완료. 전체 완료는 93/108 유지. 파일 전체 구문 동일성·typecheck/build 통과. 다음은 createExampleRow부터 11H-2.

- 2026-10-16: 11G provider 해설 완료(93/108). 원본 hash·주석 제외 구문 동일성·typecheck/build 통과. 다음은 11H Examples dialog.

- 2026-10-16: 11F manifest 검증 해설 완료(92/108). 원본 hash·주석 제외 구문 동일성·typecheck/build 통과. 다음은 11G provider.

- 2026-10-16: 11E Examples 타입/설정 해설 완료(91/108). 원본 hash·주석 제외 구문 동일성·typecheck/build 통과. 다음은 11F manifest 검증.

- 2026-10-16: 11D profiler 해설 완료(89/108). 원본 hash·주석 제외 구문 동일성·typecheck/build 통과. 다음은 11E Examples 타입/설정.

- 2026-10-16: 11C layout preset 슬롯 해설 완료(88/108). 원본 hash·주석 제외 구문 동일성·typecheck/build 통과. 다음은 11D perf_profiler.

- 2026-10-16: 11B 악보 저장·파일 입출력 해설 완료(87/108). 원본 hash·주석 제외 구문 동일성·typecheck/build 통과. 다음은 11C layout preset storage.

- 2026-10-16: 11A browser preferences commentary complete (85/108 files). Baseline hashes, comment-free syntax and typecheck/build passed. Next: 11B score_local_storage/score_file_io.

- 2026-10-16: 10K game binding and stage 10 fully complete (83/108 files). All 38 contracts, hash, comment-free syntax and typecheck/build passed. Next: 11A game/youtube preferences.

- 2026-10-16: 10K-2 exit/mode/Sync/marker commentary complete; 82/108 full files. Twenty-one prefix contracts, hash/syntax and typecheck/build passed. Next: 10K-3 DOM listeners and async microphone lifecycle.

- 2026-10-16: 10K-1 binding contracts/microphone/input commentary complete; 82/108 full files. Eleven scope contracts, full-file hash/syntax and typecheck/build passed. Next: 10K-2 exit/mode/Sync/marker controls.

- 2026-10-16: 10J sync preview complete (82/108 files). Fourteen contracts, baseline hash, comment-free syntax and typecheck/build passed. Next: 10K-1 game_binding contracts/microphone/session/input.

- 2026-10-16: 10I game UI commentary complete (81/108 files). Ten contracts, hash, comment-free syntax and typecheck/build passed. Next: 10J game_sync_preview, then 10K game_binding.

- 2026-10-16: 10H judge overlay commentary complete (80/108 files). Twelve contracts, hash, comment-free syntax and typecheck/build passed. Next: 10I game_ui.

- 2026-10-16: 10G pitch overlay commentary complete (79/108 files). Six contracts, hash, comment-free syntax and typecheck/build passed. Next: 10H game_judge_overlay.

- 2026-10-16: 10F effect judge fully complete (78/108 files). Six types and 40 function/callback contracts reviewed; baseline hash, comment-free syntax and typecheck/build passed. Next: 10G game_pitch_overlay.

- 2026-10-16: 10F-4 vib window/trend/direction commentary complete; 77/108 full files. Eleven scope contracts, hash/syntax and typecheck/build passed. Next: 10F-5 remaining target collection helpers and file audit.

- 2026-10-16: 10F-3 gliss judging/lock/helpers complete; 77/108 full files. Hash, comment-free syntax and typecheck/build passed. Next: 10F-4 vib window/trend/direction helpers.

- 2026-10-16: 10F-2 trem attack/synthetic hit commentary complete; 77/108 full files. Hash, comment-free syntax, five scope contracts and typecheck/build passed. Next: 10F-3 gliss judging/helpers.

- 2026-10-16: 10F-1 effect judge constants/six types/target collection complete; 77/108 full files. Hash, comment-free syntax and typecheck/build passed. Next: 10F-2 trem attack/synthetic hit judging.

- 2026-10-16: 10E game_judge fully complete (77/108 files). All 32 function/callback contracts, baseline hash, comment-free syntax and typecheck/build passed. Next: 10F-1 game_effect_judge contracts.

- 2026-10-16: 10E-3 timing/summary commentary complete; full-file count remains 76/108. Thirteen prefix contracts, full-file comment-free syntax and typecheck/build passed. Next: 10E-4 trem run/hit helpers.

- 2026-10-16: 10E-2 sample generation/target priority commentary complete; count remains 76/108. Nine prefix function contracts, full-file syntax equality and typecheck/build passed. Next: 10E-3 timing matching and summary updates.

- 2026-10-16: 10E-1 game_judge constants/options/Sync/target collection complete; full-file count stays 76/108. Hash, comment-free syntax and typecheck/build passed. Next: 10E-2 sample selection and target priority.

- 2026-10-16: 10D input history commentary complete (76/108 files). Baseline hash, comment-free syntax, 16 contracts and typecheck/build passed. Next: 10E-1 game_judge constants/options/target collection.

- 2026-10-16: 10B–10C pitch math/input commentary complete (75/108 files). Baseline hashes, comment-free syntax and typecheck/build passed. Next: 10D game_input_history.

- 2026-10-16: 10A game_types commentary complete; 73/108 files. Nine types and nine functions reviewed; baseline hash, comment-free syntax, typecheck/build passed. Next: 10B game_pitch_math, then 10C game_pitch_input.

- 2026-10-16: stages 1–9 commentary complete (72/108 files). YouTube sync/types/URL verified with baseline hashes, comment-free TypeScript equality and typecheck/build. Next: 10A game_types.

- 2026-10-16: 9F player lifecycle commentary complete; 69/108 files complete. Hash, comment-free TypeScript equality, typecheck/build passed. Next: 9G youtube_sync.

### 2026-10-16 9F-1 완료 — iframe API 공유 준비

- `youtube_player.ts`의 외부 player/옵션/namespace/Window 계약과 `loadYoutubeIframeApi`·`waitForApi` 해설을 추가했다. 파일 전체 완료는 아니다.
- 공유 API Promise와 10초 준비 제한, 기존 전역 콜백 보존·동일 참조일 때 복구·단일 결과 확정과 실패 script 제거를 설명했다.
- 실패 캐시의 참조 비교/초기화로 Reload 재시도 허용, 개별 AbortSignal은 공유 스크립트 로드를 중단하지 않고 호출자의 대기만 거부하는 경계를 명시했다.
- 외부 API 메서드와 생성자/이벤트 계약, Window 타입 확장과 실제 런타임 속성의 차이, 공유 준비 완료 후 취소 listener 해제를 설명했다.
- 제품 원본 snapshot hash·파일 전체 주석 제외 TypeScript 구문 동일성·완료 범위 함수/콜백/타입 계약 JSDoc 21개·typecheck/build 통과. 제품 동작·타입 변경 없음.
- 완전 완료 파일 수는 68/108 유지. 다음 9F-2는 `createYoutubePlayer`의 독립 mount·준비/오류·취소·반환 handle이다.


### 2026-10-16 9E-3 완료 — YouTube binding 완료

- `youtube_binding.ts`의 위치 정렬/드리프트/시작 경계/helper 함수 9개·타이머 콜백 2개 해설을 추가하고 파일 전체를 완료했다.
- 준비 상태 검사·합산 offset의 영상 시작 전 0초 대기, 강제 seek/시작 경계/냉각 간격 분기, 반환 true가 매번 seek 수행을 뜻하지 않음을 설명했다.
- 주기 확인 중 상태 종료·경계 통과 play·오차 정책 위임과 500ms 벽시계 냉각 간격을 명시했다.
- HTML 범위와 저장 검증 분리, 시작 타이머 단일 예약·최신 위치 재검사·아직 경계 전 재예약·늦은 실행에서도 영상 0초 시작을 설명했다.
- 현재 시각 정렬 helper의 options 인수/boolean 반환 계약을 보완했다.
- 파일 전체 함수/콜백/구현 메서드 37개와 메서드 계약 9개 JSDoc 점검 완료. 제품 원본 snapshot hash·파일 전체 주석 제외 TypeScript 구문 동일성·typecheck/build 통과. 제품 동작·타입 변경 없음.
- 누적 68/108 파일 완료. 다음 9F는 `src/app/youtube/youtube_player.ts`의 iframe API 준비와 player 수명이다.


### 2026-10-16 9E-2 완료 — 입력 확정과 외부 제어

- `youtube_binding.ts`의 `saveMetadata`부터 패널 이벤트와 반환 제어 객체까지 함수 5개·콜백 5개·구현 메서드 5개를 추가 해설했다. 파일 전체 완료는 아니다.
- 메타데이터만 갱신하고 분석/runtime은 유지하는 경계, 참조 동일성 무변경 판정, 영상 ID 오류 시 기존 저장값/player 보존을 설명했다.
- 곡 offset과 Local 저장의 분리·숫자 정규화/기존 값 복구·변경 시 영상 재정렬, 악보 교체 시 모드 Off 초기화를 명시했다.
- change/Enter와 IME 검사, 입력/확정 함수 튜플, Reload의 포커스·blur 제어와 요청 병합을 설명했다.
- 50ms 이내 재개 seek 생략, 영상 시작 전 예약, 영상만 pause/stop·악보 0초 offset 정렬·binding dispose 경계를 명시했다.
- 제품 원본 snapshot hash·파일 전체 주석 제외 TypeScript 구문 동일성·완료 범위 누적 함수/콜백/메서드 계약 JSDoc 35개·typecheck/build 통과. 제품 동작·타입 변경 없음.
- 완전 완료 파일 수는 67/108 유지. 다음 9E-3는 `syncPlayerToCurrentScoreTime`부터 시작 경계·드리프트·seek 냉각 helper와 전체 점검이다.


### 2026-10-16 9E-1 완료 — YouTube 계약과 요청 수명

- `youtube_binding.ts`의 모듈/session/control 계약·초기 상태부터 `queueVideoLoad`까지 해설했다. 파일 전체 완료는 아니다.
- 악보 기준 시계와 영상 follower 경계, 곡/Local 보정 합산과 Practice 보정 분리, 자동 seek/오차 확인 간격을 설명했다.
- 패널 활성·영상 상태·입력 오류의 분리, 숨김 전 포커스 복구와 loading/ready 영상 표시를 명시했다.
- 요청 세대·AbortSignal·로드 예약·드리프트/시작 타이머·현재 player 정리와 이벤트 수명의 분리를 설명했다.
- 저장 ID 검증·요청 소유권 재검사·늦게 생성된 핸들 폐기·로드 중 취소 가능한 참조 등록·준비 후 최신 위치/재생 상태 재정렬을 명시했다.
- 제품 원본 snapshot hash·파일 전체 주석 제외 TypeScript 구문 동일성·완료 범위 함수/콜백 11개와 메서드 계약 9개 JSDoc·typecheck/build 통과. 제품 동작·타입 변경 없음.
- 완전 완료 파일 수는 67/108 유지. 다음 9E-2는 `saveMetadata`부터 입력 확정·패널 이벤트·외부 제어 객체다.


### 2026-10-16 9D 완료 — 재생 UI

- `app_playback_ui.ts` 함수 12개·측정 콜백 15개 전체 해설을 완료했다.
- 실제 시각과 Practice 화면 보정의 분리, 유한성/길이 제한, range 정수 반올림과 시계 내림·누적 분 표시를 설명했다.
- BPM 이진 탐색의 [start,end) 경계·마지막 구간 fallback·tick 기준 선형 보간과 표시 자리수를 명시했다.
- 변경된 DOM 문자열만 쓰는 helper, Play/Stop/seek의 서로 다른 잠금 조건과 트랙 UI 위임을 설명했다.
- 초→유리수 tick→열/X 좌표→scrollLeft, 0.5 CSS px 변경 기준, 레이아웃 stage 동기화와 역변환의 범위 제한을 명시했다.
- 제품 원본 snapshot hash·파일 전체 주석 제외 TypeScript 구문 동일성·전체 함수/콜백 JSDoc·typecheck/build 통과. 제품 동작·타입 변경 없음.
- 누적 67/108 파일, 앱 재생 4개 파일 완료. 다음 9E는 `src/app/youtube/youtube_binding.ts`부터 YouTube 연동 경계다.


### 2026-10-16 9C-8 완료 — 재생 binding 완료

- `app_playback_binding.ts`의 키보드/정지/seek/파형 콜백 7개와 파일 끝 helper 2개를 추가 해설하고 파일 전체를 완료했다.
- Space 입력 영역 보호·자동 반복 차단, 정지 시 Practice 요약 초기화와 ready 전환, 악보 0초 화면 복귀를 설명했다.
- seek input의 화면 미리보기와 change의 실제 위치 변경을 구분하고, 비동기 완료의 최신 상태 사용/세대 검사 부재·오류 안내를 명시했다.
- 볼륨의 기존 backend 즉시 반영과 파형의 runtime 재구성, 전체 input/contenteditable 키 보호, 백분율 숫자 변환·비유한 값 음소거·0..1 제한을 설명했다.
- 외부 반환은 animation 정리만 제공하며 DOM 이벤트 dispose는 없는 구조임을 명시했다.
- 파일 전체 함수/콜백 78개와 메서드 계약 8개 JSDoc 점검 완료. 제품 원본 snapshot hash·파일 전체 주석 제외 TypeScript 구문 동일성·typecheck/build 통과. 제품 동작·타입 변경 없음.
- 누적 66/108 파일 완료. 다음 9D는 `src/app/playback/app_playback_ui.ts`의 시간 표시·스크롤/seek 좌표 변환이다.


### 2026-10-16 9C-7 완료 — 재생 전환과 비동기 시작

- `app_playback_binding.ts`의 `togglePlayback` 내부 함수와 콜백 17개 해설을 추가했다. 파일 전체 완료는 아니다.
- Sync/busy/산출물 오류 차단, controller 재생 중 pause와 Practice 요약/입력 기록 보존, ready 카운트다운과 중복 시작 방지를 설명했다.
- controller paused 위치 우선순위, 모드 전환 전 loop/Practice 범위 계산과 paused 모드의 일반 loop 변환 경로를 명시했다. 현재 동작을 보존했다.
- 시작 세대/runtime 재검사와 과거 controller 정지, Sync/오류 상태의 pause 처리, 최신 상태로 UI/영상/RAF 시작을 설명했다.
- 영상 재개 인수, 직전 시각 취득 후 animation 정리로 null 초기화되는 현재 순서, 최신 요청 오류만 표시하고 Practice 모드 롤백은 하지 않는 경계를 명시했다.
- 제품 원본 snapshot hash·파일 전체 주석 제외 TypeScript 구문 동일성·완료 범위 누적 함수/콜백/메서드 계약 JSDoc 77개·typecheck/build 통과. 제품 동작·타입 변경 없음.
- 완전 완료 파일 수는 65/108 유지. 다음 9C-8는 키보드/버튼/seek/오디오 이벤트와 파일 끝 helper 및 전체 완료 점검이다.


### 2026-10-16 9C-6 완료 — 볼륨·스크롤 seek·재생 RAF

- `app_playback_binding.ts`의 `updateMasterVolumeFromInput`부터 `updatePlaybackScroll`과 악보 영역 이벤트 연결까지 내부 함수 3개·콜백 14개를 추가 해설했다. 파일 전체 완료는 아니다.
- 본 재생/미리듣기 볼륨 즉시 반영과 미리듣기 감쇠, 스크롤 이벤트의 RAF 병합·최신 상태/runtime 재취득·잠금 재검사를 설명했다.
- 수동 조작 일시정지→scrollLeft 초 변환→UI 선반영→loop 포함 controller seek→영상 동기화와 오류 안내 경계를 명시했다. 완료 경로에는 별도 요청 세대 검사가 없다.
- 재생 종료/레이아웃 없음의 RAF 중단, 자연 종료 처리, 시간 역행 시 영상 seek, 입력 기록 후 점수 갱신 순서를 설명했다.
- 재생 스크롤/seek UI/다음 RAF 예약과 finally의 성능 기록, capture 일시정지·passive 기본 스크롤 허용을 명시했다.
- 제품 원본 snapshot hash·파일 전체 주석 제외 TypeScript 구문 동일성·완료 범위 누적 함수/콜백/메서드 계약 JSDoc 59개·typecheck/build 통과. 제품 동작·타입 변경 없음.
- 완전 완료 파일 수는 65/108 유지. 다음 9C-7는 `togglePlayback`의 재생/일시정지·Practice 시작 조율이다.


### 2026-10-16 9C-5 완료 — 수동 조작과 카운트다운

- `app_playback_binding.ts`의 `pausePlaybackForManualSeek`부터 `startPracticeCountdown`까지 내부 함수 6개·콜백 1개를 추가 해설했다. 파일 전체 완료는 아니다.
- 재생 중 수동 조작의 악보/영상/RAF 정지, busy/산출물 오류/Practice 잠금 검사, 설정 변경의 tick 위치 보존과 일시정지 후보 구성·미리듣기 교체를 설명했다.
- 취소 핸들이 없는 타이머 Promise, 전용 카운트다운 AudioContext 재사용과 숫자별 oscillator/gain 생성을 명시했다.
- 비프음 주파수·오디오 시각·15ms 상승/160ms 감쇠/180ms 종료, 본 재생 masterVolume을 거치지 않는 출력 경로를 설명했다.
- 세대/runtime/Sync 창/모드의 매 대기 후 재검사, 새 timing/주법 대상 구성, playing 상태 전환 후 공통 Play 호출을 명시했다.
- 제품 원본 snapshot hash·파일 전체 주석 제외 TypeScript 구문 동일성·완료 범위 누적 함수/콜백/메서드 계약 JSDoc 42개·typecheck/build 통과. 제품 동작·타입 변경 없음.
- 완전 완료 파일 수는 65/108 유지. 다음 9C-6는 `updateMasterVolumeFromInput`부터 스크롤 seek와 재생 RAF 갱신이다.


### 2026-10-16 9C-4 완료 — 화면 갱신과 Sync 일시정지

- `app_playback_binding.ts`의 `invalidatePracticeCountdown`부터 Sync 버튼 연결까지 내부 함수 5개·콜백 11개를 추가 해설했다. 파일 전체 완료는 아니다.
- 카운트다운 세대 변경과 비프음 context 비동기 정리, 재생 RAF 취소·직전 시각 초기화·선택적 판정 기록 초기화를 설명했다.
- 프로그램 스크롤의 seek 억제와 다음 RAF 해제, 화면 보정 정규화/저장 및 10ms·1ms·Reset 버튼을 명시했다.
- Practice 종료 후 일반 표시 복구, Sync 진입의 악보/YouTube pause·기록 보존·playing→paused/countdown→ready 전환을 설명했다.
- capture 단계 정지와 비동기 시작 세대 무효화, 마이크를 직접 종료하지 않는 경계를 명시했다. 기존 '악보만' 설명을 실제 영상 pause 동작에 맞게 수정했다.
- 제품 원본 snapshot hash·파일 전체 주석 제외 TypeScript 구문 동일성·완료 범위 누적 함수/콜백/메서드 계약 JSDoc 35개·typecheck/build 통과. 제품 동작·타입 변경 없음.
- 완전 완료 파일 수는 65/108 유지. 다음 9C-5는 `pausePlaybackForManualSeek`부터 수동 조작·오디오 설정·카운트다운이다.


### 2026-10-16 9C-3 완료 — 기본 점수와 종료 조건

- `app_playback_binding.ts`의 `updatePracticeScoring`·`finishPracticePlayback`·`finishPracticeAfterNaturalPlaybackEnd` 내부 함수 3개를 추가 해설했다. 파일 전체 완료는 아니다.
- 보정 전 시각의 0.1초 간격 제한, Sync 보정 후 주법 우선 가산과 최신 상태 재취득, 범위 끝/기본·주법 대상 소진 종료 조건을 설명했다.
- 활성 target와 pitch/onset 비교, scoreEligible보다 먼저 기록하는 timing 사용/attack 충족 이력, 기본 점수/콤보/오버레이 반영을 명시했다.
- 기본 샘플 없음/비대상에도 주법 보너스 표시를 유지하고, 예외 흡수 시 앞선 상태 변경을 롤백하지 않는 범위를 설명했다.
- finished 상태의 요약/프레임 보존과 결과 창 표시, 오디오·마이크 직접 정지 미수행, 자연 종료의 전체 타임라인 길이/1e-6초 경계 검사를 명시했다.
- 제품 원본 snapshot hash·파일 전체 주석 제외 TypeScript 구문 동일성·완료 범위 누적 함수/콜백/메서드 계약 JSDoc 19개·typecheck/build 통과. 제품 동작·타입 변경 없음.
- 완전 완료 파일 수는 65/108 유지. 다음 9C-4는 `invalidatePracticeCountdown`부터 애니메이션·스크롤·Sync 일시정지 helper다.


### 2026-10-16 9C-2 완료 — 주법 보너스 조율

- `app_playback_binding.ts`의 `updatePracticeEffectBonus`부터 `hasPendingEffectBonusTarget`까지 내부 함수 4개·콜백 1개를 추가 해설했다. 파일 전체 완료는 아니다.
- gliss interval/vib segment/trem attack별 판정 단위, 실패 target 잠금·성공 키 중복 방지, trem 가변 runtime의 별도 이력을 설명했다.
- 앞선 target의 점수를 보존하도록 최신 상태를 다시 조회해 누적하고, 호출 반환값에는 마지막 성공만 남기는 계약을 명시했다. 기존 gliss 전용/반환값 없음 설명도 수정했다.
- target별 trem Map 참조 공유, 채택/보상 onset과 합성 hit 집합, 마지막 공격 시각/연속 횟수를 설명했다.
- vib 경계 포함 검사·gliss 구간 키 생성, 시간만 보는 남은 target 검사와 성공/실패 이력을 조회하지 않는 범위를 명시했다.
- 제품 원본 snapshot hash·파일 전체 주석 제외 TypeScript 구문 동일성·완료 범위 누적 함수/콜백/메서드 계약 JSDoc 16개·typecheck/build 통과. 제품 동작·타입 변경 없음.
- 완전 완료 파일 수는 65/108 유지. 다음 9C-3는 `updatePracticeScoring`의 기본 점수 누적과 종료 조건이다.


### 2026-10-16 9C-1 완료 — 재생 binding 계약과 초기 상태

- `app_playback_binding.ts`의 모듈/session/control 계약과 바인딩 진입 상태, `resetPracticeTimingState`·`updatePracticeTimingInput`을 해설했다. 파일 전체 완료는 아니다.
- 최신 상태/runtime 조회와 외부 재구성 책임, 선택적 YouTube 제어, 외부 animation 정리와 backend 정지의 차이를 설명했다.
- 재생 RAF/스크롤 seek RAF, 프로그램 스크롤 억제, 직전 재생/점수 시각, onset/악보 이벤트/주법 대상별 집합과 trem 상태 Map을 명시했다.
- 카운트다운 전용 AudioContext와 비동기 무효화 세대, 새 세션의 입력/판정 이력 교체를 설명했다.
- playing 모드 타입 좁히기, 중복 입력 처리는 history에 위임, Sync ms를 초로 바꿔 판정 시각에서 빼는 경계를 명시했다.
- 제품 원본 snapshot hash·파일 전체 주석 제외 TypeScript 구문 동일성·완료 범위 진입/내부 함수 3개와 메서드 계약 8개 JSDoc·typecheck/build 통과. 제품 동작·타입 변경 없음.
- 완전 완료 파일 수는 65/108 유지. 다음 9C-2는 `updatePracticeEffectBonus`부터 주법 보너스 판정과 helper를 진행한다.


### 2026-10-16 9B 완료 — 재생 runtime 구성

- `app_playback.ts` 함수 3개·측정 콜백 6개와 runtime/Practice 범위 타입 전체 해설을 완료했다.
- loop UI의 미지정 경계 기본값·끝 제외 범위·분모 1 tick과 tempo 기반 초 변환, 역순/빈 범위 비활성 및 clamp 미수행을 설명했다.
- 일반 반복과 Practice 1회 범위는 같은 경계 변환을 사용하되 소비하는 호출부의 의미가 다름을 명시했다.
- 분석 결과/활성 트랙→일정→시간 조회 큐→전용 backend→예약기→컨트롤러와 mapper 조립을 설명했다.
- 0.2초 lookahead와 25ms 타이머 단위 차이, UI 파형/백분율 볼륨의 생성 시점 취득, 동기 성능 측정 콜백을 명시했다.
- backend 생성 이후 실패 시 후보 자원 정리 후 오류 재전달, 앱 runtime 교체는 외부 책임인 경계를 설명했다.
- 제품 원본 snapshot hash·파일 전체 주석 제외 TypeScript 구문 동일성·전체 함수/콜백 JSDoc·typecheck/build 통과. 제품 동작·타입 변경 없음.
- 누적 65/108 파일 완료. 다음 9C는 `src/app/playback/app_playback_binding.ts`의 재생/Practice 이벤트 조율을 처리 단위별로 진행한다.


### 2026-10-16 9A 완료 — 입력 음 미리듣기

- `app_note_preview.ts` 함수/구현 메서드/콜백 7개와 runtime 메서드 계약 3개 전체 해설을 완료했다.
- 전용 oscillator backend·생성 시점 파형·백분율 볼륨 변환과 0.65 배율·3ms/35ms envelope 설정을 설명했다.
- 120ms 단발음과 60ms 접수 간격, performance 시간축과 발음 성공 전 시각 갱신, 유한성만 검사하는 MIDI 입력 경계를 명시했다.
- 비동기 시작 후 offset 0 예약·이전 음 release 유지·오류 흡수, dispose의 backend 정리와 대기 Promise 무효화 플래그 부재를 설명했다.
- 임시 ID와 고정 basic 값, 계약용 tick 0..1과 실제 초 단위 길이, cent/효과 없는 기본 음 미리듣기를 명시했다.
- 제품 원본 snapshot hash·파일 전체 주석 제외 TypeScript 구문 동일성·전체 함수/콜백/메서드 JSDoc·typecheck/build 통과. 제품 동작·타입 변경 없음.
- 누적 64/108 파일 완료. 다음 9B는 `src/app/playback/app_playback.ts`의 재생 runtime 구성이다.


### 2026-10-16 8E 완료 — 레이아웃·트랙 단계 종료

- `src/track/track_control.ts`의 함수 6개·콜백 1개와 공용 정책 상수 전체 해설을 완료했다.
- 2.6 명세와 renderer/audio/app 호출부를 확인했다. 고정 3트랙의 활성 여부·투명도·분석 결과 필터·그리기 순서만 담당하며 트랙 추가/삭제/이름 변경은 현재 범위가 아니다.
- UI 순서와 겹침 순서의 차이, 기본 활성 배열 복사, inactive 10% 불투명도와 빈 활성 목록을 설명했다.
- 미지원 ID 검사와 타입 좁히기, 모든 트랙 gain=1 및 활성 필터의 별도 역할, Set 조회·원래 결과 순서·객체 참조 공유를 명시했다.
- 그리기 순위의 미지원/누락 fallback과 타입 단언/실제 문자열 검사의 차이를 설명했다.
- 제품 원본 snapshot hash·파일 전체 주석 제외 TypeScript 구문 동일성·함수/콜백 JSDoc·typecheck/build 통과. 제품 동작·타입 변경 없음.
- 누적 63/108 파일, 8단계 레이아웃·트랙 6개 파일 완료. 다음 9A는 앱 재생 경계의 `app_note_preview.ts`부터 진행한다.


### 2026-10-16 8D-6 완료 — 레이아웃 대화상자 완료

- `bindLayoutDialogControls`의 이벤트 콜백 20개와 빈 슬롯 판별 콜백 1개를 추가 해설하고 `layout_dialog_binding.ts` 전체를 완료했다.
- 취소/닫기의 파일 결과 무효화·전역 드래그 정리·초안 폐기, 다시 열린 창을 보호하는 close 검사, Practice 잠금과 submit 기본 동작 차단을 설명했다.
- 현/공통 note 높이 변경, 현재 score 기반 Reset, 첫 빈 슬롯의 선택/이름만 준비하는 New Preset을 명시했다.
- 위/아래 행 추가·로컬/파일 버튼 연결·슬롯 변경 시 대기 파일 무효화·첫 File의 null/undefined 검사를 설명했다. 중복 바인딩 방지와 외부 dispose 반환은 없는 구조다.
- 파일 전체 함수 42개·콜백 39개·세션 메서드 계약 4개 JSDoc 점검 완료. 제품 원본 snapshot hash·파일 전체 주석 제외 TypeScript 구문 동일성·typecheck/build 통과. 제품 동작·타입 변경 없음.
- 누적 62/108 파일 완료. 다음 8E는 `src/track/track_control.ts`의 트랙 제어이며 이후 9단계 앱 재생/YouTube로 이어간다.
- GitHub 면담용 브랜치의 최신 업로드는 `3d7a938`(61/108)이다. 이번 대화상자 전체 해설은 아직 로컬에만 있다.


### 2026-10-16 8D-5 완료 — 프리셋 입출력

- `layout_dialog_binding.ts`의 `saveLayoutDraftToLocalPreset`부터 `syncLayoutAddRowHeightState`까지 함수 6개·콜백 4개 해설을 추가했다. 파일 전체 완료는 아니다.
- 기존 슬롯 메타데이터 유지·덮어쓰기 확인·직렬화 사전 검증과 storage 재검증/저장/재조회 경계를 설명했다.
- 대화상자 Load의 빈 슬롯 경고와 초안 유지, 파일 Save의 새 후보 생성·브라우저 다운로드 요청을 명시했다. 다운로드 안내는 디스크 저장 완료 확인이 아니다.
- 파일 읽기의 요청 세대 캡처·Promise 오류 전달·현재 요청/열린 창 검사, 다른 악기 확인과 초안 복원, 최신 요청만 입력을 비우는 finally를 설명했다.
- 로컬/파일 입출력은 실제 악보 Apply와 별개이며, 파일 불러오기는 로컬 슬롯에 자동 저장하지 않는 경계를 명시했다.
- 행 추가의 note/gap 높이 출처와 자동 MIDI/경계 계산 위임, 개별 높이 입력의 활성 여부만 변경하는 helper를 설명했다.
- 제품 원본 snapshot hash·파일 전체 주석 제외 TypeScript 구문 동일성·완료 범위 누적 함수/콜백/메서드 계약 JSDoc 63개·typecheck/build 통과. 제품 동작·타입 변경 없음.
- 완전 완료 파일 수는 61/108 유지. 다음 8D-6는 `bindLayoutDialogControls`의 이벤트 연결과 파일 전체 완료 점검이다.


### 2026-10-16 8D-4 완료 — 실제 적용과 툴바 프리셋

- `layout_dialog_binding.ts`의 `applyLayoutDialogDraft`부터 `applyLayoutToolbarDraft`까지 함수 8개·콜백 1개 해설을 추가했다. 파일 전체 완료는 아니다.
- Practice 잠금·최신 DOM 재취득·전체 트랙 삭제 셀 확인, 공통 앱 적용 함수의 검증/재구성과 실패 상태 전달을 설명했다.
- 성공 시 드래그/초안/비동기 파일 요청 정리·창 닫기·render·재생 초기화 순서를 명시했다.
- 모달 열기의 새 초안 구성, 악기 ID별 로컬 슬롯 조회와 오류 시 저장소를 변경하지 않는 빈 슬롯 표시를 설명했다.
- 툴바 default/슬롯 분기, 빈 슬롯의 기본 초안 fallback, 적용 실패/취소 메시지와 성공 선택값 반영을 명시했다. 목록 갱신은 현재 UI 선택값을 유지하며 실제 적용된 프리셋으로 되돌리는 기능은 아니다.
- `setLayoutDialogNotice`의 과거 미구현 전용 설명을 실제 공용 안내 역할에 맞게 수정하고 누락된 level 인수 설명을 추가했다. 코드 동작은 유지했다.
- 제품 원본 snapshot hash·파일 전체 주석 제외 TypeScript 구문 동일성·완료 범위 누적 함수/콜백/메서드 계약 JSDoc 53개·typecheck/build 통과. 제품 동작·타입 변경 없음.
- 완전 완료 파일 수는 61/108 유지. 다음 8D-5는 `saveLayoutDraftToLocalPreset`부터 로컬/파일 저장과 불러오기다.


### 2026-10-16 8D-3 완료 — 행 편집 UI와 입력 취득

- `layout_dialog_binding.ts`의 `createLayoutRowTableHead`부터 `bindLayoutStringPitchInputs`까지 함수 11개·콜백 9개 해설을 추가했다. 파일 전체 완료는 아니다.
- 행의 6칸 구성·radio 선택·gap 전용 높이 입력·삭제 버튼 조건, 입력 컨트롤 click의 중복 선택 방지를 설명했다.
- 같은 현 note의 배열 순서 양끝 삭제 정책과 최소 1개 유지, 최신 초안 재검증, 초안 행 삭제와 Apply의 실제 셀 삭제 경계를 명시했다.
- 실패 시 안내만 변경하고 성공 시 초안 교체/DOM 재구성, 초기화 전 조회 오류와 현재 참조 반환을 설명했다.
- 표시명 trim/빈 값 fallback·악기명 동기화·얕은 복사, stringId DOM 인덱스와 기존 현 순서 보존, openMidi 제거 후 조건부 재삽입을 명시했다.
- parseInt의 정수 접두부 해석과 범위 검사 미수행, 누락 DOM의 기존 필드 보존, MIDI change의 초안만 교체하는 경계를 설명했다.
- 제품 원본 snapshot hash·파일 전체 주석 제외 TypeScript 구문 동일성·완료 범위 누적 함수/콜백/메서드 계약 JSDoc 44개·typecheck/build 통과. 제품 동작·타입 변경 없음.
- 완전 완료 파일 수는 61/108 유지. 다음 8D-4는 `applyLayoutDialogDraft`부터 실제 적용·프리셋 조작 흐름이다.


### 2026-10-16 8D-2 완료 — 미리보기와 높이 조절

- `layout_dialog_binding.ts`의 `createPitchSelect`부터 `handleLayoutPreviewResizeEnd`까지 함수 10개·콜백 3개 해설을 추가했다. 파일 전체 완료는 아니다.
- MIDI 전체 범위의 내림차순 선택지와 sharp 표시, DOM 필드 식별, 선택 현의 행 목록/미리보기 재구성을 설명했다.
- note 라벨 색상과 gap 전용 손잡이, 최신 초안에서 행 선택, 버튼 click 제외와 CSS px 높이 표시를 명시했다.
- 드래그 시작 기준 보존·window 이벤트 수신·pointerId 필터 없음, 반올림/방향 반전/1..500px 제한·중복 높이 생략을 설명했다.
- 높이 변경 실패 시 기존 초안 유지, 성공 후보 반영과 재표시, 종료/취소 시 롤백 없이 listener 해제를 명시했다.
- 제품 원본 snapshot hash·파일 전체 주석 제외 TypeScript 구문 동일성·완료 범위 누적 함수/콜백/메서드 계약 JSDoc 24개·typecheck/build 통과. 제품 동작·타입 변경 없음.
- 완전 완료 파일 수는 61/108 유지. 다음 8D-3는 `createLayoutRowTableHead`부터 개별 행 편집 UI와 초안 반영 helper다.


### 2026-10-16 8D-1 완료 — 레이아웃 대화상자 진행 중

- `layout_dialog_binding.ts`의 모듈 상태·session 메서드 계약과 `createStringSummaryRow`까지 함수 6개·콜백 1개를 해설했다. 파일 전체 완료는 아니다.
- 공유 초안/높이 조절 상태, CSS px 기준과 마지막 높이, 파일 요청 세대 번호를 통한 오래된 비동기 결과 무효화를 설명했다.
- 초안에서 DOM 재구성 후 새 MIDI 입력에 이벤트 연결, family 표시 fallback, 대표 note 높이와 선택 현/행 표시 경계를 명시했다.
- 대화상자/툴바 슬롯 선택지의 차이, 기본값 복구, 현 ID와 표시 문구 분리, 개방현 MIDI fallback과 비활성 입력을 설명했다.
- 제품 원본 snapshot hash·파일 전체 주석 제외 TypeScript 구문 동일성·완료 범위 함수/콜백/메서드 계약 JSDoc 11개·typecheck/build 통과. 제품 동작·타입 변경 없음.
- 완전 완료 파일 수는 61/108 유지. 다음 8D-2는 `createPitchSelect`부터 목록/미리보기 DOM 구성으로 이어간다.
- 면담용 61/108 완료본은 SPREDbackup `commentary-2026-10-16` 브랜치의 `3d7a938`에 업로드했다. 이번 대화상자 부분 해설은 아직 업로드본에 포함되지 않는다.


### 2026-10-16 8C 완료

- `layout_preset.ts` 함수 10개·콜백 4개 전체 해설 완료.
- 2.5 명세와 dialog의 저장/직렬화 호출을 확인했다. 표시명 trim/code point 제한 후 후보 생성, 전체 포맷 검증과 저장은 외부 책임인 경계를 설명했다.
- 기존 ID/생성 시각 보존·UTC 수정 시각 갱신, 기준 악기 ID 전달, 악기명 반영과 객체 복사, 불러오기 현 선택 유지/행 선택 재설정을 명시했다.
- 시각 기반 ID의 충돌 검사 미제공, 파일명 금지 문자 정리와 UTF-16 길이 제한, record/type guard의 검사 범위를 설명했다.
- 제품 원본 snapshot hash·파일 전체 주석 제외 TypeScript 구문 동일성·전체 함수/콜백 JSDoc·typecheck/build 통과. 제품 동작·타입 변경 없음.
- 누적 61/108 파일 완료. 다음 8D는 `layout_dialog_binding.ts`의 대화상자 상태·초안 표시부터 처리 단위를 나누어 진행한다.
- 면담용 업로드는 SPREDbackup의 `commentary-2026-10-16` 브랜치, `c8a4cfc` 커밋(60/108 시점)에 완료했다. 이번 추가 작업은 아직 그 커밋에 포함되지 않는다.

### 2026-10-16 8B 완료

- `layout_apply.ts` 함수 7개·콜백 6개·적용 옵션 타입 1개 전체 해설 완료.
- 전체 트랙의 사라진 note row 참조 셀 집계, 삭제 허용 true 검사, 기존 전역 행/초안 편집 행 결합과 표시명 반영을 설명했다.
- 삭제 없음의 tracks 참조 재사용, 삭제가 있으면 모든 track/cells 컨테이너 복사와 생존 셀 객체 공유, 후보 전체 검증 및 외부 runtime 확정 경계를 명시했다.
- 제품 원본 snapshot hash·파일 전체 주석 제외 TypeScript 구문 동일성·전체 함수/콜백 JSDoc·typecheck/build 통과. 제품 동작·타입 변경 없음.
- 누적 60/108 파일 완료. 다음 8C는 `layout_preset.ts`의 프리셋/초안 변환이다.
- 면담용 중간본 업로드 요청에 따라 현재 60개 완료 시점 자료를 SPREDbackup 별도 브랜치에 보관한다. 전체 108개 완료 목표는 유지한다.

### 2026-10-16 8A-3 완료 — 레이아웃 초안 완료

- `layout_draft.ts`의 note/gap 삽입과 이웃/경계 helper 11개·콜백 5개를 추가해 파일 전체 함수 26개·콜백 14개 해설을 완료했다.
- 명시/자동 MIDI 선택·정수/현 음역/중복 검사, 삽입 방향별 이웃 탐색 우선순위와 ±1 반음 계산을 설명했다.
- 같은 현 인접 gap 금지·양쪽 note 경계 정렬·한쪽 끝의 가상 -1/128 경계·동일 경계 중복 및 내부 경계 검증 범위를 명시했다.
- 행 ID/표시명 생성, 선택 행 기준 삽입과 현 끝 fallback, 기존 행 참조를 공유하는 새 배열, 다른 현/gap을 건너뛰는 방향 탐색을 설명했다.
- 제품 원본 snapshot hash·파일 전체 주석 제외 TypeScript 구문 동일성·전체 함수/콜백 JSDoc·typecheck/build 통과. 제품 동작·타입 변경 없음.
- 누적 59/108 파일 완료. 다음 8B는 `layout_apply.ts`의 삭제 셀 집계·부분 복사·후보 검증과 적용 경계다.

### 2026-10-16 8A-2 완료 — 레이아웃 초안 진행 중

- `layout_draft.ts`의 `addLayoutDraftRow`부터 `validateRowHeight`까지 함수 8개·콜백 5개를 추가 해설했다. 파일 전체 완료는 아니다.
- 공통 높이/현 선택 검사 후 note/gap 위임, 대상 rowId 조회와 초안 행만 제거하는 경계, 삭제 후 현재 현의 첫 행 선택을 설명했다.
- 삭제 대상 현의 note 개수와 배열 순서 양끝 정책, gap 삭제의 별도 취급, 타입 술어/Extract와 정수 높이 검증을 명시했다.
- 악기 객체·현 배열·현 객체의 명시적 복사 및 note/gap 행 복사, 첫 행 조회의 gap 포함과 null 의미를 설명했다.
- 기존 삭제 안내의 “until Apply is implemented”는 현재 별도 layout_apply 구현과 맞지 않는 과거 문구다. 이번에는 동작/문자열을 보존하고 주석으로 설명했으며, 문구 수정은 별도 기능/UI 정리 범위다.
- 제품 원본 snapshot hash·파일 전체 주석 제외 TypeScript 구문 동일성·완료 범위 누적 함수/콜백 JSDoc 24개·typecheck/build 통과. 제품 동작·타입 변경 없음.
- 완전 완료 파일 수는 58/108 유지. 다음 8A-3는 `addNoteRow`부터 note/gap 삽입과 이웃 행/경계 계산 helper를 진행한다.

### 2026-10-16 8A-1 완료 — 레이아웃 초안 진행 중

- `layout_types.ts` 타입 4개 전체 해설 완료. 전역 제외 초안, 표시명/악기명 적용, 선택 ID, 모든 트랙의 삭제 셀 집계와 검증된 적용 후보/확정 상태의 차이를 설명했다.
- `layout_draft.ts`의 상수·입력/결과 타입과 생성/선택/높이 변경 함수 7개·콜백 4개를 `updateLayoutDraftCommonNoteHeight`까지 해설했다. draft 파일 전체 완료는 아니다.
- score 행/악기 정보 복사, 선택 helper의 검증 범위, 조회 배열과 내부 행 참조 공유, 대상 행만 복사하는 높이 갱신을 설명했다.
- 공통 높이는 첫 note 값(없으면 7px)이고 일괄 변경은 모든 현의 note 대상인 점, 같은 높이여도 성공 처리되는 조건을 명시했다.
- 두 파일 제품 원본 snapshot hash·파일 전체 주석 제외 TypeScript 구문 동일성·완료 범위 함수/콜백 JSDoc·typecheck/build 통과. 제품 동작·타입 변경 없음.
- 누적 58/108 파일 완료. 다음 8A-2는 `layout_draft.ts`의 `addLayoutDraftRow`부터 삭제 정책과 복사/검증 helper를 진행하고 note/gap 삽입 계산으로 이어간다.

### 2026-10-16 7J-6 완료 — 편집 단계 종료

- click/contextmenu/keydown 콜백 3개와 파일 끝 helper 4개 해설을 추가하고 `edit_pointer_binding.ts` 전체를 완료했다.
- 후속 click 억제·Practice ready 구간 선택 예외·근접 보정 없는 click hit·보기 선택/편집 분기를 설명했다. contextmenu는 메뉴만 억제하며 삭제는 pointer 경로가 담당한다.
- 입력 DOM 키 보호, busy/Practice 잠금, 범위 삭제/복사/잘라내기/붙여넣기 조건과 Escape의 clipboard/preview 종료 범위를 명시했다.
- 루프 경계 null 기본값·악보 범위 제한·역순 정렬과 끝 제외 tick의 표시용 -1 변환, 외부에는 반복 클릭 초기화만 반환하는 계약을 설명했다.
- 파일 전체 함수/콜백 40개와 메서드 계약 9개 JSDoc 점검 완료. 제품 원본 snapshot hash·파일 전체 주석 제외 TypeScript 구문 동일성·typecheck/build 통과. 제품 동작·타입 변경 없음.
- 누적 57/108 파일, 7단계 편집 13개 파일 완료. 다음 8A는 레이아웃 경계의 `layout_types.ts`와 `layout_draft.ts` 입력 계약부터 진행하고 적용/preset/dialog 및 트랙 제어로 이어간다.

### 2026-10-16 7J-5 완료 — pointer binding 진행 중

- pointermove/leave/up/cancel 이벤트 콜백 4개와 드래그 원문 해석 콜백 2개를 추가 해설했다. 파일 전체 완료는 아니다.
- 범위 선택 이동 우선 처리, 일반 이동의 붙여넣기 preview 갱신, 포인터 ID/잠금 검사와 4 CSS px 임계 거리 전환을 설명했다.
- 드래그 시작 셀 포함·동일 hit 중복 생략·행 잠금/열 보간 helper 위임·활성 트랙 확장·frame 대기열 누적을 명시했다.
- pointerup의 capture 해제·대기 flush 후 이력 종료, 단일 입력의 시작 hit 사용과 버튼별 순환/삭제를 설명했다.
- pointerleave는 clipboard/드래그를 종료하지 않으며, pointercancel은 롤백 대신 대기 명령까지 적용하고 이력을 종료한다. 범위 취소는 마지막 선택을 유지한다.
- 제품 원본 snapshot hash·파일 전체 주석 제외 TypeScript 구문 동일성·완료 범위 누적 함수/콜백/메서드 계약 JSDoc 42개·typecheck/build 통과. 제품 동작·타입 변경 없음.
- 완전 완료 파일 수는 56/108 유지. 다음 7J-6는 click/contextmenu/keyboard 이벤트와 파일 끝 루프/키보드 helper이며, 이후 pointer binding 전체 완료 점검을 진행한다.

### 2026-10-16 7J-4 완료 — pointer binding 진행 중

- `applyLoopPickForHit`·`applySinglePointerEdit` helper 2개와 pointerdown 콜백 1개를 추가 해설했다. 파일 전체 완료는 아니다.
- 루프 끝 셀 포함을 위한 +1 경계, 정규화와 pick 종료, Practice ready의 Range 안내를 설명했다.
- 단일 입력은 합성 전에 범위/clipboard/preview를 즉시 비우며 blocked 이후에도 유지되는 점, 반복 클릭 상태 반영과 handled/명령 적용 분기를 명시했다.
- pointerdown의 차단 순서, Ctrl+주 버튼 범위 선택과 Ctrl+보조 버튼 거절, 미리듣기 요청, 빈 영역 시작 허용 도구와 드래그 불가 입력의 단일 처리 준비를 설명했다.
- 시작 client 좌표·hit·행 잠금·직전 hit·누적 Map과 pointer capture를 구분했다. 실제 편집 확정은 이동/해제 후속 이벤트가 담당한다.
- 제품 원본 snapshot hash·파일 전체 주석 제외 TypeScript 구문 동일성·완료 범위 누적 함수/콜백/메서드 계약 JSDoc 36개·typecheck/build 통과. 제품 동작·타입 변경 없음.
- 완전 완료 파일 수는 56/108 유지. 다음 7J-5는 pointermove/leave/up/cancel의 드래그 진행·flush·이력 종료이며 이후 click/contextmenu/keyboard와 끝 helper를 진행한다.

### 2026-10-16 7J-3 완료 — pointer binding 진행 중

- `updateRangeSelection`부터 `pasteRangeClipboard`까지 범위 helper 5개를 추가 해설했다. 파일 전체 완료는 아니다.
- 2.9 실패 처리 결정과 main의 uiAfter 확정을 확인했다. 범위 계산 실패 시 마지막 선택 유지, 선택 갱신 시 clipboard 보존/preview 숨김 및 overlay만 갱신하는 경계를 설명했다.
- 삭제/잘라내기/붙여넣기의 UI 후보를 미리 확정하지 않고 편집 성공에 결합하는 흐름과 복사의 즉시 상태 갱신을 구분했다.
- 전역 0열의 복사 허용/삭제 보호에 따른 잘라내기 복사 개수와 삭제 명령 수 차이, 빈 명령일 때 기존 clipboard 유지, 붙여넣기 anchor 우선순위와 반환 범위 미사용을 명시했다.
- 제품 원본 snapshot hash·파일 전체 주석 제외 TypeScript 구문 동일성·완료 범위 누적 함수/콜백/메서드 계약 JSDoc 33개·typecheck/build 통과. 제품 동작·타입 변경 없음.
- 완전 완료 파일 수는 56/108 유지. 다음 7J-4는 `applyLoopPickForHit`·`applySinglePointerEdit` 및 포인터 이벤트 연결이다.

### 2026-10-16 7J-2 완료 — pointer binding 진행 중

- `edit_pointer_binding.ts`의 `getPointerEditHit`부터 `setStatusMessage`까지 helper 8개를 추가 해설했다. 파일 전체 완료는 아니다.
- 공용 hit test의 note 행 근접 보정과 가로 열 단독 조회, viewport→stage CSS px 변환·열 내림·가로 경계 검사를 설명했다.
- clipboard를 보존하는 preview 숨김과 clipboard까지 비우는 종료의 차이, 표시 조건과 무관한 최근 열 추적, 같은 열 overlay 갱신 생략을 명시했다.
- 미리듣기의 실제 note 행 재확인·rowId 중복 억제·행 기본 MIDI 사용과 runtime 요청 전 key 확정, key 초기화가 오디오 중단이 아닌 점을 설명했다.
- 최신 상태의 메시지만 교체하고 상태줄을 동기화하는 경계를 설명했다.
- 제품 원본 snapshot hash·파일 전체 주석 제외 TypeScript 구문 동일성·완료 범위 누적 함수/콜백/메서드 계약 JSDoc 28개·typecheck/build 통과. 제품 동작·타입 변경 없음.
- 완전 완료 파일 수는 56/108 유지. 다음 7J-3는 `updateRangeSelection`부터 범위 삭제/복사/잘라내기/붙여넣기 명령이며, 이후 루프 선택과 포인터 이벤트를 진행한다.

### 2026-10-16 7J-1 완료 — pointer binding 진행 중

- `edit_pointer_binding.ts` 모듈/진입 계약, 두 상수, 세션/control 타입의 메서드 9개, 클로저 상태, 내부 helper 8개와 콜백 2개를 `queueDragEdits`까지 해설했다. 파일 전체 완료는 아니다.
- CSS px 거리 기준, 반복 클릭/일반 drag/범위 drag/미리듣기/붙여넣기 열/RAF/이력 상태의 역할을 분리했다.
- 대표 note 명령을 확장 시점 활성 트랙에 복제하고 전역은 한 번만 유지하는 흐름, frame 대기 Map의 마지막 명령 유지와 드래그 전체 중복 기록의 차이를 설명했다.
- 드래그 이력 시작/종료와 frame 단위 적용의 분리, flush 전 예약 취소·대기열 비우기·적용 위임, 자동 재삽입/재시도 미제공을 명시했다. cancel transaction은 외부 계약에 있으나 이 binding에서 호출하지 않는다.
- 제품 원본 snapshot hash·파일 전체 주석 제외 TypeScript 구문 동일성·완료 범위 함수/콜백/메서드 계약 JSDoc·typecheck/build 통과. 제품 동작·타입 변경 없음.
- 완전 완료 파일 수는 56/108 유지. 다음 7J-2는 `getPointerEditHit`부터 좌표 조회·붙여넣기 preview·행 음정 preview·상태 안내 helper이며, 이후 범위 명령과 이벤트 연결을 진행한다.

### 2026-10-16 7I 완료

- `edit_panel_binding.ts` 진입 함수 1개·내부 helper/콜백 12개·세션 메서드 계약 4개 해설 완료.
- main의 session 연결, UI 미리보기 동기화, fitScoreHeight 호출을 확인했다. 이벤트 시점 최신 상태 조회, 편집 진입의 default 입력·루프 해제·높이 맞춤, Practice 잠금 분기를 설명했다.
- microPitch/숫자 DOM 정규화와 최종 합성 검증의 분리, 숫자/ramp 변경의 클릭 순환 초기화, ramp dataset 허용값 좁히기를 명시했다.
- default↔tuplet/pletExtend 전환과 슬롯 초안 재독, Finalize가 실제 악보 적용이 아닌 다음 머리 배치 클릭 준비인 점, click/focus/input의 슬롯 처리 차이를 설명했다.
- 세션 상태 확정과 UI 갱신의 분리, DOM 리스너 등록 및 해제/중복 방지 미제공 경계를 명시했다.
- 제품 원본 snapshot hash·전체 주석 제외 TypeScript 구문 동일성·전체 함수/콜백/메서드 계약 JSDoc·typecheck/build 통과. 제품 동작·타입 변경 없음.
- 누적 56/108 파일 완료. 다음 7J는 `edit_pointer_binding.ts`의 포인터 상태·편집 transaction·범위 명령·이벤트 연결을 나누어 진행한다.

### 2026-10-16 7H 완료

- `edit_range_selection.ts` 함수 8개·콜백 22개·삭제 결과 타입 1개 해설 완료.
- 2.9 명세와 pointer binding 호출을 확인해 시작 행 종류 고정, renderer 순서의 같은 종류 행 수집, 열 반열린 구간 정규화와 호출 시점 트랙 배열 복사를 설명했다.
- 실제 저장 셀만 삭제/복사하는 순회, 전역 0열 삭제 보호와 복사 허용, 선택에 저장된 트랙 유지, 행 offset과 열 offset 및 빈 영역 폭의 차이를 명시했다.
- 붙여넣기는 원본 행/트랙을 유지하고 열만 이동한다. 누락 행/종류 변경/삭제 트랙/열 범위 밖 셀 제외, 빈 칸은 대상 셀을 지우지 않는 흐름을 설명했다.
- 반환 범위 메타데이터와 실제 edits의 차이, 현재 호출부의 붙여넣기 후 선택 해제, helper가 상태/OS clipboard/score를 직접 수정하지 않는 경계를 설명했다.
- 제품 원본 snapshot hash·전체 주석 제외 TypeScript 구문 동일성·전체 함수/콜백 JSDoc·typecheck/build 통과. 제품 동작·타입 변경 없음.
- 누적 55/108 파일 완료. 다음 7I는 `edit_panel_binding.ts`의 패널 이벤트와 도구 상태 동기화이며, 이후 `edit_pointer_binding.ts`를 진행한다.

### 2026-10-16 7G 완료

- `edit_history.ts` 함수 10개·콜백 1개·조회 타입 1개 해설 완료.
- 2.10의 최신 인덱스 조회 계약과 main의 transaction/Undo/Redo 호출을 확인했다. 두 Map 참조 snapshot과 과거 Map/셀 불변 전제, 이력에는 문자열 patch만 저장하는 경계를 설명했다.
- 요청 원문 대신 대상 좌표만 수집하고 최종 전후 Map을 비교하는 흐름, 마지막 selection 참조와 최초 key 순서 유지, 순변경 없는 셀 제외를 명시했다.
- 빈 patch의 redo 보존, entry 수 제한과 오래된 항목 제거, 배열 복사와 entry 참조 공유, Undo/Redo 스택 이동 후보를 호출부가 편집 성공 시 확정하는 흐름을 설명했다.
- null 셀 부재→빈 문자열 삭제 명령 변환, 전역 좌표의 트랙 무관 key, ID 생성의 시각/난수 조합을 설명했다. transaction 시작/종료 자체는 main의 책임이다.
- 제품 원본 snapshot hash·전체 주석 제외 TypeScript 구문 동일성·전체 함수/콜백 JSDoc·typecheck/build 통과. 제품 동작·타입 변경 없음.
- 누적 54/108 파일 완료. 다음 7H는 `edit_range_selection.ts`의 범위 선택·복사/붙여넣기·삭제 명령 생성이다.

### 2026-10-16 7F 완료

- `edit_commit_effects.ts` 함수 3개·외부 동작 메서드 계약 4개·타입 2개 해설 완료.
- main의 악보/이력 확정 뒤 주입되는 동기 효과를 확인하고, 정상 render→재생 갱신 및 render 실패→중단→전체 refresh 1회→재생 갱신 순서를 설명했다.
- stop 실패 시 화면 복구 생략, refresh 실패 시 재생 갱신 생략, playback 실패 시 재시도 없이 중단하며 추가 중단 오류도 메시지에 보존하는 차이를 명시했다.
- ready가 실제 재생 중임을 뜻하지 않는 점, recovered가 화면 복구 성공을 뜻하는 점, 악보 확정과 출력 실패 결과의 분리를 설명했다. errorText의 unknown 좁히기와 문자열 변환 범위도 명시했다.
- 제품 원본 snapshot hash·전체 주석 제외 TypeScript 구문 동일성·전체 함수/메서드 계약 JSDoc·typecheck/build 통과. 제품 동작·타입 변경 없음.
- 누적 53/108 파일 완료. 다음 7G는 `edit_history.ts`의 셀 변경 패치·transaction·undo/redo 상태 흐름이다.

### 2026-10-16 7E 완료

- `edit_controller.ts` 함수 9개·콜백 2개 해설 완료.
- DOM 문자열의 타입 단언과 런타임 검증 구분, 모든 슬롯 input 복사와 활성 번호 범위 검사, default 동기화와 tuplet 도구 전환의 차이를 설명했다.
- SELECT ROW의 AUTO 본문/pitch 해소·삭제의 빈 슬롯 처리·주석 제외·@n 행 MIDI 부여와 슬롯 DOM 직접 쓰기/초안 재독을 구분했다.
- parser를 통한 머리 셀 확인, 첫 음표 슬롯의 @n 위치를 같은 stringId 안에서 찾는 배치 보정, 전부 쉼인 경우 원래 hit 유지와 음역 밖 거절을 설명했다.
- 일반 click helper는 busy일 때 상태를 보존하고 나머지는 선택/안내만 갱신한다. 기존 JSDoc의 mutation 표현을 실제 동작에 맞춰 정정했다.
- 제품 원본 snapshot hash·전체 주석 제외 TypeScript 구문 동일성·전체 함수/콜백 JSDoc·typecheck/build 통과. 제품 동작·타입 변경 없음.
- 누적 52/108 파일 완료. 다음 7F는 `edit_commit_effects.ts`의 편집 확정 후 재생/화면 동기화 효과이며, 이후 이력·범위 선택·binding을 진행한다.

### 2026-10-16 7D-2 완료

- `edit_interaction.ts` 함수 4개·콜백 1개·결과/옵션 타입 2개 해설 완료.
- 첫 활성 트랙 선택과 기본값, 전역/트랙별 기존 원문 조회, 클릭의 모드 검사→강제 삭제→전역 숫자→tuplet 슬롯→도구 합성 순서를 설명했다.
- SELECT ROW의 슬롯 DOM/초안 갱신과 경고 상태 반환, tuplet 머리 위치 보정, 실패 경로별 반복 클릭 상태 보존/초기화를 구분했다.
- 드래그의 보조 버튼 삭제/전역 숫자가 모드 검사보다 앞서는 순서와 기존 셀 기준 순환, 주석 원문 제외 조건을 명시했다. 실제 score 변경은 후속 적용 경로의 책임이다.
- 제품 원본 snapshot hash·전체 주석 제외 TypeScript 구문 동일성·전체 함수/콜백 JSDoc·typecheck/build 통과. 제품 동작·타입 변경 없음.
- 누적 51/108 파일 완료. 다음 7E는 `edit_controller.ts`의 도구 패널/tuplet 초안 제어부터 진행한다.

### 2026-10-16 7D-1 완료

- interaction이 호출하는 공용 `edit_pointer.ts`부터 전체 함수 8개·상태/입력 타입 3개·callback 계약 2개 해설 완료. interaction 본문은 다음 단위로 남겼다.
- 반복 클릭의 대상/패널 원문 일치 조건과 다음 단계, 기존 셀 prefix 기반 drag 순환, 패널 원문의 pitch suffix 추출 한계, CSS px 이동 거리 판정을 설명했다.
- drag의 행 종류 잠금·같은 행 양끝 포함 열 보간·중복 key 제외·Map 직접 변경·이번 추가 목록 반환과 lastHit 갱신을 구분했다.
- 이전 계획의 “좌표 변환” 표현은 실제 역할에 맞춰 정정한다. 이 파일은 이미 hit test된 행/열을 받아 명령을 만들며 픽셀→악보 변환은 담당하지 않는다.
- 제품 원본 snapshot hash·전체 주석 제외 TypeScript 구문 동일성·전체 함수 JSDoc·typecheck/build 통과. 제품 동작·타입 변경 없음.
- 누적 50/108 파일 완료. 다음 7D-2는 `edit_interaction.ts`의 대표 트랙/기존 원문 조회와 단일 클릭·드래그 명령 해석이다.


### 2026-10-16 7C 완료

- `edit_number.ts` 함수 5개·콜백 2개와 `edit_tuplet.ts` 함수 1개·콜백 2개·타입 3개 해설 완료.
- ramp 버튼의 DOM/aria 상태와 fallback, 문자 제거 정규화와 값 검증의 차이, 실제 global 행 재조회·BPM/dynamics만 ramp 허용·원문 suffix 합성을 설명했다.
- tuplet 초안 인덱스와 배열 순서 구분, 누락 슬롯 빈 값·중복 첫 항목·범위 밖 무시, activeSlotIndex 미사용, wrapper 포함 길이 제한과 슬롯 parser 검증 경계를 설명했다.
- 두 파일 제품 원본 snapshot hash·전체 주석 제외 TypeScript 구문 동일성·전체 함수/콜백 JSDoc·typecheck/build 통과. 제품 동작·타입 변경 없음.
- 누적 49/108 파일 완료. 다음 7D는 `edit_interaction.ts`의 모드별 클릭/드래그 편집 해석과 `edit_pointer.ts` 좌표 변환이며, 이후 controller/확정 효과/이력/범위와 binding을 진행한다.


### 2026-10-16 7B 완료

- `edit_core.ts` 함수 1개·요청/결과 타입 2개와 `edit_default.ts` 함수 12개·입력 타입 4개·escape 집합 2개 해설 완료.
- default/tuplet 요청과 apply/delete/blocked 결과, 검증 후 합성·빈 custom 삭제 조건, 도구 모드별 본문 선택과 예약문자 escape·토큰 순서를 설명했다.
- MIDI/cent의 공백 허용·문법/범위 검사와 effective token 판정의 차이, AUTO◇ 내부 표식, 0 suffix 생략, comment/eraser/holdStart의 별도 경로 및 token 배열 변경 부수 효과를 명시했다.
- 두 파일 제품 원본 snapshot hash·전체 주석 제외 TypeScript 구문 동일성·전체 함수 JSDoc·typecheck/build 통과. 제품 동작·타입 변경 없음.
- 누적 47/108 파일 완료. 다음 7C는 `edit_number.ts`와 `edit_tuplet.ts`의 전역 숫자 입력·tuplet 초안/확정 원문 생성이다.


### 2026-10-16 7A 완료

- `edit_apply.ts` 전체 함수 11개·콜백 6개·결과/그룹 타입 2개 해설 완료.
- 모든 요청의 길이/전역 0열 삭제 검증, gap 거절·트랙 존재 확인, 저장 영역별 그룹화, 대상 컨테이너 복사와 기존 셀 참조 공유를 설명했다.
- 좌표별 마지막 요청과 원본 원문 비교, 없는 셀 삭제/원복 batch의 무변경, 원본 score 반환 계약, updated=요청 수와 isDelete=전체 요청 삭제의 차이를 명시했다.
- note 이름의 wrapper가 공용 경로에 위임하는 범위와 parser/모든 좌표 검증을 담당하지 않는 한계, 후보 복사본만 변경하고 상태 확정은 외부 책임인 점을 구분했다.
- 제품 원본 snapshot hash·전체 주석 제외 TypeScript 구문 동일성·전체 함수/콜백 JSDoc·typecheck/build 통과. 제품 동작·타입 변경 없음.
- 누적 45/108 파일 완료. 다음 7B는 `edit_core.ts`와 `edit_default.ts`의 도구 입력·원문 구성 경계부터 진행한다.


### 2026-10-16 6D 완료 — 앱 상태·산출물 단계 종료

- 부분 재계산 모듈은 진입부와 재사용 helper를 함께 검토해 전체 함수 9개·콜백 10개·입출력 타입 2개 해설 완료.
- note/global/mixed 분류와 null fallback, 트랙 전체 재파싱/분석·누락 트랙 추가, 전역 타임라인 재생성과 tick 이벤트 재사용을 2.8 최신 계약에 맞춰 설명했다.
- 최상위 Readonly와 중첩 참조 공유, Map 복사/트랙 결과 교체, 편집 트랙만 renderer에 전달하는 분석 view, 새/기존 아이템 병합과 공용 정렬·전역/노트 marker 분리를 명시했다.
- 제품 원본 snapshot hash·전체 주석 제외 TypeScript 구문 동일성·전체 함수/콜백 JSDoc·typecheck/build 통과. 제품 동작·타입 변경 없음.
- 누적 44/108 파일, 6단계 4개 파일 완료. 다음 7A는 `app/edit/edit_apply.ts`의 편집 입력/검증·원문 반영 계약부터 진행하고, 편집 core/도구·확정/이력·입력 binding으로 이어간다.


### 2026-10-16 6C 완료

- `canvas_renderer_adapter.ts` 전체 함수 1개·콜백 1개·전역 라벨 map 해설 완료.
- global/note/gap 타입 좁히기, ID/표시 라벨/MIDI/높이 전달, 원본 순서의 새 행 객체/배열 생성, 빈 열 포함 columnCount와 zoom 전 px 폭을 설명했다.
- 2.1 명세 및 coordinate 소비 코드에 맞춰 셀/분석 아이템 추가와 zoom/픽셀 계산의 별도 책임을 구분했다. 이 adapter는 RuntimeDocument의 indexes를 사용하지 않는다.
- 제품 원본 snapshot hash·전체 주석 제외 TypeScript 구문 동일성·전체 함수/콜백 JSDoc·typecheck/build 통과. 제품 동작·타입 변경 없음.
- 누적 43/108 파일 완료. 다음 6D-1은 `orchestration/partial_rebuild/partial_rebuild_artifacts.ts`의 입력/출력 계약·부분 계산 진입부이며 영향 범위별 재사용 helper를 나누어 진행한다.


### 2026-10-16 6B-3 완료 — 앱 runtime 종료

- `applyMusicDataEditToState`부터 마지막 batch wrapper까지 함수 7개·콜백 5개·결과 유니온 해설 완료. `app_runtime.ts` 전체 함수 20개·콜백 14개를 마쳤다.
- metadata 교체의 기존 인덱스 유효성, YouTube 동일값 원본 반환과 수정 시각 갱신, 레이아웃 검증/삭제 허용·전체 재생성·좌표/이력 정리를 설명했다.
- 단일 note 전체 계산과 batch 부분 계산, 원본 score 참조 기반 무변경 판정, 마지막 명령 선택, null fallback과 예외 거절의 차이, 후보 반환/상위 확정 책임을 구분했다.
- 기존 단일 편집 wrapper 설명을 실제 idle 반환에 맞췄다. 오류 처리에서 unknown 좁히기와 원본 문서/산출물/이력 보존을 명시했다.
- 제품 원본 snapshot hash·전체 주석 제외 TypeScript 구문 동일성·전체 함수/콜백 JSDoc·typecheck/build 통과. 제품 동작·타입 변경 없음.
- 누적 42/108 파일 완료. 다음 6C는 `canvas_renderer_adapter.ts`의 score→renderer source 변환이며 이후 partial rebuild 모듈을 진행한다.


### 2026-10-16 6B-2 완료

- `applyActiveTrackIdsToState`부터 `loadScoreTextAsInitialState`까지 함수 7개·콜백 7개 해설 완료. runtime 누적 함수 13개·콜백 9개이며 파일 전체 완료는 아니다.
- 표시 옵션 변경의 문서/분석 재사용, 열 확장/축소의 정수·상한/최소 열 검증, 전체 산출물 재생성, 오른쪽 셀 필터·삭제 개수 집계와 원본 셀 참조 공유를 설명했다.
- 구조 변경의 이력/loop 초기화, 단일/범위 선택 정리와 clipboard 유지, Clear All의 layout/instData/트랙 설정 보존·전역 0열 초기화·metadata 교체를 명시했다.
- JSON 로드 결과 유니온과 이후 산출물 생성 예외의 별도 경계, 후보 상태 반환과 실제 draw/오디오 갱신의 책임을 구분했다.
- 제품 원본 snapshot hash·전체 주석 제외 TypeScript 구문 동일성·해설 범위 JSDoc·typecheck/build 통과. 제품 동작·타입 변경 없음.
- 전체 완료 파일은 41/108 유지. 다음 6B-3은 `applyMusicDataEditToState`부터 metadata·셀 편집·레이아웃 및 나머지 helper이다.


### 2026-10-16 6B-1 완료

- `app_runtime.ts` 모듈·기본값 3개와 `createDefaultMusicData`부터 `createInitialState`까지 함수 6개·콜백 2개 해설 완료. 파일 전체 완료는 아니다.
- 기본 전역 원문·metadata 시간/영상 설정, 전체 파싱→분석→렌더 입력, marker 분리/새 배열 정렬, 표시용 행 반전의 원본 배열 보존·객체 공유를 설명했다.
- 초기 문서/산출물 참조·활성 배열/loop 복사, 브라우저 보정값 로드, 새 이력/선택 초기화, 실제 픽셀 layout 미생성과 기본 복귀 layout 구분을 설명했다. 빠진 activeTrackIds/reverseRows 인수 JSDoc도 보완했다.
- 제품 원본 snapshot hash·파일 전체 주석 제외 TypeScript 구문 동일성·해설 범위 JSDoc·typecheck/build 통과. 제품 동작·타입 변경 없음.
- 전체 완료 파일은 41/108 유지. 다음 6B-2는 `applyActiveTrackIdsToState`부터 표시 옵션/악보 로드·편집 상태 갱신 함수군이다.


### 2026-10-16 6A-3 완료 — 앱 타입 종료

- AppDom 196개 요소 참조를 검토하고 컨테이너/입력/표시/대화상자별 필요한 해설을 보강했다. `app_types.ts` 전체 타입 20개 완료.
- scroll/Canvas stage와 label 동기화, typed DOM 참조와 실제 데이터의 차이, 편집 원문/미리보기·배열 입력, 파일/로컬 저장 경로, loop·Practice 입력/화면 보정과 실시간/결과 표시를 설명했다.
- zoom/speed 퍼센트와 보정 ms, YouTube 악보/local offset 및 player mount, 레이아웃 초안/프리셋 제어와 실제 renderer target을 구분했다. 이름과 주변 설명만으로 명확한 버튼은 반복 설명을 생략했다.
- 제품 원본 snapshot hash·파일 전체 주석 제외 TypeScript 구문 동일성·전체 타입 JSDoc·typecheck/build 통과. 제품 동작·타입 변경 없음.
- 누적 41/108 파일 완료. 다음 6B-1은 `app_runtime.ts`의 초기값·문서 파생 산출물 생성·초기 상태 구성부터 진행한다.


### 2026-10-16 6A-2 완료

- `AppState`의 전체 필드 해설 완료. app_types 누적 19개 타입이며 AppDom은 다음 단위로 남아 있다.
- 확정 document와 parsed/analysis/renderInput/layout의 역할, outputSyncError의 확정 후 복구 정책, 활성 트랙/표시/속도/loop 상태, 단일·범위 선택과 클립보드/preview의 null 의미를 설명했다.
- Practice 입력/화면 보정과 YouTube 로컬 보정의 ms 단위·저장 경계, history/mode/busy의 역할, defaultLayoutDraft의 기본 복귀 기준을 실제 초기화·사용 지점과 대조했다. 내부 필드 블록 주석은 가이드에 맞춰 //로 정리했다.
- 제품 원본 snapshot hash·파일 전체 주석 제외 TypeScript 구문 동일성·typecheck/build 통과. 제품 동작·타입 변경 없음.
- 전체 완료 파일은 40/108 유지. 다음 6A-3은 AppDom의 화면 컨테이너·편집/저장/Practice/YouTube 제어 요소 참조 계약이다.


### 2026-10-16 6A-1 완료

- `app_types.ts`의 UiStatusLevel부터 UndoHistoryState까지 공용 타입 18개 해설 완료. AppState/AppDom은 다음 단위이며 파일 전체 완료는 아니다.
- 상태/도구 유니온 각 경우, number ramp 토큰, hit/선택 좌표, 범위의 배타적 끝, sparse clipboard의 원본 행 목록·상대 열·선택적 track, 미리보기 null을 설명했다.
- scoreOrigin에 따른 저장 timestamp 정책, loop 경계 선택 상태, 이력의 셀 부재 null과 한 조작의 patch 묶음·stack 한도를 실제 편집/저장 helper와 대조했다. 2.2의 최신 확정/출력 오류 정책도 확인했다.
- 제품 원본 snapshot hash·파일 전체 주석 제외 TypeScript 구문 동일성·타입 JSDoc·typecheck/build 통과. 제품 동작·타입 변경 없음.
- 전체 완료 파일은 40/108 유지. 다음 6A-2는 AppState의 문서·파생 산출물·사용자 설정·편집/Practice 상태 계약이다. 큰 AppDom 묶음은 그 다음 단위로 진행한다.


### 2026-10-16 5G 완료 — 오디오 단계 종료

- controller는 입력/계약부터 타이머·loop helper까지 함께 검토하여 전체를 완료했다. `playback_controller.ts` 함수 9개·반환 메서드 11개·타입 메서드 계약 11개·측정 콜백 17개 해설 완료.
- 상태별 위치와 audio/score 기준점, generation 기반 비동기 시작 취소, 실제 음원 정지와 예약 키 초기화의 분리, pause/resume/seek/stop/dispose, 현재 clock 차이·loop 회차/나머지·범위 정규화를 설명했다.
- 자연 종료는 악보 끝에 위치를 두고 타이머만 멈추며, 명시적 stop은 음원/키 정리와 0초 복귀를 수행한다. getState는 내부 객체 참조를 반환하고 dispose는 scheduler 키를 비우지 않는다.
- 검토 사항: 비재생 seek 경로는 generation을 증가시키지 않아 준비 중 play의 후속 시작을 취소하지 않을 수 있다. 실제 코드를 설명하고 후속 기능 검토 사항으로 남겼으며 이번에 수정하지 않았다.
- 제품 원본 snapshot hash·전체 주석 제외 TypeScript 구문 동일성·전체 함수/메서드/콜백 JSDoc·typecheck/build 통과. 제품 동작·타입 변경 없음.
- 누적 40/108 파일, 5단계 오디오 7개 파일 완료. 다음 6A는 `app/app_types.ts`의 앱 상태/산출물 계약이며 이후 app_runtime·renderer adapter·partial rebuild를 진행한다.


### 2026-10-16 5F-4 완료 — backend 종료

- `clampEffectTimeRange`부터 마지막 정규화 helper까지 함수 9개 해설 완료. backend 전체 함수 25개·메서드 6개·콜백 13개와 타입/상수 해설을 마쳤다.
- 악보 초→AudioContext 절대 초 변환·발음 범위 교집합·null 반환, 원본 값/참조 미변경, 표준/webkit 생성자 선택과 타입 단언, compressor 설정/연결 책임을 설명했다.
- UI volume과 자동화 gain의 서로 다른 비유한 기본값, master gain 제곱, 0초 옵션 대체·fallback 미검증·양수 상한 없음 등 실제 정규화 범위를 명시했다.
- 제품 원본 snapshot hash·파일 전체 주석 제외 TypeScript 구문 동일성·전체 함수/메서드/콜백 JSDoc·typecheck/build 통과. 제품 동작·타입 변경 없음.
- 누적 39/108 파일 완료. 다음 5G-1은 `playback_controller.ts`의 입력/상태·재생 제어 진입부이며 타이머/loop/clock helper를 나누어 이어간다.


### 2026-10-16 5F-3 완료

- `applyVibratoEffects`부터 `createEdgeEnvelope`까지 함수 7개·콜백 7개 해설 완료. backend 누적 함수 16개·메서드 6개·콜백 13개이며 파일 전체 완료는 아니다.
- vibrato LFO/depth 생성·detune 연결·효과 구간 on/off·수명 등록, 강약/동시 발음 gain의 필터/타입 좁히기/새 배열 정렬·배율 제한·instant/linear 예약을 설명했다.
- tremolo의 다음 효과 간격과 gain 복귀, tick×division 기반 pulse 수 보정/상한·균등 초 분할·gate duty/ramp, envelope의 상승/유지/하강 및 짧은 발음 경계 제한을 설명했다.
- 시간 clip 자체는 값 재보간을 하지 않으며 scheduler와 책임을 나눈다. 기존 Tone.js 비교 문구는 외부 재사용 근거로 확대하지 않고 실제 LFO 동작 설명으로 교체했다.
- 제품 원본 snapshot hash·전체 주석 제외 TypeScript 구문 동일성·해설 범위 JSDoc·typecheck/build 통과. 제품 동작·타입 변경 없음.
- 전체 완료 파일은 38/108 유지. 다음 5F-4는 `clampEffectTimeRange`부터 시간 교집합·context 생성자·limiter·gain/옵션 정규화 helper 및 backend 전체 검토이다.


### 2026-10-16 5F-2 완료

- backend의 `scheduleNoteEvent`·`scheduleGlissEvent`·`scheduleGlissChainEvent`·`scheduleGlissChainFrequency` 4개 함수·콜백 6개 해설 완료. 누적 함수 9개·메서드 6개·콜백 6개이며 파일 전체 완료는 아니다.
- 발음 수 상한·현재 clock+offset·note 최소 길이·gliss 원래 길이·양끝 fade 제한, 노드 생성/소유 묶음, 효과·강약·보정·envelope 역할과 연결 순서, ended 정리 및 끝+20 ms stop을 설명했다.
- 이전 MIN_NOTE_SECONDS 주석을 실제 일반 note에만 적용되는 범위로 정정했다. chain은 입력 순서의 끝 Hz ramp를 연결하며 정렬/틈 보정을 하지 않는다.
- 비교 확인: scheduler의 재개/clip은 반음 단위 선형 보간이고 backend 출력은 Hz 선형 ramp이다. 두 곡선이 같다고 설명하지 않으며 실제 구현을 각각 해설했다. 음정 연속성의 기능 검토는 후속 범위이고 이번 작업에서 코드/명세는 수정하지 않았다.
- 제품 원본 snapshot hash·전체 주석 제외 TypeScript 구문 동일성·해설 범위 JSDoc·typecheck/build 통과.
- 전체 완료 파일은 38/108 유지. 다음 5F-3은 `applyVibratoEffects`부터 강약/동시 발음 자동화·tremolo gate 및 envelope helper이다.


### 2026-10-16 5F-1 완료

- `oscillator_backend.ts` 모듈·옵션/노드/발음/edge 타입 4개·상수 18개와 `midiToFrequency`, 생성 함수, context/master 조회, cleanup 함수 5개·반환 메서드 6개 해설 완료. 발음 예약 함수군은 아직 남아 있다.
- MIDI/cent→Hz, UI 음량 제곱과 옵션 정규화, 개별 gain 역할, 지연 context 생성·master/limiter 출력 연결, 미래 예약도 포함하는 active Set을 설명했다.
- stopAll의 automation 취소·주/보조 oscillator 정지·즉시 disconnect, cleanup의 노드별 예외 격리와 Set 제거, dispose의 비동기 close 미대기·참조 초기화 및 this 사용을 구분했다.
- 제품 원본 snapshot hash·파일 전체 주석 제외 TypeScript 구문 동일성·해설 범위 JSDoc·typecheck/build 통과. 제품 동작·타입 변경 없음.
- 전체 완료 파일은 38/108 유지. 다음 5F-2는 `scheduleNoteEvent`·`scheduleGlissEvent`·`scheduleGlissChainEvent`·`scheduleGlissChainFrequency`의 실제 발음 노드 생성/연결/예약이다.


### 2026-10-16 5E-2 완료 — scheduler 종료

- `createResumedScheduleEvent`부터 마지막 `clamp`까지 20개 함수·콜백 15개 해설 완료. scheduler 전체 25개 함수·메서드 3개·콜백 21개를 마쳤다.
- note/gliss/chain 중간 재개와 loop 끝 자르기, 초 진행률에 따른 음정 보간·MIDI/cent 재분리, gain/pitch 자동화의 경계값 보간, 빈 구간 제외와 타입 좁히기를 설명했다.
- 복사/원본 반환·effect 참조 공유, 초 경계 변경과 tick 경계 보존을 구분했다. 재개 효과는 끝난 항목만 제거하고 loop clip은 끝 초만 바꾸며 tremolo durationTicks는 재계산하지 않는 실제 동작을 기록했다. backend가 효과 시간을 발음 범위로 제한하는 것도 확인했다.
- 비유한 입력·길이 없는 구간·instant gain·음수 경계 허용 범위와 generic 배열 타입 단언을 설명했다. 제품 기능은 수정하지 않았다.
- 제품 원본 snapshot hash·파일 전체 주석 제외 TypeScript 구문 동일성·전체 함수/메서드/콜백 JSDoc·typecheck/build 통과.
- 누적 38/108 파일 완료. 다음 5F-1은 `oscillator_backend.ts`의 설정/노드 계약·생성/수명 관리 진입부이며, 실제 note/gliss 발음 및 automation/effect helper를 나누어 이어간다.


### 2026-10-16 5E-1 완료

- `audio_scheduler.ts` 입력/조회 창 타입 2개와 진입부부터 `createResumedEventKey`까지 함수 5개·메서드 3개·콜백 6개 해설 완료. 파일 전체 완료는 아니다.
- 진행 중 음 재개/새 시작 예약, null 후보 제외와 loop 끝 clip, 악보 절대 초→현재 기준 offset, backend 호출 후 key 기록을 설명했다.
- 현재/다음 회차 창과 한 회차까지만 넘기는 범위, 회차별 일반/재개 key, 직전·현재·미래 key 유지, reset과 음원 중단의 별도 책임을 명시했다. 실제 인수에 없는 window JSDoc도 제거했다.
- 제품 원본 snapshot hash·파일 전체 주석 제외 TypeScript 구문 동일성·해설 범위 JSDoc·typecheck/build 통과. 제품 동작·타입 변경 없음.
- 전체 완료 파일은 37/108 유지. 다음 5E-2는 `createResumedScheduleEvent`부터 note/gliss/chain 재개와 loop 끝 clip helper이다.


### 2026-10-16 5D 완료

- `audio_event_queue.ts` 전체 함수 3개·객체 메서드 3개·콜백 2개 해설 완료.
- 배열 복사/원소 참조 공유·생성 후 변경 반영 범위, 시작 반열린 범위와 겹침 조회, 동일 양끝 시각으로 진행 중 음을 찾는 scheduler 호출, 전체 건수·범위 검증·정렬 순서를 설명했다.
- 이전 다음 범위 기록의 “예약 키 관리”는 실제로 scheduler 책임이다. 큐에는 cursor나 예약 상태가 없고 매 조회에서 전체 배열을 필터링한다. 2.3의 초기 seek cursor 표현 대신 실제 구현을 해설하며 명세 기능 변경은 하지 않는다.
- 제품 원본 snapshot hash·주석 제외 TypeScript 구문 동일성·모든 함수/메서드/콜백 JSDoc·typecheck/build 통과. 제품 동작·타입 변경 없음.
- 누적 37/108 파일 완료. 다음 5E-1은 `audio_scheduler.ts` 입력/조회 창 계약과 scheduler 진입·예약 키 관리이며 이후 재개/loop clip helper를 나누어 진행한다.


### 2026-10-16 5C-7 완료 — 일정 생성기 종료

- `buildDynamicsGainAutomation`부터 마지막 비교 함수까지 12개 함수·콜백 3개 해설 완료. `audio_schedule_builder.ts` 전체 51개 함수·콜백 31개 해설을 마쳤다.
- 강약 구간 교집합·tick 보간·초 변환·gain 정규화, gliss 시작 anchor의 첫 tremolo 조회와 전체 gliss 범위 확장, 연장 note 효과 보존, 좌표/범위/정렬 helper를 설명했다.
- 보간값 자체의 clamp 없음, 강약 gain 변환의 유한값 검사와 clamp, 효과 목록의 정렬/clip 미수행, source 좌표 비교와 객체 복사 경계를 구분했다.
- 2.3 명세의 초기 효과 보존 단계 표현과 현재 backend의 실제 gain gate 구현은 시점이 다르다. 현재 코드 해설에는 실제 소비 구현을 적용하고 초기 문서는 역사적 단계로 유지한다. 이번 작업에서 기능/명세 변경은 필요하지 않다.
- 제품 원본 snapshot hash·파일 전체 주석 제외 TypeScript 구문 동일성·51개 함수/31개 콜백 JSDoc·typecheck/build 통과. 제품 동작·타입 변경 없음.
- 누적 36/108 파일 완료. 다음 5D는 `audio_event_queue.ts`의 시간 창 조회와 예약 키 관리이며 이후 scheduler를 진행한다.


### 2026-10-16 5C-6 완료

- `createAudioGlissScheduleEvent`부터 `getAudioGlissStartTick`까지 8개 함수·콜백 3개 해설 완료. 누적 39개 함수·콜백 28개이며 파일 전체 완료는 아니다.
- 단일 셀 시작 보정과 원본 anchor 유지, 체인 양끝 연장·중간 bridge의 고정 음정 구간, 악보 절대 초와 MIDI/cent 끝점, null 구간 제외를 설명했다.
- 효과 배열 연결 순서와 정렬/중복 제거 없음, 전체 발음 범위의 강약 자동화, 원본 분수 참조/복사 차이를 명시했다. 누락된 dynamicsTimeline/noteEvents 인수 설명도 보완했다.
- 제품 원본 snapshot hash·주석 제외 TypeScript 구문 동일성·typecheck/build 통과. 제품 동작·타입 변경 없음.
- 전체 완료 파일은 35/108 유지. 다음 5C-7은 `buildDynamicsGainAutomation`부터 강약 자동화·효과 및 나머지 helper이다.


### 2026-10-16 해설 5C-5 완료

- 5C-5 `createAudioNoteScheduleEvent`부터 `getClippedNoteEndTick`까지 7개 함수·콜백 4개 해설 완료. 누적 31개 함수·콜백 25개이며 파일 전체 완료는 아니다.
- note의 유효 tick/score 초·발음 음정·트랙 gain·원본 효과/잘린 강약 구간, 동일 note의 최대 도착/최소 출발 clip Map, 원본 anchor ID/역할/좌표 조회를 설명했다.
- Map key와 반환 note의 객체 참조, 시간 분수 복사, 범위 밖 후보의 원본 유지, 양끝 포함과 최종 양수 길이 검사 위치를 구분했다. 시작 clip 설명을 실제 모든 gliss/startAnchorTick 사용에 맞췄다.
- 제품 원본 snapshot hash·파일 전체 주석 제외 TypeScript 구문 동일성·typecheck/build 통과. 제품 코드·동작·타입 변경 없음.
- 전체 완료 파일은 35/108 유지. 다음 5C-6는 `createAudioGlissScheduleEvent`부터 fallback/chain 발음 일정과 pitch segment 조립 함수군이다.

### 2026-10-16 해설 5C-4 완료

- 5C-4 `isSingleCellGlissAnchorNote`부터 `isGlissEvent`까지 경계/연장/연결/타입 좁히기 8개 함수·콜백 2개 해설 검토 완료. 누적 24개 함수·콜백 21개이며 파일 전체 완료는 아니다.
- 일반 source 하나와 정확한 한 열 발음 범위, 슬롯 제외, gliss 원본/역할 매칭과 같은 트랙 목록 전제, 일반 col/col+1 대 슬롯 실제 접속 tick, 원본 note 참조 반환을 설명했다.
- 체인 연결의 숫자 시간 정확 비교·발음 MIDI/cent·trem 유무 일치와 trem 분할 수 미비교를 구분했다. 명확한 eventKind 판별에는 불필요한 내부 주석을 추가하지 않았다.
- 제품 원본 snapshot hash·파일 전체 주석 제외 TypeScript 구문 동일성·typecheck/build 통과. 제품 코드·동작·타입 변경 없음.
- 전체 완료 파일은 35/108 유지. 다음 5C-5는 `createAudioNoteScheduleEvent`부터 note 발음 일정·gliss 시작/끝 clip Map·anchor 조회 helper이다.

### 2026-10-16 해설 5C-3 완료

- 5C-3 `buildConnectedGlissChains`부터 `buildMutedGlissAnchorNoteSet`까지 6개 함수·콜백 2개 해설 완료. 누적 16개 함수·콜백 19개이며 파일 전체 완료는 아니다.
- 인접 gliss의 track/id/tick/발음/trem 연결 조건, 단독 gliss의 긴 note 연장, 원본 객체 identity Set과 공유 note 병합, N-1 bridge 위치 정규화·null 채움, 흡수된 note의 독립 발음 제외를 설명했다.
- 조립 함수와 실제 연결/연장 판정 helper를 대조했다. 새 배열/객체 생성과 원본 gliss/note 참조 공유, 입력 events 배열 보관을 구분했다.
- 제품 원본 snapshot hash·파일 전체 주석 제외 TypeScript 구문 동일성·typecheck/build 통과. 제품 코드·동작·타입 변경 없음.
- 전체 완료 파일은 35/108 유지. 다음 5C-4는 `isSingleCellGlissAnchorNote`부터 원본 셀/slot 경계·긴 note 연장·연결 판정과 타입 좁히기 helper이다.

### 2026-10-16 해설 5C-2 완료

- 5C-2 `buildGainScaleSpans`부터 `mergeAdjacentConstantGainScaleAutomation`까지 7개 함수·콜백 2개 해설 완료. 누적 10개 함수·콜백 17개이며 파일 전체 완료는 아니다.
- 동일 시각 경계의 delta 합산, pitch별 발음 수와 Map 크기의 차이, 중복 1/N 및 3그룹 이상 제곱근 화음 감쇠, 이벤트별 교집합 자동화와 시작 탐색 인덱스를 설명했다.
- 시각→pitch key→delta 정렬, 바로 직전 출력 span만 병합하는 범위, MIDI/cent 정확 key와 gliss별 독립 key, 출력 객체 복사 및 상수 자동화 병합 전제를 명시했다. 빠진 startSpanIndex 인수 설명도 보완했다.
- 제품 원본 snapshot hash·파일 전체 주석 제외 TypeScript 구문 동일성·typecheck/build 통과. 제품 코드·동작·타입 변경 없음.
- 전체 완료 파일은 35/108 유지. 다음 5C-3는 `buildConnectedGlissChains`부터 gliss 체인·긴 note 연장/bridge 조립 함수군이다.

### 2026-10-16 해설 5C-1 완료

- 5C-1 `audio_schedule_builder.ts`의 모듈·상수 4개·내부 타입 3개와 buildAudioSchedule/buildAudioScheduleWithMapper/applyOverlapGainScaleAutomation 3개 함수·콜백 15개 해설 완료. 파일 전체 완료는 아니다.
- 활성 트랙별 note/gliss 수집, 원본 객체 key의 시작/끝 clip Map과 중복 제외 Set, gliss 체인/연장 조립, null 발음 제외, 전체 트랙 정렬 후 gain 보정 순서를 설명했다.
- 일정 길이와 마지막 발음 끝의 차이, 자동화 부착 시 새 객체/배열과 중첩 참조 공유, 시간순 span 후보 커서, pitch 그룹/화음 보정 타입 의미를 실제 helper와 대조했다.
- 제품 원본 snapshot hash·파일 전체 주석 제외 TypeScript 구문 동일성·콜백 JSDoc·typecheck/build 통과. 제품 코드·동작·타입 변경 없음.
- 전체 완료 파일은 35/108 유지. 다음 5C-2는 `buildGainScaleSpans`부터 sweep 경계·화음 보정·자동화 병합 helper이며 이후 gliss 체인 함수군을 진행한다.

### 2026-10-16 해설 5B 완료

- 5B `tick_time_mapper.ts` 전체 함수 13개·반환 객체 메서드 3개·정렬 콜백 1개 해설 완료.
- 구간 배열 복사/원본 참조·누적 초, 상수 BPM 식과 tick 선형 BPM의 로그 적분/지수 역변환, 오차 기준·소수 여섯 자리 분수 근사·약분을 설명했다.
- 빈 map 조회 실패/길이 0 반환, 경계 포함 규칙, seconds clamp와 tick 외삽의 차이, 구간 틈/중복 미보정과 실제 검증 범위를 명시했다. 기능 수정은 하지 않았다.
- 제품 원본 snapshot hash·전체 주석 제외 TypeScript 구문 동일성·함수/메서드/콜백 JSDoc·typecheck/build 통과. 제품 코드·동작·타입 변경 없음.
- 누적 35/108 파일 완료. 다음 5C는 `audio_schedule_builder.ts`의 일정 생성 진입부부터이며 큰 파일을 활성 트랙/동시 발음 보정·gliss 체인·note/효과/자동화 함수군으로 나누어 진행한다.

### 2026-10-16 해설 5A 완료

- 5A-2 자동화·loop/재생 상태·옵션·backend/lookahead 계약을 마쳐 `audio_types.ts` 전체 18개 타입·메서드 계약 15개 해설 완료.
- score 초/오디오 clock 기준점과 offset, gainRamp/gainScale 노드 역할, loop 회차, 예약 key 수와 실제 발음 수 구분, key reset과 음원 중단의 별도 책임, context 생성/해제의 부수 효과를 설명했다.
- AudioSchedulerOptions는 미사용 선언이며 noteReleaseSeconds는 backend releaseSeconds에 연결되지 않는다. pitchRamp는 scheduler 변환이 있지만 현재 builder 생성/oscillator 직접 소비가 없는 계약임을 실제 사용 검색으로 확인했다.
- 제품 원본 snapshot hash·전체 주석 제외 TypeScript 구문 동일성·18개 타입/15개 메서드 JSDoc·typecheck/build 통과. 제품 코드·동작·타입 변경 없음.
- 누적 34/108 파일 완료. 다음 5B는 `tick_time_mapper.ts`의 tempo 구간 정규화·tick↔초 변환이며 이후 일정 조립을 진행한다.

### 2026-10-16 해설 5A-1 완료

- 5A-1 `audio/audio_types.ts`의 모듈 및 AudioBuildInput부터 AudioScheduleEffect까지 첫 12개 타입 해설 완료. 파일 전체 완료는 아니다.
- 악보 tick/score 초/AudioContext 시각의 경계, mapper/queue 메서드, 시작 범위와 이미 진행 중인 긴 음 조회, 활성 트랙·원본 참조·발음 gain·note/gliss/chain·효과 구간을 설명했다.
- 2.3 명세와 실제 queue/scheduler/builder/backend를 대조했다. 현재 native oscillator 구현과 Tone.js 대체 후보를 구분하고 fade·trem tick 길이의 소비를 확인했다.
- 제품 원본 snapshot hash·파일 전체 주석 제외 TypeScript 구문 동일성·typecheck/build 통과. 제품 코드·동작·타입 변경 없음.
- 전체 완료 파일은 33/108 유지. 다음 5A-2는 AudioAutomationEvent부터 loop/재생 상태·scheduler 옵션·backend/lookahead 메서드 계약이며 실제 사용 여부를 대조한다.

### 2026-10-16 해설 4단계 완료

- 4G-4 크기 조정·재사용 비교·입력 getter·marker 분리 helper와 전체 누락 점검을 마쳐 `canvas_score_renderer.ts` 전체 12개 함수·콜백 69개 해설 완료.
- 고정 label/동적 4개 canvas 준비, 재사용 비교의 실제 필드와 미비교 표시 속성, 유니온 필드 존재 확인·입력 배열 참조·빈 목록, 전역 marker fallback과 gliss 분리를 설명했다.
- 파일 원본 snapshot hash·주석 제외 TypeScript 구문 동일성·모든 함수/콜백 인수·반환값 JSDoc·typecheck/build 통과. 4단계 renderer 12개 파일 전체의 원본 hash·주석 제외 구문 동일성도 대조했다. 제품 코드·동작·타입 변경 없음.
- 4단계 렌더러 12/12 파일 완료, 누적 33/108 파일 완료. 다음 5A는 `audio/audio_types.ts`의 일정·재생·backend 계약이며 이후 tick 시간 변환→일정 조립→queue/scheduler→backend/controller 순으로 진행한다.

### 2026-10-16 해설 4G-2·4G-3 완료

- 4G-2 dynamic viewport 및 4G-3 일반 부분 갱신을 함께 마쳐 `renderCanvasScorePartial` 전체와 콜백 37개(계측 33개·gliss 4개) 해설 완료. 파일 전체 완료는 아니다.
- 새 layout 계산/재사용 실패 시 전체 fallback, viewport에서 dirtyTickRange 대신 가시 영역 갱신, base bitmap 변경 시에만 배경 draw, note/global scope의 noteMarker 재사용 차이를 설명했다.
- 일반 note의 범위 없음/gliss 존재/범위 제한 분기와 일반 global의 marker·전역 행 문구 갱신을 구분했다. dynamicViewport!의 분기 보장, 계측 콜백의 즉시 실행/반환과 canvas 부수 효과를 설명했다.
- 제품 원본 snapshot hash·전체 파일 주석 제외 TypeScript 구문 동일성·37개 콜백 JSDoc·typecheck/build 통과. 제품 코드·동작·타입 변경 없음.
- 전체 완료 파일은 32/108 유지. 다음 4G-4는 `resizeCanvasLayersToDynamicViewport`부터 재사용 비교·입력 getter·marker 분리 helper와 파일 전체 누락 점검이다.

### 2026-10-16 해설 4G-1 완료

- 4G-1 `canvas_score_renderer.ts`의 모듈과 `renderCanvasScore` 전체 진입점 및 콜백 29개(계측 27개·중간 gliss 2개) 해설 완료. 파일 전체 완료는 아니다.
- DTO/getter와 layout 경계, loop 목록 결합, viewport 후보 선택·DPR 대체·5개 canvas 준비, 정적 배경/동적 열 격자/전역 marker 공유, gliss 중간 삽입과 tuplet 마지막 overlay 순서를 설명했다.
- 전체 폭 경로의 필터 미사용과 base 격자 배치를 구분했다. measurePerf가 콜백을 즉시 실행해 반환값을 전달함을 실제 profiler와 대조하고 콜백별 반환/그리기 부수 효과를 기록했다.
- 제품 원본 snapshot hash·파일 전체 주석 제외 TypeScript 구문 동일성·typecheck/build 통과. 제품 코드·동작·타입 변경 없음.
- 전체 완료 파일은 32/108 유지. 다음 4G-2는 `renderCanvasScorePartial`의 layout 재사용/전체 fallback 및 dynamic viewport 분기부터이며 이후 일반 부분 갱신과 공통 helper를 진행한다.

### 2026-10-16 해설 4F 완료

- 4F-2 종류별 그리기와 4F-3 좌표/색/두께 helper를 마쳐 `canvas_marker_renderer.ts` 전체 26개 함수·콜백 4개 해설 완료.
- 박자/마디/BPM 선의 색·폭·dash 상태, 강약 값의 유한성/범위 제한과 행 높이 비례 도형, gliss 접속 tick/cent·alpha·trem 점선, orphan의 S/M/E별 바깥 반 열 선을 설명했다.
- tuplet의 시간 폭·행 중심·고정 대비 alpha·점선 복원·null 라벨 생략·글꼴 배율, MIDI 방향별 최근접 행 보간과 범위 끝 외삽을 설명했다. note renderer와 같은 좌표 helper는 주석을 대조해 일관성을 유지했다.
- 제품 원본 snapshot hash·주석 제외 전체 TypeScript 구문 동일성·전체 함수/콜백 인수·반환값 JSDoc·typecheck/build 통과. 제품 코드·동작·타입 변경 없음.
- 누적 32/108 파일 완료. 다음 4G는 `canvas_score_renderer.ts`의 전체/부분 렌더 orchestration과 레이어 갱신이며 큰 함수는 처리 구간별로 나누어 진행한다.

### 2026-10-16 해설 4F-1 완료

- 4F-1 `canvas_marker_renderer.ts`의 모듈·트랙/점선 상수와 전체/부분 marker·overlay·gliss 진입부, 행 Map·범위·loop 경계·clip까지 첫 11개 함수 해설 완료. 파일 전체 완료는 아니다.
- 강약→박자→loop→BPM/gliss/orphan 그리기 순서, preserveExisting과 tuplet 표시 옵션, note 도형/문구 사이 gliss 경로, 원본 행 참조와 종류별 tick 범위를 설명했다. 실제 score renderer 호출과 대조했다.
- 지우기/clip의 CSS 여유와 원래 dirty tick 후보 선택 차이, 경계 접촉 포함, orphan 실제 선폭 미반영, loop 라벨 실측/고정 크기/위치 제한, context clip 수명을 설명했다. 빠져 있던 options 인수 설명 3개를 보완했다.
- 제품 원본 snapshot hash·전체 파일 주석 제외 TypeScript 구문 동일성·첫 11개 함수 인수/반환값 JSDoc·typecheck/build 통과. 제품 코드·동작·타입 변경 없음.
- 전체 완료 파일은 31/108 유지. 다음 4F-2는 `drawTimingLineMarker`부터 박자/BPM/강약·gliss/orphan·tuplet 표시 함수이며 이후 좌표 helper와 전체 누락을 확인한다.

### 2026-10-16 해설 4E 완료

- 4E-3 효과·4E-4 공통 helper를 마쳐 `canvas_note_renderer.ts` 전체 34개 함수·콜백 4개·내부 타입 2개 해설 완료.
- trem 표시 구간과 배경색 절단선, square 전체 폭/rect 교집합, vib 후보의 시작·정확 인접 병합·종료·마지막 출력, 원본 tick 기준 주기 수, 시각 진폭·표본 분할·양끝 중심선 처리를 설명했다.
- 남은 문구 배치·긴 슬롯 판정·범위 겹침·배율·트랙 색상 helper와 내부 타입을 점검했다. effect insetX 및 wave cycleCount 인수와 VibDrawRange 반환 설명을 보완했다.
- 제품 원본 snapshot hash·주석 제외 전체 TypeScript 구문 동일성·전체 함수/콜백 인수·반환값 JSDoc·typecheck/build 통과. 제품 코드·동작·타입 변경 없음.
- 누적 31/108 파일 완료. 다음 4F는 `canvas_marker_renderer.ts`의 전체/부분 marker 그리기 진입부와 박자/BPM/강약/gliss/tuplet helper이며 함수군별로 진행한다.

### 2026-10-16 해설 4E-2 완료

- 4E-2 `canvas_note_renderer.ts`의 좌표 배치·cent 보간/외삽·도형/테두리·note/mute/global 문구 9개 함수와 콜백 4개 해설 완료. 누적 20개 함수·4개 콜백이며 파일 전체 완료는 아니다.
- square의 시작 열 반 tick 위치, 왼쪽 확장과 오른쪽 끝 보존, 얕은 복사, MIDI 방향별 최근접 행과 화면 y 방향, cent 비율 보간과 경계 외삽을 설명했다.
- 발음 MIDI 색상, 변별 테두리 생략, 문구 anchor 미존재 시 대체 없음, square/긴 슬롯/일반 문구의 배치 차이, 문구 넘침, mute 고정 글꼴과 전역 문구 배율을 설명했다. 기존 중심 정렬 설명을 실제 helper 분기에 맞췄다.
- 제품 원본 snapshot hash·파일 전체 주석 제외 TypeScript 구문 동일성·typecheck/build 통과. 제품 코드·동작·타입 변경 없음.
- 전체 완료 파일은 30/108 유지. 다음 4E-3는 `drawNoteEffects`부터 trem/vib 범위·그리기·표본 helper이며 이어 문구 배치 등 남은 공통 helper와 파일 전체를 점검한다.

### 2026-10-16 해설 4E-1 완료

- 4E-1 `canvas_note_renderer.ts`의 모듈·트랙 식별자와 전체/부분 draw·전역 문구 갱신·행 Map·dirty 범위 helper까지 첫 11개 함수 해설 완료. 파일 전체 완료는 아니다.
- 도형/효과→overlay→문구 순서, note/mute 숨김과 전역 원문 구분, 아이템 alpha의 save/restore, 원본 행 참조, 지우기와 clip 범위 및 수명을 설명했다. 누락된 선택적 인수 6개의 JSDoc을 보완했다.
- 부분 갱신의 고정 여유 폭·tick 환산·경계 접촉 후보 포함, y 높이 확장과 cent 개별 측정 미수행, 후보 끝 범위와 실제 CSS clip의 차이를 설명했다.
- 제품 원본 snapshot hash·전체 파일 주석 제외 TypeScript 구문 동일성·첫 11개 함수 인수/반환값 JSDoc·typecheck/build 통과. 제품 코드·동작·타입 변경 없음.
- 전체 완료 파일은 30/108 유지. 다음 4E-2는 `createNoteLayoutItem`부터 좌표 배치·행/cent 위치·note 도형 및 문구 처리이며 이후 효과 helper를 진행한다.

### 2026-10-16 해설 4D 완료

- 4D `canvas_grid_renderer.ts` 전체 8개 함수 해설 완료. 라벨 음급 색·문구 정렬·여백 구분선·오른쪽 여백 반폭 표시, 전체 grid 및 정적 행 배경/동적 열선 분리를 설명했다.
- CSS pixel과 호출자 DPR/좌표 변환 경계, 반 pixel 선 위치, 글꼴 기반 배율 역산, 바깥 정수 열까지 확장한 가시 후보, 별도 clip 미설정, context 스타일의 변경/복원을 구분했다. 실제 score renderer의 resize→배경→열선→marker 호출을 대조했다.
- 제품 원본 snapshot hash·주석 제외 TypeScript 구문 동일성·8개 함수 인수/반환값 JSDoc·typecheck/build 통과. 제품 코드·동작·타입 변경 없음.
- 누적 30/108 파일 완료. 다음 4E는 `canvas_note_renderer.ts`이며 전체/부분 draw 진입부와 배치·문구·효과 helper를 함수군으로 나누어 진행한다.

### 2026-10-16 해설 4C-8 완료

- 4C-8 `canvas_item_order.ts`, `canvas_note_colors.ts`, `canvas_theme.ts` 전체 해설 완료. 정렬 함수/helper 5개·콜백 2개, 색상 함수 5개와 팔레트/자연음 집합, 공용 색상/치수 객체를 검토했다.
- 입력 배열 제자리 정렬·동순위 순서 보존, 실제 layout 행순서와 rowId 문자열 순서의 차이, marker 종류별 시간/행/트랙 기준, MIDI 음급/자연음·변화음 선택과 정수 입력 전제를 설명했다.
- 소비 코드와 대조하여 CSS pixel·zoom 기준값·고정 글꼴·곡선 표본 수/간격을 구분했다. 객체에 붙어 있던 함수형 인수/반환값 설명은 객체 계약으로 정리하고 as const의 타입 효과를 설명했다.
- 세 파일 제품 원본 snapshot hash·주석 제외 TypeScript 구문 동일성·typecheck/build 통과. 제품 코드·동작·타입 변경 없음.
- 누적 29/108 파일 완료. 4C 아이템 조립/정렬/색상/테마 완료. 다음 4D는 `canvas_grid_renderer.ts`의 라벨·배경·격자 그리기이며 이후 note/marker/score renderer 순으로 진행한다.

### 2026-10-16 해설 4C-6·4C-7 완료

- 4C-6 박자/마디선과 구간 helper, 4C-7 trem/gliss 대응·원본 key·범위·타입 좁히기·시간 변환을 마쳐 `canvas_item_builder.ts` 전체 39개 함수·20개 콜백·내부 타입 1개 해설 완료.
- 박자/step이 같은 인접 구간의 출력 객체 병합, 구간 시작 기준 간격 누적, 배타적 끝점, 소수 6자리 key와 실제 좌표의 차이, 같은 구간에서 마디선 우선 처리를 설명했다.
- note 원본 참조 수집, 시작 원본/track/glissId/역할/slot 대응, trem 구간 겹침, 일반 셀과 0번 슬롯 구분을 설명했다. createGlissAnchorKey의 실제 source 인수와 다르던 JSDoc을 수정하고 전체 함수의 인수·반환값 설명을 확인했다.
- 제품 원본 snapshot hash·주석 제외 전체 TypeScript 구문 동일성·39개 함수/20개 콜백 JSDoc·typecheck/build 통과. 제품 코드·동작·타입 변경 없음.
- 누적 26/108 파일 완료. 다음 4C-8은 `canvas_item_order.ts`, `canvas_note_colors.ts`, `canvas_theme.ts`의 정렬·색상·테마이며 이후 grid/note/marker/score 그리기를 진행한다.

### 2026-10-16 해설 4C-4·4C-5 완료

- `canvas_item_builder.ts`의 4C-4 전역/노트 marker 조립 3개 함수와 4C-5 BPM·강약 marker 및 ramp 경계 helper 6개 함수, 콜백 3개 해설 완료. 누적 22개 함수·17개 콜백이며 파일 전체 완료는 아니다.
- gliss 연결 원본 Set과 두 번의 순회, tuplet 그룹/미소비 연장 container, 시각 anchor tick과 orphan 중심 tick의 차이, 시작 anchor trem 조회, 트랙 alpha 및 정렬을 설명했다. app_runtime과 marker renderer의 실제 소비 경로를 대조했다.
- BPM 초기 구간 제외, 직전 원소 참조, ramp 시작/연속/종료와 방향, 정확 시간 비교와 BPM 오차 허용, 첫 source 셀의 원문 경계 판정, 강약 가이드의 근거 행/양수 길이 조건을 설명했다.
- 제품 원본 snapshot hash·파일 전체 주석 제외 TypeScript 구문 동일성·typecheck/build 통과. 제품 코드·동작·타입 변경 없음.
- 전체 완료 파일은 25/108 유지. 다음 4C-6는 `buildTimingLineMarkerItems`부터 박자/마디선과 구간 helper이며, 이어 공통 helper와 파일 전체 누락을 확인한다.

### 2026-10-16 해설 4C-2·4C-3 완료

- `canvas_item_builder.ts`의 4C-2 anchor 후보·기본 square 판정·별도 square·효과 변환·시간 비교/길이 6개 함수와 4C-3 mute·전역 텍스트 2개 함수 및 콜백 8개 해설 완료. 누적 13개 함수·14개 콜백이며 파일 전체 완료는 아니다.
- 긴 tuplet S/M 후보의 원본 참조, 원본 좌표별 문구 선택, note 발음 MIDI와 anchor 표시 위치의 분리, S의 왼쪽 테두리/연결 확장, 전체 효과 목록과 후속 draw 범위 계산의 경계를 설명했다.
- 정확한 number 시간 비교, tick/초 구분, mute의 비활성 alpha, 전역 셀의 공백 필터와 원문 보존, 새 표시 배열의 제자리 정렬을 설명했다. 실제 note renderer·track alpha·source 비교 helper 및 2.1 명세와 대조했다.
- 제품 원본 snapshot hash·전체 파일 주석 제외 TypeScript 구문 동일성·typecheck/build 통과. 제품 코드·동작·타입 변경 없음.
- 전체 완료 파일은 25/108 유지. 다음 4C-4는 `buildCanvasMarkerItems`부터 전역/노트 marker 조립이며 이후 BPM·강약·박자 및 공통 helper를 해설한다.

### 2026-10-16 해설 4C-1 완료

- `canvas_item_builder.ts`의 첫 5개 함수와 6개 콜백 해설 완료. note 필터·활성 트랙 alpha, 기본 도형/별도 anchor 선택, 원본 문구 선택과 효과 전달, 내부 anchor 구간 차감·cursor·테두리 생략을 설명했다. 파일 전체 완료는 아니다.
- 실제 정렬 helper와 대조하여 시작 tick·rowId 문자열·track 표시 순서 및 동순위 입력 순서 보존을 명시했다. 분수 tick의 number 변환은 초/CSS 좌표 변환과 구분했다.
- 제품 원본 snapshot hash·파일 전체 주석 제외 TypeScript 구문 동일성·typecheck/build 통과. 제품 코드·동작·타입 변경 없음.
- 전체 완료 파일은 25/108 유지. 다음 4C-2는 `getTupletGlissAnchorSquareCandidates`부터 anchor square·효과·시간 비교 helper이며, 이후 mute·전역 텍스트·marker 조립을 진행한다.

### 2026-10-16 해설 4B-2 완료

- `canvas_visible_range.ts` 전체 8개 함수·6개 콜백·3개 내부 타입과 캐시 선언 해설 완료. note/mute 인덱스와 직접 필터의 차이, marker 범위 정규화, 배열 identity WeakMap, 누적 최대 끝점, 이진 탐색/역탐색, 원래 draw 순서 복구를 설명했다.
- 인덱스는 원본 객체 참조와 별도의 tick 복사본을 유지하며 같은 배열 내부 변경을 자동 감지하지 않는다. 입력 배열을 새로 전달해야 갱신된 좌표로 인덱싱되는 계약을 명시했다.
- 원본 snapshot hash·주석 제외 TS 구문 동일성·typecheck/build 통과. 제품 코드·동작·타입 변경 없음.
- 4B 좌표/viewport/visible range 3개 파일 전체 완료, 누적 25/108 파일 완료. 다음은 4C `canvas_item_builder.ts`의 이벤트→표시 아이템 변환이며 이후 item order·색상·테마를 다룬다.


### 2026-10-16 해설 4B-1 완료

- 4B-1 `canvas_coordinate.ts`와 `canvas_viewport.ts` 전체 해설 완료. 옵션 정규화·행 누적·열/x 변환, CSS 크기와 bitmap 해상도, context 초기화, 동적 canvas 이동/역방향 좌표 변환, 가시 tick 범위와 경계 접촉을 설명했다.
- 최소 배율 0.25가 있으므로 bitmap 치수 기준이 절대 상한은 아님을 실제 식대로 설명했다. didResize는 CSS 이동이 아닌 bitmap 치수 변경 여부이며, 세로 viewport 제한은 수행하지 않는다.
- 두 파일 원본 snapshot hash·주석 제외 TS 구문 동일성·typecheck/build 통과. 제품 코드·동작·타입 변경 없음.
- 누적 24/108 파일 완료. 다음 4B-2는 `canvas_visible_range.ts`의 아이템 필터·WeakMap 인덱스·범위 검색이다.


### 2026-10-16 해설 4A-2 완료

- `canvas_types.ts`의 남은 표시 아이템·marker·결과·부분 redraw 10개 타입을 보강해 전체 23개 타입 해설 완료. 원문/표시 위치, tick/CSS pixel, 발음 MIDI 색상, 도형 경계 생략·접속, 문구 anchor와 효과, 선택 alpha·track, marker 각 경우를 설명했다.
- 실제 item builder/note renderer/score renderer를 대조했다. gliss marker tick은 시각 연결점이며 dirty 범위가 있어도 gliss 또는 동적 viewport 경로에서 갱신 범위가 달라질 수 있음을 구분했다.
- 앞부분 텍스트 보존·원본 snapshot hash·파일 전체 주석 제외 TS 구문 동일성·23개 타입 JSDoc·typecheck/build 통과. 제품 코드·동작·타입 변경 없음.
- 누적 22/108 파일 완료. 다음 4B는 `canvas_coordinate.ts`, `canvas_viewport.ts`, `canvas_visible_range.ts`의 좌표·가시 범위 계산이며 큰 파일은 함수군으로 나누어 진행한다.


### 2026-10-16 해설 4A-1 완료

- `canvas_types.ts`의 모듈 및 CanvasSourceRowKind부터 CanvasViewport까지 13개 타입 해설 완료. 입력 행/열·아이템 묶음·배율/표시 옵션·가시 범위·5개 canvas target·CSS 좌표 모델을 설명했다.
- 2.1 명세와 coordinate/viewport/visible range/score renderer 및 adapter 호출을 대조했다. CSS 좌표와 bitmap 해상도, dynamic 경로의 레이어 역할, marker 분리/통합 목록, 미연결 CanvasViewport를 구분했다. 타입 선언의 불필요한 인수/반환값 형식도 일반 계약 설명으로 정리했다.
- 후반부 텍스트 보존·원본 snapshot hash·주석 제외 TS 구문 동일성·13개 타입 JSDoc·typecheck/build 통과. 제품 코드·동작·타입 변경 없음.
- 전체 완료 파일은 21/108 유지. 다음 4A-2는 CanvasNoteRenderItem부터 note/문구/효과/mute/전역 텍스트/marker/결과/부분 redraw 계약을 실제 소비 코드와 대조한다.


### 2026-10-16 해설 3G 완료 — 분석기 단계 종료

- `analyze_gliss_event.ts` 전체 19개 함수·정렬 콜백·2개 타입 해설 완료. note/트랙 anchor 이중 보관, 원본 시간과 병합 시간, 정렬·중복 key, S/M/E 후보 교체·연결·해제, 관계 범위와 표시 tick, attack/legato 및 release/holdContinue를 설명했다.
- 기존 createGlissAnchorTick 반환 설명을 실제 짧은 슬롯 중심/긴 슬롯 반 tick 위치에 맞췄다. 중복 판정 설명에 slotIndex를 포함했다. 동작은 변경하지 않았다.
- 원본 snapshot hash·주석 제외 TS 구문 동일성·함수 인수/반환값 JSDoc·typecheck/build 통과. 3단계 분석기 9개 파일 모두 완료, 누적 21/108 파일 완료.
- 다음은 4A `renderer/canvas_types.ts`의 입력·아이템·좌표 계약이다. 이후 좌표/viewport/visible range → 아이템 조립/순서/색상/테마 → grid/note/marker/score 렌더 순서로 진행하며 큰 파일은 함수군으로 나눈다.


### 2026-10-16 해설 3F 완료

- `analyze_tuplet_event.ts` 전체 20개 함수·5개 콜백·슬롯 분석 함수 타입 해설 완료. head/연장 길이, 같은 현의 표시 행, 슬롯 시간 분할, note/rest/invalid/merged, 소비 집합과 orphan 연속 구간을 설명했다.
- 그룹 구조와 슬롯 이벤트의 별도 목록, 원문 head 좌표와 슬롯 순번, 분수 tick 계산식, 시간 복제와 source 배열 공유, ID와 좌표 key를 구분했다. 표시 행 조회 실패 null의 반환 설명도 보완했다.
- 원본 snapshot hash·주석 제외 TS 구문 동일성·모든 함수 인수/반환값 JSDoc·typecheck/build 통과. 제품 코드·동작·타입 변경 없음.
- 누적 20/108 파일 완료. 다음은 3G `analyze_gliss_event.ts`의 anchor 누적·연결·좌표/접속 처리이며 이를 마치면 3단계 분석기가 완료된다.


### 2026-10-16 해설 3E 전체 완료

- 3E-2의 연결 조회·표시·발음 helper와 3E-3의 원본/문구/시간 복사·효과·ID helper를 완료하여 `analyze_note_event.ts` 전체 26개 함수·2개 타입 해설을 마쳤다.
- 분수→number의 정확 비교, 표시/발음 key, @p 대체와 @m 보정, source 및 시간 복제, 효과 객체 참조, trem 상속/명시값 우선, vib 머리 확장의 부수 효과, 최초 원문 기반 ID를 설명했다. 누락된 parsedCell 인수 설명도 보완했다.
- 앞선 진입부 텍스트 보존, 원본 snapshot hash·파일 전체 주석 제외 TS 구문 동일성·모든 함수 인수/반환값 JSDoc·typecheck/build 통과. 제품 코드·동작·타입 변경 없음.
- 누적 19/108 파일 완료. 다음은 3F `analyze_tuplet_event.ts`의 그룹 길이·슬롯 시간·rest·orphan extend 처리이며 이후 3G gliss 분석을 진행한다.


### 2026-10-16 해설 3E-1 완료

- `analyze_note_event.ts`의 모듈·HoldConnectionKey/ActiveNoteMap 및 `deleteExpiredActiveNotes`, `analyzeParsedNoteEntry`, `analyzeTupletSlotNote` 3개 함수 해설 완료. 파일 전체 완료는 아니다.
- 트랙별 Map의 공유 참조, 표시/발음 key, 만료 후보 제거, 일반 셀과 슬롯 사이 hold 병합, 원본별 문구/효과/anchor, @n의 같은 현 조회, 시간 복제와 membership 참조, null/merged 반환 계약을 설명했다.
- 1.7의 hold·음정·효과 경계와 실제 하위 helper·gliss append·tuplet 호출 경로를 확인했다. 효과 상속 helper 자체는 후속 범위로 남긴다.
- 후반부 텍스트 보존, 원본 snapshot hash·전체 파일 주석 제외 TS 구문 동일성·typecheck/build 통과. 제품 동작·타입 변경 없음.
- 전체 완료 파일은 18/108 유지. 다음 3E-2는 `fractionToNumber`부터 `createHoldConnectionKey`까지 연결 조회·표시·발음 처리이며, 3E-3에서 원본/문구/시간 복사·효과·ID helper와 파일 전체 누락을 확인한다.


### 2026-10-16 해설 3D 완료

- `analyze_track.ts` 전체 해설 완료. 공개 arrow 진입점 1개·이름 있는 helper 12개·콜백 4개에 대해 entry 범위/정렬, 후보 Map 수명, 일반 note와 슬롯의 상태 공유, mute 표시, orphan extend/gliss 후처리, 최종 이벤트 정렬을 설명했다.
- 누락된 rowOrderById·cellsByCol·consumedPletExtendCellKeys 인수 설명을 보완했다. 범위 끝 포함, 전체 Map의 orphan 조회, 원본 참조 유지와 제자리 정렬을 구분했다.
- 원본 snapshot hash·주석 제외 TS 구문 동일성·typecheck/build 통과. 제품 코드·동작·타입 변경 없음.
- 누적 18/108 파일 완료. 다음은 3E `analyze_note_event.ts`의 note 생성·hold 병합·표시/발음·효과 helper이며 실제 함수군으로 나누어 진행한다.

- 행 동순위 비교의 정적 검토 사항은 4.2 기록에 남겼으며 제품 기능은 수정하지 않았다.


### 2026-10-16 해설 3C 완료

- `analyze_global_segments.ts` 전체 16개 함수·6개 콜백·8개 타입 해설 완료. 유효 entry 필터/정렬, 경계 합집합, ramp 쌍 생성, 포함 구간 탐색, 열 기준 보간, 직전값·기본값, source 참조 중복 제거를 설명했다.
- 상수 셀의 열린 후보 취소, 연속 시작 후보 교체, endStart의 닫기/다시 열기, 미완성 후보 제외, 같은 값의 instant 처리, 0 보존과 객체 참조를 실제 구현에 맞춰 구분했다.
- 원본 snapshot hash·파일 전체 주석 제외 TS 구문 동일성·함수/타입 JSDoc·typecheck/build 통과. 제품 코드·동작·타입 변경 없음.
- 누적 17/108 파일 완료. 다음은 3D `analyze_track.ts`의 트랙 순회·이벤트 조립이며, 이후 note·tuplet·gliss 세부 처리 순으로 진행한다.


### 2026-10-16 해설 3B 완료

- `analyze_full.ts`, `analyze_timing.ts`, `analyze_dynamics.ts` 전체 해설 완료. 공개 함수 3개와 트랙 map 콜백, 기본값 상수, 결과 필드를 검토했다.
- 모든 트랙 순회와 전역 결과 조립, 유효 entry 수집, 경계 합집합과 [startCol, endCol) 구간, ramp/직전값/기본값 조회, 근거 셀 합치기, 현재 range 미사용과 빈 진단 배열을 설명했다.
- 구간 helper의 실제 반환을 대조했다. 이 단계는 초 변환·gain 변환·인접 동값 구간 병합을 수행하지 않으며 helper 자체의 주석 완료는 3C에서 다룬다.
- 세 파일 원본 snapshot hash·주석 제외 TS 구문 동일성·typecheck/build 통과. 제품 코드·동작·타입 변경 없음.
- 누적 16/108 파일 완료. 다음은 3C `analyze_global_segments.ts`의 전역 구간 계산 helper이다.


### 2026-10-16 해설 3A-2 완료

- `core/analyze/types.ts`의 남은 16개 타입을 보강해 전체 40개 타입 해설 완료. 시간/강약 구간, 진단, 셀 입력, 범위·함수 계약, 캐시 선언을 설명했다.
- 실제 전역 함수는 range를 사용하지 않으며, track range는 양 끝 열을 포함하는 entry 필터이고 연결 의존 범위 확장을 보장하지 않는다. orphan extend는 전체 열 Map을 조회한다. 이를 완성된 부분 분석기로 설명하지 않았다.
- `AnalyzeDocumentPartialFn`·`AnalyzePartialRequest`·`AnalysisCache`·셀 입력 별칭은 현재 사용 경로가 연결되지 않은 선언임을 확인했다. 실제 부분 갱신은 orchestration에서 변경 트랙 전체 또는 전역 타임라인을 다시 계산한다. 진단 코드도 현재 전체 진입점의 빈 issues와 구분했다.
- 원본 snapshot hash·파일 전체 주석 제외 TS 구문 동일성·40개 타입 JSDoc·typecheck/build 통과. 이후 중첩 필드 들여쓰기만 정리했다. 제품 동작·타입 변경 없음.
- 누적 13/108 파일 완료. 다음 3B는 `analyze_full.ts`, `analyze_timing.ts`, `analyze_dynamics.ts`의 조립 흐름이며, 3C에서 `analyze_global_segments.ts`의 세부 구간 계산을 해설한다.


### 2026-10-16 해설 3A-1 완료

- 3A-1 `core/analyze/types.ts`의 모듈 설명 및 `AnalyzeContext`부터 `TupletSlotInfo`까지 24개 타입 해설 완료. 입력·결과·이벤트 공통 필드, 유리수 tick, 표시/발음 경계, hold 병합과 텍스트/effect/gliss anchor, tuplet 구조와 슬롯 상태를 설명했다.
- 1.7 명세와 실제 note·gliss·tuplet 생성 및 전체 analyzer 진입점을 대조했다. `analysisIssues`는 현재 전체 진입점에서 빈 배열을 반환한다는 구현 상태를 구분했다. 관련 구현 함수 자체의 해설 완료로 세지는 않는다.
- 원본 snapshot hash·주석 제외 TS 구문 동일성·24개 타입 JSDoc·후반부 텍스트 보존·typecheck/build 통과. 동작·타입 변경 없음.
- 전체 완료 파일은 12/108 유지. 다음 3A-2는 `AnalyzedTimeSegment`부터 타임라인·진단·부분 갱신·함수 계약·캐시 선언까지이며 실제 사용 여부를 확인한다.


### 2026-10-16 해설 2C·2D 완료 — 파서 단계 종료

- 2C `parse_global_cell.ts`의 18개 함수·숫자 결과 타입·상수 전체 해설 완료. 원문 유지, rowId에서 종류 유도, 숫자 표기/종류별 범위 분리, 끝의 ramp 후보 분리, 오류 위치 추정과 타입 좁히기를 설명했다.
- 2D `build_parsed_document.ts`의 7개 함수 전체 해설 완료. 트랙/열/행 배열과 전역 종류/열 Map, 입력 순서 유지, invalid 보관, 전역 행이 아닌 입력의 생략, 같은 종류·열 덮어쓰기, 객체 참조와 타입 단언의 한계를 설명했다.
- 1.6/1.8 명세와 전역 analyzer 소비 경로를 확인했다. 전역 parser는 ramp 연결을 확정하지 않으며 문서 조립은 열 정렬·중복 검증을 담당하지 않는다.
- 두 파일 원본 snapshot hash·주석 제외 TS 구문 동일성·함수 JSDoc 계약 확인, 해설본 typecheck/build 통과. 제품 코드·런타임·타입 계약 변경 없음.
- 2단계 파서 4개 파일 전체 완료, 누적 12/108 파일 완료. 다음은 3A `core/analyze/types.ts`의 analyzer 계약부터 시작하고 실제 분량에 따라 세부 단위를 나눈다.


### 2026-10-16 해설 2B-6 완료 — 노트 파서 전체 완료

- `parse_note_cell.ts`의 남은 14개 보조 함수와 내부 타입 12개를 검토·보강하여 파일 전체 34개 함수 해설을 완료했다. 후보 검사와 구문 확정, 타입 술어, 표시값 우선순위, 수식어 객체 존재, 원문 오류 위치, 성공/실패 계약을 설명했다.
- 전체 함수·타입 선언 JSDoc 및 함수의 인수/반환값 설명을 확인했다. 원본 snapshot hash·파일 전체 주석 제외 TS 구문 동일성·typecheck/build 통과. 최초 주석 항목 검사 명령은 PowerShell 파이프의 한글 인코딩 때문에 실패했으며 검사 문자열을 Unicode escape로 바꾼 재검증은 통과했다. 소스 오류가 아니며 기능 변경 없음.
- 전체 10/108 파일 완료. 다음은 2C `parse_global_cell.ts`이며 실제 함수군을 확인해 분할한다.


### 2026-10-16 자동 진행 목표 등록·해설 2B-5 완료

사용자가 4.2 계획 전체 완료까지 자동 진행을 선택했다. Goal 등록 완료, 각 단위 검증과 기록을 유지한다.

- `findMatchingParen`, `splitTupletSlots`, `scanDefaultText`, `unescapeText`, `readEscapedChar` 다섯 함수 해설 완료. 괄호 깊이·escape 건너뛰기와 검증의 분리, 빈 슬롯 보존, 원문 위치와 표시 문자열 길이의 차이, 오류 offset 보정을 설명했다.
- 편집 영역 밖 텍스트 보존, 원본 snapshot hash·주석 제외 TS 구문 동일성·typecheck/build 통과. 제품 코드·동작·타입 변경 없음.
- 노트 파서 누적 20개 함수 완료. 전체 파일 완료 수는 9/108 유지하며 다음은 2B-6 판별·값·오류 helper와 내부 타입 및 파일 전체 누락 확인이다.


### 2026-10-16 해설 2B-4 완료

- 해설본 `parse_note_cell.ts`의 수식어 인수 처리와 오류 분류 여섯 함수를 보강했다. 원문 표기·범위 검사·첫 닫는 괄호 검색·위치 기준·중복과 순서 판정을 설명했다.
- 원본 hash·파일 전체 주석 제외 TS 구문 동일성·typecheck/build 통과. 제품 코드와 동작 변경 없음.
- 노트 파서 누적 15개 함수 완료, 전체 완료 파일은 9개 유지. 다음은 2B-5 구조·문자열 스캔 다섯 함수이다.



### 2026-10-16 해설 2B-3 완료

- 새 해설본의 `parsePletSlot`·`parsePletSlotNote`·`parseTupletPosition` 전체 해설 완료. rest·슬롯 상대/원문 위치·필수 @n과 MIDI 검사·analyzer 경계를 설명했다.
- 제품 원본 hash·파일 전체 주석 제외 TS 구문 동일성·해설본 typecheck/build 통과. 동작 및 입출력 계약 변경 없음.
- 노트 파서 누적 9개 함수 완료이며 파일 전체는 진행 중이다. 다음은 2B-4 `parseGliss`부터 `classifyRemainingModifierError`까지 6개 함수이다. 전체 완료 파일 수 9개 유지.


### 2026-10-16 해설 2B-2 완료

- 새 해설본 `parse_note_cell.ts`의 `parseNoteText`·`parseModifiers` 전체를 보강했다. 원문 위치·표시값·수식어 순서와 오류 전파·슬롯 @n 경계를 설명했다.
- 원본 hash·파일 전체 주석 제외 TS 구문 동일성·해설본 typecheck/build 통과. 제품 기능과 타입 계약 변경 없음.
- 노트 파서 누적 6개 함수 완료이며 파일 전체는 진행 중이다. 전체 완료 파일 수 9개 유지. 다음은 2B-3 `parsePletSlot`·`parsePletSlotNote`·`parseTupletPosition`이다.


### 2026-10-16 해설 2B-1 완료

- 새 해설본 `parse_note_cell.ts`의 모듈·상수, 공개 진입점 및 mute/pletExtend/pletHead 함수 4개를 보강했다. 판별 순서·원문 위치·슬롯 실패 전파·analyzer 경계를 설명한다.
- 원본 hash·주석 제외 TS 구문 동일성, 나머지 함수 텍스트 동일성(줄바꿈 통일), 해설본 typecheck/build 통과. 동작 변경 없음.
- 파일 전체 완료는 아니며 전체 완료 파일 수는 9개로 유지한다. 다음은 2B-2 `parseNoteText`·`parseModifiers`이다. 남은 함수군 순서는 4.2 계획에 기록했다.


### 2026-10-16 해설 2A 완료

- 새 해설본 `core/parse/types.ts`의 43개 타입 계약 전체를 보강했다. parser/analyzer 책임, 표시 위치와 발음 음정, 오류 위치, 문서 Map과 미연결 범위 파싱·캐시 선언을 구분했다.
- 1.5/1.6/1.8 명세 및 실제 parser/문서 조립/부분 산출물 소비 경로 대조. 원본 hash·주석 제외 TS 선언 동일성·해설본 typecheck/build 통과. 제품 기능·계약 변경 없음.
- 총 9개 파일 완료. 다음은 2B `core/parse/parse_note_cell.ts`의 상수·공개 진입점·mute/pletExtend/pletHead 처리이며 이후 함수군별로 진행한다.


### 2026-10-16 해설 1C 완료·1단계 종료

- 새 해설본 `core/score/build_score_indexes.ts`, `score_text_edit.ts`, `layout_preset.ts` 전체 해설을 완료했다. 1단계 8개 파일 완료이며 제품 동작은 변경하지 않았다.
- 세 파일의 원본 snapshot hash·주석 제외 TS 구문 동일성 확인, 해설본 typecheck/build 통과.
- 프리셋의 openMidi 필수 조건 및 gap 경계 중복 검사의 명세 차이는 [4.2 계획](4.2-code-commentary-plan.md)에 기록했다. 정적 검토이며 기능 수정은 하지 않았다.
- 다음은 2A `core/parse/types.ts`이다. 이후 note parser → global parser → parsed document 조립 순서이며 큰 파일은 함수군으로 나눈다.


### 2026-10-16 해설 1B-2 완료

- 새 해설본 `score_validate.ts`의 세부 검사·오류 helper 16개 함수를 보강해 앞선 2개 진입 함수와 함께 파일 전체 해설을 완료했다. 실제 검사 조건과 미검증 영역을 구분하며 제품 기능은 변경하지 않았다.
- 원본 snapshot hash·주석 제외 TS 구문 동일성 확인, 해설본 typecheck/build 통과. 단순 판별값의 반복 설명은 생략했다.
- 완료 파일은 5개이며 상세 범위·검증 한계는 [4.2 계획](4.2-code-commentary-plan.md)과 해설본 README를 따른다.
- 다음은 1C `build_score_indexes.ts` → `score_text_edit.ts` → `layout_preset.ts`이다. 아래 1B 미완료 표시는 당시 상태이다.


### 2026-10-16 해설 1B-1 완료

- 새 해설본의 `score_limits.ts`, `json_load.ts` 전체 및 `score_validate.ts`의 오류/결과 계약·상수 문맥·진입 함수·최상위 필수 필드 검사를 보강했다. 자명한 ok 판별값에는 설명을 반복하지 않았다.
- 세 파일의 원본 hash와 주석 제외 TS 구문 동일성 확인, 해설본 typecheck/build 통과. 제품 동작 변경 없음.
- 1.3 명세의 난이도·presetId 누락 검사와 실제 validator의 검사 누락은 [4.2 계획](4.2-code-commentary-plan.md)에 별도 기록했다. 이번에는 정적 확인이며 기능 수정은 하지 않았다.
- 다음은 1B-2 `validateYoutubeSyncShape`부터 마지막 `isRecord`까지이다. 검증 파일 전체 완료로 표시하지 않는다.


### 2026-10-16 단계별 해설 계획·1A 완료

- 사용자 요청으로 [4.2 단계별 해설 계획](4.2-code-commentary-plan.md)에 src TS 108개 파일을 13단계로 배정했다. 제품 구현 기준이 아닌 해설 작업 계획이다.
- 새 해설본의 `core/score/types.ts`와 `create_runtime_document.ts` 전체를 1A 단위로 보강했다. 저장/런타임 구분, 필드·유니온, 참조 공유, 로드 성공·실패 및 상태 확정 경계를 설명한다.
- 원본 manifest hash와 주석 제외 TS 구문 동일성 확인, 해설본 typecheck/build 통과. 기존 제품 node_modules를 로컬 junction으로 공유하며 제품·의존성·CREPE 실험은 변경하지 않았다.
- 다음은 1B `score_limits.ts` → `json_load.ts` → `score_validate.ts`이다. 상세 완료 범위는 해설본 README에 기록했다. 아래의 코드 주석 미착수 표시는 당시 상태다.

### 2026-10-16 구조 개선 배포 완료

- 사용자 요청으로 원본 `regression-code/`의 구조 개선을 배포 저장소 `regression-code-test-publish/`에 동기화했다. 원본 기준은 `8b14255`, 배포 커밋은 `bd5cd39` 및 설치 보완 `fe68974`이다. CREPE 실험과 해설용 복사본은 포함하지 않았다.
- 편집·이력 확정/복구, 공용 계약 분리, 중복 연산 개선, 비동기 요청 및 카운트다운 수명 보호, Practice 입력 기록 분리가 공개 버전에 반영되었다. 아래 과거 이력의 미배포 표시는 해당 시점의 상태다.
- [GitHub Pages 실행 38758129272](https://github.com/B935342LYS/spredtest/actions/runs/38758129272) 성공. [공개 페이지](https://b935342lys.github.io/spredtest/) HTTP 200, Canvas 5개, pageerror 및 실패 HTTP 응답 0개를 확인했다. 공개 JS `index-Xz1eNghB.js`는 해당 실행의 Pages artifact와 바이트 단위로 일치했다.
- 배포용 build 및 13개 test 명령 통과. `test:view`는 당시 Fit Height 기대값 불일치로 실패했다. 2026-10-20 확인: 제품 수정 후 테스트 기대값 미갱신 문제다. Chrome 비동기·카운트다운 검사는 대역을 이용해 통과했으며 실제 장치 청감 검증과 구분한다.
- 첫 CI 설치 실패 후 배포용 lock의 선택적 의존성 누락을 보완하고 `npm ci` workflow로 재배포했다. 원본 lock은 변경하지 않았으므로 원본 clean-install 문제는 별도다.
- 보고서: `docs/report-prep/implementation-records/2026-10-16-structural-improvements-deployment.md`. 근거: `docs/report-prep/deployment-2026-10-16/`. 주석 가이드와 해설용 복사본은 유지했으며 코드 주석 작성은 아직 시작하지 않았다.

### 2026-10-15 해설용 주석 작성 가이드 고정 — 코드 주석 미착수

- 사용자 지정 보고서 두 절을 확인하여 `docs/4.1-code-commentary-guide.md`에 작성 기준과 예시를 기록했다. 선언 앞의 간소화된 JSDoc을 유지하고 내부 동작·객체 필드·유니온 각 경우에는 상세한 `//`를 사용한다.
- 기존 해설본의 낮은 설명 밀도 및 내부 `/* ... */` 방식은 새 작업의 기준으로 삼지 않는다. 기존 파일과 완료 기록은 과거 자료로 보존한다.
- 대상은 `regression-code-report-commentary-2026-10-15/`이다. 이번에는 가이드와 탐색 링크만 작성했으며 코드 주석을 추가하지 않았다. 다음 사용자 지시에서 작업 범위를 정한다.

### 2026-10-15 주간보고서 보충 및 새 해설용 복사본 준비

- `1. 개발문서/주간보고서/10월 3주차 보고서.pdf` 16쪽 초안 확인. 3.3.1~3.3.5와 5장 보충 원고 및 원본 수정 참고는 `docs/report-prep/2026-10-15-weekly-report-supplement/`에 준비했다. 원본 PDF와 미완 4.4~4.7은 수정하지 않았다.
- 현재 active에서 `regression-code-report-commentary-2026-10-15/`를 새로 복사하고 원본 hash 목록을 남겼다. 기존 복사본은 참고용이며 새 복사본의 주석 완료 상태를 뜻하지 않는다.
- 이 단계에서는 사용자의 지시에 따라 주석을 시작하지 않고 가이드를 기다렸다. 이후 작성 기준은 위의 4.1 가이드 고정 기록을 따른다. 코드 주석·제품 동작 변경 없음.

### 2026-10-14 배음 감쇠 합성 원인 실험 완료

- 비포화 합성 56개에서 Pitchy·네 CREPE를 비교했다. 전체 음량 감쇠를 맞춰도 기본음 성분만 상대적으로 빨리 줄이면 모두 옥타브 이탈을 보였다. 같은 비율로 감쇠하는 대조군은 기본음을 유지했다.
- 입력 배음 균형 변화가 공통 실패를 만드는 충분조건을 확보했다. 마이크 적응은 필수 설명이 아니며, 실제 음색 변화의 발생 원천은 미확정이다. 제품 교체 보류, 다음 후보는 감쇠·연속성을 이용한 후처리 평가다.
- dev 생성/추론/집계 runner 및 로컬 synthetic-decay-experiment, synthetic-fundamental-decay-experiment에 plan/WAV/hash/JSON/CSV/PNG 저장. 검사와 build 통과, 제품 코드·threshold 변경 없음. 상세 3.6 15절과 2026-10-14-synthetic-decay-review.md.

### 2026-10-14 Pitchy 실패 입력 확보와 A4 반복 CREPE 비교

- 새 other 녹음에서 Pitchy voiced 음정 튐을 재현했다. A4 반복의 발음 끝부분에서 약 490→980Hz 이동, clarity 최대 .970 및 해당 창 PCM 포화 없음이 확인됐다.
- 동일 WAV에 네 CREPE를 적용했으며 부분 개선과 공통 실패가 함께 나타났다. full도 문제를 제거하지 못했고 모델 크기별 단조 개선 없음. 제품 변경 없이 결과를 보존했다.
- 상세 3.6 14절 및 docs/report-prep/implementation-records/2026-10-14-a4-repeat-crepe-comparison.md. 다음은 기본음/배음의 감쇠 속도를 분리한 합성 실험이다.

### 2026-10-14 케이스별 새 녹음과 small·medium 비교 완료

- 사용자 WAV·JSON 7쌍(64.53초) 검증 후 Pitchy/tiny/full/small/medium 비교 완료. 목표음은 의도 정보이며 정답률을 산출하지 않는다.
- small/medium의 낮은 confidence 문제는 일부 줄었지만 gliss 및 F3 반복·지속음에 옥타브 불일치가 남았다. 이번 자료에서는 full의 Pitchy 일치가 대체로 가장 좋고 제품 교체 이점은 아직 미입증이다.
- dev/middle_case_pilot.py 및 compare_middle_cases.py, 로컬 middle-case-experiment의 JSON/CSV/네 모델 PNG를 추가했다. 모델·입력 hash/시간축/RMS 동일성/구문/build 통과. 제품 src/public/package 변경 및 공개 배포 없음.
- 다음: 후보 구간의 독립 음정 검토와 통제 합성 입력. 상세 3.6 13절과 docs/report-prep/implementation-records/2026-10-14-crepe-middle-model-review.md.

### 2026-10-14 새 비교 녹음용 dev PCM recorder 준비

- 과거 3.4의 캡처 기록과 달리 현재 소스/로컬 이력 검색에서 실행 가능한 녹음 도구를 찾지 못해 실험 dev/crepe/recorder.html을 추가했다. 케이스·목표 진행·반복·환경을 입력하고 WAV와 metadata JSON을 저장한다.
- AudioWorklet explicit mono, 실제 AudioContext rate, PCM16, 60초 sample cap, 수동 stop/취소, 늦은 permission 응답 정리, 이전 결과 보존을 구현했다. 서버 전송/제품 연결 없음.
- test:recorder(PCM/60초/flush, Chrome 가상 입력·파일 다운로드·취소·권한 거부), build 통과. 실제 마이크 검증은 사용자 녹음 단계다.
- 실행: 실험 regression-code에서 npm run dev -- --port 5175 --strictPort, /dev/crepe/recorder.html. 보고서 `docs/report-prep/implementation-records/2026-10-14-dev-pcm-recorder.md`. 제품 src/public 변경 없음.

### 2026-10-14 재시작 점검·full 오프라인 대조 완료

- 종료 전 WAV/모델 hash·fixture·JSON 및 tiny Chrome 재실행 검사 통과. 자료 손상 징후 없음. WASM p95 2.4ms 재관측, 제품 파일은 de2e7b2와 동일하다.
- 실험 dev에서 공식 full을 동일 WAV 4개 전체 12,480 frame에 실행했다. full 원시 결과·tiny/Pitchy 대조 CSV·검토 후보 PNG는 실험 report-prep/full-experiment에 있다. full 브라우저 실행은 미수행이다.
- 합성 배음 입력에서 full이 tiny의 일부 옥타브 오류를 줄였지만 440Hz에서는 full만 881.44Hz를 출력했다. 실제 녹음의 정답이 없어 채택 판단은 보류한다. 사용자의 같은 음 반복→gliss 기억과 짧은 옥타브 꺾임은 검토 단서로만 사용하며 보정/자동 정답 분류 없음.
- 후보 탐색 경계 6개·구문·의존성·typecheck 통과. 다음은 통제된 배음/위상/이동 신호 및 실제 녹음 불확실 구간 검토다. 상세 3.6 11절, 로컬 보고서 `docs/report-prep/implementation-records/2026-10-14-crepe-full-offline-review.md`. commit/push/제품 배포 없음.

### 2026-10-14 CREPE tiny dev 변환·첫 실행 검증 완료

- 실험 worktree `D:/SPRED-crepe-pilot`의 `regression-code/dev/crepe/`에 원본 로드·공식 Keras 변환·동일 입력 검사·Chrome WASM/WebGL 측정·전처리 검사·WAV 정렬 도구와 재현 lock/README를 추가했다. 제품 src/public/package는 기준 de2e7b2와 같다.
- tiny float32 변환 1,965,156 bytes, 110 frame 수치 검증 통과. Windows의 불필요한 Decision Forests import 실패는 공식 HDF5 하위 모듈 독립 로딩으로 대응했다(설치 코드/변환 연산 수정 없음).
- 이 PC(Ryzen 7 9800X3D)의 Chrome headless WASM 1 thread median/p95 2.0/2.4ms, WebGL 5.6/15.4ms. 캡처·전처리·판정·UI 제외 dev 값이다. tensor 해제/pageerror 검사·44.1/48kHz 전처리·build/test:game 통과.
- 4 WAV 원본 tiny 전체 출력과 Pitchy 정렬 CSV 생성. 정답 라벨 부재로 품질 개선 판단은 보류한다. 다음은 full 대조와 정답/불확실 구간 정리 후 조건부 WASM 실시간 연결이다. full/마이크/Practice/저전력 장치/배포는 미수행.
- 상세는 3.6 10절과 `docs/report-prep/implementation-records/2026-10-14-crepe-tiny-dev-experiment.md`. 원본 main은 문서만 갱신하며 dev 구현은 실험 branch에 있다. commit/push 없음.

### 2026-10-14 CREPE 실험 worktree 분리와 모델 정적 조사 완료

- `de2e7b2f8e20761cc8ef1b4e429b126d297311e9`에서 `experiment/practice-pitch-detection` branch와 `D:/SPRED-crepe-pilot` worktree를 만들었다. main은 유지했다. 시작 시 미커밋은 하네스뿐이며 제품 개선은 기준 commit에 포함된다.
- WAV/metadata 8개를 복사해 원본 hash와 일치를 확인하고 기존 Pitchy 기준선 도구/결과를 실험 report-prep에 복사했다. 원본/실험 제품 diff 0 확인. 모델과 corpus는 Git 제외 로컬 경로다.
- 원본 CREPE/TF.js demo/onnxcrepe source commit과 라이선스·구조를 확인했다. 원본 tiny HDF5(2,011,144 bytes), ONNX v1.1.0 tiny(1,955,762 bytes)를 받아 SHA-256을 기록했다. 나머지 모델은 크기 metadata만 확인했다.
- 데모의 구형 TF.js/단순 리샘플링 및 ONNX 원본 비교 테스트의 느슨한 허용치를 발견했다. 다음은 원본 tiny 기준 TF.js 변환 재현성 검토, ONNX는 대안이다. runtime 최종 선택·설치·추론·품질 비교는 아직 수행하지 않았다.
- 보고서: `docs/report-prep/implementation-records/2026-10-14-crepe-environment-model-review.md`. 모델 inventory와 조사 도구는 실험 worktree의 `docs/report-prep/crepe-pilot/`에 있다. Python/Node 의존성 설치는 다음 단계이며 이번 제품 build/test 반복·commit·push·배포 없음.

### 2026-10-14 Pitchy 오프라인 기준선 재현 완료

- 확보한 WAV 4개에 현재 제품 pitch runtime을 직접 연결하여 4096샘플/10ms hop 기준선을 생성했다. Pitchy 4.1.0, clarity 0.75, RMS 0.01을 유지하고 과거 layout 미확정으로 제품 null-layout 음역 20–5000Hz를 사용했다.
- 총 12,446 frame 중 7,795 frame이 필터를 통과했다. 정답 라벨이 없어 정확도 수치가 아니다. 원본 hash/header/metadata, 440Hz/무음, 전체 두 번 실행 동등성을 확인했다. RAF/마이크/실시간 지연의 재현과 구분한다.
- 로컬 도구·시계열·요약은 `docs/report-prep/crepe-pilot/`, 보고서는 `docs/report-prep/implementation-records/2026-10-14-pitchy-baseline.md`에 있다. 제품·원본 녹음 변경 및 모델 설치 없음. 다음은 CREPE 개념 해설과 단계 B 구현 계획 검토이며 실험 worktree와 CREPE 실행은 아직 준비 전이다.

### 2026-10-14 CREPE 비교용 기존 녹음 확보

- 사용자 제공 `1. 개발문서/피치테스트/`에서 48kHz mono 16-bit PCM WAV 4개(약 124.78초)와 metadata 및 이전 detector 결과를 확인했다. SHA-256/샘플 수/기본 통계는 로컬 `docs/report-prep/crepe-pilot/2026-10-14-corpus-inventory.json`에 기록했다.
- metadata와 WAV 형식은 일치한다. 원래 track 2채널→저장 mono 변환 규칙과 정답 음정 라벨은 추가 확인 대상이다. 기존 detector·identifiability 결과를 ground truth로 사용하지 않는다.
- 다음은 확보한 동일 WAV의 현재 Pitchy 기준선 재현과 CREPE 실행 검증이다. 모델 설치·실험 worktree 구성·비교 실행은 아직 하지 않았다. 원본 자료는 보존했다.

### 2026-10-14 구조 개선 묶음 마무리·CREPE 실험 준비

- 사용자 채택에 따라 입력 기록 분리까지를 이번 구조 개선 완료 범위로 정리했다. audio schedule/layout 대형 파일 추가 분리, Practice 전체 상태 전이 개편은 이번 주 선행 작업에서 제외하고 재검토 조건을 3.10 28절에 기록했다.
- 다음 작업은 3.4/3.6에 따른 동일 PCM/WAV 기반 Pitchy–CREPE 시범 비교다. Strategy/Adapter는 실제 backend 비교에 필요한 최소 계약으로 구현하며 공개 배포·기본 detector 변경은 별도다.
- 원시 WAV/PCM과 비교 코드의 작업공간 파일명 검색 결과 미발견. 별도 보관 경로를 사용자에게 문의 중이다. 합성 신호로 전후처리를 확인할 수 있지만 실제 악기 품질 결론은 녹음 자료 확보 후 판단한다.
- main의 기존 미커밋 변경을 보존했다. 실험 branch/worktree·모델 설치·새 비교 runner는 아직 준비 전이며, 제품 테스트는 이번 정적 마무리 검토에서 반복하지 않았다.

### 2026-10-14 A7 Practice 입력 기록 분리 완료

- `app/game/game_input_history.ts`가 중복 프레임 확인, onset 후보 생성, 최근 effect frame 보관과 reset을 소유한다. 입력은 GamePitchFrame과 보정된 score time이며 DOM/AppState/오디오 의존은 없다.
- playback binding은 playing 확인·Sync 보정·기록 조회·초기화 시점만 연결한다. 점수/주법 규칙, 카운트다운, UI 확정 순서는 유지했다. pause/resume은 기록을 보존하고 Stop 및 카운트다운 완료 직전에는 초기화한다.
- 3,000단계 기존 코드 대비 목록 동등성, 입력 경계와 판정 연결 검사, Chrome 기록 보존/초기화 및 기존 카운트다운·비동기 검사 통과. test:game/test:audio/test:youtube/build 통과.
- 상세 3.10 27절과 로컬 보고서 `docs/report-prep/implementation-records/2026-10-14-game-input-history.md`. 전체 판정 추출·audio schedule/layout 분리는 이번 작업 범위가 아니다.

### 2026-10-13 A7 playback binding 책임 검토 — 미구현

- 3.10 26절에 상태·자원·호출 순서와 분리 후보를 정리했다. 권장 첫 대상은 Practice 입력 프레임 기록(onset 후보와 최근 effect frame buffer)을 `app/game/game_input_history.ts`로 분리하는 것이다.
- 입력은 GamePitchFrame과 Sync 보정된 score time으로 제한하며 AppState/AppDom·오디오·타이머 소유권은 넘기지 않는다. 판정 규칙·현재 reset/pause 정책과 상수를 보존한다.
- 전체 점수 판정·결과 UI·카운트다운·스크롤 조율은 이번 분리에서 유지한다. audio schedule/layout binding은 예비 확인만 했고 상세 검토 완료가 아니다.
- 제품 수정·테스트 재실행 없음. 기존 10월 10일 미커밋 변경 보존. 다음은 국소 분리안 해설과 범위 합의 후 구현·검증·보고서다.

### 2026-10-10 카운트다운 수명 보완 및 seek 후보 검토

- 보고서 제출 후 구조 개선을 재개했다. Practice 종료·재진입과 Stop 뒤 이전 타이머가 ready를 countdown으로 바꾸는 현상을 Chrome에서 재현했다. 전용 실행 번호와 runtime 확인, 취소 시 비프음 context 정리로 보완했다.
- 종료·재진입/Stop/Sync × 첫 대기/마지막 대기 × 새 실행 전/후의 12개 조건과 새 실행의 재생 준비 진입을 검증했다. seek 막대 input/change는 stopped/paused 상태로 controller에 진입하며 추가 오디오 준비 대기가 없음을 확인했다. seek 지연 충돌은 확정하지 않았고 제품 수정하지 않았다.
- test:audio, test:game, test:youtube, TypeScript 포함 build 통과. 검증은 제어된 타이머 및 장치 대역을 사용하며 실제 장치 청취 검증은 아니다.
- 상세: 3.10 25절, 로컬 보고서 `docs/report-prep/implementation-records/2026-10-10-countdown-lifecycle.md`. 공용 설정 모듈 보류 유지. 대형 파일 일괄 분리는 이번 범위에 포함하지 않는다.

### 2026-10-09 L1–L4 비동기 수명 개선 완료

- 사용자 확정: 파일 읽기 동안 다른 조작 잠금, Examples Escape 취소, Layout 이전 요청 무효화, 폐기된 재생 실패 무시. 상세는 3.10 24절.
- File.text 이전에 busy 진입, 성공/실패 뒤 해제. Examples 목록/악보 요청은 requestId와 AbortController 공유. Layout 파일 요청은 닫기·재개방·새 파일·Reset·슬롯 선택/Load·New Preset에 무효화. 오디오는 controller 세대와 binding runtime/Sync 검사를 적용했다.
- 검증: test:audio(추가 10개 수명 조건), test:examples, test:layout, test:youtube, test:game, 타입 검사 포함 build 통과. Chrome 비동기 회귀 검사 및 기존 Examples 14개/Layout 9개 검사 통과, pageerror 0개. 네트워크·오디오·마이크는 지연 대역이며 실제 서비스/장치 측정이 아니다.
- 보고서: `docs/report-prep/implementation-records/2026-10-09-async-request-lifecycle.md`. 검증 도구/결과는 `docs/review-support/verify-async-lifecycle.cjs`, `async-lifecycle-browser-results.json`.
- 설정 공용화 보류 유지. Practice countdown 재진입과 seek 후속 callback은 추가 재현 후보로 남는다. A7 대형 파일 일괄 분리, 커밋·푸시·배포는 수행하지 않았다.

### 2026-10-09 4단계 비동기 수명 1차 검토 완료·미구현

- 3.10 23절에 File/Examples/Layout 파일 읽기, 재생 준비, Practice 마이크와 countdown, YouTube의 수명 경계를 조사했다. 제품 수정은 하지 않았다.
- 지연 API 대역을 연결한 실제 Chrome에서 이전 File A가 새 B를 덮는 현상, Examples score fetch 중 Escape 이후 busy 유지·응답 적용, 취소한 Layout 파일 읽기의 재개방 draft 덮어쓰기, 폐기된 재생 준비 오류의 새 상태 표시를 관측했다. 이는 실제 네트워크/장치 장애 빈도나 수정 완료 증거가 아니다.
- Practice 종료 후 늦은 microphone stream은 stop됨을 확인했다. 기존 test:audio/test:youtube 통과. countdown의 종료·재진입 경합과 seek callback은 정적 추가 후보이며 이번 재현 완료 범위와 구분한다.
- 다음은 네 발견의 정책/최소 구현안 검토. Examples Escape를 취소로 볼지, 파일 요청 중 중복 입력을 막을지/최신 요청을 우선할지 확정이 필요하다. 거대한 공용 async manager나 대형 파일 일괄 분리는 제안하지 않는다. 도구/결과: review-async-lifecycle.cjs, async-lifecycle-observations.json.

### 2026-10-09 A4/A6 중복 생성·metadata 인덱스 재사용 완료

- **최신 구현:** app_runtime의 전체 렌더 입력은 기존 global/note marker 목록을 새 배열로 병합·공용 정렬한다. Details metadata 수정은 새 score/document를 만들고 기존 indexes를 재사용한다. 상세 3.10 22절. 부분 draw·오디오·timestamp·Details 전체 render 정책은 유지한다.
- **검증:** 보강 test:partial(활성 트랙/정역방향·이전 builder 비교·metadata 후 기존 72단계 편집 복원), test:edit, test:track, test:analyze, 타입 검사 포함 build 통과. Chrome 7개 관측 조건·pageerror 0개.
- **계측:** Node v24.12.0 Windows, 10쌍 워밍업·51회 교대 비교. 9000열/10125셀의 조밀한 gliss·tuplet 합성 악보에서 marker 그룹 계산 중앙값 642.85→318.55ms, metadata helper 1.121→0.0003ms. 후자는 매우 짧은 호출로 정밀한 배율 해석을 피한다. UI·draw·오디오·실사용 개선 수치가 아니다. 원본 runtime-reuse-benchmark.json.
- **기록/다음:** 로컬 보고서 `docs/report-prep/implementation-records/2026-10-09-runtime-artifact-reuse.md`. 기존 미커밋 변경 보존, 이번 커밋·푸시·배포 미수행. 설정 공용화는 보류 유지. 다음은 4단계 비동기 수명 검토의 작은 범위 선정이며 해설부터 진행한다.

### 2026-10-09 설정 공용화 보류·3단계 검토 시작

- 사용자 결정으로 게임 보정 정책 이동과 광범위한 공용 사용자 설정 모듈 도입을 보류한다. 남은 `infra/game_preferences → app/game/game_types` 참조는 인지한 상태로 유지하며 역참조 0개를 목적으로 재개하지 않는다.
- 다음은 3.10의 3단계 중복 연산·재생성 범위다. A4 전체 renderInput의 marker 중복 생성과 A6 Details metadata 인덱스 재생성을 정적으로 재확인했다. 상세는 3.10 21절.
- 현재는 해설/계획 단계이며 제품 변경·성능 측정·테스트 재실행은 하지 않았다. 권장 첫 구현은 A4의 기존 marker 목록 정렬 병합이며, A6는 별도 작은 변경으로 진행한다. 기존 문서·제품 미커밋 변경 보존.

### 2026-10-09 S3 프리셋 공용 계약 분리 완료

- **최신 작업:** 사용자 결정에 따라 신규 파일을 `core/score/layout_preset.ts`에 배치했다. 저장 타입·제한·JSON parse/검증/직렬화를 분리하고, app에는 draft 변환·선택 복원·ID/파일명 생성을 유지했다. 상세는 3.10 20절.
- **동작 유지:** JSON 포맷·실패 조건·슬롯 key/ID·기본 프리셋 복사·손상 슬롯 정리 유지. dialog Load는 draft만, toolbar 선택은 기존 즉시 Apply 경로를 유지한다. 2.4/2.5의 모듈 책임 설명 갱신.
- **검증:** test:layout(왕복 문자열·복사 독립성·선택 복원·손상 슬롯 후속 조회 보강), test:score, 타입 검사 포함 build 통과. Chrome의 실제 Local/File 경로 9개 검사·pageerror 0개. 107개 TS 정적 조사에서 app 외부→app 4→1개, core 상위 의존·실행 import 순환 0개 유지.
- **다음 후보:** 남은 `infra/game_preferences → app/game/game_types`의 보정 기본값·정규화 공용화 검토. 저장 키·정밀도·보정 범위 변경 없이 작은 범위로 진행한다. 전 기능 session 개편과 비동기 수명은 별도 범위다.
- **Git/기록:** 선행 미커밋 작업 보존, 이번 커밋·푸시·배포 미수행. 로컬 보고서는 `docs/report-prep/implementation-records/2026-10-09-layout-preset-contract.md`. 아래 S3 미착수 표기는 이전 상태다.

### 2026-10-09 S2 Examples session 권한 축소 완료

- **최신 작업:** [3.10 19절](3.10-code-structure-review.md#19-s2-examples-session-권한-축소--2026-10-09). Examples에 전체 AppState get/set 대신 Practice 잠금 조회, 로딩 시작, busy 해제·결과 표시, 악보 로드 결과만 전달한다. 상태 확정과 공통 UI 동기화는 main의 전용 session이 담당한다.
- **동작 보존:** 기존 manifest requestId/open/finally, 접근 단어 보관, 악보 로드 pipeline과 dialog 닫기 조건 유지. AppDom 축소와 score fetch 경합 정책 변경은 하지 않았다. 제품 변경은 example_binding.ts와 main.ts에 한정한다.
- **검증:** test:examples, test:edit, test:edit-transaction 15개, 타입 검사 포함 build 통과. 실제 Chrome + 모의 HTTP의 Examples 14개 검사 및 pageerror 0개 확인. 실서비스 Supabase·청감·성능 측정은 미수행. 정적 조사에서 기존 app 외부→app 4개와 실행 import 순환 0개 유지.
- **다음 범위:** S3 프리셋 데이터/검증과 UI draft의 경계 상세 검토. 게임 보정 정책 공용화도 별도 후보다. S2를 모든 기능에 일괄 확대하지 않는다.
- **Git/기록:** HEAD bec32f2와 선행 미커밋 변경 보존. 이번 커밋·푸시·배포 미수행. 작업 보고서는 로컬 `docs/report-prep/implementation-records/2026-10-09-example-session-contract.md`. 아래 인계의 S2 미확정 표기는 이번 작업 이전 상태다.

### 2026-10-09 대화 종료·다음 대화 재개 체크포인트

- **현재 작업:** 2차 구현 이후 책임 분리·캡슐화·모듈화의 단계적 개선. 먼저 설명·검토하고 작은 범위를 구현·검증한 뒤 주간보고서용 기록을 남긴다. 최신 인계는 [3.10 18절](3.10-code-structure-review.md#18-대화-인계-체크포인트--2026-10-09)을 우선한다. 아래 날짜별 기록의 미완료 표기는 당시 상태일 수 있다.
- **완료:** E1~E6 편집/이력/실패 복구/무변경/조회 비용 개선, S1 부분 산출물 입력 축소, 편집 공용 계약 분리. 최신 코드에서는 orchestration → app import가 없다. active 구현은 `regression-code/`이며 설명·배포·확장 사본은 수정 대상이 아니다.
- **다음 기본 범위:** 3.10 14절 S2의 작은 기능 session 계약 상세 검토. Examples는 직접 상태 변경이 busy/status 두 영역이라 첫 후보지만 최종 API는 아직 미확정이다. 프리셋 데이터 경계와 게임 보정 정책 공용화도 남아 있다. 일괄 store 교체나 여러 기능의 동시 개편은 피한다.
- **Git:** 현재 HEAD `bec32f2 E6 구현 및 검증`. 그 이후 S1과 편집 공용 계약의 제품 변경, 기존 명세/검토 문서 변경 및 미추적 조사 도구·결과가 남아 있다. 다음 대화에서 status를 다시 확인하고 기존 변경을 보존한다. 최신 신규 제품 파일 `regression-code/src/core/score/score_text_edit.ts`도 미추적 상태다. 에이전트는 이후 커밋·푸시·배포하지 않았다.
- **최신 검증:** test:edit, test:partial(72단계), test:edit-transaction(15개), 타입 검사 포함 build 통과. 마지막 두 구조 작업에서 성능/브라우저 검사를 재실행하지 않았다. E6 시점의 Chrome 24개 통과와 구분한다.
- **보고서:** `docs/report-prep/implementation-records/`의 작업별 기록 6개가 존재한다. 이 경로는 Git 제외 로컬 자료다. 원본 주간보고서는 변경하지 않았다. 형식 기준은 4.0 9절이다.
- **Change 표시:** 사용자는 VS Code에서 코드 변경이 보이지만 Codex Change에는 보고서만 보인다고 알렸다. Git에서 기존 제품 파일 10개 수정과 신규 공용 파일을 확인했다. Python 파일 수정과 apply_patch 기록 수집 차이가 원인일 가능성은 가설이며 확정된 제품 버그/해결책은 아니다. 앞으로 가능한 한 코드도 apply_patch로 수정하고 실제 git diff/status를 대조한다. UI 표시를 맞추려고 기존 변경을 되돌렸다 다시 적용하지 않는다.

### 2026-10-09 편집 공용 계약 분리 완료

- [3.10 17절](3.10-code-structure-review.md#17-편집-공용-계약-분리--2026-10-09). core/score/score_text_edit.ts로 셀 편집 명령 타입과 영역 분류를 분리하고 모든 소비자가 직접 참조한다. 셀 적용·입력 검증은 app/edit에 유지한다.
- orchestration → app import가 0개가 됐다. 남은 외부→app 선언은 프리셋·게임 보정 정책의 4개이며, core 상위 의존·실행 import 순환은 없다.
- test:edit, test:partial, test:edit-transaction(15개), 타입 검사 포함 build 통과. 성능 개선 주장 없음. 선행 S1 및 기존 미커밋 문서·도구 변경 보존.
- 보고서: `docs/report-prep/implementation-records/2026-10-09-shared-score-edit-contract.md`. 이번 커밋·푸시·배포 미수행. 기능 session 권한과 프리셋/게임 정책 소속 정리는 후속 범위다.


### 2026-10-09 S1 부분 산출물 입력 계약 축소 완료

- [3.10 16절](3.10-code-structure-review.md#16-s1-부분-산출물-입력-계약-축소-구현--2026-10-09). 부분 산출물 생성기에 전체 AppState 대신 previousArtifacts(parsed/analysis/renderInput)·activeTrackIds를 전달한다. nextDocument·edits 및 계산/재사용 정책은 유지한다.
- AppState 역참조 제거. 편집 타입·분류 함수 등 나머지 app 역참조는 후속 범위다. 정적 근거 `module-dependency-review-after-s1.json`에 저장했다.
- test:partial, test:edit, test:edit-transaction(15개), 타입 검사 포함 build 통과. 성능 개선을 주장하지 않으며 이번 브라우저 재검사는 미수행이다.
- 보고서: `docs/report-prep/implementation-records/2026-10-09-partial-artifact-input-contract.md`. 시작 HEAD bec32f2, 이번 커밋·푸시·배포 미수행. 다음 기본 범위는 작은 기능 session 계약 검토다.


### 2026-10-09 2단계 상태 소유권·모듈 계약 검토

- 사용자 요청에 따른 역참조 재확인은 [3.10 15절](3.10-code-structure-review.md#15-상위-계층-역참조-재확인--2026-10-09). 활성 TS 105개 기준 core의 상위 의존과 실행 import 순환은 없지만, orchestration/infra/assets → app의 타입 4개·실행 3개 import 선언이 남아 있다. S1만으로 모든 app 역참조가 해소되지는 않는다.


- [3.10 14절](3.10-code-structure-review.md#14-2단계-상태-소유권모듈-입출력-검토--2026-10-09). 제품 수정 없이 10개 전체 AppState setter session과 88개 직접 setState 호출 지점 및 helper 경로를 조사했다. 정적 집계는 간접 변경과 실제 호출 횟수를 뜻하지 않는다.
- 첫 권장 범위는 partial artifact builder의 AppState 입력을 실제 사용하는 이전 parsed/analysis/renderInput과 activeTrackIds로 좁히는 것이다. 이후 Examples 등 작은 기능의 제한된 session 계약, 프리셋 데이터/저장 경계를 검토한다.
- AppDom 및 전체 setter의 일괄 교체는 권장하지 않는다. async 요청 수명 비대칭은 4단계, metadata 재생성 차이는 3단계 후속으로 분리했다. 모두 제품 미구현 제안이며 앞선 E2/E6 작업을 보존했다.


### 2026-10-09 E6 이력 인덱스 재사용 완료

- [3.10 13절](3.10-code-structure-review.md#13-e6-기존-인덱스-재사용-구현--2026-10-09). 이력 helper는 기존 좌표 Map을 읽고, drag 시작 시 두 Map 참조만 보관하여 종료/취소 시 해제한다. 문자열 patch 저장 계약은 유지한다.
- E2를 공통으로 유지한 Chrome 비교에서 9,000셀의 뒤쪽 1,000셀 편집 22.8→13.1ms, drag 종료 10.0→0.4ms. 단일 셀 편집 일부는 0.2~0.3ms 증가 관측. 전체 결과와 한계는 3.10 및 raw JSON 참조.
- 편집 transaction 15개, 복구 10개, 편집/부분 검사, 타입 검사 포함 build 통과. Node 동등성 25조건, Chrome 회귀 24조건 통과. 제품 변경은 main/edit_history에 한정하고 앞선 E2 작업은 보존했다.
- 보고서: `docs/report-prep/implementation-records/2026-10-09-history-index-reuse.md`. 이번 커밋·푸시·배포 미수행. 다음 범위는 2단계 상태 소유권·모듈 계약 상세 검토다.


### 2026-10-09 E6 이력 조회 검토 완료·제품 미구현

- [3.10 12절](3.10-code-structure-review.md#12-e6-이력-조회-상세-검토--2026-10-09)에 현재 find 반복과 두 대안의 측정을 기록했다. 앞선 E2 작업 변경은 유지했다.
- 큰 뒤쪽 범위에서 기존 runtime 좌표 인덱스 재사용이 유력하다. 매번 Map 생성은 작은 편집을 악화시키므로 권장하지 않는다. 조회 helper 단독 측정이며 전체 앱 개선은 아직 확인하지 않았다.
- 후속 구현은 이력 helper의 좁은 조회 계약, 일반 편집의 기존 전후 인덱스 전달, drag 시작 조회 snapshot 보관으로 한정하는 안이다. 제품 코드는 변경하지 않았으며 설명·검토 단계다.


### 2026-10-09 무변경 편집 생략·성능 비교 완료

- 사용자 백업 `7d758f8` 기준으로 E2의 무변경 편집을 구현·측정했다. 결과를 unchanged로 구분하여 산출물·이력·재생을 유지하고 UI만 반영한다. 기존 출력 오류의 복구는 계속 수행한다.
- 브라우저 교대 측정에서 무변경 명령 87~94% 감소. 변경 작업 일부에서는 0.1~0.4ms 증가도 관측되어 모든 입력의 성능 향상을 주장하지 않는다. 최소 구현은 유지하며 실제 작업에서 불리하면 복원을 고려한다.
- [3.10 11절](3.10-code-structure-review.md#11-e2-무변경-batch-생략-및-비교-측정--2026-10-09), [측정 근거](review-support/noop-performance-summary.md). 편집 transaction 13개, 복구 10개, 기존 편집/부분/오디오 검사 및 타입 검사 포함 build 통과. Chrome 24개 조건 통과.
- 보고서: `docs/report-prep/implementation-records/2026-10-09-noop-edit-measurement.md`. 이번 변경은 로컬 미커밋·미배포. 다음 후보는 E6 이력 lookup 계측이다.


### 2026-10-05 범위 편집 UI·외부 효과 복구 완료

- 사용자 채택 정책에 따라 E4/E5를 구현했다. 상세는 [3.10 10절](3.10-code-structure-review.md#10-단계별-복구범위-편집-ui-확정--2026-10-05). 범위 Delete/Cut/Paste의 선택·clipboard·preview는 편집 성공 시에만 확정한다.
- 확정 후 화면 오류는 재생 중단 후 전체 표시를 한 번 복구한다. 지속 실패 또는 오디오 준비 실패는 새 악보·이력을 유지하고 runtime `outputSyncError`로 Play/Seek/Practice를 차단한다. 다음 편집/Undo/Redo의 전체 표시·오디오 준비 성공 또는 정상 새 악보 로드가 복구 경로다.
- playback 후보 자원 정리와 controller의 대기 중 play 취소를 보완했다. 오디오 schedule/분석/렌더 알고리즘은 유지한다. 명세 2.2/2.3/2.9에 정책을 기록했다.
- typecheck, edit, edit-transaction(9), edit-effects(10), partial, audio, game, youtube, build 통과. Chrome 앱 21개 관측 조건·pageerror 0개 확인. 장애 주입과 실제 장치 청감·외부 영상 검증을 구분한다.
- 보고서: `docs/report-prep/implementation-records/2026-10-05-edit-failure-recovery.md`. 로컬 구현 완료이며 커밋·배포 미수행. 다음 후보는 동일 값 편집 생략/이력 조회 비용 또는 상태 소유권 상세 검토다.

### 2026-10-04 편집 결과·이력 확정 개선 완료

- [3.10 9절](3.10-code-structure-review.md#9-첫-개선-구현-결과--2026-10-04)에 첫 개선 구현과 검증을 기록했다. `app_runtime.ts`의 batch API는 applied/rejected를 반환하고, `main.ts`는 후보 산출물·history 계산 성공 후 상태를 함께 확정한다.
- 실패한 Undo/Redo는 기존 문서·산출물·history·선택을 유지하며 성공 메시지로 덮지 않는다. 실패 시 편집 draw/playback 교체를 생략하고, 성공한 Undo/Redo는 선택을 해제한다. 기존 partial artifact·오디오 내부 알고리즘은 유지한다.
- typecheck, test:edit, test:partial, test:audio, build 및 새 test:edit-transaction 9개 사례 통과. 실제 Chrome 앱 연결 7개 검사와 pageerror 0개 확인. 실패는 장애 주입이며 drag grouping은 session 호출 검사다. 장치 청감 검증은 별도다.
- 로컬 구현 완료이며 커밋·배포는 하지 않았다. 보고서 형식의 작업 기록은 `docs/report-prep/implementation-records/2026-10-04-edit-history-commit.md`에 있다.
- 남은 범위: 동일 값 편집 생략, range binding의 선행 선택/clipboard 변경, history lookup 비용, commit 후 렌더/오디오 실패 복구 정책. 후속 정책이 필요한 항목을 이번에 임의로 확정하지 않았다.

### 2026-10-02 구조 검토 1단계 완료

사용자 요청으로 [3.10 코드 구조 검토](3.10-code-structure-review.md)를 작성해 단계별 작업 기준으로 삼았다. 분류는 `review / task-plan`이며 기존 active 명세를 대체하지 않는다. 전체 정적 모듈 조사와 편집·Undo/Redo의 상태 확정 경계 상세 검토를 완료했고, 제품 코드는 수정하지 않았다.

- 첫 수정 후보는 편집 성공/실패의 명시적 전달과 성공 후 document/artifacts/history 확정이다. 실패한 Undo/Redo의 stack 이동·오류 은폐, 성공 후 selection 해제 불일치를 확인했다.
- 실제 main 함수 본문 추출과 DOM/재생 대역을 사용한 격리 검사 8개로 현재 동작을 관측했다. 실패 반환·UI/렌더 예외 주입은 브라우저 자연 발생 오류 재현과 구분한다. `test:edit`, `test:partial`은 통과했다.
- 검토용 스크립트와 검증 범위는 3.10 7절에 있다. 기존 결함의 관측 assertion 통과를 제품 수정 완료로 해석하지 않는다.
- 후속 순서는 편집 결과·이력 확정 → 상태 소유권·입출력 계약 → 중복 연산·갱신 범위 → 재생/YouTube/Practice의 비동기 수명이다. commit 후 렌더/오디오 실패 복구 정책은 별도 확정이 필요하다.
- 아래 마감 기록의 배포 완료·미채택 실험·기존 검증 제약은 유지한다. 보고서 교정과 폐기한 plan/patch 경로는 자동 재개하지 않는다.

### 2026-10-02 작업 마감 및 다음 대화 재개 지점

사용자는 현재 작업을 한 단락 마무리하고, 다음 작업을 **코드 구조 점검 및 소프트웨어 공학적 개편(캡슐화, 모듈 점검, 패턴 적용 등)**으로 지정했다. 이번 대화에서는 현황 기록만 수행하며 구조 변경에는 착수하지 않는다. 아래 날짜별 설명 중 미착수/미배포 상태는 과거 이력이며 현재 상태는 이 항목을 우선한다.

현재 완료 상태:

- 부분 redraw 실험은 draw 대상 감소에 성공했지만 가상화 환경에서 뚜렷한 시간 개선을 확인하지 못해 미채택했다. `3.8`은 실패 실험/보고서 기록이며 재구현 기준이 아니다.
- 최종 구현은 eventDiff 및 plan/patch 관련 5개 파일을 제거하고 `partial_rebuild_artifacts.ts`의 완성된 입력을 직접 렌더한다. track/global별 산출물 재사용, note/global/all 분기, 가상화와 기존 오디오 전체 갱신은 유지한다. 공용 `canvas_item_order.ts`로 병합 시 전체 builder와 같은 순서를 보장한다.
- 구현 커밋 `6a73f90`, 배포 기록 커밋 `0f13db8`은 SPRED origin/main에 반영되어 있다. spredtest의 배포 커밋은 `318205c`이며 Pages 배포 성공과 공개 페이지 초기 실행을 확인했다. 현황 기록 시작 시 두 저장소 작업 트리는 깨끗했다.
- 사용자가 개발 서버에서 정상 동작을 확인했다. build와 관련 자동 테스트, 브라우저 편집/이력 144단계 및 실제 앱 15개 검사가 통과했다. 상세 조건·측정 한계는 [3.9 9절](3.9-artifact-direct-render-implementation-plan.md#9-구현-결과와-검증-기록-2026-10-01)에 있다.
- `9월 5주차 보고서.pdf` 최신 12쪽을 검토하고 문단별 교체안을 대화에 제시했다. 결과 중심 구성을 유지하면서 renderer 함수 시간과 draw 단독 시간을 구분하고, 합성 이벤트 시험과 실제 artifact 시험의 조건 차이, 오디오 plan 미사용, 최종 단순화 성과를 명시하도록 권장했다. PDF 원본은 에이전트가 수정하지 않았으며 교체안의 최종 반영·제출 여부는 확인하지 않았다. 사용자 요청에 따라 보고서 교정을 자동 재개하지 않는다.

다음 대화의 시작 순서:

1. AGENTS와 이 항목, 현재 Git 상태를 확인한다. 실제 구현은 `regression-code/`를 기준으로 읽고 설명용 사본·배포 사본은 구조 개편 대상으로 삼지 않는다.
2. 관련 active 명세와 실제 코드의 모듈 책임·의존 방향·공개 API·상태 소유권·부수효과 경계를 대조한다. app/orchestration, parser/analyzer, renderer, audio, storage/import/validation 사이의 책임 누출과 결합도를 먼저 점검한다.
3. 발견 사항마다 코드 근거, 실제 유지보수 문제, 최소 변경안, 영향 범위, 검증 방법을 정리하고 우선순위를 제시한다. 아직 특정 모듈의 결함이나 도입할 패턴은 확정하지 않았다.
4. 패턴은 확인된 문제를 해결할 때만 적용한다. 불필요한 추상화·캐시·새 계층을 추가하거나 전역 재설계를 전제하지 않는다. 작은 단위로 기존 동작과 성능을 보존하며 개편한다. 텍스트/주법별 draw 세분화와 폐기한 plan 경로를 다시 도입하지 않는다.

남은 검증·주의 사항:

- `test:view`의 기존 Fit Height/footer 경계 기대값 실패가 남아 있다. 새 구조 변경의 회귀와 구분한다.
- 복원된 개발용 lock에서 `npm ci`의 `@emnapi/wasi-threads` 1.2.2/1.2.3 불일치가 관측되었다. 배포는 별도 lock 및 기존 `npm install` workflow로 성공했다. 환경 재현 문제와 구조 개편을 구분한다.
- 내부 편집 API가 음수 열·미등록 rowId를 항상 거부하는 것은 아니다. 기존 제약이며 UI 방어·검증 책임을 점검할 후보이지 이번 작업에서 수정 완료한 사항이 아니다.
- 추가 실사용·재생 청감 검증은 남아 있다. 자동 테스트 통과를 모든 악보·브라우저의 검증 완료로 해석하지 않는다.
- 보고서 근거와 실험 원본은 로컬 `docs/report-prep/3.8-partial-redraw-review/`에 보존되어 있으며 Git 추적 대상이 아니다. 기존 자료를 삭제하거나 미채택 실험을 현재 구현으로 해석하지 않는다.

### 이전 진행 이력

2026-10-01 배포 완료: 사용자가 개발 서버에서 정상 동작을 확인한 후 배포를 요청했다. 구현 커밋 `6a73f90`은 SPRED origin/main에 반영되어 있으며, 배포 저장소 spredtest의 `318205c`에 동일한 src 106개 파일을 동기화했다. 배포용 build 및 [GitHub Pages 실행 36869395215](https://github.com/B935342LYS/spredtest/actions/runs/36869395215)이 성공했다. 공개 페이지 HTTP 200, Canvas 5개 생성, 브라우저 pageerror 없음과 새 bundle의 plan/patch 호출 제거를 확인했다. 기존 Fit Height 테스트 실패와 추가 실사용·청감 검증 필요성은 유지한다.

2026-10-01 구현 완료: [3.9 구현 결과](3.9-artifact-direct-render-implementation-plan.md#9-구현-결과와-검증-기록-2026-10-01). eventDiff 및 plan/patch 5개 파일을 삭제하고 artifact 직접 렌더로 전환했다. track/global별 산출물 재사용과 가상화를 유지하며 공용 정렬로 통합 marker까지 전체 builder 순서를 보장한다. build 및 관련 테스트 통과, 브라우저 편집/이력 144단계·실제 앱 15개 검사 통과. test:view의 기존 Fit Height 실패는 남아 있다. 성능 대조군과 현재 경로의 측정 범위·한계는 3.9 9절 참조. 다음 확인은 실제 악보와 재생 청감이며 커밋·배포는 하지 않았다. 아래는 이전 진행 이력이다.

2026-10-01 구현 계획 정리: [artifact 직접 렌더 구현 계획 해설](3.9-artifact-direct-render-implementation-plan.md)에 삭제 예정 5개 파일, 유지·이동할 기능, 순서 보완, 검증 절차와 명세 충돌을 정리했다. 사용자 검토용이며 제품 파일 삭제·변경은 아직 실행하지 않았다. 다음 구현은 이 문서의 파일별 조치와 완료 기준을 확인한 뒤 진행한다.

2026-10-01 후속 검토: [artifact 직접 렌더 검토](report-prep/3.8-partial-redraw-review/1.2-artifact-direct-review.md)를 수행했다. eventDiff/plan/patch를 생략하고 정렬 보정한 artifact를 기존 viewport 경로로 그린 결과, 편집 72단계와 앱 연결 12개 검사를 통과했다. 9,000개 실제 노트 산출물의 후속 처리 중앙값은 기존 17.80ms / 직접 경로 0.50ms였다. 범위와 한계는 검토 문서를 따른다. 제품 코드는 아직 변경하지 않았고 제거도 실행하지 않았다.

2026-09-30 재개 지점: 원격 SPRED `origin/main`을 fetch하여 최신 커밋이 로컬 HEAD와 같은 `aac9969546f91715c9d7ab7f4ced079af4f0cd49`임을 확인하고, `regression-code/`의 추적 파일을 해당 커밋과 완전히 일치하도록 복원했다. 신규 실험/검증 파일 9개는 보고서 보관 폴더로 옮겼다. `build`, `test:partial`, `test:edit`, `test:layout`, `test:track` 통과. `npm ci`는 기준 커밋 lock의 `@emnapi/wasi-threads` 1.2.2/1.2.3 불일치로 실패하여 기존 설치 환경에서 검증했으며 lock은 수정하지 않았다. 외부 ZIP과 [보고서 수정 자료](report-prep/3.8-partial-redraw-review/1.0-report-revision-guide.md)는 보존했다. 3.8은 active가 아닌 실패 실험 기록이다. 그리기 순서 보완도 함께 되돌렸으며 다음 독립 검토 대상이다. eventDiff/plan 제거 및 추가 최적화는 하지 않았다. 커밋·배포도 미수행이다.

2026-09-28 우선 작업 당시 기록: `9월 5주차 보고서` 작성을 사용자 결정에 따라 보류하고 [3.8 viewport 내부 부분 재그리기 명세](3.8-viewport-partial-redraw-spec.md)를 최우선 구현 기준으로 삼는다. 현재 eventId 기반 item patch는 구현되어 있으나 viewport 내부의 unchanged 픽셀 보존은 미구현이다. `app_runtime.ts → partial_rebuild_artifacts.ts`의 전체 renderInput 생성은 유지하고 plan 이후에 `partialRenderInput`과 dirty 영역 삭제·복원을 연결한다. 아래 보고서 우선/구현 보류/DB 다음 구현 설명은 이전 시점의 기록이며 이번 작업 순서를 대체하지 않는다.

2026-09-16 현재 `9월 2주차 보고서` 작성 및 제출은 사용자 확인 기준으로 완료되었다. [9월 3주차 DB 확장·CREPE 실험·MIDI 변환 계획](3.5-september-third-week-implementation-plan.md)의 DB 접근 유지 기준(DB-A1~6)이 확정되었으며 다음 구현 대상은 해당 기능이다. 재생 시간 자동 등록은 보류하고 CREPE·MIDI는 후속 논의 대상으로 유지한다. 미결정 제안은 active 명세를 대체하지 않는다. 아래의 이전 구현·보고서·회의 준비 기록은 누적 이력이며, 최신 작업 재개 지점은 10장의 날짜별 현황을 우선한다.

- `regression-code/` is the stable SPRED working root for `B935342LYS/SPRED`
- higher-risk MIDI / audio-to-score import experiments have been split into local `regression-code-extend/` and remote `B935342LYS/SPRED_extend`
- the root `.gitignore` excludes `regression-code-extend/` to prevent accidental staging through top-level `git add .`
- implementation work has started in `regression-code/`
- current work follows the first-stage roadmap in `docs/implementation-memo/1.0-roadmap.md`
- `docs/implementation-memo/` is being used for implementation notes and design commentary
- current focus has moved from additional 2nd-extension implementation to report preparation for the 2026-06-19 이후 2차 구현 work
- `docs/report-prep/` now contains mechanically extracted Codex session logs, git logs, session summaries, a daily timeline, and the first time-sequence + feature-group report outline
- implementation changes are paused unless new real-use test issues are found; near-term work should use the report-prep materials to draft the 2nd-extension report before broad refactoring
- dense report-commentary comments are currently being added to the ignored `regression-code-report-commentary/` copy; active `regression-code/` should not receive these explanation-only comments
- the previous implementation focus moved from track/audio/YouTube stabilization to first user-test deployment follow-up, practice-mode stabilization, Examples / Manual support, and GitHub Pages deployment
- after the latest deployment sync, implementation work is temporarily paused for advisor meeting preparation
- meeting preparation uses `regression-code-2026-06-19/` as a readable historical snapshot because the latest version contains too many follow-up features to explain within the meeting time
- the immediate code-review focus is the 2026-06-19 renderer, audio, and UI layer structure
- current partial rebuild work has moved past note/global invalidation and canvas layer separation into partial parsed-document reuse, edited-track analyzer/render item rebuild, and drag input batching
- Default/Long/Gliss/Trem/Pitch modifier UI input is now mostly wired for rawText creation, and Number UI input can edit global rows
- Score JSON file load is limited to 8 MiB, local score save is limited to 3 MiB, and stored cell rawText is limited to 200 characters
- gliss, mute, trem/vib, tuplet analyzer/render connections, basic Web Audio playback, pause/seek state, metadata/details editing, and edit UX helpers have first-pass implementations

## 10. Current Progress Summary

2026-12-14 현재 요약: 사용자 확인으로 1차 목표 기능 구현을 마무리하고 `1.0.0-beta`를 기준 버전으로 정했다. 다음 작업은 현재 제품에 맞춘 MANUAL 정비이며 셋잇단 UI 개선·트랙 확장은 후속 확장이다. 상세 범위와 재개 순서는 9절 최상단을 따른다. Beta의 잔여 호환성 검증과 테스트 유지보수는 별도로 유지한다.

2026-12-06 현재 요약: 제품은 악보 편집·재생·Practice 등의 기존 기능에 Piano, Trim 삭제 셀 안내, Practice 집계 Arial 및 고정 Canvas 이펙트까지 구현·배포된 상태다. 현재 다음 작업은 `3.14` 잇단음 팝업의 남은 설계 협의이며 제품 구현은 미착수다. 소스 `cf5e7fd` / 배포 사본 `dead7f0` 및 검증 한계는 9절 최신 체크포인트를 따른다. 아래 11월 2일 요약과 초기 진행 목록은 당시 이력이며 현재 재개 지시가 아니다.

### 과거 상태 요약 — 2026-11-02

- **제품:** 악보 로드·검증·파싱·분석, Canvas 렌더링, Web Audio 재생, 편집/범위 선택/Undo·Redo, 레이아웃·트랙, YouTube 동기화, Practice, Examples 및 매뉴얼이 구현되어 있다. Loop 재생, Practice 난이도(easy/standard/pro), gliss/vib/trem 판정은 이미 구현된 경로다. 아래 초기 목록의 미구현 표현을 재개 목록으로 쓰지 않는다.
- **렌더링:** eventDiff 및 plan/patch 경로를 제거하고 재사용한 artifact의 완성된 renderInput을 직접 렌더한다. track/global 산출물 재사용과 viewport 가상화는 유지한다. `3.8` 부분 redraw 실험은 미채택 기록이다.
- **구조 개선:** 편집·이력 동시 확정과 출력 복구, 무변경 편집 생략, 이력 인덱스 재사용, 공용 편집·프리셋 계약 분리, Examples 권한 축소, marker 중복 생성 감소, metadata 인덱스 재사용, 비동기 요청·카운트다운 수명 보호, Practice 입력 기록 분리를 완료했다. 상세는 `3.10-code-structure-review.md`와 9절 날짜별 기록이다.
- **배포:** 최신 안정 기준은 원본 `88cb20a`, spredtest `583a7a8`이다. 포커스·예제 캐시/최신순·악보 교체 시 테마 유지까지 배포했다. 검증 및 배포 결과는 9절 날짜별 기록을 따른다.
- **해설:** `4.1` 기준과 `4.2` 계획에 따라 `regression-code-report-commentary-2026-10-15/`의 108/108개 TS 파일 완료. 원본 167개 hash, 주석 제외 구문 동일성, 주석 계약, typecheck/build 통과 기록이 있다. dev 도구·테스트·HTML/CSS·매뉴얼은 해당 계획 밖이다.
- **음정 실험:** `D:/SPRED-crepe-pilot`에서 Pitchy와 CREPE tiny/small/medium/full을 비교했다. 기본음이 배음보다 빨리 감쇠하는 합성 입력에서 공통 옥타브 이탈을 확인했다. 실제 음색 변화의 원천과 제품 교체 이점은 미확정이다. detector 교체는 보류하며 전통 알고리즘·후처리·파인튜닝은 후속 검토 후보다.
- **검증 후속:** 10월 30일 원본·배포본 build 및 관련 6개 검사를 통과했다(9절 참조). test:view는 과거 기대값 미갱신 문제로 남겨 둔다. 배포용 lock/CI 보완은 원본 clean-install 문제 해결을 의미하지 않는다. 실제 장치·외부 서비스 검증은 자동/대역 검사와 구분한다.
- **다음 작업:** 졸업전시 준비 및 2차 안정판 유지보수로 전환했다. 주간보고서는 종료, MIDI 등 3차 확장은 임시 중단한다. 트랙 활성화 유지는 로컬 구현·검증 완료(미배포). 이후 YouTube 허용 오차 검토 → Android -220ms 가설 검증/조건부 초기값 순서로 이어간다. 전시 형식·기한은 사용자가 관리하며 필요 시 질의한다. 아래 과거 대기 목록을 자동 재개하지 않는다.

### 과거 진행 기록 — 현재 작업 지시로 사용하지 않음

이하 기록의 당시 완료 여부와 다음 작업은 위 현재 요약 및 9절 최신 결정으로 대체한다.

### 2026-09-30: SPRED 최신 커밋으로 코드 복원 완료

- 복원 기준: fetch로 확인한 `origin/main` = 로컬 HEAD = `aac9969`. 활성 코드/패키지의 diff 및 미추적 추가 파일이 없음을 확인했다.
- 외부 백업 278개 파일의 SHA-256과 복원 직전 변경 코드의 일치를 확인했다. 신규 9개 파일은 `docs/report-prep/3.8-partial-redraw-review/archived-working-files/`로 이동했다. 배포 사본과 PDF는 수정하지 않았다.
- 기존 설치 환경의 build 및 partial/edit/layout/track 검사 통과. 깨끗한 의존성 설치는 원본 lock 불일치로 실패했으며 별도 문제로 기록한다. Fit Height 기존 보류는 유지한다.
- 소스 복원은 완료했고, 그리기 순서 보완 등 후속 개선은 시작하지 않았다. 보고서 및 실험 기록을 보존하므로 저장소 전체가 clean인 것은 아니다.

### 2026-09-30: 미채택 실험과 보고서 수정 자료 보존

- 보고서 10쪽 연결 문단 및 11~14쪽 3.1.3 이후의 draw 축소 성공 서술을 검토했다. 입력 patch와 실제 픽셀 부분 복원의 혼동을 정정하는 [교체 본문](report-prep/3.8-partial-redraw-review/1.1-replacement-text.md)을 작성했다.
- draw 73→3개, 초기 구현 지연 증가, plan 재사용 후 기존과 비슷한 시간, 규모별 계산 비용을 각각 다른 측정 조건으로 구분해 인용했다. 단일 필터 함수만의 비용으로 단정하지 않는다.
- 보고서 원본 PDF·측정 로그·실험/검증 스크립트·현재/배포 소스·Git diff를 작업공간 밖 ZIP에 보관하고 모든 파일 hash를 검증했다. 원본 PDF 편집과 코드 rollback은 미수행이다.

### 2026-09-29: eventDiff 단순화 격리 실험

- 제품 수정 없이 참조 우선/JSON 캐시/구조 직접 비교를 비교했다. 9,000개 전체 재생성에서 diff 중앙값은 기존 10.80 / 참조 10.55 / 캐시 8.70 / 구조 비교 13.40ms였다. 1/3 재생성에서는 기존 9.90 / 참조 4.40ms로 줄었다.
- 기존 diff와 동일성 검증 1,036개 통과. 객체 재사용/재생성 조건과 캐시 mutation 반례를 함께 기록했다. 캐시는 불변 산출물 계약 검토 전 적용하지 않는다.
- 가장 작은 참조 우선 개선은 구/현재 renderer 양쪽에 적용 가능한 별도 후보다. 유지/제거를 아직 결정하지 않았으며 상세·재현 방법은 [3.8](3.8-viewport-partial-redraw-spec.md) 16장에 모았다.

### 2026-09-29: 부분 갱신 계산 복잡도 계측

- 가상화를 유지하고 구 배포본/현재의 eventDiff → plan → patch 및 draw 전 renderer 준비를 규모별로 비교했다. 제품·배포 코드는 변경하지 않았다.
- N=900/3,000/9,000/27,000, 단일 변경에서 계산 합계 중앙값은 구 1.00/3.40/10.90/34.55ms, 현재 1.00/3.50/11.30/35.25ms였다. 전체 편집 시간은 아니며 parser/analyzer/artifact/audio/UI는 제외했다.
- 큰 공통 비용은 기존 eventDiff의 전체 이벤트 fingerprint 비교다. draw 대상은 줄었으나 전체 계산 복잡도/시간 개선은 확인하지 못했다. 상세 범위·정적 복잡도·재현 명령·한계는 [3.8](3.8-viewport-partial-redraw-spec.md) 15장에 모았다.

### 2026-09-29: plan 재사용 후속 구현

- 기존 plan의 변경 ID로 노트·뮤트 전후 경계를 조회하고, 지정 그룹의 전역·파생 표시만 비교한다. 전체 fingerprint 재비교와 편집마다 공간 index 재정렬하는 비용을 줄였다. ID 조회표는 유지하며 변경 ID만 갱신한다.
- 전체 목록 구성·교차 조회 순회는 남는다. 동일 조건의 반복 renderer 중앙값은 기존 배포본 0.3~0.4ms / 새 부분 0.3~0.4ms로, 이전 구현보다 개선했지만 배포본을 앞섰다고 단정하지 않는다. 첫 편집/초기 준비 비용과 한계는 3.8의 14장에 기록했다.
- Canvas 480개 사례, 실제 plan 편집 66단계, 앱 연결 6개 및 fallback 전환, `test:partial`, TypeScript 검사·build 통과. 배포 사본은 변경하지 않았다. 아래 최초 구현 수치는 이전 단계 기록이다.

### 2026-09-29: viewport 부분 재그리기 로컬 구현·검증 완료

- renderer가 실제 화면 기준과 표시 경계를 관리하고, 변경 영역만 삭제한 뒤 교차 아이템을 원래 순서로 복원한다. 화면 밖 변경은 draw 없이 입력 기준만 갱신한다.
- artifact track 병합과 event patch의 순서를 공통 정렬로 보완했다. 전체 renderInput 및 parser/analyzer/audio/storage 계약은 유지했다.
- `test:canvas`의 Canvas 240개 사례, 실제 편집 66단계, 앱 연결 6개 및 fallback 전환 검증 통과. `test:partial`, `test:edit`, `test:layout`, `test:track`, `typecheck`, `build` 통과.
- 9,000개 아이템 사례: draw 대상 73 → 3개, clear 면적 243,000 → 810 CSS px². renderer 중앙값은 partial 약 1.2~1.5ms / full 약 1.0ms로, draw 절감이 전체 처리 시간 향상을 보장하지 않았다.
- 사용자 정상 작동 확인 후 배포 사본 `c866fe7`과 직접 비교했다. 같은 단순 노트 조건의 renderer 중앙값은 기존 0.3~0.4ms / 새 전체 0.8~0.9ms / 새 부분 0.9~1.2ms였다. 처리 시간 개선으로 해석하지 않는다. 재현 스크립트와 측정 한계는 3.8의 13장에 기록했다. plan 변경 후보 재사용 및 목록/index 비용은 후속 검토 대상이다.
- 상세 모듈 위치·픽셀 허용 오차·계측 한계는 [3.8](3.8-viewport-partial-redraw-spec.md) 13장에만 유지한다. 다음 단계는 실제 악보 확인과 별도 배포다. 커밋·배포 사본 동기화·푸시는 수행하지 않았다.

### 2026-09-28: viewport 내부 부분 재그리기 우선 착수

- [3.8](3.8-viewport-partial-redraw-spec.md)을 active 명세로 고정했다. 현재는 명세 작성 완료 / 제품 구현 미착수다.
- 데이터 부분 갱신과 실제 draw를 구분한다. 현재 기본 viewport 분기는 unchanged 아이템도 가시 범위에 있으면 다시 그리므로 목표 미달이다.
- 다음 순서: DTO와 화면 기준/fallback → 일반 노트 → 텍스트·주법·연결 마커 → 전역 셀 → 픽셀 비교·호출 계측·회귀 검사 → 배포 검증.
- 변경 밖 픽셀은 유지한다. 삭제 영역과 겹치는 unchanged는 복원한다. 전체 renderInput은 스크롤/전체 렌더용 상태로 유지한다.
- 보고서 작성은 보류한다. 오디오 부분 갱신, parser/analyzer 범위 변경은 이번 범위 밖이다.
- 선행 base 입력 재사용 수정은 원본 `aac9969`, 배포 저장소 `c866fe7`에 커밋되었고 배포 main 푸시 및 로컬 build 통과까지 확인했다. 해당 푸시의 Pages 완료 상태는 별도 확인하지 않았다.
- `test:view`의 기존 Fit Height 기대값 불일치는 진단 완료이며 사용자 결정에 따라 수정 보류한다. 본 작업의 새로운 실패와 구분한다.

### Latest checkpoint — 2026-09-21

- 배포 완료: 사용자 안정화 확인 후 입력 확정·패널 접기·error:2 수정·양 언어 매뉴얼을 배포 저장소 main `1a8884d`에 푸시했다. [Pages Actions 35592417030](https://github.com/B935342LYS/spredtest/actions/runs/35592417030) 성공. 원본 테스트 3종과 원본·배포본 build 통과, 양쪽 로컬 산출물 일치. 게시 CSS 일치, JS는 raw 악보 템플릿의 CRLF/LF 차이만 있으며 정규화 후 전체 일치. 게시 사이트 실제 영상 `gpcRRvCuXfs`의 악보 로드·Reload·Play/Pause·off/on도 오류 없이 확인했다. 원본 저장소 변경은 미커밋 상태다. 아래 로컬·미배포 설명은 이전 작업 시점의 기록이며 상세는 `3.7` 22절을 따른다.
- 실제 영상 error:2 후속 수정: 빈 ID로 생성한 player의 `/embed/` 초기 오류를 실제 API에서 재현했다. 생성 시 확정된 videoId를 전달하도록 수정하고 생성 옵션 회귀 검사를 추가했다. `test:youtube`, `build`, Chrome 모의 회귀 통과. 사용자 ID `gpcRRvCuXfs`를 넣은 ScoreFile의 on·Reload·Play/Pause·off/on에서 오류 없이 실제 영상 재생을 확인했다. 상세는 `3.7` 21절. 청감·전체 기기 검증 및 배포는 별도다.
- [3.7 YouTube 입력 확정·패널 명세](3.7-youtube-local-offset-spec.md)의 최신 결정에 따라 `regression-code/` 로컬 구현 완료. Video·곡 offset을 change/Enter에서 독립 적용하며 Reload는 저장된 영상 재로딩으로 분리했다. 곡 metadata 변경은 indexes·분석·오디오·편집 이력을 재사용한다.
- YouTube off는 버튼만 표시하고 부속 UI·영상을 접는다. 빈 링크·영상 오류에서도 사용자가 켠 패널은 유지하며 링크 수정·Reload로 복구한다. 영상 변경·Reload별 player 분리, AbortController/요청 세대, API 실패 캐시 해제·준비 timeout·소유 mount 정리로 이전 요청의 개입을 차단했다.
- `test:youtube`에 binding/player lifecycle 검증을 연결했다. `test:youtube`, `test:audio`, `test:game`, `build` 통과. Chrome 모의 player에서 입력·메타데이터 독립성, 오류 복구, Reload 중복 방지, 로딩 중 off, 재생 보정·drift, 390/1000/1280/1920px 배치와 개폐를 확인했다.
- `2.7`, `3.7`, 한글·영어 매뉴얼 갱신. 실제 YouTube 확인은 위 후속 수정 기록의 범위이며 사용자 장치 청감 확인은 별도 필요하다. 커밋·배포 사본 동기화·푸시는 수행하지 않았다. 공개 배포는 아래 9월 20일 기록을 유지한다.

### Previous checkpoint — 2026-09-20

- YouTube Local offset과 후속 UI 보완을 배포 저장소 main `841a422`에 푸시했다. 라벨은 입력 아래에 두고 버튼·입력 높이를 통일하며, 토글 색상을 Edit Mode와 맞췄다. 좁은 창에서는 한 줄을 강제하지 않고 버튼 아래 폭도 줄바꿈에 활용한다. 1280px에서 컨트롤 세 줄을 두 줄로 줄여 영상 포함 높이를 약 32px 낮췄다.
- 원본 `test:youtube`, `test:game`, `test:audio`, 원본·배포본 `build` 통과. 양쪽 JS/CSS 빌드 결과 일치. 배포본에는 dev 테스트 디렉터리가 없어 단위 테스트는 원본에서 실행했다. 사용자가 기능의 정상 동작을 확인했으며 전체 기기 청감 검증으로 일반화하지 않는다.
- [Pages Actions 35475721400](https://github.com/B935342LYS/spredtest/actions/runs/35475721400) 성공. 게시 사이트와 한글·영어 매뉴얼 HTTP 200, Local offset 입력·저장 키·매뉴얼 설명·최종 줄바꿈 CSS 반영을 확인했다. 게시 CSS는 로컬 빌드와 일치한다.

### Previous checkpoint — 2026-09-19

- 사용자 결정에 따라 기존 3.7 비동기 초기 동기화 명세를 삭제하고 [3.7 YouTube Local offset 구현 명세](3.7-youtube-local-offset-spec.md)로 대체했다. 곡 offset과 별도로 브라우저에 환경 보정값을 저장하고, Video 폭을 줄여 기존 Offset 오른쪽에 한 줄로 배치한다.
- Local offset 로컬 구현 완료: load/play/resume/seek/stop/loop/drift/영상 시작 경계에 곡 offset과의 합산값을 적용한다. YL-1~3 답변에 따라 ±5000ms·기본 0ms·1ms 단위로 구현했다. change/Enter 확정 시만 브라우저에 저장·적용하고 0 입력으로 초기화한다. 곡 데이터·미적용 Video/곡 offset 입력은 보존한다. 큰 값의 영상 생략·시작 대기는 명세에 기록했다. Android 일괄 보정이나 새 PLAYING 대기 절차는 도입하지 않는다. CREPE 계획은 3.6에 보존한다.
- 한글·영어 매뉴얼과 한국어 코드 주석을 반영했다. `test:youtube`, `test:game`, `build` 통과. Chrome 모의 YouTube로 저장/복원·확정 시 적용·재생 상태 유지·drift·시작 대기 취소·당시 1280/1440px 배치를 확인했다. 이후 원본 `bfcfa90`에 커밋됐으며, 9월 20일 후속 UI와 함께 배포했다.

### Previous checkpoint — 2026-09-18

- 다음 작업은 CREPE 시범 도입 계획 검토: [3.6 CREPE 시범 도입 계획](3.6-crepe-pilot-plan.md). 동일 WAV 비교 후 조건부 개발용 실시간 연결을 권장하며 CR-1~3(범위·기기·원시 자료) 답변 대기. 현재 실험 브랜치·WAV를 찾지 못해 복구 또는 새 캡처를 첫 단계로 둔다. 모델 설치·제품 코드 변경·배포는 아직 하지 않았다.

- 사용자 안정화 확인 후 누적 변경 배포 완료. Sync 창의 `Saved for this browser. Score playback stays paused; use Play after closing.` 안내를 삭제하고 한글·영어 매뉴얼 7.1의 입력/출력 지연 설명을 포함해 반영했다.
- 배포 커밋 `41f7a23`, [Actions 35279572439](https://github.com/B935342LYS/spredtest/actions/runs/35279572439) 성공. 개발·배포본 build 및 `test:game`·`test:youtube`·`test:audio` 통과, 양쪽 JS/CSS 빌드 해시 일치. 게시 사이트와 두 매뉴얼 HTTP 200, 안내 삭제·±1ms 버튼·Display 저장 키 반영 확인.

- Display offset 후속 기준 확정·로컬 구현 완료: 별도 localStorage 저장/복원, 800ms 테스트 노트와 beep, 공통 Start/Stop, Sync 진입 시 악보/YouTube 일시정지, 닫기 뒤 Play 수동 재개.
- Display offset·Input Sync에 ±1ms 버튼을 추가하고 ±10ms 버튼을 축소했다. 값은 좌우 버튼 사이에 중앙 정렬하며 저장·복원 정밀도도 1ms로 변경했다. `test:game`, `build`, Chrome 증감·배치·새로고침 복원 검증 통과.
- UI 후속 정정: Apply를 헤더로 이동하고 Input Sync Reset을 원위치로 복구했다. 미리보기 노트 중심의 기준선 접촉에 140ms 원형 강조 효과를 추가했다. 보정값별 효과 시점·정리와 빌드 검증 통과. 악보 파일 자체의 타이밍 결함 가능성은 미확정이며 이번 UI 보완에서는 오디오 동기화 코드를 추가 변경하지 않았다.
- countdown과 비동기 재생 준비 요청을 Sync 진입 시 무효화한다. 미리보기 종료 시 RAF·노드·예약 oscillator·AudioContext·flash 타이머를 정리한다.
- `test:game`, `test:youtube`, `build` 통과. 로컬 Chrome에서 저장 복원·미리보기 실행/정리·countdown 취소·재생 일시정지/수동 재개를 확인했다. 실제 장치 청취와 실제 YouTube 영상 확인은 별도 필요.
- Sync 후 재개 보완: 영상 위치 차이가 50ms 이내인 일시정지 재개는 YouTube seek를 생략한다. Display offset의 오디오 시간 유입은 재현되지 않았으며 실제 청감 원인은 미확정이다. 헤더 우측을 Start/Stop → Apply → Close 순으로 배치했다. `test:audio` 및 모의 YouTube를 연결한 실제 앱 재개 검증도 통과.
- 상세는 `3.5` 11.8~11.9절, `3.2` 13.2~13.3절 및 `2.7` 5절. 아래 이전 체크포인트와 상세 문서의 로컬·미배포 표기는 당시 작업 기록이다.

### Previous checkpoint — 2026-09-17

- 후속 로컬 시범 구현: Practice Sync 팝업에 독립적인 Display offset 추가. 기본 0ms, ±500ms, 10ms 단계, 페이지 메모리만 유지. 오디오/입력 판정은 기존 시간을 사용하고 화면 좌표 변환만 보정한다. 상세는 `3.2` 13.2절.
- 화면 보정 검증: `test:game`, `test:youtube`, `build` 통과. 로컬 Chrome 가상 마이크로 조절 범위·Reset·입력 Sync 독립성·Practice 재진입 유지·새로고침 초기화·저장소 미변경·모드별 mapper 전달 시간을 확인했다. 실제 인터페이스/YouTube 청취 보정, 긴 곡·구간 반복의 체감 검증은 사용자 환경에서 필요하다. 이번 화면 보정은 커밋·배포하지 않았다.
- Pages 배포 완료: [Actions 35184383237](https://github.com/B935342LYS/spredtest/actions/runs/35184383237)의 build/deploy 모두 성공. 배포 사이트와 JS 응답 HTTP 200 및 게시 번들의 접근 단어 임시 상태·요청 취소 처리 반영 확인.
- DB 접근 유지 로컬 구현 완료: `example_binding.ts`에서 페이지 메모리의 검증된 단어를 재사용하고 `example_dialog.ts`에서 재개방 시 복원·자동 조회한다. 저장소나 서버 인증 계약은 변경하지 않았다.
- 보관 단어 인증 거부 시 초기화, 통신·서버 오류 및 다른 단어 오입력 시 보관값 유지. 닫힌 창·이전 요청의 응답은 목록과 busy 상태를 덮어쓰지 않는다.
- 한국어 JSDoc·핵심 블록 주석 추가. `typecheck`, `test:examples`, `build` 통과. 로컬 Chrome + 모의 응답으로 재개방·악보 로드·오류·요청 경합·새로고침·새 탭·접근 단어 미저장을 검증했다.
- 상세 결과는 `3.5` 3.5절. 사용자 후속 요청으로 원본 `SPRED` main `ae04a82`, 배포용 `spredtest` main `6929c77`에 코드 두 파일을 커밋·푸시했다. 배포 폴더 typecheck/build 통과. 배포 폴더의 Examples 테스트는 대상 파일 부재로 실행 실패했고 원본 테스트는 통과했다. Supabase 실서비스 인증 검증은 수행하지 않았다. 재생 시간 자동 등록은 보류 유지.

### Previous checkpoint — 2026-09-16

- DB 접근 유지 확정: 검증된 단어를 현재 페이지 메모리에만 보관한다. Examples 재개방 시 단어를 복원하고 추가 목록을 자동 조회한다. 새로고침·새 탭·브라우저 재방문 시 재입력한다.
- localStorage/sessionStorage 및 별도 기억 UI는 추가하지 않는다. 세부 기준은 `3.5` 3장과 갱신된 `2.11`을 따른다.
- 재생 시간 자동 등록은 사용자 결정으로 보류한다. 현재 null 등록 경로를 유지하고 기존 DB 값을 별도로 보충하지 않는다.
- 이번 DB 구현 범위는 접근 유지 기능만이다. 현재까지는 기준 문서만 갱신했으며 제품 코드 변경·원격 DB 갱신·배포는 수행하지 않았다.

### Previous checkpoint — 2026-09-15

- 사용자 확인: 9월 2주차 보고서 작성 및 제출 완료.
- 새 작업 계획: `docs/3.5-september-third-week-implementation-plan.md`. DB 접근 유지, 등록 시 재생 시간, CREPE 시범 가동, MIDI 정합성 설계를 다룬다.
- 문서 상태: `task-plan / decision-pending`. 확정 요청·현황·제안·미결정을 구분하며 질문 ID별 답변을 반영한다. 코드 구현이나 원격 DB 갱신·배포를 완료한 상태가 아니다.
- CREPE 비교는 `docs/3.4-practice-pitch-detector-backend-spec.md`의 기존 실험 브랜치·동일 WAV 비교·채택 기준을 따른다. 실험 코드와 자료의 실제 위치는 착수 시 확인한다.
- 이번 변경은 계획 문서 작성과 하네스 재개 지점 갱신이다. 제품 테스트와 빌드는 재실행하지 않았다.

### Previous checkpoint — 2026-09-11

- 안정판 최근 반영: CSS 역할별 분리(`6a09f5c`), BPM 하한 1 적용(`662c352`), tuplet 내부 gliss 연속 재생 수정(`00110e0`).
- tuplet gliss 수정은 `audio_schedule_builder.ts`에서 slot anchor의 실제 시간 경계로 앞뒤 발음 구간을 체인에 흡수하도록 보완한 것이다. `slotIndex`가 있는 음은 일반 단일 셀 판정에서 제외한다. parser / analyzer / ScoreFile 형식은 변경하지 않았다.
- 검증: 슬롯 길이·head 위치·외부 hold 연결을 조합한 12개 회귀 사례 추가. 수정 당시 `test:audio`, `test:analyze`, `test:partial`, `test:game`, `build` 통과. 이후 사용자가 원래 문제 악보에서 정상 동작을 확인했다.
- 원격 반영: `B935342LYS/SPRED` main `00110e0`, 배포 저장소 `B935342LYS/spredtest` main `d364d25`까지 푸시 완료. 배포본 로컬 빌드는 통과했으나 해당 푸시의 GitHub Actions / Pages 완료 여부는 별도로 확인하지 않았다.
- 소수 tick 시간 보정은 `docs/3.3-third-extension-candidate-spec.md` 9.6절에 3차 확장 후보로 기록했다. `C4@f(0.15,0.80)`은 예시이며 문법·단위·제약은 미확정, 구현하지 않았다.
- 저장소 정리: `.gitignore`에 `/.agents/tmp/`를 추가하고 기존 추적 파일 `karaoke-mode-draft.pdf`는 `git rm --cached`로 추적 해제했다. PDF와 브라우저 프로필은 로컬에 유지한다. 이 정리 변경은 아직 커밋·푸시하지 않았다.
- 보고서: 로컬 `1. 개발문서/주간보고서/9월 2주차 보고서.pdf`의 3.1.2 `출력 limit 설정` 작성 중. 출력 압축 설정값·gainScale과의 역할 구분·한계에 관한 부연 문단을 제안한 상태이며, PDF 반영은 미확인이다. 다음 작성 대상은 3.2 gliss 오버랩 실패와 연속 체인 전환이다.
- 보고서와 흐름도의 상세 재개 기준은 `docs/4.0-second-extension-report-guide.md` 8장에 기록한다. 이번 체크포인트의 테스트 결과는 이전 수정 때의 실행 기록이지 문서 정리 시 재실행한 결과가 아니다.

### Earlier accumulated implementation history

- active specification documents `1.3`, `1.5`, `1.6`, `1.7`, `1.8` are prepared
- active MVP implementation specification document `1.9` is prepared for the first analyzer / renderer / UI connection
- active UI MVP specification document `2.0` is prepared for layout, UI state, and event-action flow
- the early experimental implementation archive has been removed after the active `regression-code/` parser path was established
- a reinitialized `regression-code/` now exists as the active implementation path
- implementation order and folder structure now follow `docs/implementation-memo/1.0-roadmap.md`
- `regression-code/src/core/score/types.ts` defines the score storage and runtime index types
- `regression-code/src/core/parse/types.ts` defines parser result, parser input, document parse, and parser cache types
- `regression-code/src/core/analyze/types.ts` has an initial analyzer type contract for events, timelines, diagnostics, and cache structures
- `regression-code/src/core/score/json_load.ts` now implements JSON parsing, top-level object checking, and the convenience `loadScoreFile()` entry point that delegates structure validation
- `regression-code/src/core/score/score_validate.ts` now implements the first-stage minimum ScoreFile structure/reference validation
- `regression-code/src/core/score/build_score_indexes.ts` now implements the first-stage ScoreIndexes builder
- `regression-code/src/core/score/create_runtime_document.ts` now bundles validated ScoreFile data with ScoreIndexes into RuntimeDocument
- `regression-code/src/core/parse/parse_global_cell.ts` now implements the first-stage global cell parser
- `regression-code/src/core/parse/parse_note_cell.ts` now implements the first-stage note parser path for mute, pletExtend, pletHead, default note, hold-only cells, and general note modifiers
- `regression-code/src/core/parse/build_parsed_document.ts` now accepts `RuntimeDocument` as the public parse input and assembles single-cell parser results into `ParsedScoreDocument`
- document-level parser public API now uses `RuntimeDocument` instead of separate `ScoreFile` and `ScoreIndexes` arguments to keep score/index pairs synchronized for later runtime editing and partial update work
- `regression-code/dev/test_cases/minimal-valid-score.json` is the current parser/score test fixture
- `regression-code/dev/test_score.ts` verifies the fixture through `loadRuntimeDocument()`
- `regression-code/dev/test_parse.ts` verifies fixture global cells through `parseGlobalCell()`, fixture track cells through `parseNoteCell()`, direct note modifier samples, direct pletHead samples, and `buildParsedDocument()`
- TypeScript verification has been introduced through `regression-code/tsconfig.json`, `npm run typecheck`, and `npm run test:score`
- parser verification has been introduced through `npm run test:parse`
- current near-term focus is verifying the first track layer implementation and then preparing the basic audio verification step
- the first analyzer MVP scope is fixed to default note text and `"-"` hold only
- UI layout customization MVP now distinguishes original `instData.presetId` from user-created `layoutPresetId`
- `score_validate.ts` now rejects ScoreFiles without any of the fixed `basic`, `optional`, and `extra` tracks
- `regression-code/index.html` and `regression-code/styles/app.css` now contain a static MVP UI shell modeled after legacy `이세계 코드`
- the UI shell currently includes hover/focus menu groups, center player card, YouTube placeholder, legacy-like edit panel cards, layout label area, canvas score layers, and Info dialog
- renderer/playback specs now keep the layout/score boundary as the playback reference and use layout-side padding columns with a translucent red right-half overlay to emphasize that boundary
- `docs/2.1-canvas-renderer-module-spec.md` now defines the initial canvas renderer base-layer path around `CanvasRenderInput`, `CanvasScoreLayout`, `canvas_renderer_adapter.ts`, `canvas_types.ts`, `canvas_coordinate.ts`, `canvas_grid_renderer.ts`, and `canvas_score_renderer.ts`
- renderer score/layout DTO conversion is assigned to `src/app/canvas_renderer_adapter.ts`, while later `AnalysisResult` to canvas item conversion is assigned to renderer-side `canvas_item_builder.ts` to avoid both adapter overreach and draw-layer analyzer coupling
- `CanvasScoreLayout` now keeps only layout/base renderer coordinates; score-side playback scroll boundary is deferred to the later playback/scroll controller
- legacy `이세계 코드` rendering flow has been inspected for reference concepts: cumulative coordinate precomputation, DPR canvas sizing, label/score vertical scroll sync, base grid draw order, and range rendering preparation
- `regression-code/src/renderer/` now contains the first canvas renderer path for layout/base grid and analyzer-driven note layer rendering
- `regression-code/src/app/canvas_renderer_adapter.ts` converts `RuntimeDocument` layout data into renderer DTOs
- `regression-code/src/renderer/canvas_item_builder.ts` converts `AnalysisResult` note events into canvas note items
- analyzer MVP currently creates `NoteEvent` for defaultText and `"-"` hold merge, with `displayTextAnchors` for per-cell text placement
- note rendering currently displays legacy-like track colors, 21px note rectangle height, black text except extra, and per-cell `displayTextAnchors`
- the UI shell now uses canvas layers instead of the temporary static score grid
- the left menu status line has been added for user-facing load/edit/error messages
- minimal edit mode is implemented for the `basic` track: CUSTOM/AUTO/default modifier input writes note cell rawText, empty input deletes a cell, and edit-mode right click deletes cells
- CUSTOM defaultText input escapes parser reserved characters internally while showing the user-entered characters in the input and rendered score
- edit-mode mutation now uses a partial rebuild path for note/global rawText edits: score text mutation -> runtime document/index rebuild -> parsed document group reuse -> edited track or global analyzer rebuild -> renderer item group patch -> partial canvas redraw
- edit-mode mutation now supports note/global batch edits, and drag input batches pointermove edits by animation frame before applying the partial rebuild path
- `src/app/edit/` now separates edit logic into `edit_core.ts`, `edit_default.ts`, `edit_tuplet.ts`, and `edit_apply.ts`
- `edit_core.ts` returns apply/delete/blocked commands, `edit_default.ts` handles defaultText escaping and note rawText composition, `edit_tuplet.ts` handles tuplet draft/finalize helpers, and `edit_apply.ts` applies note/global cell upsert/delete to `ScoreFile`
- score pointer coordinate resolution currently uses the graphics UI convention name `hitTestScoreCell()` and edit-mode hit testing can use nearest-note row slop for thin note rows
- `main.ts` has been partially modularized into `app_types.ts`, `app_dom.ts`, `app_runtime.ts`, `app_ui_sync.ts`, `app_controller.ts`, `pitch_label.ts`, and `score_hit_test.ts`
- edit mode now supports Default AUTO sharp/flat, CUSTOM, comment, eraser, long hold, vibrato hold, Gliss input controls, Trem input controls, absolutePitch dropdown, and microPitch normalization
- edit mode now supports same-cell click cycle `currentText -> - -> ~ -> currentText`, left-drag install, right-drag delete, and per-cell drag loop based on existing rawText
- Number UI is always available in edit mode for global rows; `bpm` and `dynamics` accept ramp tokens while `beatsPerBar` and `stepsPerBeat` remain numeric-only
- CUSTOM defaultText input is limited to 10 characters and escapes parser reserved characters at rawText composition time
- tuplet slot input is limited to 30 characters, and composed tuplet rawText is blocked above the 200-character cell limit
- absolutePitch UI uses a high-to-low sharp-note dropdown instead of direct MIDI number input
- `@p(0)` and `@m(0)` are omitted from composed rawText because they have no effect
- tuplet UI now supports On/Off state, slot activation, SELECT ROW slot filling with `@n(midi)`, and Finalize Value preparation for later cell insertion
- File panel JSON Download/Load and Local Save/Load are connected through `src/infra/score_file_io.ts` and `src/infra/score_local_storage.ts`
- analyzer track handling now consumes general note cells except gliss, and supports `@p`, `@m`, `@t`, `"-"` hold, and `"~"` vibrato hold as `NoteEvent` data
- `@p` changes final sound MIDI and renderer note color follows the final sound MIDI
- `@m` changes final sound cent offset and display cent offset; renderer maps `+100/-100` cent to the adjacent note row center
- `~` vibrato hold is rendered as a sine wave; immediate `F4 ~ ~` style head notes are included in vib segments, consecutive vib segments are merged into one path, and renderer sampling/stroke coordinates are tuned for smoother display
- `@t` tremolo is rendered as chop lines using the note row background color
- layout label rows now carry note MIDI into renderer layout data and the label column is colored with muted pitch-class colors
- renderer common colors and metrics are centralized in `regression-code/src/renderer/canvas_theme.ts`, while pitch-class palettes remain in `canvas_note_colors.ts`
- gliss analyzer/render now supports connected S/M/E segments, orphan anchor markers, duplicate same-column anchor filtering, trem+gliss dashed outgoing segments, and tuplet slot anchor coordinates
- tuplet analyzer/render now supports `/n(...)` head plus `/&` group spans, slot note/rest events, extend-only containers, first-slot based placement, dotted 21px containers, and slot gliss display rules
- long tuplet slot gliss start/mid notes use `anchorSquare` display while short slots and end anchors keep normal rectangles; `-@g(...,S)` held start anchors inside a merged long note split the base rectangle around the square anchor; long slot text is left-aligned in the renderer
- renderer now displays `globalLines.cells` rawText as white text on global rows through `CanvasGlobalTextRenderItem`
- audio module first pass is implemented under `regression-code/src/audio/` with schedule building, tick/seconds mapping, event queue, lookahead scheduler, oscillator backend, and playback controller
- UI playback buttons now connect basic note events to Web Audio oscillator playback and scroll the score so the layout/score boundary acts as the playback reference line
- current audio backend supports basic note playback, vibrato detune LFO, tremolo gain gating, dynamics gain automation, actual-overlap gainScale normalization, mid-event resume clipping, standalone gliss fallback bridge playback, connected gliss chain playback through a single oscillator with segment-level frequency ramps, and monotonic short-event edge envelopes for fast tuplet boundary gliss cases; sampled instrument playback and full note voice-span gliss merging remain later backend extensions
- `PlaybackController` now tracks `stopped`, `playing`, and `paused` states and supports `playFromStart()`, `playFromSeconds()`, `pause()`, `pauseAtSeconds()`, `resume()`, `seekToSeconds()`, and `stop()`
- seek UI is connected to score seconds and displays `mm:ss`; the former stepMs display now shows the current BPM derived from the timing timeline at the current score time
- app playback-related modules have been moved under `regression-code/src/app/playback/` to keep playback orchestration separate from general app wiring
- edit mode pointer input can preview the touched note row pitch through Web Audio, with row-level drag throttling to reduce overlapping preview artifacts
- Fit Height, Fullscreen, zoom floor handling, and edit-mode auto Fit Height are connected as score view helpers
- the edit panel uses a single-row grid layout with horizontal overflow so smaller desktop screens can keep edit controls on one line
- center player metadata now reads from `ScoreFile.musicData`, and the Details dialog can edit general musicData fields except creation/update timestamps and YouTube sync fields
- beat and bar marker rendering now uses timing row data, treats bar markers as stronger than beat markers at the same tick, and does not let BPM-only segment changes reset the beat/bar grid
- `docs/1.3-score-json-format.md` now records the future layout replacement policy: incompatible cells may be deleted only after explicit user confirmation, while external JSON import still fails on invalid row references
- `docs/2.4-layout-edit-ui-spec.md` defines the layout editor UI, simplified draft-bundle apply flow, deletion confirmation boundary, and reusable existing module boundaries
- `docs/2.5-layout-preset-format-spec.md` defines the Local/File layout preset JSON format and the shared 3-slot localStorage policy independent of score/instrument (implemented locally 2026-11-08; legacy migration excluded by user decision)
- `docs/2.6-track-layer-ui-spec.md`는 0개 이상 active track filter, active track 대상 edit/playback, inactive track 반투명 render, `extra -> optional -> basic` draw order, 동일 track gain 정책, stopped/paused toggle 정책, `src/track/track_control.ts` 공용 정책 모듈을 정의한다
- track layer first pass is implemented: Track menu toggles update `activeTrackIds`, note edit batches expand to all active tracks, empty active tracks block note edit while keeping global edit available, renderer items carry active/inactive alpha, audio schedule consumes only active tracks, playing state disables track toggles, and paused track toggle preserves score time for resume
- harmonics auto-pitch direction is recorded in `docs/implementation-memo/1.36-harmonics-auto-pitch-plan.md`: the `@p(h)` special-token experiment was discarded, and the next pass should implement `AUTO◇` as a UI preset that emits existing `@p(n)` / `@m(c)` modifiers for a single sounding partial, likely defaulting to the 4th harmonic
- harmonics `AUTO◇ +2oct` is now implemented as an edit UI preset: it keeps the AUTO selection state, recalculates from the clicked note row, emits existing `@p(rowMidi + 24)`, and makes AUTO sharp/flat default text show the two-octave target pitch name
- global row column 0 values are now protected at the edit-apply boundary: they may be changed but cannot be deleted, preventing local-save files that later fail required global start-cell validation
- View menu cleanup and first view options are connected: `Refresh Lines` and ambiguous `Reload` controls were removed, `Normal`/`Reverse` toggles renderer row order for non-global rows only, `Light`/`Dark` toggles menu and edit-panel theme, `Expand right` increases `ScoreFile.globalLines.columnCount`, `Trim Right` decreases it while removing out-of-range cells, and `Clear All` resets musicData plus score cells to default metadata and an empty 1000-column score with initial global row values before rebuilding runtime artifacts
- the layout editor draft/apply/storage MVP is connected: `Modify` opens a `Layout` dialog, selected string rows render into a draft row list and preview, common note height and gap height editing are wired, note/gap add/delete draft mutations are implemented, Apply creates a structurally shared next ScoreFile after deletion confirmation, and Local/File preset save/load are connected
- the outer layout toolbar now shows `Default Layout` plus Local Slot 1..3; Default reapplies the score-load-time layout snapshot, filled slots can be applied directly, and empty slots fall back to Default
- layout preset names are limited to 30 characters, layout preset JSON is limited to 256 KiB, preset file names use the simplified `layout-{preset name}.json` rule, and layout apply/preset apply reset playback runtime
- local score save is limited to 3 MiB, score JSON file load is limited to 8 MiB, and score cell `rawText` is validated at the score and edit-input boundaries
- unused layout preset index helpers, unused generic JSON download helpers, and stale unused variables/imports were removed; `tsc --noUnusedLocals --noUnusedParameters` passes
- root layout test fixtures have been added for a 2-octave layout with fixed 21px gap rows and a 3-octave layout without gap rows
- `docs/implementation-memo/1.15-step2-edit-render-verification-loop.md` records the current edit/analyze/render verification loop implementation
- `docs/implementation-memo/1.16-weekly-report-draft-step2-edit-render.md` provides a weekly report draft for the grid-renderer-afterward work segment
- `docs/implementation-memo/1.17-step2-gliss-mute-marker-rendering.md` records gliss, mute, trem+gliss, and vibrato renderer decisions
- `docs/implementation-memo/1.18-step3-tuplet-analyzer-first-pass.md` records tuplet analyzer/render first-pass decisions
- `docs/implementation-memo/1.19-step4-audio-open-source-survey.md` records audio open-source survey and adoption candidates
- `docs/implementation-memo/1.20-step4-playback-edit-global-visualization.md` records audio playback, edit UX, batch edit, and global rawText visualization progress
- `docs/implementation-memo/1.21-step4-playback-layout-ui-progress.md` records pause/seek playback state, metadata/details UI, view helper, edit preview, app playback folder split, and layout compatibility planning progress
- `docs/implementation-memo/1.22-step4-basic-audio-effects.md` records vibrato, tremolo, gliss fallback, connected gliss chain, audio overlap normalization, mid-event resume clipping, and the current gliss-chain/tremolo-gate listening diagnosis
- `docs/implementation-memo/1.25-step5-layout-editor-ui-shell.md` records the layout editor UI shell, current placeholder boundaries, and the next layout draft step
- `docs/implementation-memo/1.26-step5-layout-draft-apply-preset.md` records the layout draft, apply, local slot preset, file preset, and toolbar preset implementation decisions
- `docs/implementation-memo/1.27-step5-layout-storage-constraints-cleanup.md` records layout preset limits, score/localStorage limits, structural-sharing apply, playback reset, validation boundaries, cleanup, and the next work order
- `docs/implementation-memo/1.28-step6-track-layer-spec-decisions.md` records the finalized active track policy, inactive render/audio behavior, playing-state toggle rule, and `src/track/track_control.ts` module decision before implementation
- `docs/implementation-memo/1.29-step7-partial-rebuild-performance.md` records partial rebuild performance profiling, score clone narrowing, parsed document reuse, renderer dirty-range fixes, and drag input batching
- `docs/implementation-memo/1.30-step8-user-test-stabilization.md` records first user-test follow-up work around playback position preservation, input/storage safeguards, Local Save/Load confirmation, fullscreen/Fit Height/zoom/status footer layout, and publish staging updates
- `docs/implementation-memo/1.31-step9-viewport-view-loop-ui.md` records viewport bounded rendering implementation, performance profiling/removal, View menu Speed/Text off behavior, Loop marker UI first pass, and publish staging synchronization
- `docs/implementation-memo/1.39-range-selection-paste-preview-undo-plan.md` records Ctrl+drag range selection, bulk delete/copy/paste, paste preview overlay, and the decision to use cell patch based Undo / Redo instead of full `ScoreFile` snapshots
- `docs/implementation-memo/1.40-undo-redo-history-implementation.md` records cell patch based Undo / Redo implementation, button/shortcut wiring, drag edit transaction grouping, verification, and publish staging synchronization
- `docs/implementation-memo/1.41-performance-profiler-instrumentation.md` records the runtime profiler, `?perf=1` / `window.spredPerf` usage, broad app/runtime/renderer/playback/audio scheduler measurement points, and the next bottleneck narrowing workflow
- `docs/implementation-memo/1.42-game-mode-pitch-visualization.md` records the game/practice mode UI skeleton, microphone permission and pitch input runtime, pitch dot overlay, pitchy dependency, and first pitch math verification
- `docs/implementation-memo/1.43-practice-playback-render-stabilization.md` records practice mode UI/diagnostic additions, pitch judging stabilization attempts, judge overlay, result dialog, gliss render order, overlap gain/limiter, copyright notice, rawText limit, tuplet container visibility, dark theme fixes, and deployment synchronization
- `docs/implementation-memo/1.44-practice-pitch-correction-reset.md` records the decision to remove target-based pitch correction, octave/harmonic correction, and hysteresis lock from practice judging while returning to raw detector pitch for further investigation
- `docs/implementation-memo/1.45-practice-timing-judge-stabilization.md` records the raw pitch stabilization state, Miss-as-0% accuracy policy, timing early/late/miss implementation, headset notice removal, judge overlay size tuning, and latest deployment synchronization
- `docs/implementation-memo/1.46-practice-result-and-tuplet-gliss-followup.md` records the 4-stage timing judge, 4-step pitch/timing accuracy weights, result dialog pitch/timing grouping, practice diagnostic width stabilization, `-@g(...,S)` tuplet gliss rectangle split, deployment staging update, and the next two practice-mode tasks
- `docs/implementation-memo/1.47-practice-vib-short-target-and-timing-rollback.md` records short-target vib bonus threshold relaxation, the 160 BPM two-tick vib regression test, and the rollback of the no-onset timing anti-cheat attempt
- `docs/implementation-memo/1.48-practice-attack-credit-spec.md` records the attack credit / score eligibility split for timing anti-cheat work without direct no-onset `Bad` / `Miss` downgrades, including the first implementation pass
- `docs/implementation-memo/1.49-practice-pro-mode-spec.md` records the planned session-only Pro Mode, stricter pitch/timing thresholds, red practice UI accent, mode-specific combo reset policy, and deferred implementation/verification plan
- `docs/implementation-memo/1.51-practice-full-combo-and-examples-support-plan.md` records the gliss-neighbor target selection fix, FULL COMBO result display, deployment staging sync, and the current Supabase Edge Function based Examples support plan
- `docs/implementation-memo/1.52-examples-supabase-first-implementation.md` records the first Supabase Edge Function based Examples implementation, public Storage score loading, Manual first pass, browser-based catalog SQL generator, and remaining Examples test items
- `docs/implementation-memo/1.53-examples-comment-layout-followup.md` records Examples public/extra/hidden visibility follow-up, score comment 500-character support, Details comment 10-row height, bundled slot 1 Normal Score layout, and deployment status
- `docs/report-prep/README.md` records the report-preparation extraction pipeline, including Codex session extraction, git log collection, session summary generation, and outline use rules
- `docs/report-prep/session-summaries/daily-timeline.md` is the current compact chronological source for 2026-06-19 이후 work; use it instead of loading raw `.jsonl` transcripts into context
- `docs/report-prep/second-extension-report-outline.md` is the current report structure draft, organized by time sequence plus feature groups
- `regression-code-report-commentary/` currently has dense explanation comments in `src/app/main.ts`, `src/app/app_runtime.ts`, `src/app/app_types.ts`, `src/orchestration/partial_rebuild/`, and most renderer modules including `canvas_score_renderer.ts`, `canvas_viewport.ts`, `canvas_visible_range.ts`, `canvas_coordinate.ts`, `canvas_grid_renderer.ts`, `canvas_item_builder.ts`, `canvas_note_renderer.ts`, `canvas_marker_renderer.ts`, `canvas_note_colors.ts`, `canvas_theme.ts`, and `canvas_types.ts`
- remaining report-commentary work should continue module-by-module outside active `regression-code/`; likely next candidates are app playback, audio scheduling/playback, game/practice mode, examples/manual support, edit/history/range-selection, and smaller UI helper modules
- `docs/2.3-audio-playback-module-spec.md` defines the audio generator, playback controller, lookahead scheduler, and Web Audio backend structure
- `docs/2.7-youtube-sync-ui-spec.md` defines YouTube mode, `musicData.youtube` usage, iframe player sync, offset semantics, YouTube-panel video/offset editing, and Reload policy
- YouTube sync first pass is implemented: the right panel owns video/offset input even while mode is off/error, Details no longer edits YouTube fields, `Reload` updates `musicData.youtube` and `updatedAt`, the IFrame API is lazy-loaded, playback play/pause/stop/seek drives the player as a follower, and URL/offset helpers have unit coverage
- `docs/2.8-edit-invalidation-and-partial-rebuild-spec.md` defines note/global/mixed/structure edit invalidation groups, renderer item grouping, layer redraw boundaries, and the first partial rebuild staging policy
- partial rebuild implementation now includes `src/orchestration/partial_rebuild/`, `eventId`-based event diffing, note/global renderer group patching, edited-track parsed/analyzer reuse, and app-level partial render planning
- renderer layer separation now uses layout/base/global marker/note marker/note canvases; note edits avoid base/global marker redraw, global edits avoid note item redraw, and note marker redraw is kept broad enough to avoid gliss/orphan artifacts
- long-score edit profiling showed the initial `apply raw text + rebuild artifacts` bottleneck was reduced by replacing whole-ScoreFile JSON deep clone with targeted track/global cell array cloning and by reusing parsed document groups
- drag editing now batches pointermove-generated score edits by `requestAnimationFrame`, with pointerup/pointercancel flushing pending edits, to reduce repeated rebuild/render/playback-reset work during fast drags
- the app boot template score now lives at `regression-code/src/assets/templates/default-score.json`; it keeps the default instrument/layout/global rows but starts with default music metadata and empty tracks, while dev fixtures under `regression-code/dev/test_cases/` remain test-only inputs
- long-score viewport bounded rendering first pass is implemented: static row background stays fixed, dynamic grid/global marker/note marker/note layers render only the current viewport plus overscan, scroll redraw is merged through `requestAnimationFrame`, and visible item filtering uses tick-range indexes for note/global text/marker groups
- View menu runtime options are connected: Speed scales renderer column width from `1.0x` to `4.0x` without changing timing/audio seconds, Text Scale was removed, and Text off hides note `displayText` plus mute text while keeping global row rawText visible
- Loop UI first pass is connected as runtime view state: Loop on/off, First/Last defaults, `Select Column` pick mode, repeated boundary picking, translucent bottom loop markers, edit-mode disabling/off behavior, and score/layout/column reset behavior are implemented; playback looping remains a follow-up connection task
- Range selection edit first pass is implemented: edit mode supports `Ctrl + left drag` range selection, one-piece selection overlay including visual gaps, Delete/Backspace bulk delete, internal Ctrl+C clipboard, Ctrl+V paste preserving original rowIds, and automatic selection clear after delete/paste
- Paste preview is implemented as a lightweight DOM overlay: after Ctrl+C, mouse x movement over the score sets the paste column without requiring a click, preview rectangles follow the copied cell footprint, y position preserves source rowIds, and preview rectangle height matches the 21px note render height scaled by current zoom
- Undo / Redo first pass is implemented around `CellHistoryPatch` before/after rawText records for note/global cell edits: Undo/Redo buttons, `Ctrl+Z`, `Ctrl+Y`, `Ctrl+Shift+Z` / `Cmd+Shift+Z`, session-only 50-entry history, score-load/structure-change history reset, and drag edit transaction grouping are connected; Details metadata edit and YouTube metadata reload remain excluded from the first undo scope
- Runtime performance profiler instrumentation is connected for broad bottleneck exploration: `?perf=1` or `window.spredPerf.enable()` turns on console timing groups for app render, score text edit orchestration, runtime artifact rebuild, partial render patching, playback reset, playback toggle/RAF/lookahead, audio schedule building, renderer layout, visible filtering, canvas resize, and draw phases
- Performance stabilization is sufficient for the next feature stage: desktop playback is smooth, Chrome 4x/6x CPU-throttled testing identified and reduced seek UI overhead, RAF-based playback follow scroll was kept for visual smoothness, and a 2019 low-power i5-10210U / 8GB RAM laptop can play scores normally with only minor frame drops
- Game / practice mode UI skeleton is now connected: practice mode toggle, compact split player/practice panel, microphone permission request, disabled edit/seek/loop/layout/file controls during practice mode, active track changes allowed only while practice is ready/stopped, and 3-2-1 countdown with beep before playback
- Game pitch visualization first pass is implemented with `pitchy`, microphone pitch frame loop, clarity/RMS/frequency range filtering, runtime `GamePitchFrame`, and a green pitch dot overlay near the playback boundary
- Practice pitch correction experiments were rolled back: target-based octave correction, harmonic correction, and hysteresis lock are removed; pitch dot display and scoring now use detector raw pitch before pitch-class error comparison
- Practice judging is connected: each score-eligible scoring sample displays `Perfect`/`Ok`/`Bad`/`Miss` text above the hit target note for `500ms`, `Perfect`/`Ok`/`Bad` include `COMBO n`, `Miss` hides combo text and resets combo, text uses outline shadow without a background rectangle, combo text is always white, and the current overlay font sizes are combo `15px`, label `21px`, timing `12px`
- Practice accuracy display uses one decimal place in the live panel and result dialog, `Miss` samples count as `0%`, and pitch/timing accuracy weights now use the four-step `100% / 66.7% / 33.3% / 0%` policy
- Practice timing judgment is connected: onset candidates come from `unvoiced -> voiced` or sufficient pitch-class change, `<80ms` is on-time, `80-149ms` shows small `early` / `late`, `150-249ms` downgrades the final pitch label to `Bad`, `250ms+` downgrades it to `Miss`, each note/onset is consumed once, and very short same-pitch consecutive notes avoid forced timing downgrade
- Practice result dialog now groups pitch and timing summaries into two columns: `Pitch Accuracy` / `Timing Accuracy`, `Total Score` / `Max Combo`, then `Perfect/Ok/Bad/Miss` beside `Early/Late/Bad (timing)/Miss (timing)`; active track listing was removed from the result screen
- Practice mode opening now auto-exits edit mode by setting `AppState.mode` to `view`; `syncUiControls()` also forces the edit toggle checked/pressed state from `AppState.mode`, so a disabled checked edit toggle is not left visible during practice lock
- Practice effect bonus first pass is connected for gliss and vib: active-track `GlissEvent` targets are split into fixed `250ms` intervals, vib bonus targets come from `NoteEvent.effects` with `vib: true`, short vib targets use relaxed minimum window/frame/direction-change thresholds for 2-tick cases around 160 BPM, failures have no penalty, and result/live UI keeps separated `Gliss!` / `Vib!` / `Trem!` counts plus `effectBonusScore`; trem detection remains follow-up
- A no-onset timing anti-cheat attempt was rolled back after gliss-end / long-note neighbor structures proved too strict in real play; current timing judgment still only downgrades when an onset candidate is matched to a note start
- Attack credit / score eligibility first pass is implemented: attack-required notes without confirmed onset keep their internal pitch label but do not show judge overlay, do not update live/result pitch counts, receive `scoreContribution = 0`, combo does not increase, and gliss end targets are not blocked only because no onset was detected
- Practice target selection now prefers a currently active note over a previous note that remains only through transition grace when pitch error ties; this prevents a gliss-end F# target from stealing the following same-pitch F# note's onset credit
- Practice result dialog now shows `FULL COMBO` when at least one judged scoring sample exists and every judged scoring sample kept the combo chain for the current judge mode
- `docs/2.11-example-score-and-manual-support-spec.md` now defines the first Examples implementation as Supabase Edge Function based rather than local static example based: no local example Score JSON fallback, public examples without access word, tester examples with an optional temporary access word, reduced catalog table, current-score preservation on remote failure, and a dedicated `src/app/examples/` module boundary
- Examples first implementation is connected in `regression-code/src/app/examples/`: File > Examples opens an access-word dialog, calls the Supabase `get-example-manifest` Edge Function, validates the manifest, fetches selected public Storage Score JSON, and reuses the existing Score JSON load pipeline
- Examples public/extra list follow-up is implemented: opening Examples now auto-loads public examples without an access word, the access-word button is labeled `Load Extra List`, wrong non-empty access words preserve the current score/list while showing an error, and `regression-code/dev/example_catalog_generator.html` now generates rows for `public` / `extra` / `hidden` list visibility
- Help > Manual now opens a first-pass static manual at `regression-code/public/manual/index.html`; the Korean manual is considered complete until user-test feedback, shared manual CSS has been split to `regression-code/public/manual/manual.css`, and the English manual lives at `regression-code/public/manual/en/index.html`
- `regression-code/dev/example_catalog_generator.html` is a browser-only local helper that reads selected Score JSON files and generates `example_scores` upsert SQL from existing bucket object filenames; it does not upload files or call Supabase
- score comment length is now `500` characters across docs, validation, Details metadata editing, and dev tests; the Details comment textarea defaults to `rows="10"` so ordinary credit text is visible before manual resize
- bundled layout preset support is connected for slot 1: `Normal Score` lives under `regression-code/src/assets/templates/`, targets `otamatone-basic`, uses C3-C6 note rows only, sets each note row to `21px`, and is returned when slot 1 has no user localStorage preset
- Gliss effect bonus now uses a lenient judge window around the original gliss duration, adding `50%` duration up to `150ms` as front/back grace while clamping target pitch interpolation to the original gliss range
- Practice Pro Mode is now specified but not implemented: it is session-only, uses stricter pitch thresholds `<30/<60/<100/>=100 cent`, stricter timing thresholds `<50/50-99/100-149/>=150ms`, applies red practice UI accent, keeps score/effect policies unchanged, and resets combo on Bad only in Pro Mode
- Practice notice wording now recommends only a microphone and quiet place; headset recommendation was removed because connected playback devices can affect browser/OS input routing or audio processing behavior
- Audio chord clipping stabilization is connected: same-pitch overlap still uses duplicate-count scaling, 2-pitch chords keep full gain, 3+ pitch groups use `sqrt(2 / pitchGroupCount)` schedule gain, and the oscillator backend now routes master output through a `DynamicsCompressorNode` limiter
- Info dialog copyright/distribution notice has been expanded in English and Korean, covering app scope, no upload/download/cache/extract/share services, official embed-only external video playback, user rights responsibility, permitted example material scope, and takedown contact `odogihapmatone@gmail.com`
- Expand right now relies on the global `MAX_SCORE_COLUMN_COUNT` limit instead of a separate one-action column cap
- renderer DPR downscaling still caps very large bitmap allocation, but long-score scroll/render no longer depends on full-score-width dynamic layer redraw; tile rendering remains a later optimization only if viewport bounded rendering proves insufficient
- first GitHub Pages user-test deployment was prepared through a separate local `regression-code-test-publish/` copy and pushed to `B935342LYS/spredtest`; the publish copy uses `base: "./"`, a short Korean README, `.gitignore`, and a GitHub Actions Pages workflow with Node 24 and `npm install`/`npm run build`
- the deployment staging repo `regression-code-test-publish/` has been synced and pushed through commit `9bec0a9 Add bundled Normal Score layout`; this includes the public Examples follow-up, 500-character comment support, Details comment 10-row height, and bundled slot 1 Normal Score layout preset
- after a short real-use test, the edit-mode click-cycle change was reverted in deployment staging through commit `23ddca8 Revert "Align click edit cycle with drag cycle"` and GitHub Pages run `28709956567` succeeded; the previous click behavior is again the intended stable behavior
- `regression-code-test-publish/` is a local deployment staging copy, not part of the main SPRED repository; the root `.gitignore` excludes test publish/deploy copies so future deployment staging folders are not committed into the original workspace
- third-extension MIDI import experiment work was moved out of `regression-code/` into local `regression-code-extend/` after publishing experimental commit `442a922 Add MIDI import experiment` to `B935342LYS/SPRED_extend`; the stable `B935342LYS/SPRED` repository keeps `regression-code/` at `21d7d82 구간 연습 지원`
- latest verified commands: active `npm run test:edit`, `npm run typecheck`, `npm run build`; deployment staging `npm run typecheck`, `npm run build`; report-prep `powershell -ExecutionPolicy Bypass -File tools\extract-codex-report-log.ps1` and `powershell -ExecutionPolicy Bypass -File tools\summarize-codex-report-sessions.ps1`; previous broader verification also included `npm run test:score`, `npm run test:layout`, `npm run test:examples`, `npm run test:game`, `npm run test:parse`, `npm run test:view`, `npm run test:analyze`, `npm run test:audio`, `npm run test:youtube`, and `npx tsc --noEmit --noUnusedLocals --noUnusedParameters`

Historical deferred work (당시 대기 목록; 현재 작업 목록 아님):
- report writing:
  - use `docs/report-prep/session-summaries/daily-timeline.md` and `docs/report-prep/second-extension-report-outline.md` as the next starting point
  - split the report into manageable sections because 2026-06-19 이후 work is too broad for a single uninterrupted draft pass
  - before writing final prose, cross-check each section against `docs/HARNESS.md`, `docs/implementation-memo/`, and representative git commits
  - exclude raw transcript content, personal situational notes, and long tool outputs from any externally shared report
  - continue dense code-reading comments only in `regression-code-report-commentary/`, keeping `regression-code/` clean for behavior changes and deployment
  - after moving machines, first check `.gitignore`, `docs/4.0-second-extension-report-guide.md`, and this `HARNESS` section before resuming commentary work
- long-score performance roadmap:
  - first viewport bounded rendering target is implemented and should be rechecked on lower-end laptops with real 9000+ column scores
  - use the runtime profiler to compare initial/full render, single edit, drag edit, range paste/delete, and scroll redraw before choosing the next optimization target
  - current desktop and 2019 low-power i5 laptop checks are sufficient to move forward; additional optimization should be driven by concrete future regression or user-test evidence
  - if remaining lag appears, next candidates are tile/chunk rendering for dynamic layers, time-budget based scroll redraw throttling, and further note marker visibility indexing
  - after render scope is bounded, remaining edit latency can be reduced with runtime index partial update, analyzer range partial, or dirty-column rebuild around changed cells
- first partial rebuild staging target is implemented for ordinary rawText edits; remaining work is runtime index/audio partial update and any additional viewport/tile optimization proven necessary by testing
- verify the current edit/analyze/render path through JSON download/load round trip with saved local files
- manually verify active track UI behavior in browser, including empty active track state, inactive alpha visibility, multi-track edit overwrite, playing-state toggle lock, paused-state toggle resume, and playback reset
- expand manual and browser-level tests for vibrato, tremolo, gliss fallback, connected gliss chain, seek, pause/resume, and layout-change playback reset behavior
- continue user-test verification of the GitHub Pages build, especially YouTube mode with real embeddable and embedding-blocked videos, including offset tuning, Reload, seek, pause/resume, stop, score load, and empty video input behavior
- next Examples work is to verify the deployed public/extra/hidden list behavior against actual Supabase rows, then continue verification with all Supabase Storage score files, public `score_url` direct-open checks, manifest list rendering, each Example Load path, broken JSON/URL failure preservation, and practice-mode lock behavior
- continue modifier bonus judging for trem and real-microphone vib tuning; vib now has first-pass target-near oscillation checks and short-target relaxation, while trem should reuse RMS envelope/onset data without adding heavy real-time analysis
- continue timing anti-cheat tuning after the attack credit first pass, especially gliss-neighbor, hold/vib, tuplet same-pitch, and real-microphone onset quality cases
- implement the specified session-only Pro Mode after Trem/Rules priorities are settled: Pro toggle near Sync, red accent state, mode-specific pitch/timing thresholds, mode-specific combo reset, result mode display, and unit/browser verification
- connect Loop UI range to playback controller/scheduler behavior and confirm interaction with YouTube follower playback
- connect dynamics automation and refined tuplet timing behavior to the audio generator
- add loop playback range selection and scheduler/controller support after YouTube sync
- evaluate Tone.js or sampled-instrument backends after the native Web Audio event path is stable
- continue visual hit-test/edit UX tuning for tuplet containers and complex token anchors
- continue moving app orchestration out of `main.ts` when stable extraction points appear
- consider explicit local layout slot clear/delete UI after practical preset usage feedback
- define a production build path that strips or minifies comments for GitHub Pages deployment

## 11. Historical Boundary Notes

초기 MVP 당시의 경계 설명이다. 아래 partially implemented/placeholder/future 표현은 현재 완료 상태를 뜻하지 않는다. 현재 경계는 active 명세와 실제 구현, 9·10절 최신 기록을 대조한다.

- `1.4` and `1.5`
  - note-string explanation overlaps, implementation baseline is `1.5`
- `1.3` and `1.8`
  - `1.3` covers storage format, `1.8` covers runtime interfaces
- `1.7` and actual code implementation
  - analyzer type contracts now include `sourceCells`, partial analysis, and cache structures; note/gliss/mute/tuplet event algorithms are partially implemented in `regression-code/src/core/analyze/`
- `1.9` and actual MVP implementation
  - `1.9` intentionally narrows the broad analyzer/renderer/audio goals to default note text, `"-"` hold, minimum renderer, and basic audio/playback
- `2.0` and actual UI shell
  - static HTML/CSS UI structure exists and the first edit state path is connected to TypeScript
  - many controls remain placeholders, but Edit Mode, Default CUSTOM, zoom change, canvas render, and status line are connected
- `2.0` and `2.7`
  - `2.0` treated YouTube as an MVP placeholder; `2.7` is the later active implementation spec that turns the prepared right-side YouTube area into a synced iframe mode
- `2.1` and actual renderer modules
  - renderer module boundaries are implemented for layout/base grid and the first analyzer-driven note layer path
  - `1.9` says renderer consumes `AnalysisResult`; for current implementation this is interpreted as the broad render pipeline, while draw-layer modules consume canvas DTOs and `AnalysisResult` interpretation is isolated to the future `canvas_item_builder.ts`
  - app/controller adapter converts `RuntimeDocument` to `CanvasRenderInput`; analyzer output is converted to note items in renderer-side `canvas_item_builder.ts`
- `2.2` and actual edit mode implementation
  - minimal CUSTOM edit, empty-input delete, right-click delete, modifier composition, and tuplet draft/finalize support are partially implemented
  - mobile edit mode and advanced edit UX are still out of initial scope
- `1.0` and current implementation state
  - `1.0` keeps long-term stage goals, current-state tracking belongs here in `HARNESS`
- `1.0-roadmap` and actual first-stage implementation
  - `score_validate.ts` was originally deferred, but minimum validation was added early to avoid unstable ScoreFile assumptions before index building

## 12. Cleanup Principles

- prefer active documents over reference, appendix, or archive material when implementation guidance conflicts
- keep the implementation baseline concentrated in as few active documents as practical
- when implementation stage or active path changes significantly, update both `docs/1.0-development-spec.md` and `docs/HARNESS.md`

## 13. Update Rules

Update this file when one of the following happens:

1. an active document is added or removed
2. implementation priority changes
3. a new overlap or contradiction is found
4. the center of reference for implementation work shifts significantly
5. active implementation path or archive path changes
