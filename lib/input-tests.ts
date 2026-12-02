// Pure timing logic for the mouse and keyboard tests (double click test,
// spacebar counter). Kept free of React and browser APIs so it can be unit
// tested with node:test — the numbers these pages show are the product.

/** Mouse buttons as reported by MouseEvent.button. */
export const MOUSE_BUTTONS = [
  { id: 0, name: "Left" },
  { id: 1, name: "Middle" },
  { id: 2, name: "Right" },
  { id: 3, name: "Back" },
  { id: 4, name: "Forward" },
] as const;

export function buttonName(button: number): string {
  return MOUSE_BUTTONS.find((b) => b.id === button)?.name ?? `Button ${button}`;
}

/** Default gap (ms) under which a second press of the same button is flagged.
 *  A worn switch "chatters" within a few milliseconds; deliberate double
 *  clicks are almost always slower than this. Adjustable in the UI. */
export const DEFAULT_THRESHOLD_MS = 80;
export const MIN_THRESHOLD_MS = 30;
export const MAX_THRESHOLD_MS = 150;

export type PressRecord = {
  button: number;
  /** Time of the press (ms, any monotonic clock). */
  at: number;
  /** Gap since the previous press of the same button, or null for its first press. */
  gap: number | null;
  /** How long the button was held, once released. */
  hold: number | null;
  /** True when gap < threshold — a likely unintended (hardware) double click. */
  suspect: boolean;
};

/** Classify a new press against the previous press of the same button. */
export function classifyPress(
  button: number,
  at: number,
  previousPressAt: number | undefined,
  thresholdMs: number,
): PressRecord {
  const gap = previousPressAt === undefined ? null : Math.max(0, at - previousPressAt);
  return { button, at, gap, hold: null, suspect: gap !== null && gap < thresholdMs };
}

export type ButtonSummary = {
  button: number;
  presses: number;
  suspects: number;
  /** Shortest gap between two presses of this button, or null with < 2 presses. */
  shortestGap: number | null;
};

export function summarizeButtons(records: PressRecord[]): ButtonSummary[] {
  return MOUSE_BUTTONS.map(({ id }) => {
    const mine = records.filter((r) => r.button === id);
    const gaps = mine.map((r) => r.gap).filter((g): g is number => g !== null);
    return {
      button: id,
      presses: mine.length,
      suspects: mine.filter((r) => r.suspect).length,
      shortestGap: gaps.length ? Math.min(...gaps) : null,
    };
  });
}

/** Re-flag every record for a new threshold (gaps don't change, verdicts do). */
export function reclassify(records: PressRecord[], thresholdMs: number): PressRecord[] {
  return records.map((r) => ({ ...r, suspect: r.gap !== null && r.gap < thresholdMs }));
}

export type PressStats = {
  count: number;
  /** Presses per second over the full test length (0 when untimed). */
  perSecond: number;
  /** Shortest gap between two consecutive presses, or null with < 2 presses. */
  fastestGap: number | null;
  /** Gaps below the double-fire limit — likely key chatter, not a person. */
  doubleFires: number;
};

/** Gaps under this are faster than anyone can re-press one key (≈ 40+ per second). */
export const DOUBLE_FIRE_MS = 25;

export function pressStats(pressTimes: number[], durationSeconds: number): PressStats {
  const gaps: number[] = [];
  for (let i = 1; i < pressTimes.length; i++) gaps.push(pressTimes[i] - pressTimes[i - 1]);
  return {
    count: pressTimes.length,
    perSecond: durationSeconds > 0 ? pressTimes.length / durationSeconds : 0,
    fastestGap: gaps.length ? Math.min(...gaps) : null,
    doubleFires: gaps.filter((g) => g < DOUBLE_FIRE_MS).length,
  };
}
