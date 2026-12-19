import type { NextConfig } from "next";

const isGithubPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  basePath: isGithubPages ? "/samanvaya" : "",
  env: {
    NEXT_PUBLIC_BASE_PATH: isGithubPages ? "/samanvaya" : "",
  },
};

export default nextConfig;
