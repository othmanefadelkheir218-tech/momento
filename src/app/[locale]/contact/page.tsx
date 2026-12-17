import { setRequestLocale } from "next-intl/server";
import { pageMetadata } from "@/lib/pageMetadata";
import PageShell from "@/components/ui/PageShell";
import PageHero from "@/components/sections/PageHero/PageHero";
import ContactSection from "@/components/sections/Contact/ContactSection";

// Contact (/contact).

type Params = { params: Promise<{ locale: string }> };
export const generateMetadata = ({ params }: Params) => pageMetadata(params, "contact");

export default async function ContactPage({ params }: Params) {
    setRequestLocale((await params).locale);
    return (
        <PageShell>
            <PageHero ns="Sections.contact.hero" />
            <ContactSection />
        </PageShell>
    );
}
