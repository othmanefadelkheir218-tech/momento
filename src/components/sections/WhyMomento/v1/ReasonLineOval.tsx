// ── ReasonLine with small oval pictures (NOT USED — kept for reference) ──
// The same line as ../ReasonLine.tsx, but with a small oval picture of the moment after each title.
// Replaced by a picture card that follows the mouse (../FollowPicture.tsx). To bring it back: in
// ../WhyMomento.tsx import this file instead of ./ReasonLine (and pass `image`), and add back to
// ../useLinesReveal.ts the oval opening:
//   .from(line.querySelector("[data-oval]"), { clipPath: "inset(0% 50% 0% 50% round 999px)", duration: 1.1, ease: "sine.inOut" }, 0.6)

import Image from "next/image";

// One reason of "Pourquoi Momento", set like a line of a magazine's contents page:
//   thin number · the title, very large, with a small oval picture of the moment right after it ·
//   the short text on the right (under the title on phones).
// A hairline above each line. The data-* parts are animated by useLinesReveal.ts.
// Hover: the oval picture zooms in very slightly and the number turns burgundy.

type Props = { number: string; title: string; text: string; image: string };

export default function ReasonLine({ number, title, text, image }: Props) {
    // the last word and the oval never separate (the oval must not end up alone on a line)
    const cut = title.lastIndexOf(" ") + 1;
    const start = title.slice(0, cut);
    const lastWord = title.slice(cut);

    return (
        <div data-line className="group relative py-10 md:grid md:grid-cols-12 md:items-baseline md:gap-x-8 md:py-14">
            <span data-rule aria-hidden className="absolute inset-x-0 top-0 h-px origin-left bg-burgundy/15" />

            <span
                data-copy
                className="block font-display font-medium leading-none text-[clamp(22px,1.8vw,32px)] text-caramel/80 transition-colors duration-500 group-hover:text-burgundy md:col-span-1"
            >
                {number}
            </span>

            <h3
                data-copy
                className="mt-4 font-display font-medium leading-[1.05] tracking-[-0.01em] text-burgundy text-[clamp(38px,4.2vw,76px)] md:col-span-7 md:mt-0"
            >
                {start}
                <span className="whitespace-nowrap">
                    {lastWord}
                    {/* the oval sits on the text line, after the last word, and grows with the title */}
                    <span
                        data-oval
                        aria-hidden
                        className="relative ml-[0.3em] inline-block h-[0.74em] w-[1.45em] translate-y-[0.06em] overflow-hidden rounded-full align-baseline"
                    >
                        <span className="absolute inset-0 transition-transform duration-900 ease-out group-hover:scale-[1.08]">
                            <Image src={image} alt="" fill sizes="160px" className="object-cover" />
                        </span>
                    </span>
                </span>
            </h3>

            <p
                data-copy
                className="mt-5 max-w-[34ch] font-body text-[clamp(16px,1.05vw,19px)] leading-[1.65] text-chocolate md:col-span-4 md:col-start-9 md:mt-0"
            >
                {text}
            </p>
        </div>
    );
}
