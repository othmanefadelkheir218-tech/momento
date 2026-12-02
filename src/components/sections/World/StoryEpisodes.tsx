import { useTranslations } from "next-intl";
import { EPISODES } from "@/Data/episodes";
import { accent } from "@/components/ui/Accent";
import FadeIn from "@/components/ui/FadeIn";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import EpisodeRow from "./EpisodeRow";

// "The Birth of Momento": the first mini-series and its 4 episodes (src/Data/episodes.ts), as a list
// with hairlines. The next series are added here when their videos exist.

export default function StoryEpisodes() {
    const t = useTranslations("Sections.world.series");
    const te = useTranslations("Sections.episodes");

    return (
        <Section aria-label={t("eyebrow")}>
            <FadeIn>
                <SectionHeading eyebrow={t("eyebrow")} title={t.rich("title", { accent })} text={t("text")} className="max-w-[820px]" />
            </FadeIn>
            <FadeIn>
                <ol className="mt-12 border-t border-burgundy/15">
                    {EPISODES.map((episode, i) => (
                        <EpisodeRow key={episode.key} index={i} episode={episode} title={te(episode.key)} text={te(`about.${episode.key}`)} />
                    ))}
                </ol>
            </FadeIn>
        </Section>
    );
}
