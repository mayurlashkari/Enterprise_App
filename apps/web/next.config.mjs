/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Transpile shared workspace packages that ship raw TS/TSX.
  transpilePackages: [
    "@company/ui",
    "@company/core",
    "@company/types",
    "@company/api-client",
    "@company/validation",
  ],
};

export default nextConfig;
