import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { pageMetadata } from "@/lib/pageMetadata";
import PageShell from "@/components/ui/PageShell";
import ProductHeader from "@/components/sections/Product/ProductHeader";
import ProductViews from "@/components/sections/Product/ProductViews";
import ProductFacts from "@/components/sections/Product/ProductFacts";
import ProductInside from "@/components/sections/Product/ProductInside";
import ProductQuote from "@/components/sections/Product/ProductQuote";
import RelatedCreations from "@/components/sections/Product/RelatedCreations";
import { CREATIONS, findCreation } from "@/Data/creations";

// One creation (/creations/<slug>).
// Every product is pre-built in the 4 languages (the languages come from the layout). This only
// works because every page and the layout call setRequestLocale: without it, next-intl reads the
// language from the request and the page crashes online (DYNAMIC_SERVER_USAGE).
// An unknown product address is built on request and gives the "not found" page.

type Params = { params: Promise<{ locale: string; slug: string }> };

export const generateStaticParams = () => CREATIONS.map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: Params) {
    const { locale, slug } = await params;
    const creation = findCreation(slug);
    if (!creation) return {};
    const t = await getTranslations({ locale, namespace: `Sections.creations.products.${creation.key}` });
    const meta = await pageMetadata(params, "creation", { name: t("name"), short: t("short") });
    // The share picture is the product itself: ./opengraph-image.ts (not the Momento picture).
    const { title, description } = meta.openGraph ?? {};
    return {
        ...meta,
        openGraph: { title, description },
        // X / Twitter: the product's name and text too (else the layout's site-wide ones show).
        // With no picture given here, X uses the og:image, i.e. the product picture.
        twitter: { card: "summary_large_image" as const, title: meta.title ?? undefined, description: meta.description ?? undefined },
    };
}

export default async function CreationPage({ params }: Params) {
    const { locale, slug } = await params;
    setRequestLocale(locale);
    const creation = findCreation(slug);
    if (!creation) notFound();

    return (
        <PageShell>
            <ProductHeader creation={creation} />
            <ProductViews creation={creation} />
            <ProductFacts creation={creation} />
            <ProductInside creation={creation} />
            <ProductQuote creation={creation} />
            <RelatedCreations creation={creation} />
        </PageShell>
    );
}
