// Every picture used by the pages (except the home and the products), in one place.
// When a new picture is ready (see IMAGES-NEEDED.md at the project root): save it in public/ under
// the name given there, then put that path here. "before": the earlier picture, to switch back.

export const PAGE_IMAGES = {
    // The Momento World (/world)
    worldHero: "/pages/world-hero.jpg", // before: /Cozy_Bakery_Kitchen_with_Dessert_Cups.png
    worldKitchen: "/pages/world-kitchen.jpg", // before: /Milo_and_Marcelo_Whipped_Kitchen_Adventure.png

    // Meet Marcelo & Milo (/marcelo-and-milo)
    charactersHero: "/Back-to-Back-chf.jpg", // light copy; before: /Back-to-Back-chf.png (2.4 MB)
    marcelo: "/pages/marcelo.jpg", // before: /ChefCoocking.png
    milo: "/pages/milo.jpg", // before: /sections/why-momento/one-moment-milo.jpg
    duo: "/Milo_and_Marcelo_Whipped_Kitchen_Adventure.jpg", // light copy; before: the .png (2 MB)
    beginning: "/new_heroImage.jpeg",

    // Our Story (/our-story)
    storyHero: "/pages/story-hero.jpg", // before: /new_heroImage.jpeg
    storyBegan: "/pages/story-idea.jpg", // before: /Milo_and_Marcelo_Whipped_Kitchen_Adventure.png
    storyIdea: "/pages/story-moment.jpg", // before: /sections/why-momento/one-moment-milo.jpg

    // Become a Partner (/become-a-partner)
    partnerHero: "/handshake.jpg", // light copy; before: /handshake.png (2.3 MB)
    partnerWhy: "/partners_display.jpg", // light copy; before: /partners_display.png (2.1 MB)
    partnerDelivery: "/The_delivery.jpg", // light copy; before: /The_delivery.png (2 MB)

    // Home page, "Become a Momento partner" section (FindUs / PartnerPicture)
    partnerPiping: "/pages/partner-piping.jpg", // before: /ChefCoocking.png

    // Our Creations (/creations)
    whyPot: "/sections/why-momento/layers-pots.jpg",

    // Contact (/contact)
    contact: "/pages/contact-call.jpg", // before: /pages/contact-letter.jpg

    // 404
    notFound: "/pages/404-confused.jpg", // before: /Milo_and_Marcelo_Whipped_Kitchen_Adventure.png

    // Small round portraits next to the "Marcelo & Milo say" quote on each product page
    portraitMarcelo: "/pages/marcelo-portrait.jpg", // before: /sections/why-momento/homemade-marcelo.jpg
    portraitMilo: "/pages/milo-portrait.jpg", // before: /sections/why-momento/one-moment-milo.jpg
};
