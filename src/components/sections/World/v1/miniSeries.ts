// v1 (not imported): the data of MiniSeriesList (was src/Data/miniSeries.ts).
// Replaced on 2 December 2026 by StoryEpisodes: only the 4 episodes of "The Birth of Momento" are shown; the other
// series (Valentine's Day, Ramadan, Easter, Spring / Summer, Back to school) are ideas without videos yet.
// To switch back: move MiniSeriesList + SeriesRow back to World/, miniSeries.ts to src/Data/, and use <MiniSeriesList />
// in world/page.tsx. Its texts (Sections.world.series.items) are in git history (before 2 Dec 2026).

// The Marcelo & Milo mini-series, shown on The Momento World page (/world).
// Titles and texts: Sections.world.series.<key>.
// `reel`: link to the Reel or playlist — "" until it exists [To be confirmed]; the row then links to
// the Instagram profile. `image`: the cover picture, null until it exists (see IMAGES-NEEDED.md).

export type MiniSeries = { key: string; image: string | null; reel: string };

export const MINI_SERIES: MiniSeries[] = [
    { key: "christmas", image: null, reel: "" },
    { key: "valentine", image: null, reel: "" },
    { key: "ramadan", image: null, reel: "" },
    { key: "easter", image: null, reel: "" },
    { key: "summer", image: null, reel: "" },
    { key: "backToSchool", image: null, reel: "" },
];
