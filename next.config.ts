import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  // Preserve rankings and bookmarks from the previous site's URLs
  async redirects() {
    const map: [string, string][] = [
      ["/general-dentistry", "/treatments/general-dentistry"],
      ["/cosmetic-dentistry", "/treatments/cosmetic-dentistry"],
      ["/dental-implants", "/treatments/dental-implants"],
      ["/denture-options", "/treatments/dentures"],
      ["/denture-problem", "/treatments/dentures"],
      ["/denture-repairs", "/treatments/dentures"],
      ["/denture-cleaning-services", "/treatments/dentures"],
      ["/conatct-us", "/contact-us"],
      ["/team/nick-peacock", "/our-team/nick-peacock"],
      ["/team/nick-peacock-2", "/our-team/dr-nik-stoy"],
      ["/team/amanda-benson", "/our-team/amanda-benson"],
      ["/team/dr-rose-marie-earnden", "/our-team/dr-rose-marie-earnden"],
      ["/team/dr-jon-slater", "/our-team/dr-jon-slater"],
      ["/team/catherine-atherton", "/our-team/catherine-atherton"],
      ["/team/kayleigh-lincoln-crowther", "/our-team/kayleigh-lincoln"],
      ["/team/linsey-outlaw", "/our-team/linsey-outlaw"],
    ];
    return map.map(([source, destination]) => ({ source, destination, permanent: true }));
  },
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 85, 90],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
