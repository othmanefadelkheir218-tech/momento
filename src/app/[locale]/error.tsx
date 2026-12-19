"use client";

import PageShell from "@/components/ui/PageShell";
import ErrorFallback from "@/components/sections/ErrorMessage/ErrorFallback";

// Shown in place of a page that crashed in the browser (the header and footer stay).
// It reloads the page once by itself; see components/sections/ErrorMessage.

export default function PageError({ error }: { error: Error & { digest?: string } }) {
    return (
        <PageShell>
            <ErrorFallback error={error} />
        </PageShell>
    );
}
