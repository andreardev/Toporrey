"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { CurrencyConverter } from "@/components/CurrencyConverter";

const productos = [
  {
    nombre: "TOPCON GM-105 5”",
    tipo: "Estación total",
    etiqueta: "Más solicitado",
    imagen:
      "https://toporrey.com/wp-content/uploads/2023/09/topcon-gm-105.jpg",
  },
  {
    nombre: "SOKKIA IM-105 5” TS",
    tipo: "Estación total",
    etiqueta: "Alta precisión",
    imagen: "https://toporrey.com/wp-content/uploads/2023/09/sokkia-im-105.jpg",
  },
  {
    nombre: "NIKON SERIES XS 5”",
    tipo: "Estación total",
    etiqueta: "Compacto",
    imagen: "https://toporrey.com/wp-content/uploads/2023/09/nikon-xs.jpg",
  },
  {
    nombre: "GEOMAX ZOOM 25 2”",
    tipo: "Estación total",
    etiqueta: "Largo alcance",
    imagen: "https://toporrey.com/wp-content/uploads/2023/09/geomax-zoom25.jpg",
  },
];

const servicios = [
  {
    titulo: "Venta de equipos topográficos",
    descripcion:
      "Amplio catálogo de estaciones totales, niveles, GPS, teodolitos, drones y accesorios de las mejores marcas.",
  },
  {
    titulo: "Renta de equipos",
    descripcion:
      "Opciones flexibles por día, semana o mes para que tu proyecto nunca se detenga por falta de equipo.",
  },
  {
    titulo: "Reparación y mantenimiento",
    descripcion:
      "Mantenimiento preventivo y correctivo para mantener tus equipos calibrados y listos para trabajar.",
  },
  {
    titulo: "Servicios de topografía",
    descripcion:
      "Levantamientos, trazos y soporte en campo con personal especializado.",
  },
];

const marcas = [
  "TOPCON",
  "SOKKIA",
  "NIKON",
  "LEICA",
  "GEOMAX",
  "HI-TARGET",
  "RUIDE",
  "SPECTRA",
];

export function ProductosSection() {
  return (
    <section id="productos" className="border-t border-white/5 py-16">
      <div className="mx-auto max-w-6xl px-4">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-2 text-sm font-semibold uppercase tracking-[0.25em] text-brand-red"
        >
          Gran variedad de equipos topográficos
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, delay: 0.05 }}
          className="mb-4 text-2xl font-semibold md:text-3xl"
        >
          Estaciones totales, niveles, teodolitos, drones, GPS y accesorios.
        </motion.p>
        <div className="mb-8 max-w-xl">
          <CurrencyConverter />
        </div>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-4"
        >
          {productos.map((producto) => (
            <motion.article
              key={producto.nombre}
              whileHover={{ y: -6, scale: 1.02 }}
              className="group cursor-crosshair overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
            >
              <div className="relative h-40 overflow-hidden">
                <Image
                  src={producto.imagen}
                  alt={producto.nombre}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  unoptimized
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent" />
                <div className="absolute left-3 top-3 rounded-full bg-black/70 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-brand-redSoft">
                  {producto.etiqueta}
                </div>
              </div>
              <div className="space-y-1 p-4">
                <h3 className="text-sm font-semibold text-slate-900">
                  {producto.nombre}
                </h3>
                <p className="text-xs text-slate-500">{producto.tipo}</p>
                <div className="mt-3 flex gap-2 text-[11px]">
                  <span className="rounded-full bg-brand-redSoft px-3 py-1 text-[11px] font-medium text-brand-red">
                    Venta
                  </span>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-medium text-slate-700">
                    Renta
                  </span>
                </div>
                <a
                  href={`https://wa.me/528112289596?text=Hola%20Toporrey,%20quiero%20información%20sobre%20el%20equipo%20${encodeURIComponent(
                    producto.nombre
                  )}.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center text-xs font-semibold text-brand-red hover:underline"
                >
                  Cotizar por WhatsApp
                </a>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export function ServiciosSection() {
  return (
    <section id="servicios" className="border-t border-slate-200 bg-brand-redSoft/40 py-16">
      <div className="mx-auto max-w-6xl px-4">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-2 text-sm font-semibold uppercase tracking-[0.25em] text-brand-red"
        >
          Servicios
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, delay: 0.05 }}
          className="mb-8 text-2xl font-semibold md:text-3xl"
        >
          Todo lo que necesitas para que tus equipos nunca se detengan.
        </motion.p>
        <div className="grid gap-6 md:grid-cols-2">
          {servicios.map((servicio, index) => (
            <motion.article
              key={servicio.titulo}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full border border-brand-red/30" />
              <h3 className="mb-2 text-base font-semibold text-slate-900">
                {servicio.titulo}
              </h3>
              <p className="text-sm text-slate-600">{servicio.descripcion}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function MarcasSection() {
  return (
    <section id="marcas" className="border-t border-slate-200 py-16">
      <div className="mx-auto max-w-6xl px-4">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-2 text-sm font-semibold uppercase tracking-[0.25em] text-brand-red"
        >
          Contamos con las mejores marcas
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, delay: 0.05 }}
          className="mb-8 text-2xl font-semibold md:text-3xl"
        >
          Equipos confiables para proyectos exigentes.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white px-4 py-6"
        >
          <div className="animate-[marquee_20s_linear_infinite] flex gap-12 whitespace-nowrap text-sm font-semibold text-slate-700">
            {marcas.concat(marcas).map((marca, index) => (
              <span key={`${marca}-${index}`} className="tracking-[0.25em]">
                {marca}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </section>
  );
}

