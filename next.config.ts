import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    unoptimized: true, // Keep local assets directly served and uncompressed if needed
  },
};

export default nextConfig;
