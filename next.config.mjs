/** @type {import('next').NextConfig} */
const nextConfig = {
  // Images are pre-sized JPEGs in /public/images. Serving them directly avoids
  // the on-demand image optimizer (and its quota on Vercel), so every image
  // loads on the live site.
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
