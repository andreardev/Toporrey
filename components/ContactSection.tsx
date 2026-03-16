"use client";

import { motion } from "framer-motion";
import { FormEvent, useState } from "react";

export function ContactSection() {
  const [sending, setSending] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const nombre = (formData.get("nombre") as string) || "";
    const telefono = (formData.get("telefono") as string) || "";
    const asunto = (formData.get("asunto") as string) || "";
    const mensaje = (formData.get("mensaje") as string) || "";

    const texto = `Hola Toporrey,%0A%0A` +
      `Mi nombre es: ${encodeURIComponent(nombre)}%0A` +
      `Teléfono: ${encodeURIComponent(telefono)}%0A` +
      `Asunto: ${encodeURIComponent(asunto)}%0A%0A` +
      `Mensaje:%0A${encodeURIComponent(mensaje)}`;

    const url = `https://wa.me/528112289596?text=${texto}`;
    setSending(true);
    window.open(url, "_blank");
    setTimeout(() => setSending(false), 1000);
  }

  return (
    <section id="contacto" className="border-t border-slate-200 py-16 bg-brand-redSoft/40">
      <div className="mx-auto max-w-6xl px-4">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-2 text-sm font-semibold uppercase tracking-[0.25em] text-brand-red"
        >
          Contáctanos
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, delay: 0.05 }}
          className="mb-8 text-2xl font-semibold md:text-3xl text-slate-900"
        >
          Envíanos tu mensaje y continúa la conversación por WhatsApp.
        </motion.p>
        <div className="grid gap-8 md:grid-cols-[1.2fr,0.9fr]">
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">
                  Nombre *
                </label>
                <input
                  required
                  name="nombre"
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none ring-brand-red/30 placeholder:text-slate-400 focus:ring-2"
                  placeholder="Tu nombre"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">
                  Teléfono *
                </label>
                <input
                  required
                  name="telefono"
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none ring-brand-red/30 placeholder:text-slate-400 focus:ring-2"
                  placeholder="Ej. 81 1234 5678"
                />
              </div>
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">
                Asunto *
              </label>
              <input
                required
                name="asunto"
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none ring-brand-red/30 placeholder:text-slate-400 focus:ring-2"
                placeholder="Cotización, renta, mantenimiento, etc."
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">
                Mensaje *
              </label>
              <textarea
                required
                name="mensaje"
                rows={4}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none ring-brand-red/30 placeholder:text-slate-400 focus:ring-2"
                placeholder="Cuéntanos qué necesitas y en qué ciudad se encuentra tu proyecto."
              />
            </div>
            <button
              type="submit"
              disabled={sending}
              className="inline-flex items-center justify-center rounded-full bg-brand-red px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-red/40 transition hover:scale-105 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {sending ? "Abriendo WhatsApp..." : "Enviar mensaje por WhatsApp"}
            </button>
          </motion.form>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="space-y-4 rounded-2xl border border-slate-200 bg-white/80 p-6 text-sm text-slate-700 shadow-sm"
          >
            <p>
              En Toporrey nos dedicamos a vender, rentar o dar mantenimiento a
              cualquier equipo topográfico, así como brindar servicios de
              topografía.
            </p>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                WhatsApp
              </p>
              <a
                href="https://wa.me/528112289596"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-red hover:underline"
              >
                (52) 811 228 9596
              </a>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                Teléfonos
              </p>
              <p>(81) 8345-2930</p>
              <p>(81) 8340-4300</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                Horarios
              </p>
              <p>lun a viernes 9am a 6pm</p>
              <p>Sábado 9am a 1pm</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                Ubicación
              </p>
              <p>Jerónimo Treviño 2024 Ote. C.P. 64103</p>
              <p>Monterrey, Nuevo León</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

