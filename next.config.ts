import type { NextConfig } from "next";

import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin();

/** @type {import('next').NextConfig} */
const nextConfig: NextConfig = {
  /* config options here */
  images: {
    qualities: [75, 90],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
  // Home hero frames: the browser keeps them for a year and never asks the server again. Without this,
  // Vercel serves /public files with "max-age=0": every visit (and every new deploy) re-checked all the
  // frames, and the hero skipped the ones not back yet (it held a frame, then jumped).
  // ⚠ So NEVER replace frames in an existing folder: put a new video in a new folder (hero-frames-v4…),
  // as with v1 / v3 (heroFrames/index.ts).
  async headers() {
    const year = [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }];
    return [
      { source: "/hero-frames/:file*", headers: year },
      { source: "/hero-frames-v3/:file*", headers: year },
    ];
  },
  // Old page addresses → the new ones (the pages were renamed). Temporary (307) during the rebuild.
  async redirects() {
    const locale = ":locale(nl|fr|de|en)";
    const moved = [
      ["menu/:path*", "creations"],
      ["about", "our-story"],
      ["faq", "questions"],
      ["become-a-client", "become-a-partner"],
      ["franchise", "become-a-partner"],
    ];
    return moved.map(([from, to]) => ({ source: `/${locale}/${from}`, destination: `/:locale/${to}`, permanent: false }));
  },
  // reactCompiler: true, // React Compiler might be experimental or causing issues, but let's keep it if it was there. Actually, let's keep it.
};

export default withNextIntl(nextConfig); // Force Restart
