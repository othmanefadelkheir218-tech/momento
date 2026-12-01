"use client";

import { RefObject } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

// Moves the picture card (FollowPicture.tsx) with the mouse while it is over the reasons list:
//   enter → the card grows in softly where the mouse is
//   move  → it follows with a gentle delay (FOLLOW seconds), tilting very slightly with the movement
//   leave → it shrinks and fades away
// Only on desktop with a real mouse (no hover on touch screens). Reduced motion: the card simply
// appears / disappears and sits at the mouse, with no delay, tilt or growing.

const FOLLOW = 0.6; // how long the card takes to catch up with the mouse (higher = floatier)
const TILT = 0.4; // degrees of tilt per pixel the mouse moved sideways…
const MAX_TILT = 6; // …up to this

export function useFollowPointer(areaRef: RefObject<HTMLElement | null>, cardRef: RefObject<HTMLElement | null>) {
    useGSAP(() => {
        const area = areaRef.current;
        const card = cardRef.current;
        if (!area || !card) return;
        const mm = gsap.matchMedia();

        mm.add(
            {
                mouse: "(min-width: 768px) and (hover: hover) and (pointer: fine)",
                calm: "(prefers-reduced-motion: reduce)",
            },
            (ctx) => {
                const { mouse, calm } = ctx.conditions as { mouse: boolean; calm: boolean };
                if (!mouse) return;

                const speed = calm ? 0 : FOLLOW;
                gsap.set(card, { xPercent: -50, yPercent: -50, scale: calm ? 1 : 0.6, autoAlpha: 0 });
                const toX = gsap.quickTo(card, "x", { duration: speed, ease: "power3.out" });
                const toY = gsap.quickTo(card, "y", { duration: speed, ease: "power3.out" });
                const toTilt = gsap.quickTo(card, "rotation", { duration: 0.8, ease: "power3.out" });
                let lastX = 0;
                // when the mouse rests, the card straightens up again
                const straighten = gsap.delayedCall(0.15, () => toTilt(0)).pause();

                const enter = (e: MouseEvent) => {
                    // start where the mouse is (no flying in from the corner of the screen)
                    gsap.set(card, { x: e.clientX, y: e.clientY });
                    toX(e.clientX);
                    toY(e.clientY);
                    lastX = e.clientX;
                    gsap.to(card, { autoAlpha: 1, scale: 1, duration: calm ? 0 : 0.6, ease: "power3.out", overwrite: "auto" });
                };
                const move = (e: MouseEvent) => {
                    toX(e.clientX);
                    toY(e.clientY);
                    if (!calm) {
                        toTilt(gsap.utils.clamp(-MAX_TILT, MAX_TILT, (e.clientX - lastX) * TILT));
                        straighten.restart(true);
                    }
                    lastX = e.clientX;
                };
                const leave = () => {
                    toTilt(0);
                    gsap.to(card, { autoAlpha: 0, scale: calm ? 1 : 0.6, duration: calm ? 0 : 0.5, ease: "power3.in", overwrite: "auto" });
                };

                area.addEventListener("mouseenter", enter);
                area.addEventListener("mousemove", move);
                area.addEventListener("mouseleave", leave);
                return () => {
                    area.removeEventListener("mouseenter", enter);
                    area.removeEventListener("mousemove", move);
                    area.removeEventListener("mouseleave", leave);
                };
            },
        );
        return () => mm.revert();
    }, { dependencies: [] });
}
