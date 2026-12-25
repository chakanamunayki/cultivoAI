/** @type {import('next').NextConfig} */
const nextConfig = {
  // Fix Turbopack workspace root detection on Windows
  // process.cwd() matches shell casing exactly; __dirname can differ on case-insensitive FS
  turbopack: {
    root: process.cwd(),
  },

  // Allow local preview from both localhost and 127.0.0.1 in development.
  allowedDevOrigins: ["127.0.0.1"],

  // Image optimization configuration
  images: {
    // Only the site's own pictures go through the image optimizer. Do not add an open host
    // such as raw.githubusercontent.com: anyone can put a file there and have us process it.
    remotePatterns: [],
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256],
  },

  compress: true,

  experimental: {
    optimizePackageImports: [
      "lucide-react",
      "@radix-ui/react-dialog",
      "@radix-ui/react-slot",
    ],
  },

  // English lives at "/", Spanish at "/es". A visitor who lands on an English address goes to
  // Spanish if they picked it before, or if their browser asks for Spanish (or Portuguese, the
  // closest) and they never picked English. Links to /es always stay in Spanish.
  async redirects() {
    const cookie = { type: "cookie", key: "cultivolabs-locale" };
    const browser = { type: "header", key: "accept-language", value: "([eE][sS]|[pP][tT]).*" };
    return ["/", "/family", "/privacy"].flatMap((source) => {
      const rule = { source, destination: source === "/" ? "/es" : `/es${source}`, permanent: false };
      return [
        { ...rule, has: [{ ...cookie, value: "es" }] },
        { ...rule, has: [browser], missing: [{ ...cookie, value: "en" }] },
      ];
    });
  },

  async headers() {
    const isDev = process.env.NODE_ENV === "development";

    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-XSS-Protection", value: "1; mode=block" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(self), geolocation=()" },
          ...(isDev
            ? [
                { key: "Cache-Control", value: "no-store, no-cache, must-revalidate, proxy-revalidate" },
                { key: "Pragma", value: "no-cache" },
                { key: "Expires", value: "0" },
              ]
            : []),
        ],
      },
      ...(isDev
        ? []
        : [
            {
              source: "/_next/static/(.*)",
              headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
            },
            {
              source: "/_next/image(.*)",
              headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
            },
            {
              source: "/fonts/(.*)",
              headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
            },
          ]),
    ];
  },
};

module.exports = nextConfig;
