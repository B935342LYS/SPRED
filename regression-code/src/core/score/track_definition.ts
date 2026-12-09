/** ScoreFile의 허용 트랙 ID와 기준 순서를 정의한다. 상위 UI·재생 계층에 의존하지 않는다. */

/** 현재 저장 계약에서는 아래 세 트랙이 모두 필수다. */
export const TRACK_IDS = ["basic", "optional", "extra"] as const;

/** 공용 허용 목록에서 유도한 트랙 식별자. */
export type TrackId = typeof TRACK_IDS[number];

/** 허용 ID 개수이며 중복·필수 누락 검사를 대신하지 않는다. */
export const MAX_TRACK_COUNT = TRACK_IDS.length;

/**
 * 외부 입력이 ScoreFile에서 허용하는 트랙 ID인지 검사한다.
 * - 인수 : value : JSON 또는 UI에서 받은 값
 * - 반환값 : 허용 ID이면 true이며 TrackId로 좁혀진다.
 */
export function isTrackId(value: unknown): value is TrackId {
  return TRACK_IDS.some((trackId) => trackId === value);
}
