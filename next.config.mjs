/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "toporrey.com",
        pathname: "/**"
      }
    ]
  }
};

export default nextConfig;
