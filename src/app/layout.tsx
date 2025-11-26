import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "POCAPAY GO",
  description: "K-Pop Merchandise México | Próximamente",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
