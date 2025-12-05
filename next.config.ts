import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    domains: ['pixabay.com', 'images.unsplash.com', 'img.freepik.com'],
    unoptimized: true, // required for static export
  },
  ...(process.env.PROJECT_ID ? { output: 'export' } : {}), // write static HTML to ./out
}

export default nextConfig
