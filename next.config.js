const { widths } = require('./image-widths.json')

/** @type {import('next').NextConfig} */
const nextConfig = {
    // Builds plain files into `out`, so any web host can serve the site.
    output: 'export',
    // Makes /about/index.html instead of /about.html, which works without server rules.
    trailingSlash: true,
    // Finds `node_modules` here even if a parent folder has its own package files.
    turbopack: { root: __dirname },
    poweredByHeader: false,
    images: {
        loader: 'custom',
        loaderFile: './image-loader.js',
        imageSizes: widths.filter((width) => width < 640),
        qualities: [70, 75],
        deviceSizes: widths.filter((width) => width >= 640),
      },
}
module.exports = nextConfig
