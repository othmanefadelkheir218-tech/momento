"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { accent } from "@/components/ui/Accent";
import FadeIn from "@/components/ui/FadeIn";
import { number } from "@/components/ui/Hairline";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import FollowPicture from "./FollowPicture";
import LivingPicture from "./LivingPicture";
import ReasonLine from "./ReasonLine";
import { REASONS } from "./reasons";
import { useActiveLine } from "./useActiveLine";
import { useFollowPointer } from "./useFollowPointer";
import { useLinesReveal } from "./useLinesReveal";

// "Pourquoi Momento", led by typography (no big picture: the sections around it already have big
// ones, this one is the calm pause between them). The heading, then the three reasons set like a
// magazine's contents page: 01 · 02 · 03, very large titles, the short text on the right,
// hairlines between them (ReasonLine).
// Desktop with a mouse: pointing at a reason shows its picture in a card that follows the mouse
// (FollowPicture + useFollowPointer.ts) and the other reasons step back; the card goes when the
// mouse leaves.
// Phones: one picture stays at the top while the reasons scroll by, and slides to the picture of the
// reason being read (LivingPicture + useActiveLine.ts).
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
    const reading = useActiveLine(listRef); // phones: reason being read (-1 on desktop)
    const current = reading !== -1 ? reading : pointed;
    useLinesReveal(listRef);
    useFollowPointer(listRef, cardRef);

    const point = (i: number) => {
        setPointed(i);
        setShown(i);
    };

    const lines = REASONS.map(({ key }, i) => (
        <ReasonLine
            key={key}
            number={number(i)}
            title={t(`${key}.title`)}
            text={t(`${key}.text`)}
            dimmed={current !== -1 && current !== i}
            reading={reading === i}
            onPoint={() => point(i)}
        />
    ));

    return (
        <Section aria-label={t("eyebrow")} tone="warm" fade={fade}>
            <FadeIn>
                <SectionHeading eyebrow={t("eyebrow")} title={t.rich("title", { accent })} className="max-w-[760px]" />
            </FadeIn>
            {/* mb: a calm pause before the next section (StoryQuote opens on a big picture) */}
            <div
                ref={listRef}
                onMouseLeave={() => setPointed(-1)}
                className="mt-8 border-b border-burgundy/15 md:mt-16 mb-4 md:mb-[clamp(40px,5vw,96px)]"
            >
                {/* The picture only sticks inside this block. The last reason is outside it: when it arrives
                    under the picture, the picture lets go and both scroll away together (the last
                    reason never passes behind the picture). */}
                <div>
                    <LivingPicture active={Math.max(0, reading)} />
                    {lines.slice(0, -1)}
                </div>
                {lines.slice(-1)}
            </div>
            <FollowPicture cardRef={cardRef} images={REASONS.map((r) => r.image)} active={shown} />
        </Section>
    );
}
