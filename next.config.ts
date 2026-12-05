import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  agentRules: false,
  async redirects() {
    return [
      { source: "/account", destination: "/dashboard", permanent: false },
      { source: "/account/billing", destination: "/dashboard/billing", permanent: false },
      { source: "/developers", destination: "/docs", permanent: false },
      { source: "/admin", destination: "/ops/insights", permanent: false },
      { source: "/ghar", destination: "/try", permanent: true },
      { source: "/ghar/:path*", destination: "/try", permanent: true },
      { source: "/compare", destination: "/try", permanent: true },
      { source: "/search", destination: "/try", permanent: true },
      { source: "/cart", destination: "/try", permanent: true },
    ];
  },
  turbopack: {
    root: process.cwd(),
  },
  serverExternalPackages: ["mongoose"],
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "picsum.photos" },
      { protocol: "https", hostname: "fastly.picsum.photos" },
    ],
  },
};

export default nextConfig;
