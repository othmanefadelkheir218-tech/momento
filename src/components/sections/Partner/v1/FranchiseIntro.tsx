// v1 (not imported): the title that opened the franchise part of Become a Partner.
// Removed on 1 December 2026: Momento only offers "Become a partner" (business clients), no franchise.
// To switch back: move it back to Partner/, add it to the page (see become-a-partner/v1/PartnerPageWithFranchise.tsx).
// Note: its texts were removed from src/messages/*.json; get them back from git history (before 1 Dec 2026).

import { useTranslations } from "next-intl";
import { accent } from "@/components/ui/Accent";
import Eyebrow from "@/components/ui/Eyebrow";
import FadeIn from "@/components/ui/FadeIn";
import Section from "@/components/ui/Section";
const FRANCHISE_ID = "franchise";

// The start of the second part of Become a Partner (franchise): a big centred title, like a new
// chapter of the same page — no band, no divider, just space.

export default function FranchiseIntro() {
    const t = useTranslations("Sections.partner.franchiseIntro");
    return (
        <Section id={FRANCHISE_ID} aria-label={t("eyebrow")} className="scroll-mt-20 pt-[clamp(96px,10vw,176px)]!">
            <FadeIn className="mx-auto max-w-[900px] text-center">
                <Eyebrow centered>{t("eyebrow")}</Eyebrow>
                <h2 className="mt-6 font-display font-medium text-burgundy leading-[1.02] tracking-[-0.015em] text-[clamp(46px,6vw,104px)]">
                    {t.rich("title", { accent })}
                </h2>
                <p className="mx-auto mt-6 max-w-[40ch] font-body text-[clamp(17px,1.25vw,23px)] leading-[1.6] text-chocolate">{t("text")}</p>
            </FadeIn>
        </Section>
    );
}
