import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const SITE_URL = "https://loop.org.pk";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Home - LOOP",
    template: "%s - LOOP",
  },
  description:
    "Application of Artificial Intelligence (AI) — Upskilling with AI for Professionals in Public & Private Sector. We help industries train professional resources in the application of AI in business intelligence, business processes, healthcare, finance, and education.",
  keywords: [
    "AI training Pakistan",
    "Applied AI",
    "LOOP",
    "digital literacy",
    "AI upskilling",
    "GoHighLevel certification",
    "corporate AI training",
    "Islamabad AI",
  ],
  authors: [{ name: "LOOP" }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "LOOP",
    title: "Home - LOOP",
    description:
      "Upskilling with AI for Professionals in Public & Private Sector. We help industries train professional resources in the application of AI in business intelligence, healthcare, finance, education and more.",
    images: [
      {
        url: "/images/who-we-are.jpg",
        width: 1024,
        height: 1024,
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@looppakistan",
    title: "Home - LOOP",
    description:
      "Bridging the gap between industry and equipped resources in Applied AI.",
    images: ["/images/who-we-are.jpg"],
  },
  icons: {
    icon: "/images/favicon.png",
    apple: "/images/favicon.png",
  },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "LOOP — Leadership & Object-Oriented Programs",
  url: SITE_URL,
  logo: `${SITE_URL}/images/logo.png`,
  description:
    "Bridging the Gap between Industry and Equipped Resources in Applied AI.",
  email: "info@loop.org.pk",
  telephone: "+92 331 4353994",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Manzoor Plaza, Blue Area",
    addressLocality: "Islamabad",
    addressCountry: "PK",
  },
  sameAs: [
    "https://www.facebook.com/loop.organization",
    "https://www.linkedin.com/company/loop-leadership-&-object-oriented-programs",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={outfit.variable}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
