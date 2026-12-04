import createMDX from "@next/mdx";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  // GitHub Pages needs directory/index.html layout for nested routes
  trailingSlash: true,
  pageExtensions: ["ts", "tsx", "mdx"],
  images: {
    unoptimized: true,
  },
  distDir: "build",
};

const withMDX = createMDX({});

export default withMDX(nextConfig);
