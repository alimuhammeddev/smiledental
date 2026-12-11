import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Providers } from "@/components/Providers";
import { JsonLd, practiceSchema } from "@/components/JsonLd";
import { SITE_URL } from "@/lib/site";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Smile on the Square | Dentist & Bespoke Dentures in Shipley",
    template: "%s | Smile on the Square",
  },
  description:
    "Smile on the Square is an established dental practice in Shipley, West Yorkshire, offering bespoke handcrafted dentures, dental implants, cosmetic and general dentistry since 1995.",
  keywords: [
    "dentist Shipley",
    "dentures Shipley",
    "denture repairs Shipley",
    "dental implants Shipley",
    "cosmetic dentist Shipley",
    "Clinical Dental Technician West Yorkshire",
    "dentist Saltaire",
    "dentist Baildon",
  ],
  applicationName: "Smile on the Square",
  formatDetection: { telephone: true, email: true, address: true },
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: "Smile on the Square",
    url: "/",
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#1f3a32",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" className={`${cormorant.variable} ${manrope.variable} antialiased`}>
      <body className="flex min-h-svh flex-col">
        <JsonLd data={practiceSchema} />
        <Providers>
          <Header />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
