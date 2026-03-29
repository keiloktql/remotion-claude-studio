// Beat timing constants — calibrated for 97 BPM at 30 fps
export const FPS = 30;
export const BPM = 97;
export const BEAT = Math.round((60 / BPM) * FPS); // 19 frames per beat
export const BAR = BEAT * 4; // 76 frames per bar

// Shared SFX windows aligned to the current tempo
export const SWIPE_SFX_FRAMES = Math.round(BEAT * 2.5); // 46 frames
export const POP_SFX_FRAMES = Math.round(BEAT * 1.1); // 21 frames
export const SWIPE_SFX_FROM = 0; // start immediately for clear attack
export const SWIPE_SFX_TRIM_BEFORE = Math.round(FPS * 0.24); // skip 0.23s of swipe asset
export const TYPE_SFX_TRIM_BEFORE = FPS; // skip first 1.0s of typing asset
export const POP_SFX_FROM = Math.round(BEAT * 0.1); // 2 frames, snappier hit

// Scene durations — tight edit
export const INTRO_FRAMES = BAR * 2; // 152 ≈ 5.1 s (readable intro scroll)
export const SCENE_FRAMES = Math.round(BAR * 1.5); // 114 ≈ 3.8 s
export const SHORT_COMPONENT_FRAMES = Math.round(SCENE_FRAMES * 0.82); // 93 ≈ 3.1 s
export const GITHUB_SCENE_FRAMES = SCENE_FRAMES; // keep GitHub/heatmap longer
export const CTA_FRAMES = BAR * 2; // 152 ≈ 5.1 s
export const TRANSITION_FRAMES = BEAT; // 19 — one full beat

// 6 scenes: Intro, FlipClock, Heatmap, PartitionBar, Install, CTA
export const NUM_SCENES = 6;
export const NUM_TRANSITIONS = NUM_SCENES - 1;

// Total: 152 + 93*3 + 114 + 152 − 19*5 = 697 − 95 = 602 frames ≈ 20.1 s
export const TOTAL_FRAMES =
  INTRO_FRAMES +
  SHORT_COMPONENT_FRAMES * 3 +
  GITHUB_SCENE_FRAMES +
  CTA_FRAMES -
  TRANSITION_FRAMES * NUM_TRANSITIONS;
