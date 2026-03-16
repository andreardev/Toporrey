import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Toporrey – Equipos Topográficos",
  description:
    "Venta, renta, mantenimiento y servicios de topografía con más de 30 años de experiencia.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className="bg-white text-slate-900 antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}

