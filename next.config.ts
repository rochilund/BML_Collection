import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Permite compilar en otra carpeta (NEXT_DIST_DIR=.next-check) sin pisar la de `npm run dev`
  distDir: process.env.NEXT_DIST_DIR || ".next",
};

export default nextConfig;
