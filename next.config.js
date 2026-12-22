const { widths } = require('./image-widths.json')

/** @type {import('next').NextConfig} */
const nextConfig = {
    // Builds plain files into `out`, so any web host can serve the site.
    output: 'export',
    // Makes /about/index.html instead of /about.html, which works without server rules.
    trailingSlash: true,
    images: {
        loader: 'custom',
        loaderFile: './image-loader.js',
        imageSizes: widths.filter((width) => width < 640),
        deviceSizes: widths.filter((width) => width >= 640),
      },
}
module.exports = nextConfig
