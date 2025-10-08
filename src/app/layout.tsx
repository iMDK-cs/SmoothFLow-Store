import type { Metadata } from "next";
import "./globals.css";
import Providers from "@/components/Providers";
import { NotificationProvider } from "@/components/EnhancedNotification";
import { Toaster } from 'react-hot-toast';
import { Cairo, Inter } from 'next/font/google';
import { SpeedInsights } from '@vercel/speed-insights/next';
import ConditionalFooter from '@/components/ConditionalFooter';
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://smoothflow.sa";

const cairo = Cairo({ 
  subsets: ['latin', 'arabic'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-cairo'
});

const inter = Inter({ 
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-inter'
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "SmoothFlow - حلول تقنية",
  description: "خدمات كمبيوتر احترافية في الرس - تركيب، صيانة، وإصلاح جميع أنواع أجهزة الكمبيوتر مع ضمان شامل وخدمة عملاء متميزة",
  keywords: "خدمات كمبيوتر, تركيب بي سي, صيانة بي سي, إصلاح بي سي, الرس, السعودية, SmoothFlow",
  authors: [{ name: "SmoothFlow" }],
  creator: "SmoothFlow",
  publisher: "SmoothFlow",
  
  // PWA metadata
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "SmoothFlow"
  },
  
  // Open Graph metadata for social sharing
  openGraph: {
    title: "SmoothFlow - حلول تقنية",
    description: "خدمات كمبيوتر احترافية في الرس ",
    url: SITE_URL,
    siteName: "SmoothFlow",
    images: [
      {
        url: `${SITE_URL}/images/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: "SmoothFlow - خدمات كمبيوتر احترافية",
      },
    ],
    locale: "ar_SA",
    type: "website",
  },
  
  // Twitter Card metadata
  twitter: {
    card: "summary_large_image",
    title: "SmoothFlow - حلول تقنية",
    description: "خدمات كمبيوتر احترافية في الرس",
    images: [`${SITE_URL}/images/twitter-image.jpg`],
    creator: "@MDK7_",
  },
  
  // Additional metadata
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  
  // TODO: add google site verification via env when available
  
  // App metadata
  applicationName: "SmoothFlow",
  category: "Technology",
  
  // Geo location
  other: {
    "geo.region": "SA-11",
    "geo.placename": "OU,O?O3",
    "geo.position": "25.8697;43.4951",
    "ICBM": "25.8697, 43.4951",
  },
  alternates: {
    canonical: SITE_URL,
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#0ea5e9' },
    { media: '(prefers-color-scheme: dark)', color: '#0ea5e9' }
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <head>
        {/* Preconnect to external domains */}
        
        {/* Favicon and app icons */}
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        
        {/* Manifest for PWA */}
        <link rel="manifest" href="/manifest.json" />
        
        
        
        {/* Structured data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "name": "SmoothFlow",
              "description": "خدمات كمبيوتر احترافية في الرس",
              "url": "https://smoothflow.sa",
              "telephone": "+966543156466",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "الرس",
                "addressLocality": "الرس",
                "addressRegion": "القصيم",
                "addressCountry": "SA"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": 25.8697,
                "longitude": 43.4951
              },
              "openingHours": "Mo-Su 09:00-22:00",
              "priceRange": "$$",
              "image": "/images/logo/store%20logo.png"
            })
          }}
        />
      </head>
      <body 
        className={`${cairo.variable} ${inter.variable} font-['Cairo',sans-serif] antialiased bg-slate-950 text-white overflow-x-hidden`}
        suppressHydrationWarning
      >
        <Providers>
          <NotificationProvider>
            <Toaster />
            {children}
          </NotificationProvider>
        </Providers>
        
        <ConditionalFooter />
        <SpeedInsights />
      </body>
    </html>
  );
}
