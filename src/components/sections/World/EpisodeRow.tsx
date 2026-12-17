import Image from "next/image";
import { HAIRLINE, NUMBER, number } from "@/components/ui/Hairline";
import { isBlurred, type Episode } from "@/Data/episodes";
import EpisodeStatus from "../Episodes/EpisodeStatus";

// One episode: number, title and what happens, its picture (blurred while it is only a stand-in, see src/Data/episodes.ts), and
// "Coming soon" or the link to watch it.

type Props = { index: number; episode: Episode; title: string; text: string };

export default function EpisodeRow({ index, episode, title, text }: Props) {
    return (
        <li className={`grid gap-5 border-b ${HAIRLINE} py-8 md:grid-cols-12 md:items-center md:gap-8`}>
            <span className={`${NUMBER} text-[clamp(30px,2.4vw,44px)] md:col-span-1`}>{number(index)}</span>
            <div className="md:col-span-5">
                <h3 className="font-display font-medium text-burgundy text-[clamp(26px,2.2vw,40px)] leading-tight">{title}</h3>
                <p className="mt-2 font-body text-[clamp(16px,1.05vw,19px)] leading-[1.6] text-chocolate">{text}</p>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[18px] bg-cream-dark md:col-span-3">
                <Image
                    src={episode.image}
                    alt=""
                    fill
                    sizes="(max-width: 767px) 90vw, 320px"
                    className={`object-cover ${isBlurred(episode) ? "scale-[1.2] blur-[14px]" : ""}`}
                    style={{ objectPosition: episode.focusWide ?? episode.focus }}
                />
            </div>
            <div className="md:col-span-3 md:text-right">
                <EpisodeStatus episode={episode} soonSize="text-[clamp(26px,2.2vw,40px)]" />
            </div>
        </li>
    );
}
