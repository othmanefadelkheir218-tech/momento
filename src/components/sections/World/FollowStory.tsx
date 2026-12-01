"use client";

import { useTranslations } from "next-intl";
import MomentoButton from "@/components/ui/MomentoButton";
import { SOCIAL_ICONS } from "@/components/ui/SocialIcons";
import { SOCIAL_LINKS } from "@/Data/socialmedia";
import ClosingPanel from "../ClosingPanel/ClosingPanel";

// The end of The Momento World: follow the story on Instagram, TikTok and Facebook (a link that
// doesn't exist yet, "#", is not shown).

export default function FollowStory() {
    const t = useTranslations("Sections.world.follow");
    const links = SOCIAL_LINKS.map((s) => ({ href: s.href, label: t(s.key), Icon: SOCIAL_ICONS[s.key] }));

    return (
        <ClosingPanel ns="Sections.world.follow">
            {links.map(({ href, label, Icon }) => (
                <MomentoButton key={href} href={href} variant="light" external>
                    <span className="flex items-center gap-2.5">
                        <Icon />
                        {label}
                    </span>
                </MomentoButton>
            ))}
        </ClosingPanel>
    );
}
