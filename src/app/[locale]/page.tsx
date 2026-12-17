import { SHARE_IMAGE } from "@/lib/shareImage";
import { getTranslations } from "next-intl/server";
import ComingSoon from "@/components/ComingSoon/ComingSoon";
import { COMING_SOON } from "@/lib/comingSoon";
import HomeV2Content from "./homev2/Parts/HomeV2Content";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: "Metadata.home" });

    return {
        title: t("title"),
        description: t("description"),
        openGraph: {
            title: t("title"),
            description: t("description"),
            images: [SHARE_IMAGE],
        },
    };
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
    if (COMING_SOON) {
        const { locale } = await params;
        return <ComingSoon locale={locale} />;
    }
    // The new home (built in /homev2) is the home page.
    return <HomeV2Content />;
}
