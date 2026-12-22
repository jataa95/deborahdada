import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Images are pre-sized by scripts/images.mjs. This keeps next/image off the optimiser if it is ever used.
  images: { unoptimized: true },
  async headers() {
    return [
      {
        // Hashed file names, safe to cache forever.
        source: "/art/:file*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default nextConfig;
