import React, { useMemo } from "react";
import {
  AbsoluteFill,
  interpolate,
  random,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Sequence,
  staticFile,
} from "remotion";
import { Audio } from "@remotion/media";
import { inter } from "../fonts";
import {
  BEAT,
  SWIPE_SFX_FRAMES,
  SWIPE_SFX_FROM,
  SWIPE_SFX_TRIM_BEFORE,
} from "../beatUtils";
import Heatmap, { HeatmapData } from "../components/blocks/heatmap";

const INSTALL_COMMAND =
  "npx shadcn@latest add https://ui.8starlabs.com/r/heatmap.json";

function generateData(endDate: Date): HeatmapData {
  const data: HeatmapData = [];
  const curr = new Date(endDate);
  curr.setFullYear(curr.getFullYear() - 1);
  while (curr <= endDate) {
    const dateKey = `${curr.getFullYear()}-${String(curr.getMonth() + 1).padStart(2, "0")}-${String(curr.getDate()).padStart(2, "0")}`;
    const d = curr.getDay();
    const isWeekday = d > 0 && d < 6;
    const val = isWeekday
      ? random(`${dateKey}-weekday-active`) < 0.65
        ? Math.floor(random(`${dateKey}-weekday-value`) * 8) + 1
        : 0
      : random(`${dateKey}-weekend-active`) < 0.2
        ? Math.floor(random(`${dateKey}-weekend-value`) * 3) + 1
        : 0;
    if (val > 0) {
      data.push({
        date: dateKey,
        value: val,
      });
    }
    curr.setDate(curr.getDate() + 1);
  }
  return data;
}

const END = new Date("2025-03-01");
const START = new Date(END);
START.setFullYear(START.getFullYear() - 1);

// One distinct palette per cycle — cycles every beat
const PALETTES = [
  ["#e9d5ff", "#c084fc", "#a855f7", "#7c3aed"], // purple
  ["#fed7aa", "#fb923c", "#ea580c", "#c2410c"], // orange
  ["#bbf7d0", "#4ade80", "#16a34a", "#14532d"], // green
  ["#fef08a", "#facc15", "#ca8a04", "#854d0e"], // yellow
  ["#bfdbfe", "#60a5fa", "#2563eb", "#1e3a8a"], // blue
];

export const HeatmapScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const data = useMemo(() => generateData(END), []);

  // Cycle palette every beat — fast flash through all themes
  const paletteIdx = Math.floor(frame / BEAT) % PALETTES.length;
  const colorScale = PALETTES[paletteIdx];

  // Headline — beat 0
  const headSp = spring({
    frame,
    fps,
    config: { damping: 20, stiffness: 280 },
  });
  const headOp = interpolate(headSp, [0, 0.25, 1], [0, 1, 1]);
  const headY = interpolate(headSp, [0, 1], [28, 0]);

  // 3D card — beat 0
  const cardSp = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 150 },
  });
  const cardRotX = interpolate(cardSp, [0, 1], [26, 4]);
  const cardSc = interpolate(cardSp, [0, 1], [0.86, 1]);
  const cardOp = interpolate(cardSp, [0, 0.18, 1], [0, 1, 1]);
  const cardY = interpolate(cardSp, [0, 1], [100, 0]);

  return (
    <AbsoluteFill
      style={{
        background: "#f0f0f2",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Sequence
        from={SWIPE_SFX_FROM}
        durationInFrames={SWIPE_SFX_FRAMES}
        layout="none"
      >
        <Audio
          src={staticFile("sfx-swipe.mp3")}
          volume={0.55}
          trimBefore={SWIPE_SFX_TRIM_BEFORE}
        />
      </Sequence>
      {/* <Sequence
        from={POP_SFX_FROM}
        durationInFrames={POP_SFX_FRAMES}
        layout="none"
      >
        <Audio src={staticFile("sfx-pop.mp3")} volume={0.4} />
      </Sequence> */}

      {/* Headline */}
      <div
        style={{
          opacity: headOp,
          transform: `translateY(${headY}px)`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          marginBottom: 30,
        }}
      >
        <div
          style={{
            fontFamily: inter,
            fontSize: 52,
            fontWeight: 700,
            letterSpacing: "-0.04em",
            color: "#1d1d1f",
            lineHeight: 1,
          }}
        >
          A year at a glance.
        </div>
      </div>

      {/* 3D floating card */}
      <div style={{ perspective: 1400 }}>
        <div
          className="rainbow-shimmer-outline"
          style={{
            opacity: cardOp,
            transform: `translateY(${cardY}px) rotateX(${cardRotX}deg) scale(${cardSc})`,
            transformStyle: "preserve-3d",
            ["--rainbow-border" as string]: "2px",
            ["--rainbow-speed" as string]: "4.6s",
            background: "#ffffff",
            borderRadius: 32,
            padding: "48px 56px",
            boxShadow: `
              0 80px 220px rgba(0,0,0,0.22),
              0 30px 70px rgba(0,0,0,0.13),
              0 8px 20px rgba(0,0,0,0.07),
              0 0 0 1px rgba(0,0,0,0.04),
              inset 0 1px 0 rgba(255,255,255,0.9)
            `,
          }}
        >
          <Heatmap
            data={data}
            startDate={START}
            endDate={END}
            cellSize={16}
            gap={3}
            colorMode="discrete"
            colorScale={colorScale}
          />
        </div>
      </div>

      {/* Component name + install command */}
      <div
        style={{
          marginTop: 36,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 10,
        }}
      >
        <div
          style={{
            fontFamily: inter,
            fontSize: 20,
            fontWeight: 600,
            color: "#4a4a4f",
            letterSpacing: "-0.01em",
          }}
        >
          heatmap
        </div>
        <div
          style={{
            fontFamily: "ui-monospace, 'SF Mono', Menlo, monospace",
            fontSize: 16,
            color: "#dbeafe",
            background: "rgba(13,18,30,0.86)",
            border: "1px solid rgba(148,163,184,0.35)",
            borderRadius: 10,
            padding: "8px 14px",
          }}
        >
          {INSTALL_COMMAND}
        </div>
      </div>
    </AbsoluteFill>
  );
};
