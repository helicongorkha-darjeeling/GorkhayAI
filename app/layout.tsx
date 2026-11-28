import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { site } from "@/lib/site";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["500"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s · ${site.name}` },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.founder }],
  creator: site.name,
  keywords: [
    "hotel management software",
    "hotel front desk software",
    "hotel dashboard",
    "hotel transport dashboard",
    "hotel website design Darjeeling",
    "homestay website",
    "AI booking bot",
    "hotel lead generation",
    "WhatsApp booking bot",
    "AI studio India",
    "GorkhayAI",
  ],
  alternates: { canonical: "/" },
  // Title, description and image are filled from each page (and its opengraph-image).
  // A fixed url of "/" would make every child page share the homepage graph URL.
  // "./" resolves against the page being rendered.
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_IN",
    url: "./",
  },
  twitter: {
    card: "summary_large_image",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#050b18",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.name,
  url: site.url,
  description: site.description,
  founder: { "@type": "Person", name: site.founder },
  telephone: site.phone,
  email: site.email,
  areaServed: "IN",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Darjeeling",
    addressRegion: "West Bengal",
    addressCountry: "IN",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ember focus:px-4 focus:py-2 focus:font-semibold focus:text-night"
        >
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
