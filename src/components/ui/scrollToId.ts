// Smooth scrolling to a place on the page. Reduced motion: jumps straight there.

/** Scrolls so the element sits `fromTop` px under the top of the screen (default: room for the header). */
export function scrollToElement(el: Element, fromTop = 96) {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const top = el.getBoundingClientRect().top + window.scrollY - fromTop;
    window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
}

/** Scrolls to the element with this id (e.g. a form further down the page). */
export function scrollToId(id: string) {
    const el = document.getElementById(id);
    if (el) scrollToElement(el);
}
