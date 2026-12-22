/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        minimumCacheTTL: 60 * 60 * 24 * 31,
        remotePatterns: [
          {
            protocol: 'https',
            hostname: 'images.unsplash.com',
          },
        ],
      },
    async redirects() {
        return [
          { source: '/fixers', destination: '/tours-workshops/fixers', permanent: true },
        ]
    },
}
module.exports = nextConfig
