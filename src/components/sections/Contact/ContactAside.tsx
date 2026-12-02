import { useTranslations } from "next-intl";
import { HAIRLINE, LABEL } from "@/components/ui/Hairline";
import SoftImage from "@/components/ui/SoftImage";
import { SOCIAL_LINKS } from "@/Data/socialmedia";
import { PAGE_IMAGES } from "@/Data/pageImages";

// Beside the contact form: a picture of Marcelo and Milo reading a letter, the email and phone, and the social
// links. Social links that don't exist yet ("#") are not shown, nor an email or phone left
// empty in the messages (Sections.contact.details.emailValue / phoneValue).

const LINK = "font-display font-medium text-[24px] text-burgundy border-b border-burgundy/25 pb-0.5 transition-colors hover:border-burgundy";

export default function ContactAside() {
    const t = useTranslations("Sections.contact");
    const social = SOCIAL_LINKS.map((s) => ({ href: s.href, label: t(`social.${s.key}`) }));
    const details = (["email", "phone"] as const).filter((key) => t(`details.${key}Value`).trim());

    return (
        <aside className="space-y-10">
            <SoftImage src={PAGE_IMAGES.contact} alt={t("imageAlt")} sizes="(max-width: 767px) 90vw, 440px" className="aspect-[16/10] max-w-[440px]" focus="50% 50%" feather={10} />

            {details.length > 0 && (
                <div>
                    <p className={LABEL}>{t("details.eyebrow")}</p>
                    <dl className={`mt-3 border-t ${HAIRLINE}`}>
                        {details.map((key) => (
                            <div key={key} className={`flex items-baseline justify-between gap-4 border-b ${HAIRLINE} py-4`}>
                                <dt className="font-body text-[14px] text-chocolate/75">{t(`details.${key}`)}</dt>
                                <dd className="font-body text-[16px] text-ink text-right">{t(`details.${key}Value`)}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            )}

            {social.length > 0 && (
                <div>
                    <p className={LABEL}>{t("social.title")}</p>
                    <ul className="mt-3 flex flex-wrap gap-6">
                        {social.map((s) => (
                            <li key={s.href}>
                                <a href={s.href} target="_blank" rel="noopener noreferrer" className={LINK}>
                                    {s.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </aside>
    );
}
