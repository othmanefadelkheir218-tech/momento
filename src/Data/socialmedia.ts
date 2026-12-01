export const COMPANY_EMAIL = "contact@momento.com"
export const COMPANY_PHONE = "+216 55 55 55 55"
export const COMPANY_ADDRESS = "123 Main St, Anytown, USA"
export const COMPANY_NAME = "Momento"
export const COMPANY_INSTAGRAM = "https://www.instagram.com/momento_desserts"
export const COMPANY_TIKTOK = "https://www.tiktok.com/@momento_desserts" // TO CONFIRM: same name as Instagram, check it is the real Momento TikTok page
export const COMPANY_FACEBOOK = "https://web.facebook.com/momentodesserts/?_rdc=1&_rdr"
export const COMPANY_TWITTER = "#"
export const COMPANY_LINKEDIN = "#"
export const COMPANY_YOUTUBE = "#"
export const COMPANY_LOCATION = "#"

// The 3 social networks of Momento, in the order they are shown everywhere (footer, side menu,
// contact page, The Momento World, home page). Every place reads this list, so all three always
// show together. A link still "#" (not created yet) is not shown anywhere.
export type SocialKey = "instagram" | "tiktok" | "facebook";
export const SOCIAL_LINKS: { key: SocialKey; href: string }[] = (
    [
        { key: "instagram", href: COMPANY_INSTAGRAM },
        { key: "tiktok", href: COMPANY_TIKTOK },
        { key: "facebook", href: COMPANY_FACEBOOK },
    ] as { key: SocialKey; href: string }[]
).filter((s) => s.href !== "#");
