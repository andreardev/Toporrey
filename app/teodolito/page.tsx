import type { Metadata } from "next";
import { TeodolitoView } from "./TeodolitoView";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Teodolito digital | Toporrey",
  description:
    "Teodolito digital en tu celular: cámara en vivo, retícula, grados, inclinación y medición de ángulos. Ideal para topografía educativa, arquitectura y construcción.",
};

export default function TeodolitoPage() {
  return (
    <main className="min-h-screen bg-slate-900 text-white">
      <header
        className="sticky top-0 z-50 border-b border-white/10"
        style={{ backgroundColor: "#C00021" }}
      >
        <nav className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3">
          <Link href="/" className="font-semibold text-white">
            ← Toporrey
          </Link>
          <span className="text-sm font-medium text-white/90">
            Teodolito digital
          </span>
        </nav>
      </header>

      <TeodolitoView />

      <section className="border-t border-white/10 bg-slate-800/50 px-4 py-10">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-4 text-center text-lg font-semibold text-white">
            Muy útil para
          </h2>
          <ul className="grid gap-3 text-sm text-slate-200 sm:grid-cols-2">
            <li className="flex items-center gap-2 rounded-lg border border-white/10 bg-slate-800/80 px-4 py-3">
              <span className="text-lg">📐</span>
              Topografía educativa
            </li>
            <li className="flex items-center gap-2 rounded-lg border border-white/10 bg-slate-800/80 px-4 py-3">
              <span className="text-lg">🏗️</span>
              Arquitectura
            </li>
            <li className="flex items-center gap-2 rounded-lg border border-white/10 bg-slate-800/80 px-4 py-3">
              <span className="text-lg">🔧</span>
              Construcción
            </li>
            <li className="flex items-center gap-2 rounded-lg border border-white/10 bg-slate-800/80 px-4 py-3">
              <span className="text-lg">📱</span>
              Apps de medición
            </li>
          </ul>
        </div>
      </section>
    </main>
  );
}
