import { withSentryConfig } from '@sentry/nextjs';
import type { NextConfig } from "next";
import withBundleAnalyzer from '@next/bundle-analyzer';

const analyze = withBundleAnalyzer({
  enabled: process.env.ANALYZE === 'true',
});


const nextConfig: NextConfig = {
  reactStrictMode: true,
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

export default withSentryConfig(analyze(nextConfig), {
  // For all available options, see:
  // https://www.npmjs.com/package/@sentry/webpack-plugin#options

  org: "newsbite",

  project: "javascript-nextjs",

  // Only print logs for uploading source maps in CI
  silent: !process.env.CI,

  // For all available options, see:
  // https://docs.sentry.io/platforms/javascript/guides/nextjs/manual-setup/

  // Upload a larger set of source maps for prettier stack traces (increases build time)
  widenClientFileUpload: true,

  // Uncomment to route browser requests to Sentry through a Next.js rewrite to circumvent ad-blockers.
  // This can increase your server load as well as your hosting bill.
  // Note: Check that the configured route will not match with your Next.js middleware, otherwise reporting of client-
  // side errors will fail.
  // tunnelRoute: "/monitoring",

  webpack: {
    // Enables automatic instrumentation of Vercel Cron Monitors. (Does not yet work with App Router route handlers.)
    // See the following for more information:
    // https://docs.sentry.io/product/crons/
    // https://vercel.com/docs/cron-jobs
    automaticVercelMonitors: true,

    // Tree-shaking options for reducing bundle size
    treeshake: {
      // Automatically tree-shake Sentry logger statements to reduce bundle size
      removeDebugLogging: true,
    },
  },
});
