import type { NextConfig } from "next";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  ...(process.env.VERCEL ? {} : { distDir: ".next-webpack" }),
  turbopack: {
    root: projectRoot,
  },
};

export default nextConfig;
