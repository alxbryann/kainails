const testimonials = [
  {
    quote:
      "El salón más tranquilo que he pisado en Bogotá. La atención al detalle no tiene comparación en la ciudad. Llevo 8 meses viniendo y nunca me decepciona.",
    name: "Valentina M.",
    label: "Clienta Mensual",
    avatarBg: "bg-[#dbe5d9]",
  },
  {
    quote:
      "El arte en uñas que hacen es literalmente arte. Llegué con un diseño complejo que había visto en Pinterest y lo ejecutaron mejor de lo que imaginé.",
    name: "Sebastián R.",
    label: "Cliente Regular",
    avatarBg: "bg-[#d7e7ce]",
  },
  {
    quote:
      "La higiene era mi mayor preocupación y Kai supera todos los estándares. Me siento segura y completamente mimada cada vez que vengo.",
    name: "Daniela C.",
    label: "Clienta Nueva",
    avatarBg: "bg-[#ffe1e1]",
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-[#fbf9f4]">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-center text-4xl font-headline font-bold mb-4 text-[#31332c] text-balance">
          Lo que Dicen Nuestras Clientas
        </h2>
        <p className="text-center text-[#5e6058] mb-16 text-pretty">
          Bogotá ya lo sabe. Ahora te toca a ti.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-[#f5f4ed] p-8 rounded-xl shadow-sm border border-[#b1b3a9]/5"
            >
              <div className="flex gap-1 mb-4 text-[#576158]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span
                    key={i}
                    className="material-symbols-outlined text-sm"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    star
                  </span>
                ))}
              </div>
              <p className="italic text-[#31332c] mb-6 leading-relaxed text-pretty">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div className={`size-10 rounded-full ${t.avatarBg}`} />
                <div>
                  <p className="text-sm font-bold font-headline">{t.name}</p>
                  <p className="text-xs text-[#5e6058]">{t.label}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
