"use client";

import { RefObject } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

// Calm entrance of each reason line (parts marked with data-* in ReasonLine.tsx), once, when the line
// comes into view: its hairline draws from left to right, then the number / title / text rise in
// softly. Quick on purpose: it starts as soon as the line peeks in and is done in ~0.7s, so a visitor
// scrolling on never sees an empty space. Reduced motion: no animation.

const START = "clamp(top 98%)"; // as soon as the top of the line enters the screen
const LINE = 0.6; // seconds for the hairline to draw
const TEXT = 0.55; // seconds for each text part to rise in
const STAGGER = 0.06; // delay between number, title and text

export function useLinesReveal(ref: RefObject<HTMLElement | null>) {
    useGSAP(() => {
        const root = ref.current;
        if (!root) return;
        const mm = gsap.matchMedia();
        mm.add("(prefers-reduced-motion: no-preference)", () => {
            root.querySelectorAll<HTMLElement>("[data-line]").forEach((line) => {
                gsap.timeline({ scrollTrigger: { trigger: line, start: START, once: true } })
                    .from(line.querySelector("[data-rule]"), { scaleX: 0, duration: LINE, ease: "power2.out" })
                    .from(line.querySelectorAll("[data-copy]"), { autoAlpha: 0, y: 16, duration: TEXT, stagger: STAGGER, ease: "power2.out", clearProps: "opacity,visibility,transform" }, 0);
                // clearProps: once in, the text is handed back to its CSS (so it can step back on hover)
            });
        });
        return () => mm.revert();
    }, { scope: ref });
}
