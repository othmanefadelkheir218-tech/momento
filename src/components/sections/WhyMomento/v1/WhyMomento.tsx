"use client";

// v1 (until 2 December 2026, not imported): on phones this section was type only (no picture).
// To switch back: move WhyMomento.tsx and ReasonLine.tsx over the live ones (and "../" → "./" in the imports).

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { accent } from "@/components/ui/Accent";
import FadeIn from "@/components/ui/FadeIn";
import { number } from "@/components/ui/Hairline";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import FollowPicture from "../FollowPicture";
import ReasonLine from "./ReasonLine";
import { REASONS } from "../reasons";
import { useFollowPointer } from "../useFollowPointer";
import { useLinesReveal } from "../useLinesReveal";

// "Pourquoi Momento", led by typography (no big picture: the sections around it already have big
// ones, this one is the calm pause between them). The heading, then the three reasons set like a
// magazine's contents page: 01 · 02 · 03, very large titles, the short text on the right,
// hairlines between them (ReasonLine).
// Desktop with a mouse: pointing at a reason shows its picture in a card that follows the mouse
// (FollowPicture + useFollowPointer.ts) and the other reasons step back; the card goes when the
// mouse leaves. Phones / touch screens: type only.
// The reasons and their pictures: reasons.ts. Entrance animation: useLinesReveal.ts.
// On a warm (cream-dark) background that fades in.

type Fade = "both" | "top" | "bottom" | "none";

/** `fade`: where the warm background melts into the cream (see Section). */
export default function WhyMomento({ fade = "both" }: { fade?: Fade }) {
    const t = useTranslations("Sections.whyMomento");
    const listRef = useRef<HTMLDivElement>(null);
    const cardRef = useRef<HTMLDivElement>(null);
    const [pointed, setPointed] = useState(-1); // reason under the mouse (-1: none)
    const [shown, setShown] = useState(0); // picture in the card (stays on the last one while it fades out)
    useLinesReveal(listRef);
    useFollowPointer(listRef, cardRef);

    const point = (i: number) => {
        setPointed(i);
        setShown(i);
    };

    return (
        <Section aria-label={t("eyebrow")} tone="warm" fade={fade}>
            <FadeIn>
                <SectionHeading eyebrow={t("eyebrow")} title={t.rich("title", { accent })} className="max-w-[760px]" />
            </FadeIn>
            {/* mb: a calm pause before the next section (StoryQuote opens on a big picture) */}
            <div
                ref={listRef}
                onMouseLeave={() => setPointed(-1)}
                className="mt-12 border-b border-burgundy/15 md:mt-16 mb-4 md:mb-[clamp(40px,5vw,96px)]"
            >
                {REASONS.map(({ key }, i) => (
                    <ReasonLine
                        key={key}
                        number={number(i)}
                        title={t(`${key}.title`)}
                        text={t(`${key}.text`)}
                        dimmed={pointed !== -1 && pointed !== i}
                        onPoint={() => point(i)}
                    />
                ))}
            </div>
            <FollowPicture cardRef={cardRef} images={REASONS.map((r) => r.image)} active={shown} />
        </Section>
    );
}
