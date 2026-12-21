import { legacyAssetRedirects, legacyRedirects } from "./lib/seo/legacy-redirects.mjs";
import createNextIntlPlugin from "next-intl/plugin";

const redirects = [...legacyRedirects, ...legacyAssetRedirects];
const apexHost = [{ type: "host", value: "chinafreeweight.com" }];
const wwwOrigin = "https://www.chinafreeweight.com";
const manufacturerRedirects = [
  "/manufacturer/rubber-hex-dumbbell-manufacturer/",
  "/manufacturer/rubber-hex-dumbbell-manufacturer"
].map((source) => ({
  source,
  destination: "/manufacturer/rubber-hex-dumbbells-manufacturer",
  permanent: true
}));

function redirectFromApex({ source, destination }) {
  return { source, has: apexHost, destination: `${wwwOrigin}${destination}`, permanent: true };
}

/** @type {import("next").NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  skipTrailingSlashRedirect: true,
  experimental: {
    globalNotFound: true,
    cpus: 1,
    webpackBuildWorker: false,
    staticGenerationMaxConcurrency: 2,
    staticGenerationMinPagesPerWorker: 50
  },
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 31536000
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
          {
            key: "Content-Security-Policy-Report-Only",
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline' https://googletagmanager.com https://*.googletagmanager.com https://google-analytics.com https://*.google-analytics.com",
              "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
              "font-src 'self' data: https://fonts.gstatic.com",
              "img-src 'self' data: blob: https:",
              "connect-src 'self' https://formsubmit.co https://googletagmanager.com https://*.googletagmanager.com https://google-analytics.com https://*.google-analytics.com https://*.analytics.google.com",
              "frame-src 'self' https://www.googletagmanager.com https://www.openstreetmap.org",
              "form-action 'self' https://formsubmit.co"
            ].join("; ")
          },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()"
          }
        ]
      }
    ];
  },
  async redirects() {
    return [
      ...redirects.map(redirectFromApex),
      ...redirects,
      ...manufacturerRedirects.map(redirectFromApex),
      ...manufacturerRedirects,
      // Slash-strip before the apex catch-all so /foo/ on the apex host is a
      // single hop to https://www.chinafreeweight.com/foo, not a chain through
      // /foo/ on www. /:path+ does not match `/`, so the catch-all still sends
      // chinafreeweight.com/ to www.
      redirectFromApex({ source: "/:path+/", destination: "/:path+" }),
      {
        source: "/:path+/",
        destination: "/:path+",
        permanent: true
      },
      redirectFromApex({ source: "/:path*", destination: "/:path*" })
    ];
  }
};

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

// Hostinger wraps this file in a generated config that merges `output: "standalone"`.
// That merge only works when the default export is a config OBJECT; a phase function
// makes Hostinger drop every setting and fail with "no standalone server or static output".
// Keep `export default <object>` (see tests/seo/next-config-hostinger.test.ts).
// One publication cutoff is inlined into all built routes, including XML handlers that may run at request time.
process.env.CFW_PUBLICATION_BUILD_TIME ??= String(Date.now());

export default withNextIntl({
  ...nextConfig,
  output: "standalone",
  env: { CFW_PUBLICATION_BUILD_TIME: process.env.CFW_PUBLICATION_BUILD_TIME }
});
