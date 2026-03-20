import type { NextConfig } from "next";

const allowedOrigins = process.env.ALLOWED_ORIGINS
  ? process.env.ALLOWED_ORIGINS.split(",").map((o) => o.trim())
  : ["http://localhost:3000"];

const nextConfig: NextConfig = {
  // Required for Replit's proxied environment
  experimental: {
    serverActions: {
      allowedOrigins,
    },
  },
  // Allow any *.replit.dev or *.repl.co hostname for image optimization
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "*.supabase.co" },
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "*.replit.dev" },
      { protocol: "https", hostname: "*.repl.co" },
    ],
  },
};

export default nextConfig;
