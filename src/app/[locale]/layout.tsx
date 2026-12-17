import { SHARE_IMAGE } from "@/lib/shareImage";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { ThemeProvider } from "@/components/ThemeProvider";
import Header from "@/components/layout/Header/Header";
import { Geist, Geist_Mono } from "next/font/google";
import TransitionWrapper from "@/components/TransitionWrapper";
import SmoothScroll from "@/components/SmoothScroll";
import { Analytics } from "@vercel/analytics/next";
import "../globals.css";
import Footer from "@/components/layout/Footer/Footer";
import ScrollToTopFloating from "@/components/ui/ScrollToTopFloating";
import type { Metadata } from "next";

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string }>;
}): Promise<Metadata> {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: "Metadata" });

    const baseUrl = process.env.NEXT_BASE_URL || "https://momento-artisanal.com"; // Provide a fallback if not set

    return {
        title: {
            default: t("title"),
            template: `%s | ${t("title")}`
        },
        description: t("description"),
        metadataBase: new URL(baseUrl),
        alternates: {
            canonical: "/",
            languages: {
                "en": "/en",
                "fr": "/fr",
                "de": "/de",
                "nl": "/nl",
            },
        },
        openGraph: {
            type: "website",
            locale: locale,
            url: baseUrl,
            siteName: "Momento",
            images: [
                {
                    ...SHARE_IMAGE,
                    alt: t("title"),
                },
            ],
        },
        twitter: {
            card: "summary_large_image",
            title: t("title"),
            description: t("description"),
            images: [SHARE_IMAGE.url],
        },
        manifest: "/meta/site.webmanifest",
        icons: {
            icon: [
                { url: "/favicon.ico", sizes: "any" },
                { url: "/meta/favicon-32x32.png", sizes: "32x32", type: "image/png" },
                { url: "/meta/favicon-16x16.png", sizes: "16x16", type: "image/png" },
            ],
            apple: [{ url: "/meta/apple-touch-icon.png", sizes: "180x180" }],
        },
    };
}

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});



// The 4 languages are known in advance, so the pages can be pre-built once and served straight from
// Vercel's cache (fast) instead of being rebuilt on every visit. Every page must also call
// setRequestLocale(locale), or it falls back to reading the request.
export function generateStaticParams() {
    return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
    children,
    params,
}: {
    children: React.ReactNode;
    params: Promise<{ locale: string }>;
}) {
    const { locale } = await params;

    // Ensure that the incoming `locale` is valid
    if (!routing.locales.includes(locale as "en" | "de" | "fr" | "nl")) {
        notFound();
    }
    setRequestLocale(locale);

    // Providing all messages to the client
    // side is the easiest way to get started
    const messages = await getMessages();

    return (
        <html lang={locale} suppressHydrationWarning>
            <body
                className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground transition-colors duration-300`}
            >
                {/* without JavaScript, the FadeIn content (hidden until its entrance) is simply shown */}
                <noscript>
                    <style>{`[data-fade]{visibility:visible!important}`}</style>
                </noscript>
                <NextIntlClientProvider messages={messages}>
                    <SmoothScroll>
                        <ThemeProvider
                            attribute="class"
                            defaultTheme="light"
                            enableSystem
                            disableTransitionOnChange
                        >
                            <TransitionWrapper>
                                <Header />
                                <main className="min-h-screen">
                                    {children}
                                </main>
                                {/* Footer */}
                                <Footer />
                            </TransitionWrapper>
                            {/* Floating "back to top" (bottom-right), outside the page transition so it stays fixed */}
                            <ScrollToTopFloating />
                        </ThemeProvider>
                    </SmoothScroll>
                </NextIntlClientProvider>
                <Analytics />
            </body>
        </html>
    );
}
