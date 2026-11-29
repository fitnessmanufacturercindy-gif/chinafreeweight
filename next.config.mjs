import { legacyAssetRedirects, legacyRedirects } from "./lib/seo/legacy-redirects.mjs";
import { PHASE_PRODUCTION_BUILD } from "next/constants.js";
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

export default function config(phase) {
  if (phase !== PHASE_PRODUCTION_BUILD) return withNextIntl(nextConfig);

  // Inline one cutoff in all built routes, including XML handlers that may run at request time.
  process.env.CFW_PUBLICATION_BUILD_TIME ??= String(Date.now());
  return withNextIntl({
    ...nextConfig,
    env: { CFW_PUBLICATION_BUILD_TIME: process.env.CFW_PUBLICATION_BUILD_TIME }
  });
}
