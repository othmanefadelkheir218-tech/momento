// ── Which frames the home hero plays on DESKTOP ──
//   "v3" → (live) the newest video, /public/hero-frames-v3 (v3Frames.ts)
//   "v2" → the previous video (files deleted, see v2Frames.ts to bring them back)
//   "v1" → the first video, /public/hero-frames (v1Frames.ts)
// A new video always goes in a NEW folder: browsers keep the frames for a year (headers() in next.config.ts).
// To switch, change the value below. Phones are not affected: they show one still picture
// (MOBILE_HERO_IMAGE in hero/HomeHero.tsx).
import { HERO_FRAMES_V1 } from "./v1Frames";
import { HERO_FRAMES_V2 } from "./v2Frames";
import { HERO_FRAMES_V3 } from "./v3Frames";
import type { HeroFrameSet } from "./types";

type Version = "v1" | "v2" | "v3";
const HERO_FRAMES_VERSION: Version = "v3";

const SETS: Record<Version, HeroFrameSet> = { v1: HERO_FRAMES_V1, v2: HERO_FRAMES_V2, v3: HERO_FRAMES_V3 };

export const HERO_FRAMES = SETS[HERO_FRAMES_VERSION];

export const heroFrameSrc = (i: number) => `${HERO_FRAMES.folder}/frame_${String(i).padStart(6, "0")}.webp`;

export type { Camera, HeroFrameSet } from "./types";
