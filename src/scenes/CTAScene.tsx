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
import { BEAT, SWIPE_SFX_FRAMES, SWIPE_SFX_FROM } from "../beatUtils";

export const CTAScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const h1Sp = spring({ frame, fps, config: { damping: 18, stiffness: 340 } });
  const h1Y = interpolate(h1Sp, [0, 1], [40, 0]);
  const h1Op = interpolate(h1Sp, [0, 0.25, 1], [0, 1, 1]);

  const domSp = spring({
    frame: frame - BEAT,
    fps,
    config: { damping: 20, stiffness: 300 },
  });
  const domY = interpolate(domSp, [0, 1], [20, 0]);
  const domOp = interpolate(domSp, [0, 0.25, 1], [0, 1, 1]);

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

      <div
        style={{
          opacity: h1Op,
          transform: `translateY(${h1Y}px)`,
          fontFamily: inter,
          fontSize: 96,
          fontWeight: 700,
          letterSpacing: "-0.05em",
          color: "#1d1d1f",
          lineHeight: 1,
          marginBottom: 20,
          textAlign: "center",
        }}
      >
        Start building.
      </div>

      <div
        style={{
          opacity: domOp,
          transform: `translateY(${domY}px)`,
          fontFamily: inter,
          fontSize: 32,
          fontWeight: 400,
          letterSpacing: "-0.02em",
          color: "#aeaeb2",
        }}
      >
        ui.8starlabs.com
      </div>
    </AbsoluteFill>
  );
};
