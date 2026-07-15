import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Bande passante mobile prioritaire (brief §0) : formats modernes uniquement.
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
