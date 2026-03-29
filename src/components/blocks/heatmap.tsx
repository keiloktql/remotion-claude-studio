/**
 * Heatmap adapted for Remotion — tooltips removed (no Radix UI needed).
 */
import { cn } from "../../lib/utils";
import { HTMLAttributes } from "react";

export type HeatmapValue = { date: string; value: number };
export type HeatmapData = HeatmapValue[];

type ColorOptions =
  | { colorMode: "discrete"; colorScale?: string[] }
  | { colorMode: "interpolate"; maxColor?: string; minColor?: string };

type HeatmapProps = HTMLAttributes<HTMLDivElement> &
  ColorOptions & {
    data: HeatmapData;
    startDate: Date;
    endDate: Date;
    cellSize?: number;
    gap?: number;
    displayStyle?: "squares" | "bubbles";
  };

function formatLocalDate(date: Date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function getAllDays(start: string, end: string): string[] {
  const days: string[] = [];
  let curr = new Date(start + "T00:00:00");
  const endDate = new Date(end + "T00:00:00");
  while (curr <= endDate) {
    days.push(formatLocalDate(curr));
    curr.setDate(curr.getDate() + 1);
  }
  return days;
}

function padToWeekStart(days: string[]): (string | null)[] {
  const firstDay = new Date(days[0] + "T00:00:00").getDay();
  return [...new Array(firstDay).fill(null), ...days];
}

function chunkByWeek(days: (string | null)[]): (string | null)[][] {
  const weeks: (string | null)[][] = [];
  for (let i = 0; i < days.length; i += 7) weeks.push(days.slice(i, i + 7));
  return weeks;
}

function getMonthLabel(week: (string | null)[]) {
  const last = [...week].reverse().find(Boolean);
  return !last
    ? null
    : new Date(last + "T00:00:00").toLocaleString("default", { month: "short" });
}

function interpolateRgb(value: number, max: number, minColor: string, maxColor: string) {
  if (value <= 0 || max <= 0) return minColor;
  const t = Math.min(Math.max(value / max, 0), 1);
  const s = { r: parseInt(minColor.slice(1, 3), 16), g: parseInt(minColor.slice(3, 5), 16), b: parseInt(minColor.slice(5, 7), 16) };
  const e = { r: parseInt(maxColor.slice(1, 3), 16), g: parseInt(maxColor.slice(3, 5), 16), b: parseInt(maxColor.slice(5, 7), 16) };
  return `rgb(${Math.round(s.r + (e.r - s.r) * t)},${Math.round(s.g + (e.g - s.g) * t)},${Math.round(s.b + (e.b - s.b) * t)})`;
}

const defaultColors = ["#1a1a2e", "#162447", "#1f4068", "#1b6ca8", "#0a84ff"];

export default function Heatmap({
  data,
  startDate,
  endDate,
  cellSize = 16,
  gap = 3,
  displayStyle = "squares",
  className,
  colorMode,
  ...rest
}: HeatmapProps) {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { colorMode: _c, ...safeProps } = { colorMode, ...rest };

  const valueByDate = new Map<string, number>(data.map(({ date, value }) => [date, value]));
  const days = getAllDays(formatLocalDate(startDate), formatLocalDate(endDate));
  const paddedDays = padToWeekStart(days);
  const weeks = chunkByWeek(paddedDays);
  const maxValue = Math.max(...data.map((d) => d.value), 0);

  const monthLabels = weeks.map((week, i) => {
    const label = getMonthLabel(week);
    const prev = i > 0 ? getMonthLabel(weeks[i - 1]) : null;
    return label !== prev ? label : null;
  });

  const getCellColor = (value: number): string => {
    if (colorMode === "interpolate") {
      const props = rest as { minColor?: string; maxColor?: string };
      return value <= 0
        ? "var(--heatmap-zero)"
        : interpolateRgb(value, maxValue, props.minColor ?? "#1e3a5f", props.maxColor ?? "#0a84ff");
    }
    const props = rest as { colorScale?: string[] };
    const colorArray = props.colorScale?.length ? props.colorScale : defaultColors;
    if (value <= 0) return "var(--heatmap-zero)";
    const idx = Math.min(Math.ceil((value / maxValue) * (colorArray.length - 1)), colorArray.length - 1);
    return colorArray[idx];
  };

  return (
    <div
      role="grid"
      aria-label="Activity Heatmap"
      className={cn("grid", className)}
      style={{
        gap,
        gridTemplateColumns: `max-content repeat(${weeks.length}, ${cellSize}px)`,
        gridTemplateRows: `repeat(8, ${cellSize}px)`,
      }}
      {...(safeProps as HTMLAttributes<HTMLDivElement>)}
    >
      {/* Month labels */}
      {weeks.map((_, i) => (
        <div
          key={`hdr-${i}`}
          style={{ gridColumn: i + 2, gridRow: 1, fontSize: Math.min(12, cellSize) }}
          className="text-muted-foreground flex items-end"
        >
          {monthLabels[i]}
        </div>
      ))}

      {/* Cells */}
      {weeks.map((week, wIdx) =>
        week.map((day, dIdx) => {
          if (!day) {
            return <div key={`e-${wIdx}-${dIdx}`} style={{ gridColumn: wIdx + 2, gridRow: dIdx + 2 }} />;
          }
          const value = Math.max(0, valueByDate.get(day) ?? 0);
          const color = getCellColor(value);

          if (displayStyle === "bubbles") {
            const scale = maxValue > 0 ? value / maxValue : 0;
            const size = cellSize * (0.3 + 0.7 * scale);
            return (
              <div
                key={`b-${wIdx}-${dIdx}`}
                className="flex items-center justify-center"
                style={{ gridColumn: wIdx + 2, gridRow: dIdx + 2 }}
              >
                <span className="rounded-full" style={{ width: size, height: size, backgroundColor: color }} />
              </div>
            );
          }

          return (
            <div
              key={`c-${wIdx}-${dIdx}`}
              className="rounded-sm"
              style={{
                gridColumn: wIdx + 2,
                gridRow: dIdx + 2,
                backgroundColor: color,
                borderRadius: 3,
              }}
            />
          );
        })
      )}
    </div>
  );
}
