"use client";

import { ReactNode, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { whenImagesReady } from "./whenImagesReady";

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

// Calm entrance: the content fades in and rises a little, once, when it comes into view.
// `stagger`: animate the direct children one after the other instead (cards, lists).
// With pictures inside, it waits until they have downloaded (whenImagesReady.ts).

type Props = {
    children: ReactNode;
    className?: string;
    delay?: number;
    stagger?: number;
};

export default function FadeIn({ children, className = "", delay = 0, stagger }: Props) {
    const ref = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        const el = ref.current;
        if (!el) return;
        const mm = gsap.matchMedia();
        mm.add("(prefers-reduced-motion: no-preference)", () => {
            // Already on screen when the page opens (the hero): play now. Waiting for the scroll
            // would leave the top of the page blank after moving from one page to another.
            const onScreen = el.getBoundingClientRect().top < window.innerHeight * 0.88;
            // Paused: it only holds the hidden start state until it is time to play
            const tween = gsap.from(stagger ? el.children : el, {
                autoAlpha: 0,
                y: 28,
                duration: 1,
                delay,
                stagger,
                ease: "power3.out",
                paused: true,
            });
            // The tween now holds the hidden start state itself: hand over from the CSS
            el.dataset.fade = "ready";

            // Plays once the pictures inside have arrived (whenImagesReady), so a picture never
            // fades in as an empty frame and pops in later. Text-only content plays right away.
            let cancelled = false;
            const play = () =>
                whenImagesReady(el).then(() => {
                    if (!cancelled) tween.restart(true);
                });

            if (onScreen) play();
            // clamp(): content at the very end of the page (that can never reach 88% of the
            // screen) still plays when the page is scrolled to the bottom
            else ScrollTrigger.create({ trigger: el, start: "clamp(top 88%)", once: true, onEnter: play });

            return () => {
                cancelled = true;
            };
        });
        return () => mm.revert();
    }, { scope: ref });

    return (
        // data-fade: hidden by CSS (globals.css) from the very first paint until the tween takes
        // over, so the content never shows, blinks out, then fades in while the page loads
        <div ref={ref} data-fade className={className}>
            {children}
        </div>
    );
}
