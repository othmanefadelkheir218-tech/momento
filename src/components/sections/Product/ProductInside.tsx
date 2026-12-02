import { useTranslations } from "next-intl";
import TransitionLink from "@/components/TransitionLink";
import { accent } from "@/components/ui/Accent";
import FadeIn from "@/components/ui/FadeIn";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { ROUTES } from "@/Data/routes";
import { hasAllergens } from "@/Data/allergens";
import type { Creation } from "@/Data/creations";
import ProductAllergens from "./ProductAllergens";
import ProductNutrition from "./ProductNutrition";

// "Allergens & nutrition" on a product page: the allergens and the nutrition values of THIS creation,
// so the visitor does not have to look for it in the big table. Same data as the Allergens &
// Nutrition page (src/Data/allergens.ts and MomentoProducts.ts), so both always say the same thing.

export default function ProductInside({ creation }: { creation: Creation }) {
    const t = useTranslations("Sections.creations.inside");
    // Nothing confirmed yet for this creation (no allergens, no nutrition): no section at all.
    if (!hasAllergens(creation.key) && !creation.nutrition) return null;

    return (
        <Section aria-label={t("eyebrow")}>
            <div className="grid gap-10 md:grid-cols-12 md:gap-8">
                {/* Desktop: the title stays in place (sticky) while the lists on the right scroll by.
                    The column stretches to the full height of the section, so it has room to stick. */}
                <div className="md:col-span-5">
                    <FadeIn className="md:sticky md:top-[14vh]">
                        <SectionHeading eyebrow={t("eyebrow")} title={t.rich("title", { accent })} />
                        <TransitionLink
                            href={ROUTES.allergens}
                            className="mt-8 inline-block border-b border-burgundy/30 pb-0.5 font-body text-[15px] font-medium text-burgundy transition-colors hover:border-burgundy"
                        >
                            {t("seeTable")}
                        </TransitionLink>
                    </FadeIn>
                </div>
                <FadeIn delay={0.1} className="md:col-span-7 space-y-14">
                    <ProductAllergens creation={creation} />
                    <ProductNutrition creation={creation} />
                </FadeIn>
            </div>
        </Section>
    );
}
