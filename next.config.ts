import type { NextConfig } from "next";
import path from "path";

const projectRoot = path.resolve(__dirname);

const nextConfig: NextConfig = {
  turbopack: {
    root: projectRoot,
    resolveAlias: {
      tailwindcss: path.join(projectRoot, "node_modules/tailwindcss"),
      "tw-animate-css": path.join(
        projectRoot,
        "node_modules/tw-animate-css"
      ),
      "shadcn/tailwind.css": path.join(
        projectRoot,
        "node_modules/shadcn/tailwind.css"
      ),
    },
  },
  experimental: {
    optimizePackageImports: ["framer-motion", "lucide-react"],
  },
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 60,
  },
  async redirects() {
    return [
      {
        source: "/blog/vyop-is-live-indias-first-ai-billing-and-accountant-app",
        destination: "/blog",
        permanent: true,
      },
      {
        source: "/blog/worst-birthday-ever-but-vyop-is-here",
        destination: "/blog",
        permanent: true,
      },
      {
        source: "/privacy-policy",
        destination: "/privacy",
        permanent: true,
      },
      {
        source: "/solutions/stationery-books",
        destination: "/solutions/stationery-bookshop",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
