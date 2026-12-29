import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=()",
  },
  // Content Security Policy, watch-only for now (owner plan 2026-12-17): the browser reports what
  // it would block but blocks nothing. Once the live site shows no reports, rename the key to
  // "Content-Security-Policy". Everything the site loads is its own; Next.js needs inline scripts.
  {
    key: "Content-Security-Policy-Report-Only",
    value: [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline'",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob:",
      "font-src 'self'",
      "connect-src 'self'",
      // The online radio; zeno.fm passes the listener on to surfernetwork.com.
      "media-src 'self' https://*.zeno.fm https://*.surfernetwork.com",
      "frame-ancestors 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "object-src 'none'",
    ].join("; "),
  },
];

const nextConfig: NextConfig = {
  // The assistant (WhatsApp and /ai) reads the notices while running, not only at build time.
  outputFileTracingIncludes: { "/api/whatsapp": ["./content/notices/**"], "/api/ai": ["./content/notices/**"] },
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
