/** 최종 그래프의 현재 포맷 검증. 원표본을 재생성하지 않는다. */
import type { PracticeGraphData } from "../practice_graph_display_types";
import { PRACTICE_GRAPH_STATE as STATE } from "../practice_graph_display_types";

/** 객체 필드를 안전하게 읽는다. - 인수 : value : 외부 값. - 반환값 : 객체 여부. */
function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

/** 유한수인지 검사한다. - 인수 : value : 외부 값. - 반환값 : 유한수 여부. */
function finite(value: unknown): value is number { return typeof value === "number" && Number.isFinite(value); }

/**
 * 저장/복원 그래프의 자료형·범위·상태 조합을 검증한다.
 * - 인수 : value : structured clone으로 읽거나 생성한 데이터
 * - 반환값 : 현재 포맷 4인지 여부
 */
export function isPracticeGraphData(value: unknown): value is PracticeGraphData {
  if (!isObject(value) || value.graphFormatVersion !== 4 ||
      !finite(value.rangeStartMs) || !finite(value.rangeEndMs) || value.rangeStartMs < 0 || value.rangeEndMs <= value.rangeStartMs ||
      typeof value.timingEnabled !== "boolean" || typeof value.displayCompressed !== "boolean" || typeof value.featuresCompressed !== "boolean" ||
      !isObject(value.rows) || !isObject(value.features)) return false;
  const rows = value.rows;
  const features = value.features;
  // 실제 길이의 독립 ArrayBuffer만 허용하여 큰 원본 버퍼의 우발적 저장을 막는다.
  for (const [group, floatNames, shortNames, byteNames, intNames, limit] of [
    [rows, ["startMs", "endMs", "atMs"], ["pitch", "pitchEnd", "timing", "timingEnd"], ["rowKind", "pitchState", "timingState"], [], 1000],
    [features, ["startMs", "endMs", "atMs"], ["minimum"], ["kind", "series"], ["count"], 256],
  ] as const) {
    let length: number | undefined;
    for (const [names, ctor] of [[floatNames, Float64Array], [shortNames, Uint16Array], [byteNames, Uint8Array], [intNames, Uint32Array]] as const) {
      for (const name of names) {
        const array = group[name];
        if (!(array instanceof ctor) || !(array.buffer instanceof ArrayBuffer) || array.byteOffset !== 0 || array.byteLength !== array.buffer.byteLength) return false;
        if (length === undefined) length = array.length;
        if (array.length !== length || length > limit) return false;
      }
    }
  }
  if ("axisKind" in value) return false;
  for (const [name, ctor] of [["rawError", Float32Array], ["errorSource", Uint8Array]] as const) {
    const array = features[name];
    if (!(array instanceof ctor) || !(array.buffer instanceof ArrayBuffer) || array.byteOffset !== 0 ||
        array.byteLength !== array.buffer.byteLength || array.length !== (features.atMs as Float64Array).length) return false;
  }
  const data = value as unknown as PracticeGraphData;
  const duration = data.rangeEndMs - data.rangeStartMs;
  for (const group of [data.rows, data.features]) {
    for (let i = 0; i < group.atMs.length; i += 1) {
      const start = group.startMs[i], at = group.atMs[i], end = group.endMs[i];
      if (![start, at, end].every(Number.isFinite) || start < 0 || start > at || at > end || end > duration || (i > 0 && at < group.atMs[i - 1])) return false;
    }
  }
  for (let i = 0; i < data.rows.atMs.length; i += 1) {
    const r = data.rows;
    if (r.rowKind[i] !== 0 || r.startMs[i] !== r.atMs[i] || r.endMs[i] !== r.atMs[i]) return false;
    let present = 0;
    for (const series of ["pitch", "timing"] as const) {
      const state = r[`${series}State`][i], first = r[series][i], last = r[`${series}End`][i];
      if (first > 10000 || last > 10000) return false;
      if (state === STATE.absent) { if (first !== 0 || last !== 0) return false; continue; }
      present += 1;
      if (series === "timing" && !data.timingEnabled) return false;
      if (state !== STATE.valid || first !== last) return false;
    }
    if (present !== 1) return false;
  }
  for (let i = 0; i < data.features.atMs.length; i += 1) {
    const f = data.features;
    const error = data.features.rawError[i], source = data.features.errorSource[i];
    if (!Number.isFinite(error) || source > 2 || (source !== 1 && error !== 0) ||
        (source === 2 && f.series[i] !== 1) || (source === 1 && (f.series[i] === 0 ? error < 0 || error > 600 : Math.abs(error) > 500))) return false;
    if (f.minimum[i] > 10000 || f.count[i] === 0 || (f.kind[i] & ~19) !== 0 ||
        (f.kind[i] >= 16 && !data.featuresCompressed) || f.series[i] > 1 || (!data.timingEnabled && f.series[i] === 1)) return false;
  }
  if (!["easy", "standard", "pro"].includes(value.judgeMode as string) ||
      value.timingEnabled !== (value.judgeMode !== "easy") || !isObject(value.scatter) ||
      (value.displayEndMs !== null && (!finite(value.displayEndMs) || value.displayEndMs < 0 || value.displayEndMs >= duration))) return false;
  const buffers = new Set<ArrayBufferLike>();
  for (const array of [...Object.values(data.rows), ...Object.values(data.features)]) {
    if (buffers.has(array.buffer)) return false;
    buffers.add(array.buffer);
  }
  let last = -1;
  for (const series of ["pitch", "timing"] as const) {
    const points = value.scatter[series];
    if (!isObject(points) || !(points.atMs instanceof Float64Array) || !(points.error instanceof Float64Array) ||
        points.atMs.length !== points.error.length || points.originalCount !== points.atMs.length || points.sampled !== false ||
        (series === "timing" && !data.timingEnabled && points.atMs.length !== 0)) return false;
    for (const array of [points.atMs, points.error]) {
      if (!(array.buffer instanceof ArrayBuffer) || array.byteOffset !== 0 || array.byteLength !== array.buffer.byteLength || buffers.has(array.buffer)) return false;
      buffers.add(array.buffer);
    }
    for (let i = 0; i < points.atMs.length; i++) {
      const at = points.atMs[i], error = points.error[i];
      if (!Number.isFinite(at) || at < 0 || at >= duration || (i > 0 && at <= points.atMs[i - 1]) ||
          !Number.isFinite(error) || (series === "pitch" ? error < -600 || error >= 600 : Math.abs(error) > 500)) return false;
      last = Math.max(last, at);
    }
  }
  for (const at of data.rows.atMs) last = Math.max(last, at);
  // 압축 전의 마지막 시각을 보존한다. 압축 후 남은 점보다 앞설 수 없다.
  if (last < 0 ? value.displayEndMs !== null : value.displayEndMs === null || (value.displayEndMs as number) < last) return false;
  return true;
}

/** 배열의 논리 용량을 센다. - 인수 : data : 최종 데이터. - 반환값 : 메타데이터와 DB 비용을 제외한 bytes. */
export function getPracticeGraphByteLength(data: PracticeGraphData): number {
  const trendBytes = [...Object.values(data.rows), ...Object.values(data.features)].reduce((sum, array) => sum + array.byteLength, 0);
  return trendBytes +
    data.scatter.pitch.atMs.byteLength + data.scatter.pitch.error.byteLength + data.scatter.timing.atMs.byteLength + data.scatter.timing.error.byteLength;
}
