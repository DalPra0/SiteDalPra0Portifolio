/** @type {import('next').NextConfig} */
const nextConfig = {
  // Removido output: 'export' - deixa Vercel fazer deploy normal do Next.js
  images: {
    unoptimized: true,
  },
}

export default nextConfig
