import SoftImage from "@/components/ui/SoftImage";
import { LABEL, number } from "@/components/ui/Hairline";

// Desktop only: the big picture beside the list. The three pictures lie on top of each other and the
// one of the reason being read fades in slowly (a very light settle from 103%). Under it, a quiet
// "01 —— 03" counter whose hairline fills as the visitor reads on.

type Props = { images: readonly string[]; active: number };

export default function ReasonPicture({ images, active }: Props) {
    const total = images.length;
    return (
        <div>
            <div className="relative aspect-[4/5] w-full">
                {images.map((src, i) => (
                    <div
                        key={src}
                        aria-hidden
                        className={`absolute inset-0 transition-[opacity,transform] duration-[1400ms] ease-out motion-reduce:transition-none ${
                            i === active ? "scale-100 opacity-100" : "scale-[1.03] opacity-0"
                        }`}
                    >
                        <SoftImage src={src} alt="" sizes="(max-width: 767px) 1px, 40vw" quality={90} feather={8} className="h-full w-full" />
                    </div>
                ))}
            </div>

            <div aria-hidden className={`${LABEL} mt-6 flex items-center gap-4 px-[8%]`}>
                <span className="text-burgundy">{number(active)}</span>
                <span className="relative h-px flex-1 bg-burgundy/15">
                    <span
                        className="absolute inset-y-0 left-0 bg-burgundy/60 transition-[width] duration-[1400ms] ease-out motion-reduce:transition-none"
                        style={{ width: `${((active + 1) / total) * 100}%` }}
                    />
                </span>
                <span>{number(total - 1)}</span>
            </div>
        </div>
    );
}
