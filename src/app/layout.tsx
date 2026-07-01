import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { StickyCtaBar } from "@/components/StickyCtaBar";

const display = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const sans = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://realnative.in"),
  title: {
    default: "Real Native — India's Premium Native Farm Network",
    template: "%s · Real Native",
  },
  description:
    "Native fruits and vegetables harvested from trusted Indian farms and delivered fresh to Bangalore's premium homes. Subscribe weekly.",
  keywords: [
    "native fruits Bangalore",
    "heirloom mangoes",
    "farm to home Bangalore",
    "organic vegetable subscription Bangalore",
    "Alphonso subscription",
    "premium produce delivery",
  ],
  openGraph: {
    title: "Real Native — Back To Real Food",
    description:
      "The luxury wellness food club for modern Indian families. 12 native varieties. 38 farmer families. 4 microclimates.",
    url: "https://realnative.in",
    siteName: "Real Native",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Real Native — Back To Real Food",
    description: "Native fruits and vegetables, hand-picked from Indian farms.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} h-full`}>
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  "@id": "https://realnative.in/#organization",
                  name: "REAL NATIVE",
                  url: "https://realnative.in",
                  logo: "https://realnative.in/logo.png",
                  description:
                    "Premium native Indian fruits & vegetables subscription, delivered every Thursday to Bangalore apartment communities.",
                  contactPoint: {
                    "@type": "ContactPoint",
                    contactType: "customer service",
                    telephone: "+91-90000-00000",
                    email: "hello@realnative.in",
                    areaServed: "IN",
                    availableLanguage: ["English", "Hindi", "Kannada"],
                  },
                },
                {
                  "@type": "LocalBusiness",
                  "@id": "https://realnative.in/#localbusiness",
                  name: "REAL NATIVE",
                  url: "https://realnative.in",
                  image: "https://realnative.in/og.jpg",
                  priceRange: "₹₹₹",
                  telephone: "+91-90000-00000",
                  address: {
                    "@type": "PostalAddress",
                    addressLocality: "Bangalore",
                    addressRegion: "Karnataka",
                    addressCountry: "IN",
                  },
                  areaServed: {
                    "@type": "City",
                    name: "Bangalore",
                  },
                },
                {
                  "@type": "WebSite",
                  "@id": "https://realnative.in/#website",
                  url: "https://realnative.in",
                  name: "REAL NATIVE",
                  publisher: { "@id": "https://realnative.in/#organization" },
                },
              ],
            }),
          }}
        />
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <StickyCtaBar />
        <Toaster
          position="bottom-center"
          theme="light"
          toastOptions={{
            className: "rn-toast",
            style: {
              borderRadius: "var(--radius-2xl)",
              boxShadow: "var(--shadow-xl)",
              border: "1px solid var(--color-border)",
              padding: "16px 20px",
              fontFamily: "var(--font-sans)",
            },
          }}
        />
      </body>
    </html>
  );
}
