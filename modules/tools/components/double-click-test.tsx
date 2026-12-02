"use client";

import * as React from "react";
import { MouseIcon, RotateCcwIcon, CircleCheckIcon, TriangleAlertIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  MOUSE_BUTTONS,
  DEFAULT_THRESHOLD_MS,
  MIN_THRESHOLD_MS,
  MAX_THRESHOLD_MS,
  buttonName,
  classifyPress,
  reclassify,
  summarizeButtons,
  type PressRecord,
} from "@/lib/input-tests";

// Gaps at or above this read as two separate clicks rather than a double click
// (Windows' default double-click time is 500 ms).
const DOUBLE_CLICK_WINDOW_MS = 500;
const LOG_LIMIT = 40;

function verdict(r: PressRecord): { label: string; className: string } {
  if (r.gap === null) return { label: "First press", className: "text-muted-foreground" };
  if (r.suspect) return { label: "Suspect", className: "font-semibold text-amber-600 dark:text-amber-400" };
  if (r.gap < DOUBLE_CLICK_WINDOW_MS) return { label: "Double click", className: "text-foreground" };
  return { label: "Single", className: "text-muted-foreground" };
}

export function DoubleClickTest() {
  const [threshold, setThreshold] = React.useState(DEFAULT_THRESHOLD_MS);
  const [records, setRecords] = React.useState<PressRecord[]>([]);
  const [held, setHeld] = React.useState<Set<number>>(() => new Set());

  // Last press time per button, and which buttons went down inside the area
  // (so their release can be timed and, for Back/Forward, kept from navigating).
  const lastPressRef = React.useRef<Map<number, number>>(new Map());
  const downInsideRef = React.useRef<Map<number, number>>(new Map());

  const release = React.useCallback((button: number, at: number) => {
    const downAt = downInsideRef.current.get(button);
    if (downAt === undefined) return false;
    downInsideRef.current.delete(button);
    setHeld((h) => {
      const next = new Set(h);
      next.delete(button);
      return next;
    });
    setRecords((rs) => {
      // Attach the hold time to this button's most recent press.
      for (let i = rs.length - 1; i >= 0; i--) {
        if (rs[i].button === button && rs[i].hold === null) {
          const copy = rs.slice();
          copy[i] = { ...rs[i], hold: Math.max(0, at - downAt) };
          return copy;
        }
      }
      return rs;
    });
    return true;
  }, []);

  // A button pressed inside the area may be released outside it. Catch that
  // release on the window so the hold time is still recorded and Back/Forward
  // don't navigate away mid-test.
  React.useEffect(() => {
    function onUp(e: MouseEvent) {
      if (release(e.button, e.timeStamp) && (e.button === 3 || e.button === 4)) e.preventDefault();
    }
    window.addEventListener("mouseup", onUp, true);
    return () => window.removeEventListener("mouseup", onUp, true);
  }, [release]);

  function onDown(e: React.MouseEvent<HTMLDivElement>) {
    e.preventDefault();
    const at = e.nativeEvent.timeStamp;
    const button = e.button;
    const record = classifyPress(button, at, lastPressRef.current.get(button), threshold);
    lastPressRef.current.set(button, at);
    downInsideRef.current.set(button, at);
    setHeld((h) => new Set(h).add(button));
    setRecords((rs) => [...rs, record]);
  }

  function changeThreshold(ms: number) {
    setThreshold(ms);
    setRecords((rs) => reclassify(rs, ms));
  }

  function reset() {
    lastPressRef.current.clear();
    downInsideRef.current.clear();
    setHeld(new Set());
    setRecords([]);
  }

  const summary = summarizeButtons(records);
  const totalSuspects = summary.reduce((n, b) => n + b.suspects, 0);
  const faulty = summary.filter((b) => b.suspects > 0);
  const log = records.slice(-LOG_LIMIT).reverse();

  return (
    <div className="flex flex-col gap-5">
      {/* Threshold */}
      <div className="flex flex-col gap-2 rounded-xl border border-border bg-card p-4 sm:flex-row sm:items-center sm:gap-4">
        <label htmlFor="dct-threshold" className="text-sm font-medium sm:w-64">
          Flag a second click faster than <span className="tabular-nums text-primary">{threshold} ms</span>
        </label>
        <input
          id="dct-threshold"
          type="range"
          min={MIN_THRESHOLD_MS}
          max={MAX_THRESHOLD_MS}
          step={5}
          value={threshold}
          onChange={(e) => changeThreshold(Number(e.target.value))}
          className="w-full accent-[var(--primary)] sm:flex-1"
        />
        <Button variant="ghost" size="sm" onClick={() => changeThreshold(DEFAULT_THRESHOLD_MS)} disabled={threshold === DEFAULT_THRESHOLD_MS}>
          Default (80)
        </Button>
      </div>

      {/* Click area */}
      <div
        role="application"
        aria-label="Double click test area — click here with each mouse button"
        onMouseDown={onDown}
        onContextMenu={(e) => e.preventDefault()}
        onAuxClick={(e) => e.preventDefault()}
        className={
          "flex h-56 w-full select-none flex-col items-center justify-center gap-2 rounded-2xl border-2 text-center transition-colors " +
          (held.size > 0 ? "border-primary bg-primary/10" : "border-dashed border-primary/40 bg-card hover:border-primary/60")
        }
      >
        <MouseIcon className="size-10 text-primary" />
        <span className="text-lg font-semibold">
          {records.length === 0 ? "Click here — with every button" : `${records.length} click${records.length === 1 ? "" : "s"} recorded`}
        </span>
        <span className="max-w-md px-4 text-sm text-muted-foreground">
          Then click one button normally 20–30 times, at a steady pace. The right-click menu and Back/Forward are disabled inside this box.
        </span>
      </div>

      {/* Buttons */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
        {summary.map((b) => {
          const name = buttonName(b.button);
          const isHeld = held.has(b.button);
          return (
            <div
              key={b.button}
              className={
                "rounded-xl border p-3 text-center transition-colors " +
                (isHeld
                  ? "border-primary bg-primary/15"
                  : b.suspects > 0
                    ? "border-amber-500/50 bg-amber-500/10"
                    : b.presses > 0
                      ? "border-emerald-500/40 bg-emerald-500/5"
                      : "border-border bg-card")
              }
            >
              <div className="text-sm font-semibold">{name}</div>
              <div className="mt-1 text-2xl font-semibold tabular-nums">{b.presses}</div>
              <div className="text-xs text-muted-foreground">
                {b.presses === 0
                  ? "not tested"
                  : b.suspects > 0
                    ? `${b.suspects} suspect`
                    : "works"}
              </div>
              {b.shortestGap !== null && (
                <div className="mt-1 text-xs tabular-nums text-muted-foreground">shortest {Math.round(b.shortestGap)} ms</div>
              )}
            </div>
          );
        })}
      </div>

      {/* Verdict */}
      {records.length > 0 &&
        (totalSuspects > 0 ? (
          <div className="flex items-start gap-2 rounded-xl border border-amber-500/40 bg-amber-500/10 p-4 text-sm">
            <TriangleAlertIcon className="mt-0.5 size-5 shrink-0 text-amber-500" />
            <div>
              <p className="font-semibold">
                {totalSuspects} possible unintended double click{totalSuspects === 1 ? "" : "s"} on{" "}
                {faulty.map((b) => buttonName(b.button)).join(", ")}
              </p>
              <p className="mt-1 text-muted-foreground">
                A second press arrived less than {threshold} ms after the first. If you were clicking once at a time, the
                switch is probably double-firing. If you were deliberately clicking very fast, lower the threshold and test
                again at a normal pace.
              </p>
            </div>
          </div>
        ) : (
          <div className="flex items-start gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/5 p-4 text-sm">
            <CircleCheckIcon className="mt-0.5 size-5 shrink-0 text-emerald-500" />
            <p>
              No unintended double clicks so far — no two presses of the same button were closer than {threshold} ms. Keep
              clicking: a failing switch often only misfires every few dozen clicks.
            </p>
          </div>
        ))}

      {/* Log */}
      {records.length > 0 && (
        <div className="rounded-xl border border-border bg-card">
          <div className="flex items-center justify-between border-b border-border px-4 py-2">
            <span className="text-sm font-semibold">Click log (newest first)</span>
            <Button variant="outline" size="sm" onClick={reset}>
              <RotateCcwIcon className="size-4" />
              Reset
            </Button>
          </div>
          <div className="max-h-72 overflow-y-auto">
            <table className="w-full text-sm">
              <thead className="sticky top-0 bg-card text-xs text-muted-foreground">
                <tr>
                  <th className="px-4 py-2 text-left font-medium">Button</th>
                  <th className="px-4 py-2 text-right font-medium">Gap since last</th>
                  <th className="px-4 py-2 text-right font-medium">Held</th>
                  <th className="px-4 py-2 text-right font-medium">Result</th>
                </tr>
              </thead>
              <tbody className="tabular-nums">
                {log.map((r, i) => {
                  const v = verdict(r);
                  return (
                    <tr key={`${r.at}-${i}`} className={"border-t border-border " + (r.suspect ? "bg-amber-500/10" : "")}>
                      <td className="px-4 py-1.5">{buttonName(r.button)}</td>
                      <td className="px-4 py-1.5 text-right">{r.gap === null ? "—" : `${Math.round(r.gap)} ms`}</td>
                      <td className="px-4 py-1.5 text-right">{r.hold === null ? "…" : `${Math.round(r.hold)} ms`}</td>
                      <td className={"px-4 py-1.5 text-right " + v.className}>{v.label}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <p className="text-center text-xs text-muted-foreground">
        Buttons tested: {MOUSE_BUTTONS.map((b) => b.name).join(", ")}. Needs a mouse or trackpad — touchscreens don&apos;t
        have mouse buttons.
      </p>
    </div>
  );
}
