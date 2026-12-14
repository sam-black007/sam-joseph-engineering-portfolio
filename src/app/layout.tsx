import type { Metadata } from "next";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/space-grotesk/700.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "@fontsource/ibm-plex-mono/600.css";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BackToTop } from "@/components/BackToTop";
import { EngineeringCliDrawer } from "@/components/EngineeringCliDrawer";
import { PageTransition } from "@/components/PageTransition";
import { profile as profileData } from "@/data/profile";
import { withBasePath } from "@/lib/assetPath";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const SITE_ORIGIN = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://sam-black007.github.io"
).replace(/\/$/, "");
const METADATA_BASE_URL = `${SITE_ORIGIN}${BASE_PATH}`;
const OG_IMAGE_URL = withBasePath("/images/og-banner.jpg");

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profileData.name,
  jobTitle: "AI, Robotics & UAV Engineer",
  description: profileData.heroSummary,
  url: METADATA_BASE_URL,
  sameAs: [profileData.githubUrl, profileData.linkedinUrl],
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: profileData.institution,
  },
};

export const metadata: Metadata = {
  metadataBase: new URL(METADATA_BASE_URL),
  title: {
    default: `${profileData.name} — ${profileData.headline}`,
    template: `%s | ${profileData.name}`,
  },
  description: profileData.heroSummary,
  keywords: [
    "Sam Joseph",
    "Robotics Engineering",
    "UAV Engineering",
    "Embedded Systems",
    "AI/ML",
    "Mechanical CAD",
    "Bionic Prosthetics",
    "Additive Manufacturing",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    title: `${profileData.name} — ${profileData.headline}`,
    description: profileData.heroSummary,
    siteName: `${profileData.name} Engineering Portfolio`,
    images: [
      {
        url: OG_IMAGE_URL,
        width: 1200,
        height: 450,
        alt: "Sam Joseph — Design. Build. Innovate. Automate. Robotics, UAV & AI Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: [OG_IMAGE_URL],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('sj_portfolio_theme');var d=t?t==='dark':true;if(d)document.documentElement.classList.add('dark');}catch(e){document.documentElement.classList.add('dark');}})();`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="flex min-h-full flex-col bg-[#FFFFFF] text-[#0F172A] antialiased">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="flex-1">
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer />
        <EngineeringCliDrawer />
        <BackToTop />
      </body>
    </html>
  );
}
