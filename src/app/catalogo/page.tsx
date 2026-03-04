import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import AnnouncementBar from "@/components/AnnouncementBar";
import CatalogoPageClient from "./CatalogoPageClient";

export const metadata: Metadata = {
  title: "Catálogo completo — Rey Sweet | Golosinas, dulces y juguetes",
  description:
    "Explorá nuestro catálogo completo de golosinas, chocolates, alfajores, juguetes y merchandising. Filtrá por categoría, precio y más. Pedí por WhatsApp.",
  openGraph: {
    title: "Catálogo completo — Rey Sweet",
    description:
      "Más de 40 productos: golosinas, chocolates, alfajores, juguetes y merchandising. Filtrá y pedí por WhatsApp.",
    type: "website",
    locale: "es_UY",
    siteName: "Rey Sweet",
  },
};

export default function CatalogoPage() {
  return (
    <>
      <AnnouncementBar />
      <Navbar />
      <main className="pt-24 md:pt-28 pb-12">
        <CatalogoPageClient />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
