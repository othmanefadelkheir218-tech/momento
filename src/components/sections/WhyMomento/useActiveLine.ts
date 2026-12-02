"use client";

import { RefObject, useEffect, useState } from "react";

// Phones: which reason is being read (0, 1, 2). A reason becomes the active one when its top passes
// READ_LINE (a height on the screen, a little under the picture). Desktop: always -1 (the mouse decides there).

const READ_LINE = 68; // % of the screen height, from the top

export function useActiveLine(listRef: RefObject<HTMLElement | null>) {
    const [active, setActive] = useState(-1);

    useEffect(() => {
        const lines = Array.from(listRef.current?.querySelectorAll("[data-line]") ?? []);
        const phone = window.matchMedia("(max-width: 767px)");
        let observer: IntersectionObserver | null = null;

        const start = () => {
            observer?.disconnect();
            observer = null;
            if (!phone.matches) return setActive(-1);
            const passed = new Set<Element>();
            // the observed zone goes from far above the screen down to READ_LINE
            observer = new IntersectionObserver(
                (entries) => {
                    entries.forEach((e) => (e.isIntersecting ? passed.add(e.target) : passed.delete(e.target)));
                    setActive(Math.max(0, passed.size - 1));
                },
                { rootMargin: `100000px 0px -${100 - READ_LINE}% 0px` },
            );
            lines.forEach((line) => observer?.observe(line));
        };

        start();
        phone.addEventListener("change", start);
        return () => {
            phone.removeEventListener("change", start);
            observer?.disconnect();
        };
    }, [listRef]);

    return active;
}
