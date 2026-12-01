"use client";

import { RefObject } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

// Desktop: tells which reason is "being read", i.e. the one crossing LINE on the screen, so the
// picture beside the list can show it. Nothing moves here: the change itself is a soft CSS fade
// (switched off by prefers-reduced-motion). Phones: each reason shows its own picture, nothing to do.

const LINE = "55%"; // a little under the middle of the screen

export function useActiveReason(ref: RefObject<HTMLElement | null>, onChange: (index: number) => void) {
    useGSAP(() => {
        const root = ref.current;
        if (!root) return;
        const mm = gsap.matchMedia();
        mm.add("(min-width: 768px)", () => {
            root.querySelectorAll<HTMLElement>("[data-reason]").forEach((row, i) => {
                ScrollTrigger.create({
                    trigger: row,
                    start: `top ${LINE}`,
                    end: `bottom ${LINE}`,
                    onToggle: (self) => self.isActive && onChange(i),
                });
            });
        });
        return () => mm.revert();
    }, { scope: ref });
}
