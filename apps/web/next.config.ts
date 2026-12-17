import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    // Keep visited pages in the browser for 30 s so going back and forth is instant.
    // Server actions clear this cache after every change.
    staleTimes: { dynamic: 30, static: 180 },
  },
  async redirects() {
    return [{ source: '/skills', destination: '/profile', permanent: false }];
  },
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
};

export default nextConfig;
