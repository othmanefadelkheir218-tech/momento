// The 4 episodes of the first Marcelo & Milo mini-series, "The Birth of Momento". Shown on the home page
// (src/components/sections/Episodes) and on The Momento World (src/components/sections/World/StoryEpisodes).
// Titles are translated: Sections.episodes.<key>; one-sentence summaries: Sections.episodes.about.<key>.
// `video`: link to the episode. While it is "", "Coming soon" shows; put the link here and a
// "Watch the episode" link shows instead.
// `cover`: true when `image` is the episode's own cover: it is shown clear even before the video is
// out. Without it, the picture only holds the place and stays blurred until the video exists.
// `focus`: which part of the picture stays visible in the portrait card (CSS object-position).
// `focusWide`: the same for the wide picture on The Momento World (defaults to `focus`). The covers
// have text printed at the bottom: the wide frame stays above it, so no line is cut in half.

export type Episode = { key: "ep1" | "ep2" | "ep3" | "ep4"; image: string; focus: string; video: string; cover?: boolean; focusWide?: string };

/** Is the picture still a blurred stand-in (no cover and no video yet)? */
export const isBlurred = (episode: Episode) => !episode.cover && !episode.video;

export const EPISODES: Episode[] = [
    { key: "ep1", image: "/episodes/ep1-cover.jpg", focus: "50% 50%", focusWide: "50% 44.5%", video: "https://www.instagram.com/reel/Dg5XWythAml/", cover: true },
    { key: "ep2", image: "/episodes/ep2-cover.jpg", focus: "50% 50%", focusWide: "50% 44.5%", video: "https://www.instagram.com/reel/DhDjxEWCjkQ/", cover: true },
    { key: "ep3", image: "/episodes/ep3-cover.jpg", focus: "50% 50%", focusWide: "50% 44.5%", video: "https://www.instagram.com/reel/DhN9t2xBrnN/", cover: true },
    { key: "ep4", image: "/guests_moment.jpg", focus: "50% 55%", video: "" },
];

// ep4 (and ep3 before its cover): light JPG copies of partners_display.png / guests_moment.png (same pictures, 2 MB each).
// ep2-cover.jpg and ep3-cover.jpg were made lighter (900px wide); the originals are in /archive/episodes/.
// Pictures before the official covers (ep1, ep2, ep3), to switch back:
//   ep1 "/The_delivery.png" (50% 40%) · ep2 "/handshake.png" (50% 45%) · ep3 "/partners_display.jpg" (50% 45%)
// Previous pictures (v1), to switch back:
//   ep1 "/Cozy_Bakery_Kitchen_with_Dessert_Cups.png" (42% 50%)
//   ep2 "/new_heroImage.jpeg" (46% 55%)
//   ep3 "/hero-frames/frame_000100.webp" (30% 60%)
//   ep4 "/momento_product/Tiramisu speculoos 115g/images/Tiramisu speculoos - 1 face avec etiquette.jpg" (50% 55%)
