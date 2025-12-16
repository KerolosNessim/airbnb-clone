import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: { 
remotePatterns: [
  {
    protocol: "https",
    hostname: "images.unsplash.com",
      },
      {
    protocol: "https",
    hostname: "links.papareact.com",
  }
],
},
};

export default nextConfig;
