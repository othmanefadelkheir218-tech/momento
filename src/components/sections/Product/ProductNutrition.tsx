import { useLocale, useTranslations } from "next-intl";
import { HAIRLINE } from "@/components/ui/Hairline";
import type { Creation } from "@/Data/creations";

// The nutrition values of one creation, per 100 g, as a quiet list with hairlines.
// "of which…" lines are indented under their parent. Data: src/Data/MomentoProducts.ts.

export default function ProductNutrition({ creation }: { creation: Creation }) {
    const t = useTranslations("Sections.creations.inside");
    const nt = useTranslations("Sections.allergens.nutrition");
    const locale = useLocale(); // 28.6 in English, 28,6 in French, Dutch and German
    const n = creation.nutrition;
    const g = (value: number) => nt("grams", { value: value.toLocaleString(locale) });

    const rows = n
        ? [
              { key: "energy", value: `${n.energyKcal} kcal / ${n.energyKj} kJ` },
              { key: "fat", value: g(n.fat) },
              { key: "saturates", value: g(n.saturatedFat), sub: true },
              { key: "carbs", value: g(n.carbohydrates) },
              { key: "sugars", value: g(n.sugars), sub: true },
              { key: "protein", value: g(n.protein) },
              { key: "salt", value: g(n.salt) },
          ]
        : [];

    return (
        <div>
            <h3 className="font-display font-medium text-burgundy text-[clamp(24px,2vw,32px)]">{t("nutritionTitle")}</h3>
            {n ? (
                <dl className={`mt-5 border-t ${HAIRLINE}`}>
                    {rows.map((row) => (
                        <div key={row.key} className={`flex items-baseline justify-between gap-6 border-b ${HAIRLINE} py-3.5`}>
                            <dt className={`font-body text-[15px] ${row.sub ? "pl-5 text-chocolate/75" : "text-ink"}`}>
                                {nt(`columns.${row.key}`).replace(/\s*\(.*\)$/, "")}
                            </dt>
                            <dd className="font-body text-[15px] font-medium text-ink tabular-nums">{row.value}</dd>
                        </div>
                    ))}
                </dl>
            ) : (
                <p className={`mt-5 border-y ${HAIRLINE} py-5 font-body text-[clamp(16px,1.05vw,19px)] text-ink`}>{t("tbc")}</p>
            )}
            <p className="mt-4 font-body text-[13px] text-chocolate/70">{nt("note")}</p>
        </div>
    );
}
