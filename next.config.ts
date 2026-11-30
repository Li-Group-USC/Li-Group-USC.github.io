import type { NextConfig } from "next";

// Two deployment paths, both supported by this config:
//   • Vercel: no changes needed.
//   • GitHub Pages: set STATIC_EXPORT=1 (and BASE_PATH=/<repo-name> for a project site),
//     then `npm run build` writes a fully static site to ./out.
const staticExport = process.env.STATIC_EXPORT === "1";
const basePath = process.env.BASE_PATH ?? "";

const nextConfig: NextConfig = {
  ...(staticExport ? { output: "export", trailingSlash: true } : {}),
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  images: { unoptimized: true },
};

export default nextConfig;
