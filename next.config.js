/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  sassOptions: {
    prependData: `@import "./variables.scss";`
  },
  // Serve images as-is: Netlify's image optimizer (sharp) fails to load,
  // and the site's images are small. Next 12.2 only accepts this option
  // under `experimental`.
  experimental: {
    images: {
      unoptimized: true
    }
  }
};

module.exports = nextConfig;
