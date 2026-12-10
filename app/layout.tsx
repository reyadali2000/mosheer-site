import type { Metadata, Viewport } from "next";
import { Cairo, Geist_Mono } from "next/font/google";
import "./globals.css";
import { OrderProvider } from "@/components/OrderContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ScrollProgress } from "@/components/ScrollProgress";

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#070D1F",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://mosheer-site.vercel.app"),
  alternates: {
    canonical: "./",
  },
  title: "مشير | Mushir",
  description: "قيادة • استراتيجية • ريادة",
  openGraph: {
    title: "مشير | Mushir",
    description: "قيادة • استراتيجية • ريادة",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "مشير | Mushir",
    description: "قيادة • استراتيجية • ريادة",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "شركة مُشير للبرمجيات والتسويق الرقمي",
    alternateName: "MOSHEER",
    url: "https://mosheer-site.vercel.app",
    logo: "https://mosheer-site.vercel.app/logo.png",
    address: {
      "@type": "PostalAddress",
      addressLocality: "صنعاء",
      addressCountry: "YE",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+967777306393",
      contactType: "customer service",
      availableLanguage: ["Arabic"],
    },
  };

  return (
    <html lang="ar" dir="rtl">
      <body className={`${cairo.variable} ${geistMono.variable} min-h-screen flex flex-col bg-[#070D1F] text-white antialiased overflow-x-hidden`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
        <OrderProvider>
          <ScrollProgress />
          <Navbar />
          <div className="flex-1">{children}</div>
          <Footer />
        </OrderProvider>
      </body>
    </html>
  );
}
