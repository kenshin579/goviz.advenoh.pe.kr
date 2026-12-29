/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  // The two languages have root layouts of their own, so the 404 page needs a file of its own.
  experimental: { globalNotFound: true },
};

export default nextConfig;
