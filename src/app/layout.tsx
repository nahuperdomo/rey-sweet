import type { Metadata } from "next";
import { Fredoka, Nunito_Sans } from "next/font/google";
import Providers from "@/components/Providers";
import "./globals.css";

const fredoka = Fredoka({
  subsets: ["latin"],
  variable: "--font-fredoka",
  display: "swap",
});

const nunitoSans = Nunito_Sans({
  subsets: ["latin"],
  variable: "--font-nunito-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Rey Sweet — Lo más dulce para vos | Golosinas, dulces y juguetes en San José",
  description:
    "Tienda de golosinas, chocolates, alfajores, juguetes y merchandising en San José de Mayo, Uruguay. Pop candy, gomitas, vasos temáticos de películas y más. Mayorista y minorista. Pedí por WhatsApp.",
  keywords: [
    "golosinas",
    "dulces",
    "juguetes",
    "merchandising",
    "San José de Mayo",
    "Uruguay",
    "Rey Sweet",
    "pop candy",
    "mayorista",
  ],
  openGraph: {
    title: "Rey Sweet — Lo más dulce para vos",
    description:
      "Golosinas, chocolates, alfajores, juguetes y merchandising en San José de Mayo, Uruguay. Mayorista y minorista.",
    type: "website",
    locale: "es_UY",
    siteName: "Rey Sweet",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Rey Sweet",
    description:
      "Tienda de golosinas, dulces, juguetes y merchandising",
    url: "https://reysweet.com",
    telephone: "+59892742097",
    address: {
      "@type": "PostalAddress",
      streetAddress: "José Batlle y Ordóñez",
      addressLocality: "San José de Mayo",
      addressRegion: "San José",
      postalCode: "80000",
      addressCountry: "UY",
    },
    priceRange: "$U",
  };

  return (
    <html lang="es" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${fredoka.variable} ${nunitoSans.variable} font-body antialiased bg-candy-bg text-chocolate`}
      >
        <div className="confetti-overlay" />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
