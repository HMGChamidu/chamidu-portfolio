import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
      },
    ],
  },
  env: {
    // Evaluated once per build, so it equals the time of each deploy.
    BUILD_TIME: new Date().toISOString(),
  },
};

export default nextConfig;
