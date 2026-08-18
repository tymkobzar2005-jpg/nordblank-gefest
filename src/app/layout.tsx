import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import { company } from "@/lib/site-data";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin", "latin-ext", "cyrillic"],
  variable: "--font-playfair",
  weight: ["500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin", "latin-ext", "cyrillic", "cyrillic-ext"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const siteUrl = "https://gefest.nordblank.cz";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "GEFEST — нерухомість Карпати | земельні ділянки, проєктування та будівництво Верховина",
    template: "%s | GEFEST",
  },
  description:
    "Нерухомість у Карпатах з упевненістю. Продаж земельних ділянок і будинків, архітектурне проєктування та будівництво у Верховині — повний сервіс під одним дахом.",
  keywords: [
    "нерухомість Карпати",
    "земельна ділянка Верховина",
    "агентство нерухомості Карпати",
    "проєктування будинків Україна",
    "будівництво Верховина",
    "купити ділянку Карпати",
  ],
  openGraph: {
    type: "website",
    locale: "uk_UA",
    siteName: "GEFEST",
    title: "GEFEST — нерухомість, проєктування та будівництво в Карпатах",
    description:
      "Продаж земельних ділянок і нерухомості, архітектурне проєктування та будівництво у Верховині. Агентство з глибоким знанням регіону Карпат.",
    url: siteUrl,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport = {
  themeColor: "#0a0a0a",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    name: company.name,
    legalName: company.legalName,
    description: company.description,
    image: `${siteUrl}/og-image.jpg`,
    url: siteUrl,
    telephone: company.phoneDisplay,
    email: company.email,
    priceRange: "€€",
    address: {
      "@type": "PostalAddress",
      streetAddress: company.address.street,
      addressLocality: company.address.city,
      addressRegion: company.address.region,
      postalCode: company.address.postalCode,
      addressCountry: "UA",
    },
    areaServed: {
      "@type": "Place",
      name: "Карпати, Івано-Франківська область",
    },
    sameAs: [company.social.facebook, company.social.instagram],
    openingHours: "Mo-Fr 09:00-17:00",
  };

  return (
    <html lang="uk" className={`${playfair.variable} ${inter.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
