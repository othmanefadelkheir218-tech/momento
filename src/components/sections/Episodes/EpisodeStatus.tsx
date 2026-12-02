import { useTranslations } from "next-intl";
import type { Episode } from "@/Data/episodes";

// Under an episode: "Coming soon", or the link to watch it once its video exists (src/Data/episodes.ts).

type Props = { episode: Episode; /** size of "Coming soon" */ soonSize?: string };

export default function EpisodeStatus({ episode, soonSize = "text-[18px]" }: Props) {
    const t = useTranslations("Sections.episodes");
    if (!episode.video) {
        return <span className={`font-display font-medium leading-snug text-chocolate ${soonSize}`}>{t("soon")}</span>;
    }
    return (
        <a
            href={episode.video}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-body text-[13px] font-semibold text-burgundy border-b border-burgundy/30 pb-0.5 hover:border-burgundy focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-caramel"
        >
            {t("watch")} <span aria-hidden>↗</span>
        </a>
    );
}
