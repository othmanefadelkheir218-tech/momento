import Image from "next/image";
import { REASONS } from "./reasons";

// Phones only: the picture that stays under the header while the three reasons scroll by below it.
// It slides to the picture of the reason being read (`active`, from useActiveLine.ts): the same film
// strip as the desktop card (FollowPicture), driven by the scroll instead of the mouse. The arriving
// picture also settles from a very slight zoom. Soft edges, no frame.
// The warm background behind it hides the text that passes under (reasons 1 and 2 only: it lets go
// when the last one arrives, see WhyMomento.tsx). Reduced motion: it simply changes.

const SLIDE = "transition-transform duration-[900ms] ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none";
const ZOOM = "transition-transform duration-[1800ms] ease-out motion-reduce:transition-none";
const SOFT_EDGES =
    "linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)," +
    "linear-gradient(to bottom, transparent, #000 8%, #000 92%, transparent)";

export default function LivingPicture({ active }: { active: number }) {
    return (
        // top-[72px]: the height of the phone header
        <div aria-hidden className="sticky top-[72px] z-10 -mx-5 bg-cream-dark px-5 md:hidden">
            <div
                className="relative h-[42svh] overflow-hidden"
                style={{ maskImage: SOFT_EDGES, WebkitMaskImage: SOFT_EDGES, maskComposite: "intersect", WebkitMaskComposite: "source-in" }}
            >
                <div className={`absolute inset-0 ${SLIDE}`} style={{ transform: `translateY(${-active * 100}%)` }}>
                    {REASONS.map(({ key, image, focus }, i) => (
                        <div key={key} className="absolute inset-x-0 h-full overflow-hidden" style={{ top: `${i * 100}%` }}>
                            <Image
                                src={image}
                                alt=""
                                fill
                                sizes="(max-width: 767px) 92vw, 1px"
                                // all three ready before they slide in (they wait outside the window,
                                // where lazy loading would only start them as they arrive)
                                loading="eager"
                                className={`object-cover ${ZOOM} ${i === active ? "scale-100" : "scale-[1.1]"}`}
                                style={{ objectPosition: focus }}
                            />
                        </div>
                    ))}
                </div>
            </div>
            {/* the text fades away softly just under the picture */}
            <div className="pointer-events-none absolute inset-x-0 top-full h-6 bg-linear-to-b from-cream-dark to-transparent" />
        </div>
    );
}
