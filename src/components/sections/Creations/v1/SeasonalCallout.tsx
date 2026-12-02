// v1 (not imported): the "Seasonal specials" section that closed Our Creations.
// Removed on 2 December 2026: every creation is available all year, the site no longer talks about seasons.
// To switch back: move it back to Creations/ and add <SeasonalCallout /> at the end of creations/page.tsx.
// The "Type" filter (everyday / seasonal) went with it: CatalogueToolbar, useCatalogueFilters, Data/creations.ts (git history).
// Note: its texts were removed from src/messages/*.json; get them back from git history (before 2 Dec 2026).

"use client";

import { useTranslations } from "next-intl";
import MomentoButton from "@/components/ui/MomentoButton";
import { scrollToId } from "@/components/ui/scrollToId";
import TextSplit from "../../TextSplit/TextSplit";
import { CATALOGUE_ID } from "../CreationsCatalogue";
import { setFilters } from "../useCatalogueFilters";

// "Seasonal specials": a short text and a button that shows only the seasonal creations in the
// catalogue above (sets the filter, then scrolls back up to the list).

export default function SeasonalCallout() {
    const t = useTranslations("Sections.creations.seasonal");
    const show = () => {
        setFilters({ category: "all", q: "" }); // was also: type: "seasonal"
        scrollToId(CATALOGUE_ID);
    };
    return (
        <TextSplit ns="Sections.creations.seasonal">
            <MomentoButton onClick={show} variant="ghost" className="w-fit">
                {t("cta")}
            </MomentoButton>
        </TextSplit>
    );
}
