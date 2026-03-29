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
  POP_SFX_FRAMES,
  SWIPE_SFX_FRAMES,
  SWIPE_SFX_FROM,
  SWIPE_SFX_TRIM_BEFORE,
  TYPE_SFX_TRIM_BEFORE,
  INTRO_FRAMES,
} from "../beatUtils";

const LockIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
    <rect x="5" y="11" width="14" height="10" rx="2" fill="rgba(0,0,0,0.4)" />
    <path
      d="M8 11V7a4 4 0 0 1 8 0v4"
      stroke="rgba(0,0,0,0.4)"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

export const IntroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const introDuration = INTRO_FRAMES;
  const typeStart = Math.round(BEAT * 0.6);
  const typeEnd = Math.round(introDuration * 0.3);
  const quickLoadStart = typeEnd + 4;
  const quickLoadEnd = quickLoadStart + Math.round(BEAT * 0.95);
  const detailsStart = quickLoadEnd + 4;
  const detailsEnd = introDuration - Math.round(BEAT * 0.2);
  const dropPrepStart = introDuration - BEAT * 2;

  const barEntry = spring({
    frame,
    fps,
    config: { damping: 24, stiffness: 120 },
  });

  const rotateY = interpolate(barEntry, [0, 1], [-34, 0]);
  const tx = interpolate(barEntry, [0, 1], [-360, 0]);
  const scaleVal = interpolate(barEntry, [0, 1], [0.9, 1]);
  const entryOp = interpolate(barEntry, [0, 0.2, 1], [0, 1, 1]);

  const urlText = "ui.8starlabs.com";
  const charCount = Math.floor(
    interpolate(frame, [typeStart, typeEnd], [0, urlText.length + 0.001], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.quad),
    }),
  );
  const typedUrl = urlText.slice(0, charCount);
  const showCursor = frame < quickLoadStart;

  const searchOpacity = interpolate(frame, [0, detailsStart], [0.24, 0.16], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const loadingProgress = interpolate(
    frame,
    [quickLoadStart, quickLoadEnd],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    },
  );
  const loadingPercent = Math.round(loadingProgress * 100);

  const loadingVisibility = interpolate(
    frame,
    [quickLoadStart - 2, quickLoadStart + 6, quickLoadEnd, quickLoadEnd + 8],
    [0, 1, 1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );
  const loadingY = interpolate(frame, [quickLoadStart, quickLoadEnd], [16, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const detailsOp = interpolate(
    frame,
    [detailsStart, detailsStart + 8],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const detailsY = interpolate(
    frame,
    [detailsStart, detailsStart + BEAT],
    [22, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const featureItems = [
    "Build uncommon UI, faster.",
    "Niche components for real product edge.",
    "Registry-first install, zero package friction.",
    "MCP-ready for AI-assisted component discovery.",
    "Open-source and built on shadcn/ui.",
  ];

  const scrollProgress = interpolate(
    frame,
    [detailsStart, detailsEnd],
    [0, featureItems.length - 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    },
  );

  const rowHeight = 112;
  const rowGap = 14;
  const rowStride = rowHeight + rowGap;
  const contentOffset = -scrollProgress * rowStride;

  const loaderCircumference = 2 * Math.PI * 22;
  const loaderOffset = loaderCircumference * (1 - loadingProgress);

  const tagSp = spring({
    frame: frame - dropPrepStart,
    fps,
    config: { damping: 22, stiffness: 300 },
  });
  const tagOp = interpolate(tagSp, [0, 0.4, 1], [0, 1, 1]);
  const tagY = interpolate(tagSp, [0, 1], [18, 0]);

  const readyOp = interpolate(
    frame,
    [dropPrepStart, introDuration - BEAT, introDuration],
    [0, 1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );
  const readySc = interpolate(
    frame,
    [dropPrepStart, introDuration - BEAT],
    [0.92, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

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
      <Sequence
        from={typeStart}
        durationInFrames={typeEnd - typeStart + Math.round(BEAT * 0.4)}
        layout="none"
      >
        <Audio
          src={staticFile("sfx-type.mp3")}
          volume={0.4}
          trimBefore={TYPE_SFX_TRIM_BEFORE}
        />
      </Sequence>
      {/* <Sequence
        from={quickLoadStart}
        durationInFrames={POP_SFX_FRAMES}
        layout="none"
      >
        <Audio src={staticFile("sfx-pop.mp3")} volume={0.35} />
      </Sequence> */}

      {/* Perspective wrapper */}
      <div style={{ perspective: 1400, perspectiveOrigin: "50% 50%" }}>
        {/* URL Bar */}
        <div
          className="rainbow-shimmer-outline"
          style={{
            opacity: entryOp,
            transform: `translateX(${tx}px) rotateY(${rotateY}deg) scale(${scaleVal})`,
            transformStyle: "preserve-3d",
            ["--rainbow-border" as string]: "2px",
            ["--rainbow-speed" as string]: "4.8s",
            width: 1480,
            background: "#ffffff",
            borderRadius: 28,
            border: "1px solid rgba(0,0,0,0.07)",
            boxShadow: `
              0 50px 140px rgba(0,0,0,0.12),
              0 20px 40px rgba(0,0,0,0.07),
              0 4px 12px rgba(0,0,0,0.04),
              inset 0 1px 0 rgba(255,255,255,1)
            `,
            padding: "32px 48px",
            display: "flex",
            alignItems: "center",
            gap: 24,
          }}
        >
          {/* Traffic lights */}
          <div style={{ display: "flex", gap: 8, flexShrink: 0 }}>
            {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
              <div
                key={c}
                style={{
                  width: 14,
                  height: 14,
                  borderRadius: "50%",
                  background: c,
                  opacity: 0.7,
                }}
              />
            ))}
          </div>

          {/* Lock */}
          <div style={{ flexShrink: 0 }}>
            <LockIcon />
          </div>

          {/* URL */}
          <div
            style={{
              fontFamily: `${inter}, ui-monospace, monospace`,
              fontSize: 54,
              fontWeight: 500,
              letterSpacing: "-0.03em",
              lineHeight: 1,
              display: "flex",
              alignItems: "center",
              flex: 1,
              overflow: "hidden",
            }}
          >
            <span style={{ color: "rgba(0,0,0,0.22)", flexShrink: 0 }}>
              https://
            </span>
            <span style={{ color: "#1d1d1f" }}>{typedUrl}</span>
            {showCursor && (
              <span
                style={{
                  display: "inline-block",
                  width: 3,
                  height: "0.85em",
                  background: "#1d1d1f",
                  borderRadius: 2,
                  marginLeft: 3,
                  verticalAlign: "middle",
                  opacity: Math.floor(frame / 5) % 2 === 0 ? 1 : 0,
                }}
              />
            )}
          </div>

          {/* Refresh icon */}
          <div
            style={{
              flexShrink: 0,
              opacity: searchOpacity,
            }}
          >
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#1d1d1f"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <polyline points="1 4 1 10 7 10" />
              <path d="M3.51 15a9 9 0 1 0 .49-3.5" />
            </svg>
          </div>
        </div>
      </div>

      <div
        className="rainbow-shimmer-outline"
        style={{
          opacity: loadingVisibility,
          transform: `translateY(${loadingY}px)`,
          ["--rainbow-border" as string]: "1.5px",
          ["--rainbow-speed" as string]: "4.2s",
          marginTop: 24,
          marginBottom: 16,
          display: "inline-flex",
          alignItems: "center",
          gap: 12,
          padding: "10px 16px",
          borderRadius: 999,
          background: "rgba(255,255,255,0.92)",
          border: "1px solid rgba(0,0,0,0.08)",
          boxShadow: "0 8px 26px rgba(0,0,0,0.08)",
        }}
      >
        <svg width="52" height="52" viewBox="0 0 52 52" fill="none">
          <circle
            cx="26"
            cy="26"
            r="22"
            stroke="rgba(0,0,0,0.10)"
            strokeWidth="4"
          />
          <circle
            cx="26"
            cy="26"
            r="22"
            stroke="#1d1d1f"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray={loaderCircumference}
            strokeDashoffset={loaderOffset}
            transform="rotate(-90 26 26)"
          />
        </svg>
        <div>
          <div
            style={{
              fontFamily: inter,
              fontSize: 11,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "rgba(0,0,0,0.45)",
            }}
          >
            Loading Registry
          </div>
          <div
            style={{
              fontFamily: `${inter}, ui-monospace, monospace`,
              fontSize: 16,
              fontWeight: 600,
              color: "#1d1d1f",
              marginTop: 1,
            }}
          >
            @8starlabs-ui {loadingPercent}%
          </div>
        </div>
      </div>

      <div
        style={{
          opacity: detailsOp,
          transform: `translateY(${detailsY}px)`,
          width: 1360,
          height: rowHeight * 2,
          overflow: "hidden",
          maskImage:
            "linear-gradient(to bottom, transparent 0%, black 18%, black 82%, transparent 100%)",
        }}
      >
        <div
          style={{
            transform: `translateY(${contentOffset}px)`,
            display: "grid",
            gap: 14,
          }}
        >
          {featureItems.map((item, i) => {
            const dist = Math.abs(i - scrollProgress);
            const focusOp = interpolate(dist, [0, 0.8, 1.6], [1, 0.48, 0.18], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            const focusSc = interpolate(dist, [0, 1.4], [1, 0.88], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            return (
              <div
                key={item}
                style={{
                  opacity: focusOp,
                  transform: `scale(${focusSc})`,
                  height: rowHeight,
                  display: "flex",
                  alignItems: "center",
                }}
              >
                <span
                  style={{
                    fontFamily: inter,
                    fontSize: 70,
                    fontWeight: 700,
                    lineHeight: 1,
                    letterSpacing: "-0.045em",
                    color: "#1d1d1f",
                  }}
                >
                  {item}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
