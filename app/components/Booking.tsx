import Link from "next/link";

export default function Booking() {
  return (
    <section className="py-24 bg-[#fbf9f4] px-6" id="booking">
      <div className="max-w-5xl mx-auto">
        <div className="bg-[#0e0e0c] text-[#fbf9f4] rounded-[3rem] p-12 md:p-20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#576158]/20 blur-[100px] -mr-48 -mt-48 pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left */}
            <div>
              <p className="font-script text-[#c4a44a] text-2xl mb-3">
                Reserva tu cita
              </p>
              <h2 className="text-4xl md:text-5xl font-headline font-bold mb-6 leading-tight text-balance">
                ¿Lista para tu próxima sesión?
              </h2>
              <p className="text-[#9e9d99] text-lg mb-10 max-w-sm text-pretty">
                Elige tu servicio en nuestra pasarela interactiva. Ve los
                precios, los detalles y reserva en minutos.
              </p>
              <ul className="space-y-3 mb-10">
                {[
                  "Precios visibles desde el primer paso",
                  "Confirmación inmediata",
                  "Reagenda sin complicaciones",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm">
                    <span className="material-symbols-outlined text-[#576158] text-xl">
                      check_circle
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <Link href="/reservar">
                <button className="kai-gradient text-[#f1faee] px-10 py-4 rounded-xl font-headline font-bold hover:opacity-90 transition-opacity cursor-pointer">
                  Ver servicios y reservar
                </button>
              </Link>
            </div>

            {/* Right — preview cards */}
            <div className="space-y-3">
              {[
                { icon: "back_hand", label: "Manos", sub: "Desde $2.500 / uña", bg: "bg-[#dbe5d9]/20" },
                { icon: "self_care", label: "Pies", sub: "Desde $2.500 / uña", bg: "bg-[#d7e7ce]/20" },
                { icon: "auto_fix_high", label: "Adicionales", sub: "Cejas, esmalte y más", bg: "bg-[#ffe1e1]/10" },
              ].map((item) => (
                <Link href="/reservar" key={item.label}>
                  <div
                    className={`flex items-center justify-between ${item.bg} border border-white/10 rounded-2xl px-6 py-4 hover:border-white/20 transition-colors group cursor-pointer`}
                  >
                    <div className="flex items-center gap-4">
                      <span
                        className="material-symbols-outlined text-[#9e9d99] text-2xl"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        {item.icon}
                      </span>
                      <div>
                        <p className="font-headline font-bold text-[#fbf9f4]">
                          {item.label}
                        </p>
                        <p className="text-xs text-[#9e9d99] tabular-nums">
                          {item.sub}
                        </p>
                      </div>
                    </div>
                    <span className="material-symbols-outlined text-[#9e9d99] group-hover:translate-x-1 transition-transform">
                      arrow_forward
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
