// file: next.config.mjs
/** @type {import('next').NextConfig} */
const nextConfig = {
  // old: experimental.serverComponentsExternalPackages
  serverExternalPackages: [], // add pkgs here if you must import server-only node modules
  images: { formats: ["image/avif", "image/webp"] }
}
export default nextConfig
