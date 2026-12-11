import type { Metadata, Viewport } from "next";
import { Archivo, Manrope } from "next/font/google";
import "./globals.css";

const display = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
  style: ["normal", "italic"],
});

const body = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://helihou-sarl.ci"),
  title: "HELIHOU SARL — Construction routière, poteaux béton & briques à Yamoussoukro",
  description:
    "HELIHOU SARL, entreprise de BTP basée à Yamoussoukro : construction routière, fabrication et implantation de poteaux en béton, fabrication de briques et parpaings. Devis rapide sur WhatsApp.",
  keywords: [
    "HELIHOU SARL",
    "construction routière Yamoussoukro",
    "poteaux béton Côte d'Ivoire",
    "fabrication briques Yamoussoukro",
    "parpaings",
    "BTP Côte d'Ivoire",
  ],
  openGraph: {
    title: "HELIHOU SARL — Des solutions solides pour un avenir durable",
    description:
      "Construction routière, poteaux en béton et briques à Yamoussoukro. Demandez votre devis sur WhatsApp.",
    images: ["/images/poteaux.webp"],
    locale: "fr_CI",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0c4080",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${display.variable} ${body.variable} antialiased`}>
      <body className="min-h-screen font-sans">{children}</body>
    </html>
  );
}
