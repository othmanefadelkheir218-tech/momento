"use client";

import { useEffect, useState } from "react";
import { NextIntlClientProvider, type AbstractIntlMessages } from "next-intl";
import { routing } from "@/i18n/routing";
import PageShell from "@/components/ui/PageShell";
import ErrorFallback from "@/components/sections/ErrorMessage/ErrorFallback";
import "./globals.css";

// Last safety net: shown when the site's frame itself (app/[locale]/layout.tsx: header, footer,
// smooth scroll…) crashed. It replaces the whole page, so it brings its own <html>, styles and
// texts: the language is read from the address (/fr, /en…) and its texts are loaded only now.
// Like the page error, it reloads the page once by itself first.

function localeFromPath() {
    const first = window.location.pathname.split("/")[1] ?? "";
    return (routing.locales as readonly string[]).includes(first) ? first : routing.defaultLocale;
}

export default function GlobalError({ error }: { error: Error & { digest?: string } }) {
    const [intl, setIntl] = useState<{ locale: string; messages: AbstractIntlMessages } | null>(null);

    useEffect(() => {
        const locale = localeFromPath();
        import(`../messages/${locale}.json`).then((m) => setIntl({ locale, messages: m.default }));
    }, []);

    return (
        <html lang={intl?.locale ?? routing.defaultLocale}>
            <body className="bg-cream">
                {intl && (
                    <NextIntlClientProvider locale={intl.locale} messages={intl.messages}>
                        <PageShell>
                            <ErrorFallback error={error} />
                        </PageShell>
                    </NextIntlClientProvider>
                )}
            </body>
        </html>
    );
}
