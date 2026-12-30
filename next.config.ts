import type { NextConfig } from "next";
import { LEGACY_IMAGE_REDIRECTS } from "./src/data/imageRedirects";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/images/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
          {
            key: "X-Robots-Tag",
            value: "index, follow, max-image-preview:large",
          },
          {
            key: "Access-Control-Allow-Origin",
            value: "*",
          },
        ],
      },
      {
        source: "/:path*",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      { source: "/founder", destination: "/scavex-founder", permanent: true },
      { source: "/ceo", destination: "/scavex-ceo", permanent: true },
      { source: "/senthilbalaji-palanisamy", destination: "/about-senthilbalaji", permanent: true },
      { source: "/p-senthilbalaji", destination: "/senthilbalaji-profile", permanent: true },
      { source: "/career-milestones", destination: "/senthilbalaji-profile", permanent: true },
      { source: "/scavex-association", destination: "/scavex-company-association", permanent: true },
      { source: "/naval-architect", destination: "/about-senthilbalaji", permanent: true },
      { source: "/vedic-astrologer", destination: "/about-senthilbalaji", permanent: true },
      ...LEGACY_IMAGE_REDIRECTS,
    ];
  },
};

export default nextConfig;
