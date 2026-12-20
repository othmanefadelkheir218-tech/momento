// ── Which frames the home hero plays on DESKTOP ──
//   "v2" → (live) the new video, /public/hero-frames-v2 (v2Frames.ts)
//   "v1" → the previous video, /public/hero-frames (v1Frames.ts)
// To switch, change the value below. Phones are not affected: they show one still picture
// (MOBILE_HERO_IMAGE in hero/HomeHero.tsx).
import { HERO_FRAMES_V1 } from "./v1Frames";
import { HERO_FRAMES_V2 } from "./v2Frames";

const HERO_FRAMES_VERSION = "v2" as "v1" | "v2";

export const HERO_FRAMES = HERO_FRAMES_VERSION === "v2" ? HERO_FRAMES_V2 : HERO_FRAMES_V1;

export const heroFrameSrc = (i: number) => `${HERO_FRAMES.folder}/frame_${String(i).padStart(6, "0")}.webp`;

export type { Camera, HeroFrameSet } from "./types";
