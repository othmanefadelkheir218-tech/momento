import { setRequestLocale } from "next-intl/server";
import { pageMetadata } from "@/lib/pageMetadata";
import PageShell from "@/components/ui/PageShell";
import PartnerHero from "@/components/sections/Partner/PartnerHero";
import { CLIENT_ID } from "@/components/sections/Partner/ids";
import TextSplit from "@/components/sections/TextSplit/TextSplit";
import NumberedGrid from "@/components/sections/NumberedGrid/NumberedGrid";
import Steps from "@/components/sections/Steps/Steps";
import DetailRows from "@/components/sections/DetailRows/DetailRows";
import FormSection from "@/components/sections/Forms/FormSection";
import ClientForm from "@/components/sections/Forms/ClientForm";
import FaqGroups from "@/components/sections/Faq/FaqGroups";
import { PAGE_IMAGES } from "@/Data/pageImages";

// Become a Partner (/become-a-partner): for businesses that sell or serve Momento.
// (The old franchise part is kept in ./v1/PartnerPageWithFranchise.tsx, not used.)

type Params = { params: Promise<{ locale: string }> };
export const generateMetadata = ({ params }: Params) => pageMetadata(params, "partner");

export default async function PartnerPage({ params }: Params) {
    setRequestLocale((await params).locale);
    return (
        <PageShell>
            <PartnerHero />
            <TextSplit id={CLIENT_ID} ns="Sections.partner.why" image={PAGE_IMAGES.partnerWhy} aspect="aspect-[4/5]" points reverse />
            <NumberedGrid ns="Sections.partner.who" tone="warm" fade="both" />
            <NumberedGrid ns="Sections.partner.offer" />
            <Steps ns="Sections.partner.steps" />
            <DetailRows ns="Sections.partner.order" />
            <FormSection ns="Sections.partner.clientForm" id="client-form">
                <ClientForm />
            </FormSection>
            <FaqGroups groups={["business"]} headingNs="Sections.partner.faq" />
        </PageShell>
    );
}
