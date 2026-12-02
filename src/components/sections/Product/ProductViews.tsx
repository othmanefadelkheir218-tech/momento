import Image from "next/image";
import { useTranslations } from "next-intl";
import FadeIn from "@/components/ui/FadeIn";
import Section from "@/components/ui/Section";
import SoftImage from "@/components/ui/SoftImage";
import type { Creation } from "@/Data/creations";

// Three more views of the pot, side by side on a soft light, no frames (from the old product page's
// gallery, calmer). Phones: the first view big, the two others side by side under it.
// Cut-out pictures float; photos (Cookies) melt into the cream.

// displayed widths, so the browser loads the right picture size
const BIG = "(max-width: 767px) 96vw, 420px";
const SMALL = "(max-width: 767px) 48vw, 420px";

export default function ProductViews({ creation }: { creation: Creation }) {
    const t = useTranslations("Sections.creations");
    const alt = t("card.imageAlt", { name: t(`products.${creation.key}.name`) });

    return (
        <Section tone="warm" fade="both">
            <FadeIn stagger={0.1} className="grid grid-cols-2 gap-x-1 gap-y-6 max-md:-mx-3 md:grid-cols-3 md:gap-10">
                {creation.gallery.map((src, i) => (
                    <div key={src} className={`relative md:aspect-square ${i === 0 ? "col-span-2 aspect-[4/3] md:col-span-1" : "aspect-[3/2]"}`}>
                        {creation.cutOut ? (
                            <Image src={src} alt={alt} fill sizes={i === 0 ? BIG : SMALL} className="object-contain md:p-[6%]" />
                        ) : (
                            <SoftImage src={src} alt={alt} sizes={i === 0 ? BIG : SMALL} className="h-full w-full" feather={14} />
                        )}
                    </div>
                ))}
            </FadeIn>
        </Section>
    );
}
