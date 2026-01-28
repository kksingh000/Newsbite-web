import './globals.css';
import { Montserrat, Inter, Playfair_Display } from 'next/font/google';
import type { Metadata } from 'next';
import Script from 'next/script';
import { Toaster } from 'sonner';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';

import { AppProviders } from '@/providers/AppProviders';

// Bypass TypeScript checks for AMP elements
const AmpAd = 'amp-ad' as any;
const AmpAutoAds = 'amp-auto-ads' as any;

// ✅ Fonts
const montserrat = Montserrat({
  weight: ['400', '700', '900'],
  variable: '--font-montserrat',
  subsets: ['latin'],
  display: 'swap',
});

const inter = Inter({
  weight: ['400', '500', '700'],
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
});

const playfair = Playfair_Display({
  weight: ['400', '700', '900'],
  variable: '--font-serif',
  subsets: ['latin'],
  display: 'swap',
});

// ✅ Metadata (SEO Optimized)
export const metadata: Metadata = {
  title: {
    default: 'NewsBite - Latest News and Updates',
    template: '%s | NewsBite',
  },
  description:
    'Stay informed with the latest news, breaking stories, and in-depth analysis from around the world. Covering politics, business, tech, sports, entertainment, and more — all in one place.',
  keywords:
    'news, newsbite, latest news, breaking news, current events, world news, India news, business news, tech updates, trending news, politics, sports, global news',
  metadataBase: new URL('https://newsbite.in'),
  alternates: {
    canonical: 'https://www.newsbite.in/',
  },
  openGraph: {
    title: 'NewsBite - Latest News and Updates',
    description:
      'Stay updated with breaking stories and in-depth analysis across politics, business, tech, and more. Your daily dose of trusted news.',
    url: 'https://www.newsbite.in/',
    siteName: 'NewsBite',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/og-default.jpg',
        width: 1200,
        height: 630,
        alt: 'NewsBite - Latest News & Updates',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@newsbite_in',
    creator: '@newsbite_in',
    title: 'NewsBite - Latest News and Updates',
    description:
      'Stay updated with breaking stories, global insights, and trending topics from NewsBite.',
    images: ['/og-default.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },
  authors: [{ name: 'NewsBite', url: 'https://www.newsbite.in/' }],
  other: {
    'og:see_also': [
      'https://x.com/newsbite_in',
      'https://www.instagram.com/newsbite_in',
      'https://www.reddit.com/user/newsbite_in/',
      'https://www.youtube.com/@newsbite_in',
    ],
  },
};

// ✅ Root Layout
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en"  className="scroll-smooth" suppressHydrationWarning>
      <head>
        {/* ✅ Google AdSense Verification Script */}
        <Script
          id="google-adsense"
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5036462410327359"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
        {/* Google Amp Ads */}
        <script async custom-element="amp-ad" src="https://cdn.ampproject.org/v0/amp-ad-0.1.js"></script>

        {/* ✅ AMP Auto Ads */}
        <script async custom-element="amp-auto-ads"
          src="https://cdn.ampproject.org/v0/amp-auto-ads-0.1.js">
        </script>


        {/* ✅ JSON-LD Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'NewsBite',
              url: 'https://www.newsbite.in/',
              logo: 'https://www.newsbite.in/og-default.jpg',
              sameAs: [
                'https://x.com/newsbite_in',
                'https://www.instagram.com/newsbite_in',
                'https://www.reddit.com/user/newsbite_in/',
                'https://www.youtube.com/@newsbite_in',
              ],
            }),
          }}
        />

        {/* AdsTerra -- EffectiveGate CPM */}
        <script async data-cfasync="false" src="https://pl28582208.effectivegatecpm.com/e9c5b186945301d96cdddd437fb5afea/invoke.js"></script>
        <div id="container-e9c5b186945301d96cdddd437fb5afea"></div>
      </head>

      <body
        className={`${montserrat.variable} ${inter.variable} ${playfair.variable} antialiased bg-background text-foreground font-sans`}
        suppressHydrationWarning
      >
        {/* Google Amp Ads */}
        <AmpAd width="100vw" height="320"
          type="adsense"
          data-ad-client="ca-pub-5036462410327359"
          data-ad-slot="1678431523"
          data-auto-format="rspv"
          data-full-width="">
          {/* @ts-ignore */}
          <div overflow=""></div>
        </AmpAd>

        {/* Amp Ads */}
        <AmpAutoAds type="adsense"
          data-ad-client="ca-pub-5036462410327359">
        </AmpAutoAds>

        {/* AdsTerra -- EffectiveGate */}
        <div id="container-e9c5b186945301d96cdddd437fb5afea"></div>

        <AppProviders>
          {children}
          <Toaster />
        </AppProviders>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
