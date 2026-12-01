// v1 (not imported): the Become a Partner page with its two parts (client + franchise).
// Removed on 1 December 2026: Momento only offers "Become a partner" (business clients), no franchise.
// To switch back: copy its sections back into ../page.tsx, and put the "Open a Momento" button back in PartnerHero.
// Note: its texts were removed from src/messages/*.json; get them back from git history (before 1 Dec 2026).

import PageShell from "@/components/ui/PageShell";
import PartnerHero from "@/components/sections/Partner/PartnerHero";
import FranchiseIntro from "@/components/sections/Partner/v1/FranchiseIntro";
import { CLIENT_ID } from "@/components/sections/Partner/ids";
import TextSplit from "@/components/sections/TextSplit/TextSplit";
import NumberedGrid from "@/components/sections/NumberedGrid/NumberedGrid";
import Steps from "@/components/sections/Steps/Steps";
import DetailRows from "@/components/sections/DetailRows/DetailRows";
import FormSection from "@/components/sections/Forms/FormSection";
import ClientForm from "@/components/sections/Forms/ClientForm";
import FranchiseForm from "@/components/sections/Forms/v1/FranchiseForm";
import FaqGroups from "@/components/sections/Faq/FaqGroups";
import { PAGE_IMAGES } from "@/Data/pageImages";

// Become a Partner (/become-a-partner): one page, two parts.
//   1. Become a client — businesses that sell or serve Momento (the main business)
//   2. Open a Momento — franchise

export default function PartnerPageWithFranchise() {
    return (
        <PageShell>
            <PartnerHero />

            {/* 1. Become a client */}
            <TextSplit id={CLIENT_ID} ns="Sections.partner.why" image={PAGE_IMAGES.partnerWhy} aspect="aspect-[4/5]" points reverse />
            <NumberedGrid ns="Sections.partner.who" tone="warm" fade="both" />
            <NumberedGrid ns="Sections.partner.offer" />
            <Steps ns="Sections.partner.steps" />
            <DetailRows ns="Sections.partner.order" />
            <FormSection ns="Sections.partner.clientForm" id="client-form">
                <ClientForm />
            </FormSection>

            {/* 2. Open a Momento (franchise) */}
            <FranchiseIntro />
            <TextSplit ns="Sections.partner.franchiseWhy" points />
            <TextSplit ns="Sections.partner.concept" image="/guests_moment.png" aspect="aspect-[4/5]" reverse tone="warm" fade="both" />
            <NumberedGrid ns="Sections.partner.franchiseOffer" />
            <NumberedGrid ns="Sections.partner.profile" columns={2} />
            <Steps ns="Sections.partner.franchiseSteps" />
            <FormSection ns="Sections.partner.franchiseForm" id="franchise-form">
                <FranchiseForm />
            </FormSection>

            <FaqGroups groups={["business", "franchise"]} headingNs="Sections.partner.faq" />
        </PageShell>
    );
}
