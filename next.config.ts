import type { NextConfig } from "next";

const nextConfig: NextConfig = {
   images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'concisemist-us.backendless.app',
      },
      {
        protocol: 'https',
        hostname: "randomuser.me",
      },
    ],
  },
};

export default nextConfig;
