import { useTranslations } from "next-intl";
import { HAIRLINE, LABEL } from "@/components/ui/Hairline";
import { ALLERGENS, ALLERGEN_TABLE } from "@/Data/allergens";
import type { Creation } from "@/Data/creations";

// The allergens of one creation, in two lines: "Contains …" and "May contain traces of …".
// Data: src/Data/allergens.ts (still a draft: the draft sentence shows under the lines).

export default function ProductAllergens({ creation }: { creation: Creation }) {
    const t = useTranslations("Sections.creations.inside");
    const table = useTranslations("Sections.allergens.table");
    const row = ALLERGEN_TABLE[creation.key];

    const tbc = !row || ALLERGENS.every((a) => row[a] === "tbc");
    const names = (value: "yes" | "traces") => ALLERGENS.filter((a) => row[a] === value).map((a) => table(`columns.${a}`));
    // "other" allergens (fish, lupin, sulphites) count as "contains"
    const contains = tbc ? [] : [...names("yes"), ...row.other.map((o) => table(`other.${o}`))];
    const traces = tbc ? [] : names("traces");

    const lines = [
        { label: t("contains"), value: tbc ? t("tbc") : contains.join(", ") || t("none"), strong: true },
        { label: t("traces"), value: tbc ? t("tbc") : traces.join(", ") || t("none"), strong: false },
    ];

    return (
        <div>
            <h3 className="font-display font-medium text-burgundy text-[clamp(24px,2vw,32px)]">{t("allergensTitle")}</h3>
            <dl className={`mt-5 border-t ${HAIRLINE}`}>
                {lines.map((line) => (
                    <div key={line.label} className={`grid gap-2 border-b ${HAIRLINE} py-5 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:gap-6`}>
                        <dt className={`${LABEL} pt-1`}>{line.label}</dt>
                        <dd className={`font-body text-[clamp(16px,1.05vw,19px)] leading-[1.6] ${line.strong ? "font-semibold text-burgundy" : "text-ink"}`}>
                            {line.value}
                        </dd>
                    </div>
                ))}
            </dl>
            <p className="mt-4 font-body text-[13px] text-chocolate/70">{table("draft")}</p>
        </div>
    );
}
