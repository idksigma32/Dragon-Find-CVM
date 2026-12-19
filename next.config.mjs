/** @type {import('next').NextConfig} */
const nextConfig = {
  // Playwright drives the dev server on 127.0.0.1; without this Next blocks it and pages never hydrate.
  allowedDevOrigins: ["127.0.0.1"],
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "**" }
    ]
  }
};

export default nextConfig;
