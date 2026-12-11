import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  // partialPrefetching is left off: with it on (Next 16.4.6), a page that calls notFound() while rendering
  // on request (an unknown news or property slug, for example) answered 200 instead of 404.
};

export default nextConfig;
