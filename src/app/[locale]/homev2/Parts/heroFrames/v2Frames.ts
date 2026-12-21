// ── Hero frames v2 (previous video: the chefs, the Spéculoos cup, the cream pours and swirls) ──
// Not live. Its WebP files in /public/hero-frames-v2 were deleted (2026-12-21); to switch back, recreate
// them from /archive/hero_frames_2 (WebP q88, frame_000000 = ezgif-frame-001), then set
// HERO_FRAMES_VERSION = "v2" in ./index.ts.
// Files: /public/hero-frames-v2/frame_000000.webp … frame_000240.webp
// WebP q88 copies of /archive/hero_frames_2/ezgif-frame-001.jpg … 241.jpg (same pixels, 14 MB instead
// of 42 MB). File frame_000000 = ezgif-frame-001.
import type { HeroFrameSet } from "./types";

export const HERO_FRAMES_V2: HeroFrameSet = {
    folder: "/hero-frames-v2",
    count: 241,
    width: 768,
    height: 512,
    trimRight: 0, // clean edges, nothing to hide
    // tiny (32×21) blurred copy of frame 0, shown while the real frame 0 loads
    blur: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD//gAzSlBHIGNvbnZlcnRlZCB3aXRoIGh0dHBzOi8vZXpnaWYuY29tL3ZpZGVvLXRvLWpwZ//bAEMADQkKCwoIDQsKCw4ODQ8TIBUTEhITJxweFyAuKTEwLiktLDM6Sj4zNkY3LC1AV0FGTE5SU1IyPlphWlBgSlFST//bAEMBDg4OExETJhUVJk81LTVPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT//AABEIABUAIAMBIgACEQEDEQH/xAAfAAABBQEBAQEBAQAAAAAAAAAAAQIDBAUGBwgJCgv/xAC1EAACAQMDAgQDBQUEBAAAAX0BAgMABBEFEiExQQYTUWEHInEUMoGRoQgjQrHBFVLR8CQzYnKCCQoWFxgZGiUmJygpKjQ1Njc4OTpDREVGR0hJSlNUVVZXWFlaY2RlZmdoaWpzdHV2d3h5eoOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4eLj5OXm5+jp6vHy8/T19vf4+fr/xAAfAQADAQEBAQEBAQEBAAAAAAAAAQIDBAUGBwgJCgv/xAC1EQACAQIEBAMEBwUEBAABAncAAQIDEQQFITEGEkFRB2FxEyIygQgUQpGhscEJIzNS8BVictEKFiQ04SXxFxgZGiYnKCkqNTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqCg4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2dri4+Tl5ufo6ery8/T19vf4+fr/2gAMAwEAAhEDEQA/AJRbxNaKsCfeQg7DkP8AMOo6VJpN7Zw2reVZNAj7gZQAxOOOciqX2u8gUytZtHHFGWXJGCB6etS6drFpceb8hDMmXAhwXHcZrlqzvblR20qdk7stO0dxdwtMIrpOMSHKlfoDx7/yqDUEsFmWCY+a4x8qrjAzzk9ScfSsUXr2FsDDAzNuyNw7Vft5G1K9t3S2Qu0YYs54GBzUvmKVrFtIYkeIfOSE3LyMLk+4qCW+a3u3B807GJO2Tbk/lwKKKUio7lWXxASSBAyjoAJBx+a0ieJ3tWjVtPtpIxjAwQT9T3ooqopCep//2Q==",
    // No camera move: the frames are small (768px wide), so zooming in would make them blurry.
    cameraDesktop: { inStart: 0, inEnd: 0, outStart: 0, outEnd: 0, zoom: 1, focusX: 0.5, focusY: 0.5 },
};
