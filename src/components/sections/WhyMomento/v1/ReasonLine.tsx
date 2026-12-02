// v1 (until 2 December 2026, not imported): on phones this section was type only (no picture).
// To switch back: move WhyMomento.tsx and ReasonLine.tsx over the live ones (and "../" → "./" in the imports).

// One reason of "Pourquoi Momento", set like a line of a magazine's contents page:
//   thin number · the title, very large · the short text on the right (under the title on phones).
// A hairline above each line. The data-* parts are animated by useLinesReveal.ts.
// `dimmed`: another reason is being pointed at (desktop), so this one steps back softly.
// Its picture is not in the line: it is the card that follows the mouse (FollowPicture.tsx).
//
// Two layers on purpose: the outer element (data-copy) is moved by the entrance animation, the inner
// <span> does the hover fade (a CSS transition). On the same element, the CSS transition would slow
// the entrance down a lot (the text appeared about a second late).

type Props = {
    number: string;
    title: string;
    text: string;
    dimmed: boolean;
    onPoint: () => void;
};

export default function ReasonLine({ number, title, text, dimmed, onPoint }: Props) {
    const fade = `transition-[color,opacity] duration-500 ${dimmed ? "opacity-35" : ""}`;

    return (
        <div data-line onMouseEnter={onPoint} className="group relative py-10 md:grid md:grid-cols-12 md:items-baseline md:gap-x-8 md:py-14">
            <span data-rule aria-hidden className="absolute inset-x-0 top-0 h-px origin-left bg-burgundy/15" />

            <span
                data-copy
                className="block font-display font-medium leading-none text-[clamp(22px,1.8vw,32px)] md:col-span-1"
            >
                <span className={`text-caramel/80 group-hover:text-burgundy ${fade}`}>{number}</span>
            </span>

            <h3
                data-copy
                className="mt-4 font-display font-medium leading-[1.05] tracking-[-0.01em] text-burgundy text-[clamp(38px,4.2vw,76px)] md:col-span-7 md:mt-0"
            >
                <span className={fade}>{title}</span>
            </h3>

            <p
                data-copy
                className="mt-5 max-w-[34ch] font-body text-[clamp(16px,1.05vw,19px)] leading-[1.65] text-chocolate md:col-span-4 md:col-start-9 md:mt-0"
            >
                <span className={fade}>{text}</span>
            </p>
        </div>
    );
}
