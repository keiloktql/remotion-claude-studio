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
import FlipClock from "../components/blocks/flip-clock";

const INSTALL_COMMAND =
  "npx shadcn@latest add https://ui.8starlabs.com/r/flip-clock.json";

type FlipVariant = "ocean" | "cobalt" | "mint" | "amber" | "violet";

export const FlipClockScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const variantCycle: {
    variant: FlipVariant;
    cardBg: string;
    cardBorder: string;
    cardGlow: string;
  }[] = [
    {
      variant: "ocean",
      cardBg: "#f0fbff",
      cardBorder: "rgba(15,76,92,0.18)",
      cardGlow: "rgba(15,76,92,0.22)",
    },
    {
      variant: "cobalt",
      cardBg: "#f2f6ff",
      cardBorder: "rgba(30,58,138,0.18)",
      cardGlow: "rgba(30,58,138,0.22)",
    },
    {
      variant: "mint",
      cardBg: "#effdfa",
      cardBorder: "rgba(15,118,110,0.18)",
      cardGlow: "rgba(15,118,110,0.22)",
    },
    {
      variant: "amber",
      cardBg: "#fff8ee",
      cardBorder: "rgba(146,64,14,0.18)",
      cardGlow: "rgba(146,64,14,0.2)",
    },
    {
      variant: "violet",
      cardBg: "#f7f3ff",
      cardBorder: "rgba(91,33,182,0.18)",
      cardGlow: "rgba(91,33,182,0.22)",
    },
  ];
  const beatShift = Math.floor(frame / BEAT) % variantCycle.length;
  const activeTone = variantCycle[beatShift];

  const totalSeconds = Math.floor(frame / fps) + 12 * 3600;
  const hours = Math.floor(totalSeconds / 3600) % 24;
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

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
          Time, beautifully displayed.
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
            background: `linear-gradient(170deg, ${activeTone.cardBg} 0%, #ffffff 92%)`,
            borderRadius: 32,
            border: `1px solid ${activeTone.cardBorder}`,
            padding: "56px 72px",
            boxShadow: `
              0 80px 220px rgba(0,0,0,0.22),
              0 30px 70px rgba(0,0,0,0.13),
              0 8px 20px rgba(0,0,0,0.07),
              0 0 0 1px rgba(0,0,0,0.04),
              0 0 90px ${activeTone.cardGlow},
              inset 0 1px 0 rgba(255,255,255,0.9)
            `,
          }}
        >
          <FlipClock
            hours={hours}
            minutes={minutes}
            seconds={seconds}
            size="xl"
            variant={activeTone.variant}
          />
        </div>
      </div>

      {/* Sub text */}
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
          flip-clock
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
