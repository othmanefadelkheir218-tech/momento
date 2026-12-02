// ── Email and phone: change them HERE only ──
// The footer and the Contact page both read them (through CONTACT_DETAILS below).
// Leave one empty ("") to hide it everywhere.
export const COMPANY_EMAIL: string = "contact@momento.com" // PLACEHOLDER: put the real address
export const COMPANY_PHONE: string = "+216 55 55 55 55" // PLACEHOLDER: put the real number

export const COMPANY_ADDRESS = "123 Main St, Anytown, USA"
export const COMPANY_NAME = "Momento"
export const COMPANY_INSTAGRAM = "https://www.instagram.com/momento_desserts"
export const COMPANY_TIKTOK = "https://www.tiktok.com/@momento_desserts" // TO CONFIRM: same name as Instagram, check it is the real Momento TikTok page
export const COMPANY_FACEBOOK = "https://web.facebook.com/momentodesserts/?_rdc=1&_rdr"
export const COMPANY_TWITTER = "#"
export const COMPANY_LINKEDIN = "#"
export const COMPANY_YOUTUBE = "#"
export const COMPANY_LOCATION = "#"

// The email and the phone, with their link. Every place that shows them reads this list.
export const CONTACT_DETAILS = (
    [
        { key: "phone", value: COMPANY_PHONE, href: `tel:${COMPANY_PHONE.replace(/\s/g, "")}` },
        { key: "email", value: COMPANY_EMAIL, href: `mailto:${COMPANY_EMAIL}` },
    ] as const
).filter((d) => d.value.trim());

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
