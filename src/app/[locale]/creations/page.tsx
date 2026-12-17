import { Suspense } from "react";
import { setRequestLocale } from "next-intl/server";
import { pageMetadata } from "@/lib/pageMetadata";
import PageShell from "@/components/ui/PageShell";
import CreationsIntro from "@/components/sections/Creations/CreationsIntro";
import CreationsCatalogue from "@/components/sections/Creations/CreationsCatalogue";
import TextSplit from "@/components/sections/TextSplit/TextSplit";
import { PAGE_IMAGES } from "@/Data/pageImages";

// Our Creations (/creations).
// The top used to be the big <PageHero ns="Sections.creations.hero" />; CreationsIntro is a compact
// version so the desserts show in the first screen (put PageHero back to switch).

// Built on each visit (not pre-built like the other pages): the catalogue reads the filters from the
// address (?category=…), and a pre-built page would show it empty until the JavaScript loads.
export const dynamic = "force-dynamic";

type Params = { params: Promise<{ locale: string }> };
export const generateMetadata = ({ params }: Params) => pageMetadata(params, "creations");

export default async function CreationsPage({ params }: Params) {
    setRequestLocale((await params).locale);
    return (
        <PageShell>
            <CreationsIntro />
            <Suspense>
                <CreationsCatalogue />
            </Suspense>
            <TextSplit ns="Sections.creations.whyPot" image={PAGE_IMAGES.whyPot} aspect="aspect-[4/5] md:aspect-[5/4]" reverse tone="warm" fade="both" />
        </PageShell>
    );
}
