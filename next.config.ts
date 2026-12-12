import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: false,
  serverExternalPackages: [
    "better-sqlite3",
    "@prisma/adapter-better-sqlite3",
    "@prisma/adapter-d1",
  ],
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      {
        source: "/directory",
        destination: "/installers",
        permanent: true,
      },
      {
        source: "/quote",
        destination: "/request-a-quote",
        permanent: true,
      },
      {
        source: "/resources",
        destination: "/guides",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
