/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: 'export',
  swcMinify: true,
  images: {
    unoptimized: true, // ⛔ تعطيل image optimization
  },
  eslint: {
    ignoreDuringBuilds: true, // This disables ESLint errors during the build
  },
}

module.exports = nextConfig;
