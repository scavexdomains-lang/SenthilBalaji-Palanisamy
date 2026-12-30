import type { Metadata, Viewport } from "next";
import Script from "next/script";
import {
  Inter,
  Plus_Jakarta_Sans,
  Space_Grotesk,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import { SITE_CONFIG, SITE_URL } from "@/content/site-config";
import { EntitySchema } from "@/components/EntitySchema";
import { SiteFooter } from "@/components/SiteFooter";
import {
  ExecutiveMotionProvider,
  ExecutiveScrollRail,
} from "@/components/ExecutiveMotion";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-satoshi",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0F172A",
  width: "device-width",
  initialScale: 1,
};

const gscVerification = process.env.NEXT_PUBLIC_GSC_VERIFICATION;
const gaMeasurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "P. SenthilBalaji (SenthilBalaji P) | Scavex & Josiyar.in",
    template: "%s",
  },
  description: SITE_CONFIG.supportingStatement,
  applicationName: "P. SenthilBalaji (SenthilBalaji P) Official Executive Portfolio",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
      { url: "/images/scavex-icon.png", type: "image/png", sizes: "192x192" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  verification: gscVerification ? { google: gscVerification } : undefined,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-IN"
      className={`${inter.variable} ${plusJakarta.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700,900&display=swap"
        />
        <link rel="sitemap" type="application/xml" title="Sitemap" href="/sitemap.xml" />
        <link rel="sitemap" type="application/xml" title="Image Sitemap" href="/image-sitemap.xml" />
        <link
          rel="alternate"
          type="application/rss+xml"
          title="P. SenthilBalaji Media RSS Feed"
          href="/media-feed.xml"
        />
        <EntitySchema />
      </head>
      <body className="flex min-h-dvh flex-col bg-[#F9FAFB] text-[#0F172A]">
        {gaMeasurementId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaMeasurementId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${gaMeasurementId}');`}
            </Script>
          </>
        )}

        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <ExecutiveMotionProvider>
          <ExecutiveScrollRail />
          <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
            {children}
          </main>
          <SiteFooter />
        </ExecutiveMotionProvider>
      </body>
    </html>
  );
}
