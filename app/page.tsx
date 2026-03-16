import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import {
  MarcasSection,
  ProductosSection,
  ServiciosSection,
} from "@/components/Sections";
import { ContactSection } from "@/components/ContactSection";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <Navbar />
      <Hero />
      <ProductosSection />
      <ServiciosSection />
      <MarcasSection />
      <ContactSection />
      <footer className="border-t border-slate-200 bg-white py-6 text-center text-xs text-slate-500" suppressHydrationWarning>
        © 2025 Toporrey. Todos los derechos reservados.
      </footer>
    </main>
  );
}

