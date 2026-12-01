import SoftImage from "@/components/ui/SoftImage";
import { BODY } from "@/components/ui/Hairline";

// One reason of the "Pourquoi Momento" list: a hairline, a big thin number, the title and its text.
// Desktop: the reason being read is fully shown (number in burgundy), the others step back softly;
//          hovering a reason also shows its picture.
// Phones: its own picture first, softly melting into the page, then the text.

type Props = {
    number: string;
    title: string;
    text: string;
    image: string;
    active: boolean;
    onHover: () => void;
};

export default function ReasonRow({ number, title, text, image, active, onHover }: Props) {
    return (
        <div data-reason onMouseEnter={onHover} className="border-t border-burgundy/15 py-10 md:py-12 last:border-b">
            <SoftImage src={image} alt="" sizes="90vw" feather={7} className="mb-8 aspect-[4/5] w-full md:hidden" />

            <div
                className={`flex items-baseline gap-5 transition-opacity duration-700 motion-reduce:transition-none md:gap-8 ${
                    active ? "" : "md:opacity-45"
                }`}
            >
                <span
                    className={`w-[1.6em] shrink-0 font-display font-medium leading-none text-[clamp(40px,3.4vw,64px)] transition-colors duration-700 ${
                        active ? "text-burgundy" : "text-caramel/80"
                    }`}
                >
                    {number}
                </span>
                <div>
                    <h3 className="font-display font-medium leading-[1.1] text-burgundy text-[clamp(28px,2.5vw,44px)]">{title}</h3>
                    <p className={`${BODY} mt-4 max-w-[40ch]`}>{text}</p>
                </div>
            </div>
        </div>
    );
}
