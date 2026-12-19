"use client";

import { useEffect, useState } from "react";

// When the page crashes, visitors should never be asked to "reload": the page reloads itself, once.
// The time of that reload is remembered (for this tab only). If the page crashes again within a
// minute, it does NOT reload again (no endless loop): the calm error message is shown instead.
// Returns true while the page is reloading (show nothing), false when the message should be shown.

const KEY = "momento:auto-reload";
const WINDOW_MS = 60_000;

function reloadedRecently() {
    try {
        return Date.now() - Number(sessionStorage.getItem(KEY) || 0) < WINDOW_MS;
    } catch {
        return true; // storage blocked: we couldn't stop a loop, so never auto-reload
    }
}

export function useReloadOnce() {
    const [reloading] = useState(() => typeof window !== "undefined" && !reloadedRecently());

    useEffect(() => {
        if (!reloading) return;
        try {
            sessionStorage.setItem(KEY, String(Date.now()));
        } catch {
            return;
        }
        window.location.reload();
    }, [reloading]);

    return reloading;
}
