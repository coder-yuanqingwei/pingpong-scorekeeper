/** 原型 utils/freeGamesOptions.js 的忠实移植（unpacked/app-service.js @796700）。
 *  「自由」赛制：不设胜局上限（winsRequired 9999），最多打 100 局（CAP）。
 *  可选胜局按「胜局数」从 4 到 50 生成，局数 = 2×胜局数-1（7局4胜 … 99局50胜）。 */

/** 闲时按钮文案：「更多」。 */
export const FREE_GAMES_IDLE_LABEL = '更多';

/** 可选胜局数序列：4,5,...,50（共 47 项）。 */
export const FREE_GAMES_WINS: number[] = Array.from({ length: 47 }, (_, i) => i + 4);

/** 各项对应的总局数：自由项记 0，其后 7,9,...,99。 */
export const FREE_GAMES_COUNTS: number[] = [0, ...FREE_GAMES_WINS.map((w) => 2 * w - 1)];
export const FREE_GAMES_RADIO_LABELS: string[] = [
  '自由',
  ...FREE_GAMES_WINS.map((w) => `${2 * w - 1}局${w}胜`),
];
/** 自由项哨兵 9999，其后为实际胜局数 4..50。 */
export const FREE_GAMES_WINS_REQUIRED: number[] = [9999, ...FREE_GAMES_WINS];
/** 原型 FREE_GAMES_SELECTOR_RANGE：下拉选择器的选项（截图弹窗即此列表） */
export const FREE_GAMES_SELECTOR_RANGE: string[] = [
  '自由（封顶100局）',
  ...FREE_GAMES_WINS.map((w) => `${2 * w - 1}局${w}胜`),
];
export const FREE_GAMES_CAP = 100;
/** 自由模式的胜局要求哨兵值（原型 9999 = 不设上限） */
export const FREE_WINS_REQUIRED = 9999;

export function clampFreeGamesPickerIndex(r: number): number {
  const n = Math.floor(Number(r));
  if (!Number.isFinite(n) || n < 0) return 0;
  return n >= FREE_GAMES_COUNTS.length ? FREE_GAMES_COUNTS.length - 1 : n;
}

export function gamesCountFromFreePickerIndex(r: number): number {
  return FREE_GAMES_COUNTS[clampFreeGamesPickerIndex(r)];
}

export function freeGamesRadioLabelFromIndex(r: number): string {
  return FREE_GAMES_RADIO_LABELS[clampFreeGamesPickerIndex(r)];
}

export function winsRequiredFromFreePickerIndex(r: number): number {
  return FREE_GAMES_WINS_REQUIRED[clampFreeGamesPickerIndex(r)];
}
