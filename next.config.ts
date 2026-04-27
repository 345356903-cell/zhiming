import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
  serverExternalPackages: ['lunar-javascript'],
  allowedDevOrigins: [
    '.space.z.ai',
  ],
  // Ensure API routes have enough time for ZAI SDK cold start retries
  experimental: {
    maxDuration: 60,
  },
};

export default nextConfig;
