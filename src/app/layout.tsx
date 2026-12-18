import type { Metadata } from "next";
import { Suspense } from "react";
import { Space_Grotesk, Unbounded } from "next/font/google";
import "./globals.css";
import { config } from "@/data/config";

import { training, trainingSection } from "@/data/training";
import SiteFrame from "@/components/site-frame";
import { Providers } from "@/components/providers";

/* Body/base font — Space Grotesk, bound to --font-sans (applied as `font-sans`
 * on <html>). Everything that isn't a heading inherits this. */
const spaceGroteskSans = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

/* Heading font — Unbounded, bound to --font-display and applied to h1–h6. */
const unbounded = Unbounded({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(config.site),
  alternates: { canonical: "./" },
  title: config.title,
  description: config.description.long,
  keywords: config.keywords,
  authors: [{ name: config.author }],
  openGraph: {
    title: config.title,
    description: config.description.long,
    images: [{ url: "/assets/seo/og-image.png", width: 1200, height: 630, alt: config.author }],
    url: config.site,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: config.title,
    description: config.description.long,
    images: [{ url: "/assets/seo/og-image.png", alt: config.author }],
  },
  robots: {
    index: true,
    follow: true,
  },
};

// sameAs = profiles linked in hero/footer
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: config.author,
  url: config.site,
  description: config.tagline,
  image: new URL(config.photo, config.site).href,
  award: training.filter((entry) => !entry.certificate).map((entry) => entry.title),
  hasCredential: training.filter((entry) => entry.certificate).map((entry) => ({
    "@type": "EducationalOccupationalCredential",
    name: entry.title,
    credentialCategory: entry.badge,
    provider: { "@type": "Organization", name: entry.organizer },
    dateCreated: entry.dateISO,
    url: new URL(entry.certificate!, config.site).href,
    isPartOf: { "@type": "WebPageElement", name: trainingSection.title, url: `${config.site}/#${trainingSection.id}` },
  })),
  sameAs: [config.social.github, config.social.linkedin],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={[
        spaceGroteskSans.variable,
        unbounded.variable,
        "font-sans",
      ].join(" ")}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body>
        <Suspense fallback={null}>
          <Providers>
            <SiteFrame>{children}</SiteFrame>
          </Providers>
        </Suspense>
      </body>
    </html>
  );
}
