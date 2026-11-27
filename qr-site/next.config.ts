import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  basePath: "/qr",
  output: "export",
  turbopack: { root: process.cwd() },
};

export default nextConfig;
