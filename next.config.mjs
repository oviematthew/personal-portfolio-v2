/** @type {import('next').NextConfig} */
const nextConfig = {
  // Serve images as-is. Vercel's image optimization quota ran out (402 OPTIMIZED_IMAGE_REQUEST_PAYMENT_REQUIRED).
  images: { unoptimized: true },
};

export default nextConfig;
