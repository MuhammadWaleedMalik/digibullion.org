import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "digigold.com",
      },
      {
        protocol: "https",
        hostname: "www.digigold.com",
      },
    ],
  },
};

export default nextConfig;
