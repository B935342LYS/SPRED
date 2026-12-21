/** 작성 구조만 직렬화한다. parser/analyzer를 다시 실행하거나 원문을 해시에 포함하지 않는다. */
import type { ParsedModifiers, ParsedScoreDocument } from "../../../core/parse/types";
import { TRACK_IDS } from "../../../core/score/score_definition";
import type { RuntimeDocument } from "../../../core/score/types";
import { normalizeGameTrackDifficulty } from "../game_judge";

/** 정해진 필드만 담는 정규화 배열의 값. 원본 객체는 담지 않는다. */
type IdentityValue = null | boolean | number | string | IdentityValue[];

/**
 * 서로 다른 종류의 값도 locale과 무관한 고정 순서로 비교한다.
 * - 인수 : left : 비교할 값
 * - 인수 : right : 비교할 값
 * - 반환값 : 배열 사전순 비교값. 숫자는 문자열이 아닌 수치로 비교
 */
function compareIdentityValue(left: IdentityValue, right: IdentityValue): number {
  if (Array.isArray(left) && Array.isArray(right)) {
    for (let i = 0; i < Math.min(left.length, right.length); i += 1) {
      const compared = compareIdentityValue(left[i], right[i]);
      if (compared !== 0) return compared;
    }
    return left.length - right.length;
  }
  if (left === right) return 0;
  if (left === null) return -1;
  if (right === null) return 1;
  if (typeof left === "number" && typeof right === "number") return left - right;
  if (typeof left === "string" && typeof right === "string") return left < right ? -1 : 1;
  if (typeof left === "boolean" && typeof right === "boolean") return Number(left) - Number(right);
  const a = typeof left, b = typeof right;
  return a < b ? -1 : 1;
}

/**
 * 일반음과 슬롯음의 공통 수식어를 고정 필드 순서로 복사한다.
 * - 인수 : hold : hold 종류
 * - 인수 : modifiers : 기존 parser가 해석한 수식어
 * - 인수 : midi : 기본 위치 MIDI
 * - 반환값 : hold, Gliss ID/역할, Trem 분할, 실제 MIDI, cent
 */
function noteValues(hold: "-" | "~" | null, modifiers: ParsedModifiers, midi: number): IdentityValue[] {
  return [hold, modifiers.gliss?.id ?? null, modifiers.gliss?.glissKind ?? null,
    modifiers.trem?.divNum ?? null, modifiers.absolutePitch?.midiNum ?? midi, modifiers.microPitch?.centNum ?? 0];
}

/**
 * 일관성이 확인된 런타임 문서와 parsed를 작은 불변 문자열로 고정한다.
 * - 인수 : document : 같은 편집 상태의 score/indexes
 * - 인수 : parsed : 기존 전체/부분 parser 결과
 * - 반환값 : [전역 목록, 트랙 목록] JSON. 불일치·필수 행 누락·비유한수는 예외
 */
export function serializePracticeChart(document: RuntimeDocument, parsed: ParsedScoreDocument): string {
  const { score, indexes } = document;
  const difficulty = normalizeGameTrackDifficulty(score.musicData.scoreDifficulty);
  const globals: IdentityValue[] = [];
  const tracks: IdentityValue[] = [];
  const mismatch = "Practice chart document and parsed data do not match.";

  // 인덱스가 가리키는 행과 현재 레이아웃의 해석 필드를 대조한다. 표시값은 식별에 포함하지 않는다.
  if (indexes.rowById.size !== score.layout.rowDefinitions.length) throw new Error(mismatch);
  for (const row of score.layout.rowDefinitions) {
    const indexed = indexes.rowById.get(row.rowId);
    if (!indexed || indexed.type !== row.type ||
        (row.type === "note" && (indexed.type !== "note" || indexed.midi !== row.midi || indexed.stringId !== row.stringId ||
          indexes.noteRowIdByStringMidi.get(`${row.stringId}|${row.midi}`) !== row.rowId)) ||
        (row.type === "global" && (indexed.type !== "global" || indexed.kind !== row.kind))) throw new Error(mismatch);
  }

  for (const kind of ["bpm", "stepsPerBeat", "beatsPerBar", "dynamics"] as const) {
    const entries = parsed.globalCellsByKindAndCol.get(kind);
    const source = indexes.globalCellsByKindAndCol.get(kind);
    if (!entries || !source || entries.size !== source.size) throw new Error(mismatch);
    for (const [col, entry] of [...entries].sort(([a], [b]) => a - b)) {
      const cell = entry.parsedCell, row = indexes.rowById.get(entry.rowId), original = source.get(col);
      if (!original || original.rowId !== entry.rowId || original.rawText !== cell.rawText ||
          entry.col !== col || entry.kind !== kind || row?.type !== "global" || row.kind !== kind) throw new Error(mismatch);
      if (kind !== "bpm" && kind !== "stepsPerBeat") continue;
      // 전역 analyzer의 getValidGlobalEntries도 invalid를 제외한다.
      if (cell.kind === "invalid") continue;
      if (cell.globalKind !== kind) throw new Error(mismatch);
      globals.push([kind, col, cell.value, cell.kind === "linearGlobalValue" ? cell.ramp : null]);
    }
  }
  if (score.globalLines.cells.length !== indexes.globalCellMapByCoord.size) throw new Error(mismatch);
  for (const cell of score.globalLines.cells) {
    if (indexes.globalCellMapByCoord.get(`${cell.rowId}|${cell.col}`)?.rawText !== cell.rawText) throw new Error(mismatch);
  }

  if (parsed.noteCellsByTrackAndCol.size !== TRACK_IDS.length || score.tracks.length !== TRACK_IDS.length) throw new Error(mismatch);
  for (const trackId of TRACK_IDS) {
    const source = score.tracks.find(track => track.trackId === trackId);
    const indexed = indexes.cellMapByTrackId.get(trackId);
    const columns = parsed.noteCellsByTrackAndCol.get(trackId);
    if (!source || !indexed || !columns || source.cells.length !== indexed.size) throw new Error(mismatch);
    for (const cell of source.cells) {
      if (indexed.get(`${cell.rowId}|${cell.col}`)?.rawText !== cell.rawText) throw new Error(mismatch);
    }
    const cells: IdentityValue[] = [];
    const seen = new Set<string>();
    for (const [col, entries] of columns) {
      for (const entry of entries) {
        const cell = entry.parsedCell, row = indexes.rowById.get(entry.rowId);
        const key = `${entry.rowId}|${col}` as const;
        if (entry.col !== col || entry.trackId !== trackId || row?.type !== "note" || seen.has(key) ||
            indexed.get(key)?.rawText !== cell.rawText) throw new Error(mismatch);
        seen.add(key);
        // analyzeParsedEntry는 invalid를 음/연결로 사용하지 않는다. mute의 표시 문자열도 제외한다.
        if (cell.kind === "mute" || cell.kind === "invalid") continue;
        const coordinate: IdentityValue[] = [col, row.stringId, row.midi, cell.kind];
        if (cell.kind === "note") {
          cells.push([...coordinate, ...noteValues(cell.hold, cell.modifiers, row.midi)]);
        } else if (cell.kind === "pletExtend") {
          cells.push(coordinate);
        } else {
          const slots: IdentityValue[] = cell.slots.map((slot, i) => {
            if (slot.slotIndex !== i || slot.isRest !== (slot.note === null)) throw new Error(mismatch);
            if (!slot.note) return null;
            const note = slot.note, midi = note.position.midiNum;
            const targetId = indexes.noteRowIdByStringMidi.get(`${row.stringId}|${midi}`);
            const target = targetId === undefined ? undefined : indexes.rowById.get(targetId);
            if (targetId !== undefined && (target?.type !== "note" || target.midi !== midi || target.stringId !== row.stringId)) throw new Error(mismatch);
            return [midi, target !== undefined, ...noteValues(note.hold, note.modifiers, midi)];
          });
          if (slots.length !== cell.divNum) throw new Error(mismatch);
          cells.push([...coordinate, cell.divNum, slots]);
        }
      }
    }
    if (seen.size !== indexed.size) throw new Error(mismatch);
    tracks.push([trackId, difficulty[trackId], cells.sort(compareIdentityValue)]);
  }
  // JSON.stringify의 NaN/Infinity → null 변환을 허용하지 않는다.
  return JSON.stringify([globals, tracks], (_key, value: unknown) => {
    if (typeof value === "number" && !Number.isFinite(value)) throw new Error("Practice chart contains a non-finite number.");
    return value;
  });
}

/**
 * 비동기 작업 전에 고정한 문자열을 Web Crypto SHA-256으로 식별한다.
 * - 인수 : serialized : serializePracticeChart가 반환한 문자열
 * - 반환값 : 소문자 16진수 64자. API 실패는 호출자가 실행 수명에 맞춰 처리
 */
export async function hashPracticeChart(serialized: string): Promise<string> {
  const bytes = new TextEncoder().encode(serialized);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, "0")).join("");
}
