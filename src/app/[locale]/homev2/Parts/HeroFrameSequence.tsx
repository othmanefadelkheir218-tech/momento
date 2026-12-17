"use client";

import { ReactNode, RefObject, useEffect, useRef } from "react";
import NextImage from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
    CAMERA_MOBILE,
    FOCUS_X_DESKTOP,
    FOCUS_X_FRAME0_MOBILE,
    FOCUS_X_MOBILE,
    FOCUS_Y,
    FULL_W,
    SRC_H,
    SRC_W,
    placeFrame,
} from "./heroCamera";

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

// ── Frames (/public/hero-frames/frame_000000.webp … frame_000360.webp) ──
// Where each frame is drawn (cover + camera zoom / pan) is in heroCamera.ts.
// WebP q82 copies of the original JPEG frames (same size, look the same): 47 MB instead of 87 MB.
// The original JPEGs are kept in /archive/heroSection (not served). To switch back, move that
// folder to /public/heroSection and use `/heroSection/frame_000000.jpeg` (same numbering) below.
const FRAME_COUNT = 361;
const frameSrc = (i: number) => `/hero-frames/frame_${String(i).padStart(6, "0")}.webp`;
// Desktop: how many frames download at the same time. Asking for all 361 at once filled the
// connection, so the rest of the page (product photos, fonts…) waited behind the hero.
const FRAME_DOWNLOADS_AT_ONCE = 6;

// Tiny (32×18) blurred copy of frame 0, inlined so the hero is never empty while loading.
const FRAME0_BLUR =
    "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAA0JCgsKCA0LCgsODg0PEyAVExISEyccHhcgLikxMC4pLSwzOko+MzZGNywtQFdBRkxOUlNSMj5aYVpQYEpRUk//2wBDAQ4ODhMREyYVFSZPNS01T09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT0//wAARCAASACADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwA0RVe3AeTcqlggxtIOOuav20drFfSLJZhpCM72weDnoO/vWXp7SeUywXCBWxglSQTj9KlN1ercggRukMnDZGQPTHauWUtLI9KMNbs1EEM9yXJiYbcrIBg/TbWPqdraz2hkgU71bOeOmPSpEjvo5YvL2Iit8yeuamv7e5g05RK4XJO/K4B9ADUJ67jaVthdDUDTGwB99/5VNd/LNGy8E5yR3oookVEyZZZSTmRz16say3uJ2RkaaQqCcAscCiinEUj/2Q==";

// ── Lighter frames for phones (/archive/heroSection-mobile) ──
// NOT USED right now: phones show one still picture (see `mobileImage` in HomeHero.tsx). The frames
// were moved out of /public to /archive/heroSection-mobile. To bring the phone video back, move
// that folder back to /public/heroSection-mobile and remove the `mobileImage` prop.
// A phone only ever shows a vertical strip of the frame, so phones download a pre-cut copy:
//  • only that strip: x = 470 → 1590 of the full frame (covers every phone up to a 0.8 width/height
//    screen, over the whole CAMERA_MOBILE zoom + pan range, see heroCamera.ts),
//  • scaled to 80% (896×858), JPEG q74,
//  • every 2nd frame only (frame_000000, 000002, …, 000360) — still ~4px of scroll per frame.
// 15 MB instead of 87 MB, and ~4× less to decode. Generated with PIL from /public/heroSection.
const MOBILE_STRIP = { x: 470, w: 1120 };
const MOBILE_STEP = 2;
const mobileFrameSrc = (i: number) => `/heroSection-mobile/frame_${String(i).padStart(6, "0")}.jpg`;

type Props = {
    /** Extra content layered on top of the frames (e.g. hero text). */
    children?: ReactNode;
    backgroundColor?: string;
    /** Ref to the wrapper around the picture, so the page can animate it (e.g. shrink it into a frame). */
    stageRef?: RefObject<HTMLDivElement | null>;
    /**
     * Phones only (< 768px): one still picture instead of the frame video. The scroll (pin + the
     * page's animations on the stage) stays the same; it simply always shows this one "frame".
     * Remove the prop to bring the frame video back on phones.
     */
    mobileImage?: string;
};

/**
 * Full-screen hero driven by scroll: the section is 2.5 screens tall (phones: 3.3), the picture
 * stays pinned and plays every frame over the first 1.2 screens of scroll (phones: 2).
 */
export default function HeroFrameSequence({ children, backgroundColor, stageRef, mobileImage }: Props) {
    const sectionRef = useRef<HTMLElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const placeholderRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const section = sectionRef.current;
        const canvas = canvasRef.current;
        if (!section || !canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const state = { p: 0 };
        let lastDrawn = "";
        let disposed = false;

        // ── Two ways to keep the frames ──
        //  • "full": plain <img> elements of the full frames, drawn straight onto the canvas (desktop).
        //  • "strip" (phones): the <img> way made phones stutter (measured ~10 fps): the browser can't
        //    keep 361 decoded full-size frames, so it decoded the JPEGs again ON THE MAIN THREAD at
        //    almost every draw, and the 87 MB download was far from done when people scrolled (frames
        //    "missing" on an iPhone). Phones now download the light pre-cut frames (MOBILE_STRIP:
        //    15 MB) as blobs and decode only the ones around the scroll position into ImageBitmaps,
        //    off the main thread, ahead of the scroll; far-away ones are dropped.
        //  A narrow screen that is very wide for its height (a small phone held sideways) needs more
        //  than the strip, so it uses "full" — checked on every resize.
        const images: HTMLImageElement[] = [];
        const blobs: (Blob | undefined)[] = [];
        const bitmaps = new Map<number, ImageBitmap>();
        const decoding = new Set<number>();
        let wanted = 0; // frame the scroll asks for
        let direction = 1; // last scroll direction (+1 down, -1 up): decode further ahead that way
        const AHEAD = 16;
        const BEHIND = 6;
        const KEEP_MARGIN = 6; // bitmaps are only dropped once this much further out than the window
        const MAX_DECODING = 3;
        // Does the strip contain everything this screen can show, over the whole camera move?
        const stripFits = (W: number, H: number) => {
            const fxs = CAMERA_MOBILE.panX ? CAMERA_MOBILE.panX.map(([, v]) => v) : [FOCUS_X_MOBILE];
            const fxMin = Math.min(...fxs);
            const fxMax = Math.max(...fxs);
            for (const z of [1, CAMERA_MOBILE.zoom]) {
                const vw = Math.min(FULL_W, W / (Math.max(W / FULL_W, H / SRC_H) * z)); // visible width
                if ((FULL_W - vw) * fxMin < MOBILE_STRIP.x) return false;
                if ((FULL_W - vw) * fxMax + vw > MOBILE_STRIP.x + MOBILE_STRIP.w) return false;
            }
            return true;
        };
        const canStrip = typeof createImageBitmap === "function";
        let mode: "full" | "strip" = "full";

        // Load frame 0 first so the hero shows immediately, then the rest coarse-to-fine:
        // every 16th frame, then every 8th, 4th, 2nd, then all. Wherever the user scrolls to,
        // a frame close to it is ready early, instead of only the beginning of the sequence.
        const loadOrder = (step: number) => {
            const order: number[] = [0];
            const queued = new Set<number>([0]);
            for (const s of [16, 8, 4, 2, 1]) {
                if (s < step) break;
                for (let i = 0; i < FRAME_COUNT; i += s) {
                    if (!queued.has(i)) {
                        queued.add(i);
                        order.push(i);
                    }
                }
            }
            const last = Math.floor((FRAME_COUNT - 1) / step) * step;
            if (!queued.has(last)) order.splice(1, 0, last);
            return order;
        };

        // Phones with a still picture (mobileImage): no frames to load or draw.
        const stillOnPhone = () => !!mobileImage && window.innerWidth < 768;

        const abort = new AbortController();
        let fullStarted = false;
        const startFull = () => {
            if (fullStarted) return;
            fullStarted = true;
            for (let i = 0; i < FRAME_COUNT; i++) {
                const im = new Image();
                im.decoding = "async";
                // redraws only if this frame is now the closest one to the current position
                im.onload = () => render();
                images[i] = im;
            }
            // frame 0 first, then the rest a few at a time (coarse-to-fine order)
            const [, ...rest] = loadOrder(1);
            const loadNext = () => {
                const i = rest.shift();
                if (i === undefined || disposed) return;
                const im = images[i];
                // low priority: the pictures of the page itself (sections below) are served first
                im.fetchPriority = "low";
                im.onload = () => {
                    render();
                    loadNext();
                };
                im.onerror = () => loadNext();
                im.src = frameSrc(i);
            };
            images[0].onload = () => {
                render();
                for (let k = 0; k < FRAME_DOWNLOADS_AT_ONCE; k++) loadNext();
            };
            images[0].src = frameSrc(0);
        };

        let stripStarted = false;
        const startStrip = () => {
            if (stripStarted) return;
            stripStarted = true;
            // download a few at a time, in coarse-to-fine order; pump() decodes the ones near the scroll
            const queue = loadOrder(MOBILE_STEP);
            const fetchNext = async (): Promise<void> => {
                const i = queue.shift();
                if (i === undefined || disposed) return;
                try {
                    const res = await fetch(mobileFrameSrc(i), { signal: abort.signal });
                    if (res.ok) {
                        blobs[i] = await res.blob();
                        if (Math.abs(i - wanted) <= AHEAD + BEHIND) pump();
                    }
                } catch {
                    if (disposed) return;
                }
                return fetchNext();
            };
            for (let k = 0; k < 6; k++) fetchNext();
        };

        const dropAllBitmaps = () => {
            bitmaps.forEach((b) => b.close());
            bitmaps.clear();
        };

        const resize = () => {
            if (stillOnPhone()) return;
            // Phones: 1.5× is enough — a phone shows only a ~500px-wide slice of the frame, enlarged,
            // so more canvas pixels add no detail, only cost.
            const W0 = canvas.clientWidth;
            const H0 = canvas.clientHeight;
            const nextMode = canStrip && window.innerWidth < 768 && stripFits(W0, H0) ? "strip" : "full";
            const dpr = Math.min(window.devicePixelRatio || 1, nextMode === "strip" ? 1.5 : 2);
            const W = Math.round(W0 * dpr);
            const H = Math.round(H0 * dpr);
            // Only touch the canvas size when it really changes: setting it (even to the same value)
            // WIPES the canvas. On iPhones, the address bar hiding on the first scroll fires "resize"
            // while ScrollTrigger is refreshing (no drawing allowed) → the hero went blank (cream).
            const sizeChanged = canvas.width !== W || canvas.height !== H;
            if (sizeChanged) {
                canvas.width = W;
                canvas.height = H;
            }
            if (nextMode !== mode) {
                mode = nextMode;
                if (mode === "full") dropAllBitmaps();
            }
            if (mode === "strip") startStrip();
            else startFull();
            pump();
            if (sizeChanged) lastDrawn = "";
            render();
        };

        // ── Phones: decode the frames that will be needed next ──
        // The animation trails the finger (scrub 0.5): the scroll position already tells which frame
        // it is heading to (`target`). When the user scrolls fast, decoding one frame after the other
        // from the current one falls behind for good (it keeps decoding frames already passed). So
        // frames are decoded spread out between the current frame and the target first — the
        // animation then always has a recent frame to show — and the gaps are filled after.
        const MAX_BITMAPS = 36; // ~3 MB each
        let target = 0;
        const snap = (i: number) => Math.floor(i / MOBILE_STEP) * MOBILE_STEP;
        const range = () => {
            const dir = target === wanted ? direction : Math.sign(target - wanted);
            const lo = Math.min(wanted, target) - (dir > 0 ? BEHIND : AHEAD);
            const hi = Math.max(wanted, target) + (dir > 0 ? AHEAD : BEHIND);
            return { dir, lo: lo - KEEP_MARGIN, hi: hi + KEEP_MARGIN };
        };
        const pump = () => {
            if (mode !== "strip" || disposed) return;
            const { dir, lo, hi } = range();
            // order of need: the frame at/before the current one → evenly spread up to the target →
            // the rest, nearest first (ahead of the scroll first)
            const raw: number[] = [snap(wanted)];
            const dist = Math.abs(target - wanted);
            if (dist > MOBILE_STEP) {
                const spacing = Math.max(MOBILE_STEP, snap(Math.ceil(dist / 6)));
                for (let d = spacing; d < dist; d += spacing) raw.push(snap(wanted + dir * d));
                raw.push(snap(target));
            }
            for (let d = MOBILE_STEP; d <= dist + AHEAD; d += MOBILE_STEP) {
                raw.push(snap(wanted) + d * dir);
                if (d <= BEHIND) raw.push(snap(wanted) - d * dir);
            }
            const order = [...new Set(raw)].filter((i) => i >= 0 && i < FRAME_COUNT).slice(0, MAX_BITMAPS);
            // free what is no longer needed (out of the range, or past the MAX_BITMAPS most needed)
            const needed = new Set(order);
            bitmaps.forEach((b, i) => {
                if (i < lo || i > hi || (bitmaps.size > MAX_BITMAPS - MAX_DECODING && !needed.has(i))) {
                    b.close();
                    bitmaps.delete(i);
                }
            });
            for (const i of order) {
                if (decoding.size >= MAX_DECODING) break;
                if (bitmaps.has(i) || decoding.has(i) || !blobs[i]) continue;
                decoding.add(i);
                createImageBitmap(blobs[i]!)
                    .then((bmp) => {
                        decoding.delete(i);
                        // too late (unmounted, switched to "full", or scrolled far away)
                        const r = range();
                        if (disposed || mode !== "strip" || i < r.lo || i > r.hi) {
                            bmp.close();
                        } else {
                            bitmaps.set(i, bmp);
                            render();
                        }
                        pump();
                    })
                    .catch(() => {
                        decoding.delete(i);
                    });
            }
        };

        // Closest ready frame AT OR BEFORE the wanted one — never a later frame, so frames
        // always appear in their order (looking ahead too made it jump forward, then back).
        // Thanks to the coarse-to-fine loading, the fallback is only a few frames behind,
        // not frame 0 (which used to flash in the middle of the animation).
        // x / w: the part of the full frame the picture covers (the strip, or all of it).
        type Source = { img: CanvasImageSource; id: string; iw: number; ih: number; x: number; w: number };
        const isReady = (im?: HTMLImageElement) => !!im && im.complete && im.naturalWidth > 0;
        const nearestSource = (idx: number): Source | null => {
            if (mode === "strip") {
                for (let i = idx; i >= 0; i--) {
                    const b = bitmaps.get(i);
                    if (b) return { img: b, id: `b${i}`, iw: b.width, ih: b.height, x: MOBILE_STRIP.x, w: MOBILE_STRIP.w };
                }
                return null; // keep whatever is on the canvas (or the frame-0 placeholder) meanwhile
            }
            for (let i = idx; i >= 0; i--) {
                const im = images[i];
                if (isReady(im)) {
                    // without its dark right-edge strip (FULL_W, see heroCamera.ts)
                    return { img: im, id: `i${i}`, iw: FULL_W, ih: im.naturalHeight, x: 0, w: FULL_W };
                }
            }
            return null;
        };

        // Draws the current frame (placement: see heroCamera.ts).
        let refreshing = false;
        // where the scroll position already is (the animation catches up to it): set once the
        // scroll tween exists, below
        let scrollProgress = () => state.p;
        const render = () => {
            if (refreshing) return; // see onRefreshInit / onRefresh below
            if (stillOnPhone()) return;
            const exact = state.p * (FRAME_COUNT - 1);
            const idx = Math.round(exact);
            const tgt = Math.round(scrollProgress() * (FRAME_COUNT - 1));
            if (idx !== wanted || tgt !== target) {
                if (idx !== wanted) direction = idx > wanted ? 1 : -1;
                wanted = idx;
                target = tgt;
                pump();
            }
            const src = nearestSource(idx);
            if (!src) return;
            const W = canvas.width;
            const H = canvas.height;
            const isDesktop = window.innerWidth >= 768;
            const place = placeFrame(W, H, exact, isDesktop);
            const key = `${src.id}|${place.amount.toFixed(4)}|${exact.toFixed(2)}|${isDesktop}|${W}x${H}`;
            if (key === lastDrawn) return;
            lastDrawn = key;

            ctx.clearRect(0, 0, W, H);
            // the picture (strip or full frame) is drawn over its own part of the full frame
            const { scale, x, y } = place;
            ctx.drawImage(src.img, 0, 0, src.iw, src.ih, x + src.x * scale, y, src.w * scale, SRC_H * scale);
            // The canvas now covers everything: hide the placeholders underneath for good.
            const ph = placeholderRef.current;
            if (ph && ph.style.visibility !== "hidden") ph.style.visibility = "hidden";
        };

        // The section is 250vh (phones: 330vh) → the picture stays pinned for 1.5 (2.3) screens of scroll.
        //  • Frames play over the first framesScreens() screens of it, then the last frame (the cream
        //    drip) HOLDS while the user keeps scrolling, and it is the one that slides away.
        //  • fromTo (not "to"): always frame 0 → last frame. A plain "to" with invalidateOnRefresh
        //    re-reads its start from the current frame on every refresh (resize, late layout…), which
        //    could make the sequence restart from the wrong frame.
        // Phones play the frames over more scroll (2 screens): over 1.2 the video felt too fast there.
        // The section is taller on phones by the same 0.8 screen (h-[330vh]), so the hold is the same.
        const framesScreens = () => (window.innerWidth < 768 ? 2 : 1.2);
        const tween = gsap.fromTo(
            state,
            { p: 0 },
            {
                p: 1,
                ease: "none",
                onUpdate: render,
                scrollTrigger: {
                    trigger: section,
                    start: "top top",
                    end: () => `+=${window.innerHeight * framesScreens()}`,
                    scrub: 0.5, // smoothing between scroll and frames (was 1s: it lagged several frames behind)
                    invalidateOnRefresh: true,
                },
            },
        );
        scrollProgress = () => tween.scrollTrigger?.progress ?? state.p;

        // A ScrollTrigger "refresh" (SmoothScroll fires one when the page height changes) briefly
        // rewinds every scroll animation to the top to measure the page, then puts it back WITHOUT
        // calling onUpdate. The rewind used to draw frame 0, and
        // nothing redrew afterwards → frame 0 stayed on screen while the hero slid away.
        // So: draw nothing during a refresh, then redraw the real current frame once it's done.
        const onRefreshInit = () => {
            refreshing = true;
        };
        const onRefresh = () => {
            refreshing = false;
            lastDrawn = "";
            render();
        };
        ScrollTrigger.addEventListener("refreshInit", onRefreshInit);
        ScrollTrigger.addEventListener("refresh", onRefresh);

        resize();
        window.addEventListener("resize", resize);
        return () => {
            window.removeEventListener("resize", resize);
            tween.scrollTrigger?.kill();
            tween.kill();
            ScrollTrigger.removeEventListener("refreshInit", onRefreshInit);
            ScrollTrigger.removeEventListener("refresh", onRefresh);
            images.forEach((im) => {
                im.onload = null;
                im.onerror = null;
            });
            disposed = true;
            abort.abort();
            dropAllBitmaps();
        };
    }, [mobileImage]);

    return (
        <section
            ref={sectionRef}
            // phones with a still picture: one screen tall (nothing to play while pinned)
            className={`relative ${mobileImage ? "mb-16 h-[100svh] md:mb-0" : "h-[330vh]"} md:h-[250vh] w-full`}
            style={{ backgroundColor }}
        >
            <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
                {/* The "stage" holds the picture. The page can animate it (scale / clip / radius)
                    through `stageRef` without touching the canvas drawing. */}
                <div ref={stageRef} className="absolute inset-0 overflow-hidden will-change-transform">
                    {/* Placeholders shown only until the canvas draws its first frame, then hidden —
                        otherwise their darker edges bleed through as a thin outline when the stage
                        is scaled / rounded (hero2). */}
                    {/* They are placed EXACTLY where the canvas will draw frame 0 (same right-edge
                        trim, same "cover" size, same focus), in pure CSS so it is right from the first
                        paint — so the switch blur → frame 0 → canvas never moves or resizes the picture.
                        (Before, they used plain object-cover on the untrimmed frame: the canvas then
                        drew it ~1.2% bigger and shifted, and the picture visibly "settled" on reload.) */}
                    <div
                        ref={placeholderRef}
                        aria-hidden
                        className={`absolute inset-0 overflow-hidden [container-type:size] ${mobileImage ? "hidden md:block" : ""}`}
                    >
                        <div
                            className="hv2-frame0 absolute"
                            // 1) instant: tiny blurred preview of frame 0 (no download needed)
                            style={{ backgroundImage: `url(${FRAME0_BLUR})`, backgroundSize: "100% 100%" }}
                        >
                            {/* 2) the real frame 0, top priority. Unoptimised on purpose: same file and
                                pixels as the canvas draws (and the canvas reuses it from the cache). */}
                            <NextImage src={frameSrc(0)} alt="" aria-hidden fill priority unoptimized className="object-fill" />
                        </div>
                        <style>{`
                            .hv2-frame0 {
                                /* width of the visible (trimmed) part when it "covers" the stage */
                                --cw: max(100cqw, 100cqh * ${FULL_W} / ${SRC_H});
                                width: calc(var(--cw) * ${SRC_W} / ${FULL_W}); /* + the trimmed strip, pushed off the right */
                                height: calc(var(--cw) * ${SRC_H} / ${FULL_W});
                                left: calc((100cqw - var(--cw)) * ${FOCUS_X_FRAME0_MOBILE});
                                top: calc((100cqh - var(--cw) * ${SRC_H} / ${FULL_W}) * ${FOCUS_Y});
                            }
                            @media (min-width: 768px) {
                                .hv2-frame0 { left: calc((100cqw - var(--cw)) * ${FOCUS_X_DESKTOP}); }
                            }
                        `}</style>
                    </div>
                    {/* 3) the scroll-driven canvas on top — no fade, so there's no visible switch */}
                    <canvas
                        ref={canvasRef}
                        aria-hidden
                        className={`absolute inset-0 h-full w-full ${mobileImage ? "hidden md:block" : ""}`}
                    />
                    {/* Phones only: the still picture (mobileImage) in place of the frames */}
                    {mobileImage && (
                        <>
                        <NextImage
                            src={mobileImage}
                            alt=""
                            aria-hidden
                            fill
                            priority
                            sizes="(max-width: 767px) 100vw, 1px"
                            className="object-cover md:hidden"
                        />
                        {/* soft cream fades at the top (under the header) and the bottom, so the
                            picture melts into the page instead of ending on a hard edge */}
                        <div
                            aria-hidden
                            className="pointer-events-none absolute inset-0 md:hidden"
                            style={{
                                background: `linear-gradient(to bottom, ${backgroundColor ?? "#F7EFE2"} 12%, ${backgroundColor ?? "#F7EFE2"}00 30%, ${backgroundColor ?? "#F7EFE2"}00 78%, ${backgroundColor ?? "#F7EFE2"} 100%)`,
                            }}
                        />
                        </>
                    )}
                    {/* Phones only: cream cover over the top of the picture, fading out between the
                        --ts and --te vars the page animates (0% / 0% = invisible). Used instead of a
                        mask + clip-path, which phones mis-place while scrolling. */}
                    <div
                        aria-hidden
                        className="pointer-events-none absolute inset-0 md:hidden"
                        style={{
                            background: `linear-gradient(to bottom, ${backgroundColor ?? "#F7EFE2"} var(--ts, 0%), ${backgroundColor ?? "#F7EFE2"}00 var(--te, 0%))`,
                        }}
                    />
                </div>
                {children}
            </div>
        </section>
    );
}
