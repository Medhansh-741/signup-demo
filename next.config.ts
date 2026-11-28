import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Previews reach the dev server over 127.0.0.1, which Next blocks as a
  // cross-origin dev resource by default; without this the page never hydrates.
  allowedDevOrigins: ["127.0.0.1"],
};

export default nextConfig;
