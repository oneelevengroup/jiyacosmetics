/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // Placeholders ship as local SVGs in /public/images (trusted, first-party).
    // Real photos (JPG/PNG/WebP) added later are optimized normally.
    dangerouslyAllowSVG: true,
    contentDispositionType: "inline",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  async redirects() {
    return [
      // The old site served the bleph landing page with a .html extension; the
      // new build only has the extensionless route. Preserve inbound links/ads.
      {
        source: "/blepharoplasty-special.html",
        destination: "/blepharoplasty-special",
        permanent: true,
      },
      // Old jiyacosmetic.com blepharoplasty service URL -> new consult page.
      {
        source: "/services/blepharoplasty-raleigh",
        destination: "/blepharoplasty",
        statusCode: 301,
      },
      // The two bleph service pages are folded into the /blepharoplasty consult page.
      {
        source: "/services/upper-blepharoplasty",
        destination: "/blepharoplasty",
        statusCode: 301,
      },
      {
        source: "/services/lower-blepharoplasty",
        destination: "/blepharoplasty",
        statusCode: 301,
      },
      // Renamed to keep "stem cell" wording off ad destinations (Google Ads policy).
      {
        source: "/services/nanofat-stem-cell",
        destination: "/services/nanofat-hair-therapy",
        statusCode: 301,
      },
    ];
  },
};

export default nextConfig;
