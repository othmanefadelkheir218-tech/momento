"use client";

import { useEffect } from "react";
import ErrorMessage from "./ErrorMessage";
import { useReloadOnce } from "./useReloadOnce";

// What a crashed page shows: first an invisible automatic reload, then (only if the page crashes
// again right away) the calm message. Used by app/[locale]/error.tsx and app/global-error.tsx.

export default function ErrorFallback({ error }: { error: Error & { digest?: string } }) {
    const reloading = useReloadOnce();

    useEffect(() => {
        // keep the real error in the browser console, to find out what went wrong
        console.error(error);
    }, [error]);

    if (reloading) return <div className="min-h-[80svh]" aria-hidden />;
    return <ErrorMessage />;
}
