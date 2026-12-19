"use client";

import { useLocale, useTranslations } from "next-intl";
import { accent } from "@/components/ui/Accent";
import Eyebrow from "@/components/ui/Eyebrow";
import MomentoButton from "@/components/ui/MomentoButton";
import { ROUTES } from "@/Data/routes";

// The calm message shown when a page crashed AND the automatic reload did not help (see
// useReloadOnce.ts). No "reload" button: just two ways back into the site.
// The buttons open the page with a full, fresh load (not the in-site transition), because after a
// crash the page's scripts may be in a bad state. No GSAP animation here for the same reason: only a
// soft CSS fade (none with reduced motion).

export default function ErrorMessage() {
    const t = useTranslations("Sections.errorPage");
    const locale = useLocale();
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination -- a full fresh load on purpose (see above)
    const go = (path: string) => () => window.location.assign(`/${locale}${path === "/" ? "" : path}`);

    return (
        <section className="flex min-h-[80svh] items-center px-5 md:px-8 pt-[clamp(120px,11vw,180px)] pb-[clamp(56px,6vw,96px)]">
            <div className="mx-auto w-full max-w-[760px] text-center motion-safe:animate-[momento-error-in_0.9s_ease-out_both]">
                <Eyebrow centered>{t("eyebrow")}</Eyebrow>
                <h1 className="mt-6 font-display font-medium text-burgundy leading-[1.05] text-[clamp(38px,4.4vw,76px)] text-balance">
                    {t.rich("title", { accent })}
                </h1>
                <p className="mx-auto mt-6 max-w-[44ch] font-body text-[clamp(17px,1.15vw,21px)] leading-[1.65] text-chocolate">{t("text")}</p>
                <div className="mt-10 flex flex-wrap justify-center gap-3">
                    <MomentoButton onClick={go(ROUTES.home)}>{t("home")}</MomentoButton>
                    <MomentoButton onClick={go(ROUTES.creations)} variant="ghost">
                        {t("creations")}
                    </MomentoButton>
                </div>
                <p className="mt-12 font-display text-[20px] text-chocolate/80">{t("line")}</p>
            </div>
            <style>{`@keyframes momento-error-in { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }`}</style>
        </section>
    );
}
