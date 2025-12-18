import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: false,
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'yewcyueutwdgcbmfxjel.supabase.co' },
      { protocol: 'https', hostname: 'pyktyyjoyfaprsvkuvzh.supabase.co' },

      { protocol: 'https', hostname: 'example.com' },
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'lh3.googleusercontent.com' },
      { protocol: 'https', hostname: 'via.placeholder.com' },
      { protocol: 'https', hostname: 'www.pexels.com' },
      { protocol: 'https', hostname: 'i.pinimg.com' },

      { protocol: 'https', hostname: 'cdn.codeflare.in' },
      { protocol: 'https', hostname: 'amazonaws.com' },
      { protocol: 'https', hostname: 'avatars.githubusercontent.com' },


      { protocol: 'https', hostname: 'newsbite-app-assets.s3.us-east-1.amazonaws.com' },
      { protocol: 'https', hostname: 'newsbite-storage.s3.eu-north-1.amazonaws.com' },

      { protocol: 'http', hostname: 'localhost' },
      { protocol: 'http', hostname: 'localhost', port: '3001' },
      { protocol: 'http', hostname: '127.0.0.1' },
      { protocol: 'http', hostname: '127.0.0.1', port: '3001' },

      { protocol: 'http', hostname: '13.61.183.220' },
      { protocol: 'http', hostname: '16.170.140.111' },
    ],
  },
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: 'http://127.0.0.1:3001/api/:path*',
        // destination: 'http://localhost:3001/api/:path*',
      },
      {
        source: '/socket.io/:path*',
        destination: 'http://localhost:3001/socket.io/:path*',
        // destination: 'http://127.0.0.1:3001/socket.io/:path*',
      }
    ];
  },
};

export default nextConfig;
