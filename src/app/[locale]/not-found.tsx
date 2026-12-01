import PageShell from "@/components/ui/PageShell";
import NotFoundMessage from "@/components/sections/NotFound/NotFoundMessage";

// The 404 page.

export default function NotFound() {
    return (
        <PageShell>
            <NotFoundMessage />
        </PageShell>
    );
}
