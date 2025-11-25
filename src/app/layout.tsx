import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "POCAPAY GO | K-Pop Merchandise México | Próximamente",
    template: "%s | POCAPAY GO"
  },
  description: "Tienda de merchandise K-Pop en México con precios justos y transparencia total. Únete a la lista de espera para la versión 2.0 mejorada.",
  keywords: ["K-Pop merchandise México", "tienda kpop", "merchandise coreano", "POCAPAY GO", "productos kpop", "shop kpop México"],
  authors: [{ name: "POCAPAY GO Team" }],
  creator: "POCAPAY GO",
  publisher: "POCAPAY GO",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://pocapay.com'),
  alternates: {
    canonical: '/',
    languages: {
      'es': '/es',
    },
  },
  openGraph: {
    type: 'website',
    locale: 'es_MX',
    url: 'https://pocapay.com',
    title: 'POCAPAY GO | K-Pop Merchandise México | Próximamente',
    description: 'Tienda de merchandise K-Pop en México con precios justos y transparencia total',
    siteName: 'POCAPAY GO',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'POCAPAY GO - K-Pop Merchandise México',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'POCAPAY GO | K-Pop Merchandise México',
    description: 'La nueva era de comercio K-Pop en México',
    images: ['/images/twitter-image.jpg'],
    site: '@pocapaygo',
  },
  verification: {
    google: 'your-google-verification-code',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
