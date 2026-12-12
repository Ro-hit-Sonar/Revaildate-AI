/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Images in public/images are pre-sized WebP; skip the Vercel optimizer quota.
    unoptimized: true,
  },
  async redirects() {
    // Old v0-era routes. Session 4 owns the final list.
    return ["/login", "/review", "/about"].map((source) => ({
      source,
      destination: "/",
      permanent: false,
    }))
  },
}

export default nextConfig
