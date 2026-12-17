import { readFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { CREATIONS, findCreation } from "@/Data/creations";

// The picture shown when someone shares a product link (WhatsApp, Facebook, LinkedIn, X…):
// the product's own pot, centred on the cream page colour, 1200 × 630.
// Next.js adds it to the product page by itself (og:image), so a new product gets its own picture
// with nothing to do. Every other page keeps the Momento picture (src/lib/shareImage.ts).
//
// It is a JPEG, not a PNG: the pots are big transparent PNGs (1–2 MB), and WhatsApp skips
// heavy preview pictures. Built once per product when the site is deployed.

export const size = { width: 1200, height: 630 };
export const contentType = "image/jpeg";

const CREAM = "#F7EFE2";
/** Room around the pot, so it never touches the edges (apps sometimes crop the picture a little). */
const POT_BOX = { width: 1000, height: 560 };

export const generateStaticParams = () => CREATIONS.map((c) => ({ slug: c.slug }));

type Params = { params: Promise<{ locale: string; slug: string }> };

export default async function Image({ params }: Params) {
    const creation = findCreation((await params).slug);
    // unknown product: the usual Momento picture
    const file = creation ? decodeURI(creation.image) : "/meta/share.jpg";
    const source = await readFile(path.join(process.cwd(), "public", file));

    // the pot, without its empty transparent margins, as big as fits in POT_BOX
    const pot = await sharp(await sharp(source).trim().toBuffer())
        .resize({ ...POT_BOX, fit: "inside" })
        .toBuffer();

    const jpeg = await sharp({ create: { ...size, channels: 3, background: CREAM } })
        .composite([{ input: pot, gravity: "center" }])
        .jpeg({ quality: 82, mozjpeg: true })
        .toBuffer();

    return new Response(new Uint8Array(jpeg), {
        headers: { "Content-Type": contentType, "Cache-Control": "public, max-age=31536000, immutable" },
    });
}
