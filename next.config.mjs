/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'oddly-offers.s3.amazonaws.com' },
    ],
  },
  output: 'standalone',
}

export default nextConfig
