import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  // If your repo is not named username.github.io, uncomment and set the basePath
  // basePath: '/website', // Replace 'website' with your repo name if needed
};

export default nextConfig;
