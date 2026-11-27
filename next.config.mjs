/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export", // static site -> generated in ./out
  images: { unoptimized: true }, // required for static export
  trailingSlash: true,
  // If deploying to https://user.github.io/repo-name, uncomment:
  // basePath: "/repo-name",
};

export default nextConfig;
