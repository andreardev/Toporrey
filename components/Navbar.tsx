"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

const links = [
  { href: "/teodolito", label: "Teodolito" },
  { href: "/#productos", label: "Productos" },
  { href: "/#servicios", label: "Servicios" },
  { href: "/#marcas", label: "Marcas" },
  { href: "/#contacto", label: "Contacto" },
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="fixed inset-x-0 top-0 z-40 border-b border-red-900/30"
      style={{ backgroundColor: "#C00021" }}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2" style={{ color: "#fff" }}>
          <span className="h-8 w-8 rounded-full bg-white/90" />
          <span className="font-semibold tracking-wide">
            Toporrey
          </span>
        </Link>
        <div className="hidden gap-6 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative text-sm font-medium transition hover:opacity-90"
              style={{ color: "#fff" }}
            >
              {link.label}
              <span className="absolute inset-x-0 -bottom-1 h-px origin-left scale-x-0 bg-white transition-transform duration-200 group-hover:scale-x-100" />
            </a>
          ))}
        </div>
        <a
          href="https://wa.me/528112289596"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full px-4 py-2 text-sm font-semibold shadow-md transition hover:scale-105"
          style={{ backgroundColor: "#fff", color: "#C00021" }}
        >
          WhatsApp
        </a>
      </nav>
    </motion.header>
  );
}

