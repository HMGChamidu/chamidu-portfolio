import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  poweredByHeader: false,
  env: {
    // Evaluated once per build, so it equals the time of each deploy.
    BUILD_TIME: new Date().toISOString(),
  },
};

export default nextConfig;
