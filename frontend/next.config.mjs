import path from 'node:path';
import { fileURLToPath } from 'node:url';

const nextConfig = {
  async redirects() {
    return [
      ...['/index.html', '/averon-main.html', '/frontend/averon-main.html', '/frontend'].map(source => ({
        source, destination: '/', permanent: true,
      })),
      { source: '/specialties', destination: '/specialities', permanent: true },
      { source: '/about-us', destination: '/about', permanent: true },
      { source: '/contact-us', destination: '/contact', permanent: true },
      { source: '/blogs', destination: '/blog', permanent: true },
    ];
  },
  // Allow production checks to use fresh output without disturbing the live preview.
  distDir: process.env.AVERON_NEXT_DIST_DIR || '.next',
  turbopack: { root: path.dirname(fileURLToPath(import.meta.url)) },
};

export default nextConfig;
