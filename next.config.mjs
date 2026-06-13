/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // DEMO: sallitaan Unsplash-paikkakuvat next/image-optimoinnille.
    // Vaihda asiakkaan omaan kuvalähteeseen / CDN:ään ennen julkaisua.
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
