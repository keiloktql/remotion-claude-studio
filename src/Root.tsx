import "./index.css";
import { Composition } from "remotion";
import { UiDemoVideo } from "./UiDemoVideo";
import { TOTAL_FRAMES, FPS } from "./beatUtils";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="UiDemoVideo"
        component={UiDemoVideo}
        durationInFrames={TOTAL_FRAMES}
        fps={FPS}
        width={1920}
        height={1080}
      />
    </>
  );
};
