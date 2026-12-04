/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // All images are our own static files in /public/images (mostly SVGs).
    // Serving them as-is turns off the Next.js image optimizer endpoint,
    // which removes the image-optimizer security advisories that affect Next 14.
    unoptimized: true,
  },
};

module.exports = nextConfig;
