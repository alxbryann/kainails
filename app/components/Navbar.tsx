"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 mt-4 px-4 md:px-0">
      <div className="max-w-7xl mx-auto bg-white/70 backdrop-blur-xl shadow-xl shadow-stone-200/50 rounded-full flex justify-between items-center px-8 py-4 w-full">
        <span className="text-xl font-bold font-headline text-emerald-950">
          Kai Nails &amp; Spa
        </span>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          <Link
            className="text-stone-500 hover:text-emerald-700 transition-colors"
            href="#why-us"
          >
            Por qué Nosotras
          </Link>
          <Link
            className="text-stone-500 hover:text-emerald-700 transition-colors"
            href="#gallery"
          >
            Galería
          </Link>
          <a
            href="https://wa.me/573224284565"
            target="_blank"
            rel="noopener noreferrer"
            className="text-stone-500 hover:text-emerald-700 transition-colors"
          >
            WhatsApp
          </a>
        </div>
        <Link href="/reservar">
          <button className="kai-gradient text-[#f1faee] px-6 py-2.5 rounded-full font-headline text-sm font-semibold scale-95 active:scale-90 transition-transform cursor-pointer">
            Reservar
          </button>
        </Link>
      </div>
    </nav>
  );
}
