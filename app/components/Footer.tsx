import Link from "next/link";

const footerLinks = [
  { label: "Instagram", href: "https://instagram.com/kai_nailsspa" },
  { label: "TikTok", href: "#" },
  { label: "Horarios", href: "#" },
  { label: "Contacto", href: "#" },
  { label: "Privacidad", href: "#" },
];

export default function Footer() {
  return (
    <footer className="w-full rounded-t-[3rem] mt-20 bg-stone-50">
      <div className="max-w-7xl mx-auto px-12 py-16">
        <div className="flex flex-col md:flex-row justify-between items-start gap-10">
          {/* Brand */}
          <div>
            <span className="font-headline font-bold text-xl text-emerald-950 mb-2 block">
              Kai Nails &amp; Spa
            </span>
            <p className="font-script text-[#c4a44a] text-lg mb-3">
              El Santuario de tus Uñas
            </p>
            <div className="space-y-1 text-xs text-stone-500">
              <p>Cra 87B #6D-10 Local 114 · Bogotá - Tintal</p>
              <p>
                <a
                  href="https://wa.me/573224284565"
                  className="hover:text-emerald-700 transition-colors"
                >
                  WhatsApp: 322 428 4565
                </a>
              </p>
              <p>@KAI_NAILSSPA</p>
            </div>
          </div>

          {/* Links */}
          <div className="flex flex-col gap-3">
            {footerLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-xs text-stone-500 opacity-80 hover:opacity-100 transition-opacity hover:underline decoration-emerald-500/30 underline-offset-4"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-stone-200 text-xs text-stone-400 text-pretty">
          &copy; {new Date().getFullYear()} Kai Nails &amp; Spa. Bogotá,
          Colombia. Belleza moderna, hecha con paz.
        </div>
      </div>
    </footer>
  );
}
