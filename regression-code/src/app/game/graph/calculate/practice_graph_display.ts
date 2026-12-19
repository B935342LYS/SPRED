/** 채점 후 표시 데이터를 제한된 개수로 압축하여 최초 표시와 재열람에 공유한다. */
import type { PracticeGraphAveragePoint, PracticeGraphFeature, PracticeGraphSeries } from "../practice_graph_aggregate_types";
import type { PracticeGraphData, PracticeGraphDisplayPoint, PracticeGraphDisplaySpan } from "../practice_graph_display_types";
import { PRACTICE_GRAPH_STATE as STATE } from "../practice_graph_display_types";
import { getPracticeGraphInterpolatedValue } from "./practice_graph_interpolation";

/** 연결 경계 순번을 가진 표시점. 압축으로 경계점이 사라져도 연결을 복원하지 않는다. */
type Point = PracticeGraphDisplayPoint & { connection: number };
/** 점 또는 시간 범위. */
type Row = { kind: "point"; value: Point } | { kind: "span"; value: PracticeGraphDisplaySpan };
/** 특이점의 확정 요약. */
type Feature = PracticeGraphFeature & { summarized: boolean };
/** 한 시간대에서 보관하는 각 선의 대표값과 경계 요약. */
type Bucket = {
  first?: Point; last?: Point; minimum?: Point; maximum?: Point; span?: PracticeGraphDisplaySpan;
};

/** 표시·특이점 개수 한도. 시간 창의 평균 계산 수치와 독립적이다. */
export const PRACTICE_GRAPH_LIMITS = { rows: 1000, features: 256, timeBuckets: 100, featureBuckets: 32 } as const;

/** 최종 데이터를 만드는 세션 소유 표시 수집기. */
export type PracticeGraphDisplayCollector = {
  /** 확정 평균을 표시점으로 전달한다. - 인수 : point : 평균 출력. - 반환값 : 없음. */
  addPoint(point: Pick<PracticeGraphAveragePoint, "series" | "atMs" | "shortMean" | "rawAccuracy" | "breakBefore">): void;
  /** 실제 공백 또는 승인된 보간을 전달한다. - 인수 : span : 원곡 시각 범위. - 반환값 : 없음. */
  addSpan(span: PracticeGraphDisplaySpan): void;
  /** 확정 특이점을 전달한다. - 인수 : feature : 중복 없는 후보. - 반환값 : 없음. */
  addFeature(feature: PracticeGraphFeature): void;
  /** 데이터를 확정하고 내부 참조를 해제한다. - 인수 : 없음. - 반환값 : 독립 버퍼의 최종 데이터. */
  finish(): PracticeGraphData;
  /** 중단 시 모든 참조를 해제한다. - 인수 : 없음. - 반환값 : 없음. */
  dispose(): void;
  /** 내부 대표 항목 수를 확인한다. - 인수 : 없음. - 반환값 : 행/특이점 수. */
  getRetainedCounts(): { rows: number; features: number };
};

const FEATURE_KIND = { instant: 0, drop: 1, sustained: 2, repeated: 3 } as const;

/**
 * 실제 시각을 일정 개수의 시간대에 대응시킨다.
 * - 인수 : atMs : 원곡 시각
 * - 인수 : start : 연습 시작
 * - 인수 : end : 연습 끝
 * - 인수 : count : 시간대 개수
 * - 반환값 : 0부터 count-1까지 인덱스
 */
function bucketIndex(atMs: number, start: number, end: number, count: number): number {
  return Math.max(0, Math.min(count - 1, Math.floor((atMs - start) / (end - start) * count)));
}

/**
 * 0~1 표시값을 0~10,000 정수로 변환한다. 점수 계산에는 사용하지 않는다.
 * - 인수 : value : 유효 정확도
 * - 반환값 : 0~10,000
 */
function encodeValue(value: number): number { return Math.round(value * 10000); }

/**
 * 1,000행 초과 시 각 시간대·선의 첫/끝/최소/최대와 공백 요약만 남긴다.
 * - 인수 : rangeStartMs : 연습 시작 원곡 시각
 * - 인수 : rangeEndMs : 연습 끝 원곡 시각
 * - 인수 : timingEnabled : Easy가 아닌지 여부
 * - 인수 : format : 기존 정확도 또는 연속 지표 포맷
 * - 반환값 : 메모리가 원표본 수에 비례해 증가하지 않는 수집기
 */
export function createPracticeGraphDisplayCollector(
  rangeStartMs: number, rangeEndMs: number, timingEnabled: boolean, format: 1 | 2 | 3 = 1,
): PracticeGraphDisplayCollector {
  if (!Number.isFinite(rangeStartMs) || !Number.isFinite(rangeEndMs) || rangeStartMs < 0 || rangeEndMs <= rangeStartMs) {
    throw new RangeError("Invalid graph display range.");
  }
  let rows: Row[] = [];
  let features: Feature[] = [];
  const buckets = new Map<number, Bucket>();
  const featureBuckets = new Map<number, Feature>();
  let displayCompressed = false;
  let featuresCompressed = false;
  let closed = false;
  const connections = { pitch: 0, timing: 0 };
  const previousMs = { pitch: -Infinity, timing: -Infinity };

  /** 유효 범위와 사용 상태를 검사한다. - 인수 : start : 시작. - 인수 : end : 끝. - 반환값 : 없음. */
  function checkRange(start: number, end = start): void {
    if (closed) throw new Error("Graph display collector is closed.");
    if (!Number.isFinite(start) || !Number.isFinite(end) || start < rangeStartMs || end > rangeEndMs || end < start) {
      throw new RangeError("Graph item is outside the practice range.");
    }
  }

  /** 정확도를 검사한다. - 인수 : value : 정확도. - 반환값 : 없음. */
  function checkValue(value: number): void {
    if (!Number.isFinite(value) || value < 0 || value > 1) throw new RangeError("Invalid graph accuracy.");
  }

  /**
   * 시간대·선에 해당하는 버킷을 얻는다.
   * - 인수 : index : 시간대 번호
   * - 인수 : series : 선 종류
   * - 반환값 : 대표값 저장소
   */
  function getBucket(index: number, series: PracticeGraphSeries): Bucket {
    const key = index * 2 + (series === "timing" ? 1 : 0);
    let bucket = buckets.get(key);
    if (!bucket) { bucket = {}; buckets.set(key, bucket); }
    return bucket;
  }

  /**
   * 분리된 공백이나 여러 종류의 범위를 혼합 범위로 요약한다.
   * - 인수 : bucket : 시간대·선의 저장소
   * - 인수 : span : 같은 시간대로 잘라낸 범위
   * - 반환값 : 없음
   */
  function mergeSpan(bucket: Bucket, span: PracticeGraphDisplaySpan): void {
    const old = bucket.span;
    if (!old) { bucket.span = { ...span }; return; }
    const sameContinuous = old.kind === span.kind && old.kind !== "interpolated" &&
      old.startMs <= span.endMs && span.startMs <= old.endMs;
    bucket.span = {
      series: span.series, startMs: Math.min(old.startMs, span.startMs), endMs: Math.max(old.endMs, span.endMs),
      kind: sameContinuous ? old.kind : "mixed", startValue: 0, endValue: 0,
    };
  }

  /**
   * 표시 항목을 시간대별 대표값과 범위로 요약한다.
   * - 인수 : row : 표시점 또는 범위
   * - 반환값 : 없음
   */
  function compressRow(row: Row): void {
    if (row.kind === "point") {
      const value = row.value;
      const bucket = getBucket(bucketIndex(value.atMs, rangeStartMs, rangeEndMs, 100), value.series);
      if (!bucket.first || value.atMs < bucket.first.atMs) bucket.first = value;
      if (!bucket.last || value.atMs >= bucket.last.atMs) bucket.last = value;
      if (!bucket.minimum || value.value < bucket.minimum.value) bucket.minimum = value;
      if (!bucket.maximum || value.value > bucket.maximum.value) bucket.maximum = value;
      return;
    }
    const span = row.value;
    // 포맷 2 압축은 승인된 짧은 보간의 세부 위치를 생략한다. 이를 미측정 혼합 범위로 확대하지 않는다.
    // 실제 단절은 원래 구간의 connection으로 보존되며 비압축 보간은 그대로 저장한다.
    if (format === 2 && span.kind === "interpolated") return;
    const width = (rangeEndMs - rangeStartMs) / 100;
    const first = bucketIndex(span.startMs, rangeStartMs, rangeEndMs, 100);
    const last = bucketIndex(span.endMs, rangeStartMs, rangeEndMs, 100);
    for (let index = first; index <= last; index += 1) {
      const startMs = Math.max(span.startMs, rangeStartMs + index * width);
      const endMs = Math.min(span.endMs, rangeStartMs + (index + 1) * width);
      if (startMs >= endMs) continue;
      mergeSpan(getBucket(index, span.series), {
        ...span, startMs, endMs,
        startValue: getPracticeGraphInterpolatedValue(span, startMs) ?? 0,
        endValue: getPracticeGraphInterpolatedValue(span, endMs) ?? 0,
      });
    }
  }

  /**
   * 최대 개수 안에서는 정확한 항목을 보존하고 초과한 순간 요약으로 전환한다.
   * - 인수 : row : 표시 항목
   * - 반환값 : 없음
   */
  function addRow(row: Row): void {
    if (displayCompressed) { compressRow(row); return; }
    rows.push(row);
    if (rows.length > PRACTICE_GRAPH_LIMITS.rows) {
      displayCompressed = true;
      for (const existing of rows) compressRow(existing);
      rows = [];
    }
  }

  /** 확정 평균을 대표점 후보로 추가한다. - 인수 : point : 집계 출력. - 반환값 : 없음. */
  function addPoint(point: Pick<PracticeGraphAveragePoint, "series" | "atMs" | "shortMean" | "rawAccuracy" | "breakBefore">): void {
    checkRange(point.atMs);
    if (point.series === "timing" && !timingEnabled) return;
    if (point.atMs < previousMs[point.series]) throw new RangeError("Display points must be chronological per series.");
    const value = point.shortMean ?? point.rawAccuracy;
    checkValue(value);
    // 최소 표본 미달 원표본은 양옆 연결을 끊어 단독 점으로 남긴다.
    if (format !== 3 && (point.breakBefore || point.shortMean === null)) connections[point.series] += 1;
    const display: Point = { series: point.series, atMs: point.atMs, value,
      breakBefore: point.breakBefore, connection: connections[point.series] };
    previousMs[point.series] = point.atMs;
    addRow({ kind: "point", value: display });
    if (format !== 3 && point.shortMean === null) connections[point.series] += 1;
  }

  /** 실제 공백과 승인된 보간만 받는다. - 인수 : span : 원곡 범위. - 반환값 : 없음. */
  function addSpan(span: PracticeGraphDisplaySpan): void {
    if (format === 3) throw new Error("Point-only graph does not accept spans.");
    checkRange(span.startMs, span.endMs);
    if (span.endMs <= span.startMs) throw new RangeError("Graph spans must have positive duration.");
    checkValue(span.startValue); checkValue(span.endValue);
    if (span.series === "timing" && !timingEnabled) return;
    if (span.kind === "interpolated" && span.endMs - span.startMs > 500 + 1e-7) throw new RangeError("Interpolation exceeds 500ms.");
    if (span.kind !== "interpolated" && (span.startValue !== 0 || span.endValue !== 0)) throw new RangeError("Gap must not contain accuracy.");
    addRow({ kind: "span", value: { ...span } });
  }

  /**
   * 32시간대 × 2개 선 × 4종류의 최대 256개로 특이점을 요약한다.
   * - 인수 : feature : 원래 확정 후보
   * - 반환값 : 없음
   */
  function compressFeature(feature: Feature): void {
    const key = bucketIndex(feature.atMs, rangeStartMs, rangeEndMs, 32) * 8 +
      (feature.series === "timing" ? 4 : 0) + FEATURE_KIND[feature.kind];
    const old = featureBuckets.get(key);
    if (!old) { featureBuckets.set(key, { ...feature }); return; }
    const count = old.count + feature.count;
    if (count > 0xffffffff) throw new RangeError("Graph failure count exceeds Uint32 capacity.");
    featureBuckets.set(key, { ...old, startMs: Math.min(old.startMs, feature.startMs),
      endMs: Math.max(old.endMs, feature.endMs), count, summarized: true,
      atMs: feature.minimum < old.minimum ? feature.atMs : old.atMs,
      minimum: Math.min(old.minimum, feature.minimum),
      rawError: feature.minimum < old.minimum ? feature.rawError : old.rawError,
      errorSource: feature.minimum < old.minimum ? feature.errorSource : old.errorSource,
    });
  }

  /** 확정 특이점을 추가한다. - 인수 : feature : 압축 전 후보. - 반환값 : 없음. */
  function addFeature(feature: PracticeGraphFeature): void {
    checkRange(feature.startMs, feature.endMs);
    checkValue(feature.minimum);
    if (feature.atMs < feature.startMs || feature.atMs > feature.endMs || !Number.isFinite(feature.atMs) ||
        !Number.isSafeInteger(feature.count) || feature.count < 1 || feature.count > 0xffffffff) throw new RangeError("Invalid graph feature.");
    if (feature.series === "timing" && !timingEnabled) return;
    const value = { ...feature, summarized: false };
    if (featuresCompressed) { compressFeature(value); return; }
    features.push(value);
    if (features.length > PRACTICE_GRAPH_LIMITS.features) {
      featuresCompressed = true;
      try {
        for (const existing of features) compressFeature(existing);
      } catch (error) {
        // 일부만 반영된 요약을 반환하지 않도록 용량 초과 시 해제한다.
        dispose();
        throw error;
      }
      features = [];
    }
  }

  /** 시간대별 대표값을 중복 없이 꺼낸다. - 인수 : 없음. - 반환값 : 최대 1,000행. */
  function collectRows(): Row[] {
    if (!displayCompressed) return rows.slice();
    const result: Row[] = [];
    for (const bucket of buckets.values()) {
      const points = new Set([bucket.first, bucket.last, bucket.minimum, bucket.maximum]);
      for (const point of points) if (point) result.push({ kind: "point", value: point });
      if (bucket.span) result.push({ kind: "span", value: bucket.span });
    }
    return result;
  }

  /** 모든 내부 참조를 해제한다. - 인수 : 없음. - 반환값 : 없음. */
  function dispose(): void {
    rows = []; features = []; buckets.clear(); featureBuckets.clear(); closed = true;
  }

  /** 최종 DTO를 독립된 실제 길이 배열로 반환한다. - 인수 : 없음. - 반환값 : 최종 그래프. */
  function finish(): PracticeGraphData {
    checkRange(rangeStartMs);
    const selected = collectRows();
    /** 행의 대표 시각을 얻는다. - 인수 : row : 표시 항목. - 반환값 : 원곡 ms. */
    const at = (row: Row): number => row.kind === "point" ? row.value.atMs : (row.value.startMs + row.value.endMs) / 2;
    selected.sort((a, b) => at(a) - at(b) || a.value.series.localeCompare(b.value.series));
    const base = {
      graphFormatVersion: 1 as const, rangeStartMs, rangeEndMs, timingEnabled, displayCompressed, featuresCompressed,
      rows: {
        startMs: new Float64Array(selected.length), endMs: new Float64Array(selected.length), atMs: new Float64Array(selected.length),
        rowKind: new Uint8Array(selected.length), pitch: new Uint16Array(selected.length), pitchEnd: new Uint16Array(selected.length),
        timing: new Uint16Array(selected.length), timingEnd: new Uint16Array(selected.length),
        pitchState: new Uint8Array(selected.length).fill(STATE.absent), timingState: new Uint8Array(selected.length).fill(STATE.absent),
      },
      features: { startMs: new Float64Array(0), endMs: new Float64Array(0), atMs: new Float64Array(0),
        minimum: new Uint16Array(0), count: new Uint32Array(0), kind: new Uint8Array(0), series: new Uint8Array(0) },
    };
    const data: PracticeGraphData = format === 1 ? base : {
      ...base, ...(format === 2 ? { graphFormatVersion: 2 as const, axisKind: "linear" as const } : { graphFormatVersion: 3 as const }),
      features: { ...base.features, rawError: new Float32Array(0), errorSource: new Uint8Array(0) },
    };
    const lastConnection = { pitch: -1, timing: -1 };
    for (let index = 0; index < selected.length; index += 1) {
      const row = selected[index];
      const series = row.value.series;
      data.rows.atMs[index] = at(row) - rangeStartMs;
      if (row.kind === "point") {
        const point = row.value;
        data.rows.startMs[index] = data.rows.endMs[index] = point.atMs - rangeStartMs;
        data.rows[series][index] = data.rows[`${series}End`][index] = encodeValue(point.value);
        data.rows[`${series}State`][index] = STATE.valid | (format !== 3 && lastConnection[series] !== point.connection ? STATE.breakBefore : 0);
        lastConnection[series] = point.connection;
      } else {
        const span = row.value;
        data.rows.rowKind[index] = 1;
        data.rows.startMs[index] = span.startMs - rangeStartMs;
        data.rows.endMs[index] = span.endMs - rangeStartMs;
        data.rows[series][index] = encodeValue(span.startValue);
        data.rows[`${series}End`][index] = encodeValue(span.endValue);
        data.rows[`${series}State`][index] = STATE[span.kind];
      }
    }
    const selectedFeatures = featuresCompressed ? [...featureBuckets.values()] : features.slice();
    selectedFeatures.sort((a, b) => a.atMs - b.atMs || a.series.localeCompare(b.series) || FEATURE_KIND[a.kind] - FEATURE_KIND[b.kind]);
    const count = selectedFeatures.length;
    data.features = { startMs: new Float64Array(count), endMs: new Float64Array(count), atMs: new Float64Array(count),
      minimum: new Uint16Array(count), count: new Uint32Array(count), kind: new Uint8Array(count), series: new Uint8Array(count),
      ...(data.graphFormatVersion !== 1 ? { rawError: new Float32Array(count), errorSource: new Uint8Array(count) } : {}) } as typeof data.features;
    for (let index = 0; index < count; index += 1) {
      const feature = selectedFeatures[index];
      data.features.startMs[index] = feature.startMs - rangeStartMs;
      data.features.endMs[index] = feature.endMs - rangeStartMs;
      data.features.atMs[index] = feature.atMs - rangeStartMs;
      data.features.minimum[index] = encodeValue(feature.minimum);
      if (data.graphFormatVersion !== 1) {
        data.features.rawError[index] = feature.rawError ?? 0;
        data.features.errorSource[index] = feature.errorSource === "measured" ? 1 : feature.errorSource === "trem" ? 2 : 0;
      }
      data.features.count[index] = feature.count;
      data.features.kind[index] = FEATURE_KIND[feature.kind] | (feature.summarized ? 16 : 0);
      data.features.series[index] = feature.series === "pitch" ? 0 : 1;
    }
    dispose();
    return data;
  }

  /** 검사용 대표 항목 수를 반환한다. - 인수 : 없음. - 반환값 : 최대 1,000행/256개. */
  function getRetainedCounts(): { rows: number; features: number } {
    return { rows: displayCompressed ? collectRows().length : rows.length,
      features: featuresCompressed ? featureBuckets.size : features.length };
  }
  return { addPoint, addSpan, addFeature, finish, dispose, getRetainedCounts };
}
