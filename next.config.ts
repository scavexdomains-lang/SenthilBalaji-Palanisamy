import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  poweredByHeader: false,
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
    ];
  },
};

export default nextConfig;
