import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/lead-magnets/100-hooks-pdf", destination: "/lead-magnets/100-linkedin-hooks-pdf", permanent: true },
      { source: "/lead-magnets/30-day-branding-plan", destination: "/lead-magnets/30-day-personal-branding-plan", permanent: true },
      { source: "/lead-magnets/profile-checklist", destination: "/lead-magnets/linkedin-profile-checklist", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
    ];
  },
};

export default nextConfig;
