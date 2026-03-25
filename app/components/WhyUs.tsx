const features = [
  {
    icon: "eco",
    title: "Productos Premium",
    description:
      "Solo usamos esmaltes sin toxinas, veganos y de alto desempeño. Tu salud primero.",
  },
  {
    icon: "workspace_premium",
    title: "Técnicas Certificadas",
    description:
      "Formación continua en las técnicas ergonómicas y artísticas más recientes del mercado.",
  },
  {
    icon: "sanitizer",
    title: "Higiene sin Concesiones",
    description:
      "Esterilización de grado médico para todos los implementos reutilizables. Siempre.",
  },
  {
    icon: "spa",
    title: "Tu Espacio de Paz",
    description:
      "Ambientes controlados, música curada y sillas ergonómicas para que te desconectes de Bogotá.",
  },
];

export default function WhyUs() {
  return (
    <section className="py-24 bg-[#fbf9f4]" id="why-us">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl font-headline font-extrabold mb-6 text-[#31332c] text-balance">
            Porque te Mereces lo Mejor
          </h2>
          <p className="text-lg text-[#5e6058] text-pretty">
            Reinventamos la experiencia del salón poniéndote a ti en el centro:
            la salud de tus uñas, la tranquilidad de tu mente y la calidad que
            no negocias.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {features.map((feature) => (
            <div key={feature.title} className="text-center">
              <div className="mb-6 inline-flex p-4 rounded-full bg-[#f5f4ed] text-[#576158]">
                <span
                  className="material-symbols-outlined text-3xl"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  {feature.icon}
                </span>
              </div>
              <h4 className="text-lg font-bold font-headline mb-3 text-[#31332c]">
                {feature.title}
              </h4>
              <p className="text-sm text-[#5e6058] leading-relaxed text-pretty">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
