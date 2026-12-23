// 国土数値情報(N02・N05)の収録年より後に廃止された路線。last = 線路があった最後の年
// (N05の終了年と同じ数え方。4/1廃止なら前の年)。元データが追いついたら行を消す
const CLOSED = [
  { n: "留萌線", op: "北海道旅客鉄道", last: 2025 }, // 深川〜石狩沼田 2026-03-31 最終運行
];

/** 元データの後に廃止された路線なら、線路があった最後の年を返す */
export function closedAfterSource(n: unknown, op: unknown): number | null {
  return CLOSED.find((c) => c.n === n && String(op ?? "").startsWith(c.op))?.last ?? null;
}
