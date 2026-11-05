import type { NextConfig } from "next";

const projectBUrl = (process.env.PROJECT_B_URL || "http://localhost:4321").replace(/\/$/, "");

const nextConfig: NextConfig = {
  compress: true,
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 31536000,
  },
  async redirects() {
    return [
      {
        source: "/services",
        destination: "/solutions",
        permanent: true,
      },
      {
        source: "/admin",
        destination: "/certification/admin",
        permanent: false,
      },
      {
        source: "/certificate",
        destination: "/certification",
        permanent: false,
      },
      {
        source: "/certificate/:path*",
        destination: "/certification/:path*",
        permanent: false,
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: "/certification",
        destination: `${projectBUrl}/certification`,
      },
      {
        source: "/certification/:path*",
        destination: `${projectBUrl}/certification/:path*`,
      },
      // Fallback for missing slash between base and assets
      {
        source: "/certificationassets/:path*",
        destination: `${projectBUrl}/certification/assets/:path*`,
      },
      // Fallback proxy for static assets and favicon if referenced from root domain
      {
        source: "/assets/:path*",
        destination: `${projectBUrl}/certification/assets/:path*`,
      },
      {
        source: "/favicon.svg",
        destination: `${projectBUrl}/certification/favicon.svg`,
      },
      // Vite and Astro dev endpoints for local development HMR, hydration, dependencies, and CSS:
      {
        source: "/node_modules/:path*",
        destination: `${projectBUrl}/node_modules/:path*`,
      },
      {
        source: "/@solid-refresh",
        destination: `${projectBUrl}/@solid-refresh`,
      },
      {
        source: "/@solid-refresh/:path*",
        destination: `${projectBUrl}/@solid-refresh/:path*`,
      },
      {
        source: "/@vite/:path*",
        destination: `${projectBUrl}/@vite/:path*`,
      },
      {
        source: "/@fs/:path*",
        destination: `${projectBUrl}/@fs/:path*`,
      },
      {
        source: "/@id/:path*",
        destination: `${projectBUrl}/@id/:path*`,
      },
      {
        source: "/src/:path*",
        destination: `${projectBUrl}/src/:path*`,
      },
      {
        source: "/_astro/:path*",
        destination: `${projectBUrl}/certification/_astro/:path*`,
      },
    ];
  },
};

export default nextConfig;
