import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["three"],
  async redirects() {
    return [
      { source: "/dashboard/home", destination: "/", permanent: true },
      { source: "/dashboard/blog", destination: "/blog", permanent: true },
      { source: "/dashboard/team", destination: "/equipo", permanent: true },
    ];
  },
};

export default nextConfig;
