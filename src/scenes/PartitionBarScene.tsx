import React from "react";
import {
  AbsoluteFill,
  interpolate,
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
  POP_SFX_FRAMES,
  SWIPE_SFX_FRAMES,
  SWIPE_SFX_FROM,
  POP_SFX_FROM,
  SWIPE_SFX_TRIM_BEFORE,
} from "../beatUtils";
import PartitionBar, {
  PartitionBarSegment,
} from "../components/blocks/partition-bar";

const INSTALL_COMMAND =
  "npx shadcn@latest add https://ui.8starlabs.com/r/partition-bar.json";

type SegmentVariant =
  | "default"
  | "secondary"
  | "destructive"
  | "outline"
  | "muted";

const segmentLabels = ["TypeScript", "React", "CSS", "Tests", "Other"];

const valuePatterns: number[][] = [
  [44, 24, 14, 11, 7],
  [36, 18, 22, 16, 8],
  [50, 16, 12, 14, 8],
  [31, 30, 15, 12, 12],
  [41, 20, 19, 9, 11],
  [34, 26, 16, 13, 11],
];

const artisticPalettes: string[][] = [
  ["#0B132B", "#1C2541", "#3A506B", "#5BC0BE", "#CDEDF6"],
  ["#2B2D42", "#8D99AE", "#EF233C", "#D90429", "#EDF2F4"],
  ["#1A1423", "#372549", "#774C60", "#B75D69", "#EACDC2"],
  ["#2D3047", "#419D78", "#E0A458", "#C04ABC", "#E7E247"],
  ["#1F2041", "#4B3F72", "#FFC857", "#119DA4", "#19647E"],
  ["#0E1116", "#1F2A44", "#355C7D", "#F8B195", "#F67280"],
];

const variantCycle: SegmentVariant[] = [
  "default",
  "secondary",
  "muted",
  "outline",
  "destructive",
];

export const PartitionBarScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const beatShift = Math.floor(frame / BEAT) % variantCycle.length;

  const patternShift = Math.floor(frame / BEAT) % valuePatterns.length;
  const paletteShift = Math.floor(frame / BEAT) % artisticPalettes.length;
  const activePattern = valuePatterns[patternShift];
  const activePalette = artisticPalettes[paletteShift];

  const animatedSegments = segmentLabels.map((label, i) => ({
    label,
    value: activePattern[i],
    color: activePalette[i],
    variant: variantCycle[(i + beatShift) % variantCycle.length],
  }));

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
          Data at a glance.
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
            ["--rainbow-speed" as string]: "4.4s",
            background: "#ffffff",
            borderRadius: 32,
            padding: "52px 64px",
            width: 860,
            boxSizing: "border-box",
            boxShadow: `
              0 80px 220px rgba(0,0,0,0.22),
              0 30px 70px rgba(0,0,0,0.13),
              0 8px 20px rgba(0,0,0,0.07),
              0 0 0 1px rgba(0,0,0,0.04),
              inset 0 1px 0 rgba(255,255,255,0.9)
            `,
          }}
        >
          {/* Single bar row */}
          <PartitionBar size="lg" gap={3}>
            {animatedSegments.map((s) => (
              <PartitionBarSegment
                key={s.label}
                num={s.value}
                variant={s.variant}
                barColor={s.color}
              />
            ))}
          </PartitionBar>
        </div>
      </div>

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
          partition-bar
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
