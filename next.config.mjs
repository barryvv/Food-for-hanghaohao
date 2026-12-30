/** @type {import('next').NextConfig} */
const nextConfig = {
  // Expo static export lives in public/; Next only hosts API + rewrites.
  serverExternalPackages: ['@electric-sql/pglite'],
  async rewrites() {
    return [
      { source: '/recipe/:id', destination: '/recipe/%5Bid%5D.html' },
      { source: '/cook/:id', destination: '/cook/%5Bid%5D.html' },
      { source: '/edit/:id', destination: '/edit/%5Bid%5D.html' },
      { source: '/order/:id', destination: '/order/%5Bid%5D.html' },
      { source: '/settings', destination: '/settings.html' },
      { source: '/shopping', destination: '/shopping.html' },
      { source: '/schedule', destination: '/schedule.html' },
    ];
  },
};

export default nextConfig;
