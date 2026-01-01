import type { NextConfig } from "next";
import withBundleAnalyzer from '@next/bundle-analyzer';

const analyze = withBundleAnalyzer({
  enabled: process.env.ANALYZE === 'true',
});


const nextConfig: NextConfig = {
  reactStrictMode: false,
  output: "standalone",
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
      { protocol: 'https', hostname: 'ui-avatars.com' },
      { protocol: 'https', hostname: 'cdn-icons-png.flaticon.com' },

      { protocol: 'https', hostname: 'cdn.codeflare.in' },
      { protocol: 'https', hostname: 'amazonaws.com' },
      { protocol: 'https', hostname: 'avatars.githubusercontent.com' },


      { protocol: 'https', hostname: 'newsbite-app-assets.s3.us-east-1.amazonaws.com' },
      { protocol: 'https', hostname: 'newsbite-storage.s3.eu-north-1.amazonaws.com' },
      { protocol: 'https', hostname: '**.s3.amazonaws.com' },
      { protocol: 'https', hostname: '**.s3.ap-south-1.amazonaws.com' },

      { protocol: 'http', hostname: 'localhost' },
      { protocol: 'http', hostname: 'localhost', port: '3001' },
      { protocol: 'http', hostname: '127.0.0.1' },
      { protocol: 'http', hostname: '127.0.0.1', port: '3001' },

      { protocol: 'http', hostname: '13.61.183.220' },
      { protocol: 'http', hostname: '16.170.140.111' },
      { protocol: 'https', hostname: 'newsbite.in' },
      { protocol: 'https', hostname: 'www.newsbite.in' },
    ],
  },
  async rewrites() {
    // Extract the base URL from the API URL (removing '/api' if present)
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://16.170.140.111/api';
    const baseUrl = apiUrl.endsWith('/api') ? apiUrl.slice(0, -4) : apiUrl;

    return [
      {
        source: '/api/:path*',
        destination: `${baseUrl}/api/:path*`,
      },
      {
        source: '/socket.io/:path*',
        destination: `${baseUrl}/socket.io/:path*`,
      }
    ];
  },
};

export default analyze(nextConfig);
