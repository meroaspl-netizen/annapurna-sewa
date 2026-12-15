import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=()",
  },
];

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
  // Short links to share on WhatsApp: straight to the renewal fee box.
  async redirects() {
    return [
      { source: "/shulka", destination: "/shram#shulka", permanent: false },
      { source: "/en/shulka", destination: "/en/shram#shulka", permanent: false },
      { source: "/ssf-hisab", destination: "/ssf#yogdan", permanent: false },
      { source: "/en/ssf-hisab", destination: "/en/ssf#yogdan", permanent: false },
    ];
  },
  images: {
    formats: ["image/webp"],
  },
};

export default nextConfig;
