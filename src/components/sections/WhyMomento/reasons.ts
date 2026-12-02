// The three reasons of the "Pourquoi Momento" section: the translation key (Sections.whyMomento.<key>)
// and the moment of the Marcelo & Milo story that shows it (pictures in public/sections/why-momento).
// `focus`: the part of the picture to keep in view on phones (LivingPicture; CSS object-position).

const IMG = "/sections/why-momento";

export const REASONS = [
    { key: "homemade", image: `${IMG}/homemade-marcelo.jpg`, focus: "50% 18%" }, // Marcelo adding speculoos crumbs to a pot
    { key: "onePot", image: `${IMG}/one-moment-milo.jpg`, focus: "50% 14%" }, // Milo tasting with his spoon
    { key: "layers", image: `${IMG}/layers-pots.jpg`, focus: "50% 80%" }, // three pots up close, layers showing
] as const;
