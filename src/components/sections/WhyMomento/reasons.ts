// The three reasons of the "Pourquoi Momento" section: the translation key (Sections.whyMomento.<key>)
// and the moment of the Marcelo & Milo story that shows it (pictures in public/sections/why-momento).

const IMG = "/sections/why-momento";

export const REASONS = [
    { key: "homemade", image: `${IMG}/homemade-marcelo.jpg` }, // Marcelo adding speculoos crumbs to a pot
    { key: "onePot", image: `${IMG}/one-moment-milo.jpg` }, // Milo tasting with his spoon
    { key: "layers", image: `${IMG}/layers-pots.jpg` }, // three pots up close, layers showing
] as const;
