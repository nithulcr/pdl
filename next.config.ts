import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  pageExtensions: ['ts', 'tsx', 'js', 'jsx', 'md', 'mdx'],
  distDir: '.next',
  output: "standalone",

  webpack: (config, { isServer }) => {
    if (isServer) {
      config.externals.push('validator');
    }
    return config;
  },
  turbopack: {},
  /* config options here */
};

export default nextConfig;