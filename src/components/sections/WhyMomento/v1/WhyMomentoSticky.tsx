"use client";

// ── WhyMomento v3 "sticky picture" (NOT USED — kept for reference) ──
// One big picture that stays in place on the left while the three reasons scroll by on the right.
// Replaced by ../WhyMomento.tsx because, with the big picture of StoryQuote right after it, the page
// had too many big pictures in a row. To bring it back: in the page, import
// "@/components/sections/WhyMomento/v1/WhyMomentoSticky" instead of ".../WhyMomento/WhyMomento".

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { accent } from "@/components/ui/Accent";
import FadeIn from "@/components/ui/FadeIn";
import { number } from "@/components/ui/Hairline";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import ReasonPicture from "./ReasonPicture";
import ReasonRow from "./ReasonRow";
import { REASONS } from "../reasons";
import { useActiveReason } from "./useActiveReason";

// "Pourquoi Momento", as an editorial page:
//   desktop → left, one big soft-edged picture that stays in place while the visitor scrolls
//             (ReasonPicture); right, the heading and the three reasons 01 · 02 · 03 between
//             hairlines (ReasonRow). The reason being read shows its moment in the picture
//             (useActiveReason.ts).
//             The section ends on the last reason (text), with space before the next big picture.
//   phones  → the heading, then each reason with its own picture above it.
// The reasons and their pictures: reasons.ts. On a warm (cream-dark) background that fades in.
// Older versions (not used): ./WhyMomentoArches.tsx (three arches), ./WhyMomento.tsx (pots).

type Fade = "both" | "top" | "bottom" | "none";

/** `fade`: where the warm background melts into the cream (see Section). */
export default function WhyMomento({ fade = "both" }: { fade?: Fade }) {
    const t = useTranslations("Sections.whyMomento");
    const listRef = useRef<HTMLDivElement>(null);
    const [active, setActive] = useState(0);
    useActiveReason(listRef, setActive);

    return (
        <Section aria-label={t("eyebrow")} tone="warm" fade={fade}>
            {/* pb: a calm pause before the next section (StoryQuote opens on a big picture) */}
            <div className="md:grid md:grid-cols-12 md:gap-x-12 md:pb-[clamp(56px,6vw,110px)] lg:gap-x-20">
                {/* pb: the picture stops before the last reason, so the section ends on text, not on
                    a picture right above the next big picture (a sticky picture stays inside this padding) */}
                <div className="hidden md:col-span-5 md:block md:pb-[clamp(200px,16vw,280px)]">
                    <FadeIn className="sticky top-[14vh]">
                        <ReasonPicture images={REASONS.map((r) => r.image)} active={active} />
                    </FadeIn>
                </div>

                <div className="md:col-span-7">
                    <FadeIn>
                        <SectionHeading eyebrow={t("eyebrow")} title={t.rich("title", { accent })} />
                    </FadeIn>
                    <div ref={listRef} className="mt-12 md:mt-16">
                        <FadeIn stagger={0.15}>
                            {REASONS.map(({ key, image }, i) => (
                                <ReasonRow
                                    key={key}
                                    number={number(i)}
                                    title={t(`${key}.title`)}
                                    text={t(`${key}.text`)}
                                    image={image}
                                    active={i === active}
                                    onHover={() => setActive(i)}
                                />
                            ))}
                        </FadeIn>
                    </div>
                </div>
            </div>
        </Section>
    );
}
