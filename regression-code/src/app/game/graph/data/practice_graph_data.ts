/** 現行グラフの配列契約を検証し、同じフィールド定義で容量を計算する。 */
import type { PracticeGraphData } from "../practice_graph_display_types";
import { PRACTICE_GRAPH_SERIES as SERIES } from "../practice_graph_display_types";

const ROW_ARRAYS = { atMs: Float64Array, value: Uint16Array, series: Uint8Array } as const;
const FEATURE_ARRAYS = { startMs: Float64Array, endMs: Float64Array, atMs: Float64Array,
  minimum: Uint16Array, count: Uint32Array, kind: Uint8Array, series: Uint8Array, rawError: Float32Array, errorSource: Uint8Array } as const;
const SCATTER_ARRAYS = { atMs: Float64Array, error: Float64Array } as const;

/** 객체인지 확인한다. - 인수 : value : 외부 값. - 반환값 : 객체 여부. */
function object(value: unknown): value is Record<string, unknown> { return typeof value === "object" && value !== null; }
/** 유한수인지 확인한다. - 인수 : value : 외부 값. - 반환값 : 유한수 여부. */
function finite(value: unknown): value is number { return typeof value === "number" && Number.isFinite(value); }
/**
 * 정의한 필드만 허용한다.
 * - 인수 : value : 객체
 * - 인수 : names : 필드 목록
 * - 반환값 : 일치 여부
 */
function exactKeys(value: Record<string, unknown>, names: readonly string[]): boolean {
  const keys = Reflect.ownKeys(value);
  return keys.length === names.length && keys.every(key => typeof key === "string" && names.includes(key));
}
/**
 * 같은 길이·독립 버퍼로 구성된 배열 그룹을 검사한다.
 * - 인수 : group : 외부 객체
 * - 인수 : schema : 배열 정의
 * - 인수 : limit : 길이 한도
 * - 인수 : buffers : 이미 사용한 버퍼
 * - 인수 : metadata : 부가 필드
 * - 반환값 : 유효 여부
 */
function arrays(group: unknown, schema: Record<string, typeof Float64Array | typeof Float32Array | typeof Uint16Array | typeof Uint8Array | typeof Uint32Array>,
  limit: number, buffers: Set<ArrayBufferLike>, metadata: readonly string[] = []): boolean {
  if (!object(group) || !exactKeys(group, [...Object.keys(schema), ...metadata])) return false;
  let length: number | undefined;
  for (const [name, ctor] of Object.entries(schema)) {
    const array = group[name];
    if (!(array instanceof ctor) || !(array.buffer instanceof ArrayBuffer) || array.byteOffset !== 0 ||
        array.byteLength !== array.buffer.byteLength || buffers.has(array.buffer)) return false;
    if (length === undefined) length = array.length;
    if (array.length !== length || length > limit) return false;
    buffers.add(array.buffer);
  }
  return true;
}
/** 손상된 입력은 접근 예외도 실패로 처리한다. - 인수 : value : 저장/생성 후보. - 반환값 : 포맷 4 여부. */
export function isPracticeGraphData(value: unknown): value is PracticeGraphData {
  try { return validate(value); } catch { return false; }
}
/** 필드·숫자·계열·시간·소유권을 검사한다. - 인수 : value : 외부 값. - 반환값 : 유효 여부. */
function validate(value: unknown): boolean {
  if (!object(value) || value.graphFormatVersion !== 4 || "axisKind" in value ||
      !finite(value.rangeStartMs) || !finite(value.rangeEndMs) || value.rangeStartMs < 0 || value.rangeEndMs <= value.rangeStartMs ||
      typeof value.timingEnabled !== "boolean" || typeof value.displayCompressed !== "boolean" || typeof value.featuresCompressed !== "boolean" ||
      !["easy", "standard", "pro"].includes(value.judgeMode as string) || value.timingEnabled !== (value.judgeMode !== "easy") ||
      !object(value.scatter) || !exactKeys(value.scatter, ["pitch", "timing"])) return false;
  const buffers = new Set<ArrayBufferLike>();
  if (!arrays(value.rows, ROW_ARRAYS, 1000, buffers) || !arrays(value.features, FEATURE_ARRAYS, 256, buffers)) return false;
  for (const series of ["pitch", "timing"] as const) {
    if (!arrays(value.scatter[series], SCATTER_ARRAYS, Infinity, buffers, ["originalCount", "sampled"])) return false;
  }
  const data = value as unknown as PracticeGraphData, duration = data.rangeEndMs - data.rangeStartMs;
  if (data.displayEndMs !== null && (!finite(data.displayEndMs) || data.displayEndMs < 0 || data.displayEndMs >= duration)) return false;
  const r = data.rows, f = data.features;
  let last = -1;
  for (let i = 0; i < r.atMs.length; i++) {
    const at = r.atMs[i], series = r.series[i];
    if (!finite(at) || at < 0 || at >= duration || r.value[i] > 10000 || series > SERIES.timing ||
        (!data.timingEnabled && series === SERIES.timing) ||
        (i > 0 && (at < r.atMs[i - 1] || (at === r.atMs[i - 1] && series < r.series[i - 1])))) return false;
    last = Math.max(last, at);
  }
  for (let i = 0; i < f.atMs.length; i++) {
    const start = f.startMs[i], at = f.atMs[i], end = f.endMs[i];
    if (![start, at, end].every(Number.isFinite) || start < 0 || start > at || at > end || end > duration ||
        (i > 0 && at < f.atMs[i - 1])) return false;
  }
  for (let i = 0; i < data.features.atMs.length; i += 1) {
    const f = data.features;
    const error = data.features.rawError[i], source = data.features.errorSource[i];
    if (!Number.isFinite(error) || source > 2 || (source !== 1 && error !== 0) ||
        (source === 2 && f.series[i] !== SERIES.timing) || (source === 1 && (f.series[i] === SERIES.pitch ? error < 0 || error > 600 : Math.abs(error) > 500))) return false;
    if (f.minimum[i] > 10000 || f.count[i] === 0 || (f.kind[i] & ~19) !== 0 ||
        (f.kind[i] >= 16 && !data.featuresCompressed) || f.series[i] > SERIES.timing || (!data.timingEnabled && f.series[i] === SERIES.timing)) return false;
  }
  for (const series of ["pitch", "timing"] as const) {
    const points = data.scatter[series];
    if (points.originalCount !== points.atMs.length || points.sampled !== false ||
        (series === "timing" && !data.timingEnabled && points.atMs.length !== 0)) return false;
    for (let i = 0; i < points.atMs.length; i++) {
      const at = points.atMs[i], error = points.error[i];
      if (!finite(at) || at < 0 || at >= duration || (i > 0 && at <= points.atMs[i - 1]) || !finite(error) ||
          (series === "pitch" ? error < -600 || error >= 600 : Math.abs(error) > 500)) return false;
      last = Math.max(last, at);
    }
  }
  return last < 0 ? data.displayEndMs === null : data.displayEndMs !== null && data.displayEndMs >= last;
}
/** 검증된 배열의 용량을 집계한다. - 인수 : data : 검증된 그래프. - 반환값 : 배열 bytes. */
export function getPracticeGraphByteLength(data: PracticeGraphData): number {
  let bytes = 0;
  for (const [group, schema] of [[data.rows, ROW_ARRAYS], [data.features, FEATURE_ARRAYS],
    [data.scatter.pitch, SCATTER_ARRAYS], [data.scatter.timing, SCATTER_ARRAYS]] as const) {
    for (const name of Object.keys(schema)) bytes += (group as unknown as Record<string, ArrayBufferView>)[name].byteLength;
  }
  return bytes;
}
