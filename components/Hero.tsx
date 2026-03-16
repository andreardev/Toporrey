"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-28 md:pt-32">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="mx-auto flex max-w-6xl flex-col items-start gap-10 px-4 pb-20 md:flex-row md:items-center"
      >
        <div className="relative z-10 max-w-xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-brand-red">
            30+ años de precisión
          </p>
          <h1 className="mb-4 text-3xl font-semibold tracking-tight md:text-5xl">
            Equipos topográficos{" "}
            <span className="bg-gradient-to-r from-brand-red to-brand-redLight bg-clip-text text-transparent">
              que miden tu futuro
            </span>
          </h1>
          <p className="mb-6 text-sm text-slate-600 md:text-base">
            Venta, renta, mantenimiento y servicios de topografía en Monterrey y
            toda la República Mexicana. Toporrey pone en tus manos estaciones
            totales, niveles, GPS, drones y más, de las mejores marcas.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="#productos"
              className="rounded-full bg-brand-red px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-red/40 transition hover:scale-105"
            >
              Ver equipos
            </a>
            <a
              href="https://wa.me/528112289596?text=Hola%20Toporrey,%20quiero%20información%20sobre%20sus%20equipos%20topográficos."
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-800 transition hover:border-brand-red hover:text-brand-red"
            >
              Cotizar por WhatsApp
            </a>
          </div>
          <div className="mt-6 flex flex-wrap gap-6 text-xs text-slate-500 md:text-sm">
            <div>
              <p className="font-semibold text-slate-900">
                Más de 30 años de experiencia
              </p>
              <p>Respaldando proyectos de construcción y topografía.</p>
            </div>
            <div>
              <p className="font-semibold text-slate-900">
                Venta, renta y mantenimiento
              </p>
              <p>Soluciones completas para tus equipos.</p>
            </div>
          </div>
        </div>
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease: "easeOut", delay: 0.1 }}
          className="relative z-0 w-full md:flex-1"
        >
          <div className="pointer-events-none absolute -inset-20 -z-10 bg-[radial-gradient(circle_at_top,_rgba(192,0,33,0.12),_transparent_60%)]" />
          <div className="relative w-full max-w-md overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl shadow-brand-red/10 min-h-[280px] aspect-[4/5]">
            <Image
              src="/images/imagen-02.png"
              alt="Equipo topográfico Topcon"
              fill
              sizes="(max-width: 768px) 100vw, 448px"
              className="object-cover"
              priority
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent" />
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-white">
              <div>
                <p className="font-semibold">TOPCON GM-105 5”</p>
                <p className="text-slate-400">Precisión para tus levantamientos</p>
              </div>
              <div className="rounded-full border border-brand-redLight/80 bg-black/60 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-brand-redSoft">
                Venta y renta
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

