import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Avoid Vercel Hobby's 5,000/month Image Optimization transformation cap on traffic spikes
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
