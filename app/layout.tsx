import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const BASE_URL = "https://solaris01.vercel.app/"; // TODO: update to production domain

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),

  // Core
  title: {
    default: "Solaris — Cut Your Energy Bill by Up to 80% with Solar",
    template: "%s | Solaris",
  },
  description:
    "Solaris designs and installs residential and commercial solar panel systems. Save up to 80% on your energy bill, get a free quote in minutes, and go live in as little as 3 weeks.",
  keywords: [
    "solar panels",
    "solar energy",
    "residential solar",
    "commercial solar",
    "solar installation",
    "energy savings",
    "renewable energy",
    "solar power system",
    "cut energy bill",
    "home solar",
  ],
  authors: [{ name: "Solaris", url: BASE_URL }],
  creator: "Solaris",
  publisher: "Solaris",
  category: "Energy",

  // Canonical
  alternates: {
    canonical: "/",
  },

  // Open Graph
  openGraph: {
    type: "website",
    locale: "en_US",
    url: BASE_URL,
    siteName: "Solaris",
    title: "Solaris — Cut Your Energy Bill by Up to 80% with Solar",
    description:
      "Residential and commercial solar solutions. Save up to 80%, get a free quote, and go live in 3 weeks.",
    images: [
      {
        url: "/herobg.svg", // TODO: add a 1200×630 OG image to /public
        width: 1200,
        height: 630,
        alt: "Solaris — Smarter Solar for Homes and Businesses",
      },
    ],
  },

  // Twitter / X
  twitter: {
    card: "summary_large_image",
    title: "Solaris — Cut Your Energy Bill by Up to 80% with Solar",
    description:
      "Residential and commercial solar solutions. Save up to 80%, get a free quote, and go live in 3 weeks.",
    images: ["/herobg.svg"],
    creator: "@letskrafft", // TODO: update handle
  },

  // Favicon
  icons: {
    icon: "/path3.svg",
    shortcut: "/path3.svg",
    apple: "/path3.svg",
  },

  // Indexing
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  // Verification — add keys from Google Search Console / Bing Webmaster
  verification: {
    google: "", // TODO: paste token from Google Search Console
    // bing: "",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        {/* JSON-LD structured data — LocalBusiness + WebSite */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              {
                "@context": "https://schema.org",
                "@type": "LocalBusiness",
                name: "Solaris",
                url: BASE_URL,
                logo: `${BASE_URL}/path3.svg`,
                description:
                  "Solaris designs and installs residential and commercial solar panel systems, helping homeowners and businesses cut energy bills by up to 80%.",
                "@id": BASE_URL,
                sameAs: [],
                contactPoint: {
                  "@type": "ContactPoint",
                  contactType: "customer support",
                  availableLanguage: "English",
                },
              },
              {
                "@context": "https://schema.org",
                "@type": "WebSite",
                url: BASE_URL,
                name: "Solaris",
                potentialAction: {
                  "@type": "SearchAction",
                  target: `${BASE_URL}/?q={search_term_string}`,
                  "query-input": "required name=search_term_string",
                },
              },
            ]),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}