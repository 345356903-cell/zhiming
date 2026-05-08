import type { NextConfig } from "next";

const isNetlify =
  process.env.NETLIFY === "true" ||
  process.env.BUILD_TARGET === "netlify";

const nextConfig: NextConfig = {
  ...(isNetlify ? {} : { output: "standalone" }),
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
