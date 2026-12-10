import type { Metadata, Viewport } from "next";
import { Cairo, Geist_Mono } from "next/font/google";
import "./globals.css";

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
  return (
    <html lang="ar" dir="rtl">
      <body className={`${cairo.variable} ${geistMono.variable} min-h-full flex flex-col antialiased`}>
        {children}
      </body>
    </html>
  );
}
