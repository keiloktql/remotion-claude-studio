import React from "react";
import {
  AbsoluteFill,
  Easing,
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
  SWIPE_SFX_FRAMES,
  SWIPE_SFX_FROM,
  TYPE_SFX_TRIM_BEFORE,
} from "../beatUtils";

const COMPONENTS = [
  "flip-clock",
  "heatmap",
  "status-indicator",
  "partition-bar",
  "timeline",
];

const CMD_PREFIX = "npx shadcn@latest add ";
const CMD_URL_BASE = "https://ui.8starlabs.com/r/";
const CMD_SUFFIX = ".json";

export const InstallScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const compIdx = Math.floor(frame / (BEAT * 2)) % COMPONENTS.length;
  const compName = COMPONENTS[compIdx];
  const fullCmd = `${CMD_PREFIX}${CMD_URL_BASE}${compName}${CMD_SUFFIX}`;

  // Typewriter: beat 1 → beat 3
  const charCount = Math.floor(
    interpolate(frame, [BEAT, BEAT * 3], [0, fullCmd.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.quad),
    }),
  );
  const typedText = fullCmd.slice(0, charCount);
  const showCursor = frame < BEAT * 4;

  // Headline — beat 0
  const headSp = spring({
    frame,
    fps,
    config: { damping: 20, stiffness: 280 },
  });
  const headOp = interpolate(headSp, [0, 0.25, 1], [0, 1, 1]);
  const headY = interpolate(headSp, [0, 1], [28, 0]);

  // 3D terminal card — beat 0
  const cardSp = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 150 },
  });
  const cardRotX = interpolate(cardSp, [0, 1], [26, 4]);
  const cardSc = interpolate(cardSp, [0, 1], [0.86, 1]);
  const cardOp = interpolate(cardSp, [0, 0.18, 1], [0, 1, 1]);
  const cardY = interpolate(cardSp, [0, 1], [100, 0]);

  // Badge row — beat 4
  const badgeSp = spring({
    frame: frame - BEAT * 4,
    fps,
    config: { damping: 22, stiffness: 260 },
  });
  const badgeOp = interpolate(badgeSp, [0, 0.4, 1], [0, 1, 1]);
  const badgeY = interpolate(badgeSp, [0, 1], [14, 0]);

  const renderCommand = () => {
    const prefix = typedText.slice(0, Math.min(CMD_PREFIX.length, charCount));
    const rest =
      charCount > CMD_PREFIX.length ? typedText.slice(CMD_PREFIX.length) : "";

    const baseLen = CMD_URL_BASE.length;
    const urlBase = rest.slice(0, Math.min(baseLen, rest.length));
    const nameAndSuffix = rest.length > baseLen ? rest.slice(baseLen) : "";
    const suffixStart = nameAndSuffix.indexOf(".json");
    const namePart =
      suffixStart >= 0 ? nameAndSuffix.slice(0, suffixStart) : nameAndSuffix;
    const sufPart = suffixStart >= 0 ? nameAndSuffix.slice(suffixStart) : "";

    return (
      <span>
        <span style={{ color: "#e2e8f0" }}>{prefix}</span>
        <span style={{ color: "#94a3b8" }}>{urlBase}</span>
        <span style={{ color: "#f1f5f9", fontWeight: 600 }}>{namePart}</span>
        <span style={{ color: "#94a3b8" }}>{sufPart}</span>
        {showCursor && (
          <span
            style={{
              display: "inline-block",
              width: 2,
              height: "1.1em",
              background: "#e2e8f0",
              verticalAlign: "middle",
              marginLeft: 2,
              borderRadius: 1,
              opacity: Math.floor(frame / 6) % 2 === 0 ? 1 : 0,
            }}
          />
        )}
      </span>
    );
  };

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
        <Audio src={staticFile("sfx-swipe.mp3")} volume={0.55} />
      </Sequence>
      <Sequence from={BEAT} durationInFrames={BEAT * 2} layout="none">
        <Audio
          src={staticFile("sfx-type.mp3")}
          volume={0.4}
          trimBefore={TYPE_SFX_TRIM_BEFORE}
        />
      </Sequence>

      {/* Headline */}
      <div
        style={{
          opacity: headOp,
          transform: `translateY(${headY}px)`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          marginBottom: 40,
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
            textAlign: "center",
          }}
        >
          One command to get started.
        </div>
      </div>

      {/* 3D terminal */}
      <div style={{ perspective: 1400 }}>
        <div
          className="rainbow-shimmer-outline"
          style={{
            opacity: cardOp,
            transform: `translateY(${cardY}px) rotateX(${cardRotX}deg) scale(${cardSc})`,
            transformStyle: "preserve-3d",
            ["--rainbow-border" as string]: "2px",
            ["--rainbow-speed" as string]: "4.6s",
            width: 920,
            borderRadius: 22,
            overflow: "hidden",
            boxShadow: `
              0 80px 220px rgba(0,0,0,0.30),
              0 30px 70px rgba(0,0,0,0.18),
              0 8px 20px rgba(0,0,0,0.10),
              0 0 0 1px rgba(0,0,0,0.12),
              inset 0 1px 0 rgba(255,255,255,0.06)
            `,
          }}
        >
          {/* Chrome */}
          <div
            style={{
              background: "#1e1e2e",
              padding: "14px 20px",
              display: "flex",
              alignItems: "center",
              gap: 14,
              borderBottom: "1px solid rgba(255,255,255,0.06)",
            }}
          >
            <div style={{ display: "flex", gap: 7 }}>
              {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
                <div
                  key={c}
                  style={{
                    width: 13,
                    height: 13,
                    borderRadius: "50%",
                    background: c,
                  }}
                />
              ))}
            </div>
            <span
              style={{
                fontFamily: inter,
                fontSize: 13,
                color: "rgba(255,255,255,0.28)",
                flex: 1,
                textAlign: "center",
              }}
            >
              Terminal
            </span>
          </div>

          {/* Body */}
          <div
            style={{
              background: "#0d0f18",
              padding: "32px 40px 40px",
              fontFamily: "ui-monospace, 'SF Mono', Menlo, monospace",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                marginBottom: 6,
              }}
            >
              <span style={{ color: "#a6e3a1", fontSize: 16 }}>❯</span>
              <span style={{ fontSize: 16, lineHeight: 1.6 }}>
                {renderCommand()}
              </span>
            </div>

            {charCount >= fullCmd.length && (
              <div
                style={{
                  marginTop: 16,
                  paddingTop: 16,
                  borderTop: "1px solid rgba(255,255,255,0.06)",
                  display: "flex",
                  flexDirection: "column",
                  gap: 5,
                }}
              >
                {[
                  { text: `Downloading ${compName}...` },
                  { text: "Installing dependencies..." },
                  { text: "Component added to your project." },
                ].map(({ text }, i) => {
                  const lineSp = spring({
                    frame: frame - BEAT * 3 - i * 3,
                    fps,
                    config: { damping: 22, stiffness: 280 },
                  });
                  return (
                    <div
                      key={i}
                      style={{
                        display: "flex",
                        gap: 12,
                        opacity: interpolate(lineSp, [0, 0.4, 1], [0, 1, 1]),
                        transform: `translateX(${interpolate(lineSp, [0, 1], [12, 0])}px)`,
                      }}
                    >
                      <span style={{ color: "#a6e3a1", fontSize: 14 }}>✓</span>
                      <span
                        style={{
                          color: "rgba(255,255,255,0.45)",
                          fontSize: 14,
                        }}
                      >
                        {text}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Badge row */}
      <div
        style={{
          opacity: badgeOp,
          transform: `translateY(${badgeY}px)`,
          marginTop: 36,
          display: "flex",
          gap: 8,
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        {COMPONENTS.map((name, i) => (
          <div
            className="rainbow-shimmer-outline"
            key={name}
            style={{
              ["--rainbow-border" as string]: "1.5px",
              ["--rainbow-speed" as string]: "3.8s",
              padding: "5px 14px",
              borderRadius: 100,
              background:
                i === compIdx
                  ? "rgba(255,255,255,0.18)"
                  : "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.16)",
            }}
          >
            <span
              style={{
                fontFamily: inter,
                fontSize: 12,
                fontWeight: 500,
                color: i === compIdx ? "#f8fafc" : "rgba(248,250,252,0.72)",
              }}
            >
              {name}
            </span>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
