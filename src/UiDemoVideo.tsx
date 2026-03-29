import React from "react";
import { AbsoluteFill, staticFile } from "remotion";
import { TransitionSeries, springTiming } from "@remotion/transitions";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { flip } from "@remotion/transitions/flip";
import { Audio } from "@remotion/media";
import { IntroScene } from "./scenes/IntroScene";
import { FlipClockScene } from "./scenes/FlipClockScene";
import { HeatmapScene } from "./scenes/HeatmapScene";
import { PartitionBarScene } from "./scenes/PartitionBarScene";
import { InstallScene } from "./scenes/InstallScene";
import { CTAScene } from "./scenes/CTAScene";
import {
  SHORT_COMPONENT_FRAMES,
  GITHUB_SCENE_FRAMES,
  INTRO_FRAMES,
  CTA_FRAMES,
  TRANSITION_FRAMES,
  FPS,
} from "./beatUtils";

const T = TRANSITION_FRAMES;
const snappy = springTiming({
  config: { damping: 200, stiffness: 400 },
  durationInFrames: T,
});
const medium = springTiming({
  config: { damping: 160, stiffness: 300 },
  durationInFrames: T,
});

export const UiDemoVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: "#f5f5f7" }}>
      <Audio src={staticFile("music.mp3")} volume={0.7} trimBefore={FPS * 10} />

      <TransitionSeries>
        {/* 1 · Intro — hard cut into white */}
        <TransitionSeries.Sequence durationInFrames={INTRO_FRAMES}>
          <IntroScene />
        </TransitionSeries.Sequence>

        {/* 2 · Flip Clock */}
        <TransitionSeries.Sequence durationInFrames={SHORT_COMPONENT_FRAMES}>
          <FlipClockScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-right" })}
          timing={snappy}
        />

        {/* 3 · Heatmap */}
        <TransitionSeries.Sequence durationInFrames={GITHUB_SCENE_FRAMES}>
          <HeatmapScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={flip({ direction: "from-right" })}
          timing={medium}
        />

        {/* 4 · Partition Bar */}
        <TransitionSeries.Sequence durationInFrames={SHORT_COMPONENT_FRAMES}>
          <PartitionBarScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={snappy}
        />

        {/* 5 · Install */}
        <TransitionSeries.Sequence durationInFrames={SHORT_COMPONENT_FRAMES}>
          <InstallScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-left" })}
          timing={snappy}
        />

        {/* 6 · CTA */}
        <TransitionSeries.Sequence durationInFrames={CTA_FRAMES}>
          <CTAScene />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
