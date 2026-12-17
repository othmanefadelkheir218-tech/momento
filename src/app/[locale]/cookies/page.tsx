import { setRequestLocale } from "next-intl/server";
import { pageMetadata } from "@/lib/pageMetadata";
import PageShell from "@/components/ui/PageShell";
import LegalPage from "@/components/sections/Legal/LegalPage";
import CookieTable from "@/components/sections/Legal/CookieTable";

// Cookies (/cookies).

type Params = { params: Promise<{ locale: string }> };
export const generateMetadata = ({ params }: Params) => pageMetadata(params, "cookies");

export default async function CookiesPage({ params }: Params) {
    setRequestLocale((await params).locale);
    return (
        <PageShell>
            <LegalPage page="cookies">
                <CookieTable />
            </LegalPage>
        </PageShell>
    );
}
