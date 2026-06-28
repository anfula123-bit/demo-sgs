/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Allow local images from the public folder (default behavior)
    // Add remote domains here if needed in the future
    formats: ['image/webp', 'image/avif'],
  },
  // Enable strict mode for better development experience
  reactStrictMode: true,
};

export default nextConfig;
