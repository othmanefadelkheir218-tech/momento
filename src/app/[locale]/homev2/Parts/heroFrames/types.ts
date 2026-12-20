/** Camera move over the frames (see heroCamera.ts). */
export type Camera = {
    inStart: number; // zoom-in starts at this frame…
    inEnd: number; // …and is complete here
    outStart: number; // zoom-out starts at this frame…
    outEnd: number; // …and is back to the full scene here
    zoom: number; // how far in (1 = no zoom)
    focusX: number; // horizontal focus while zoomed (when there is no panX)
    focusY: number; // vertical focus while zoomed (1 = the bottom of the frame: the counter)
    /** Phones: [frame, focusX] points the camera pans through (replaces focusX). */
    panX?: [number, number][];
};

/** One set of hero frames (a video cut into numbered pictures). */
export type HeroFrameSet = {
    /** Folder in /public; files are frame_000000.webp, frame_000001.webp, … */
    folder: string;
    count: number;
    /** Size of one frame in pixels. */
    width: number;
    height: number;
    /** Pixels never drawn on the right edge (a dark strip in some videos). */
    trimRight: number;
    /** Tiny blurred copy of frame 0 (data URL), shown instantly while the real frame 0 loads. */
    blur: string;
    /** Desktop camera move (zoom / pan) while the frames play. */
    cameraDesktop: Camera;
};
