import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  allowedDevOrigins: ['192.168.29.65'],
  images: {
    domains: ['images.unsplash.com', "plus.unsplash.com"],
  },
};

export default nextConfig;
