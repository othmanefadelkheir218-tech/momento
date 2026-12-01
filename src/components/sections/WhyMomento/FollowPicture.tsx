import { RefObject } from "react";
import Image from "next/image";

// The picture card that follows the mouse over the reasons (desktop with a mouse only; moved by
// useFollowPointer.ts). Hidden until the mouse enters the list. Soft rounded corners, a soft shadow,
// no frame. Never catches the mouse itself (pointer-events-none).
//
// Changing picture: the three pictures sit one under the other in ONE column (like a film strip)
// and the whole column slides so the active picture fills the card. Going DOWN to a next reason, the
// new picture comes up from below; going UP, it comes down from above. Because the pictures are
// joined, there is never a gap between them, even when the mouse moves fast (the column simply
// changes direction mid-way). Reduced motion: the picture simply changes.

type Props = { cardRef: RefObject<HTMLDivElement | null>; images: readonly string[]; active: number };

const SLIDE = "transition-transform duration-[800ms] ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none";

export default function FollowPicture({ cardRef, images, active }: Props) {
    return (
        <div
            ref={cardRef}
            aria-hidden
            className="pointer-events-none invisible fixed left-0 top-0 z-22 aspect-4/5 w-[clamp(220px,18vw,320px)] overflow-hidden rounded-[22px] bg-cream-dark opacity-0 shadow-[0_30px_60px_-24px_rgba(43,26,20,0.45)]"
        >
            {/* the column: one card high, the pictures below each other; moved by one card per reason */}
            <div className={`absolute inset-0 ${SLIDE}`} style={{ transform: `translateY(${-active * 100}%)` }}>
                {images.map((src, i) => (
                    <div key={src} className="absolute inset-x-0 h-full" style={{ top: `${i * 100}%` }}>
                        {/* eager: the card is hidden until the first hover, so a lazy picture would only
                            start loading then (empty card for a moment); these are small, load them now */}
                        <Image src={src} alt="" fill sizes="320px" loading="eager" className="object-cover" />
                    </div>
                ))}
            </div>
        </div>
    );
}
