"use client";

import { useState } from "react";

type Service = {
  name: string;
  description: string;
  priceX10: string;
  priceUnit: string;
  tag?: string;
};

type Section = { heading: string; items: Service[] };

const MANOS: Section[] = [
  {
    heading: "Manos",
    items: [
      {
        name: "Tradicional",
        description:
          "Kit esterilizado + limpieza + exfoliación + esmaltado MASGLO + velo terapia + bebida caliente",
        priceX10: "$25.000",
        priceUnit: "$2.500",
      },
      {
        name: "Semipermanente",
        description:
          "Kit esterilizado + limpieza + exfoliación + velo terapia + bebida caliente + esmaltado semipermanente (Hola Señorita)",
        priceX10: "$50.000",
        priceUnit: "$7.000",
      },
    ],
  },
  {
    heading: "Recubrimientos uña natural",
    items: [
      {
        name: "Gel Nivelador (Rubber)",
        description:
          "Gel nivelador + esmaltado semipermanente + velo terapia + bebida caliente",
        priceX10: "$60.000",
        priceUnit: "$6.000",
      },
      {
        name: "Dipping",
        description:
          "Capa acrílica + esmaltado semipermanente. Ideal para minimizar quiebres o fracturas",
        priceX10: "$70.000",
        priceUnit: "$8.000",
      },
      {
        name: "Kapping",
        description:
          "Capa en gel de construcción + esmaltado semipermanente. Minimiza quiebres o fracturas",
        priceX10: "$80.000",
        priceUnit: "$8.000",
      },
    ],
  },
  {
    heading: "Baños / Retoques",
    items: [
      {
        name: "Baño en Acrílico",
        description:
          "Cobertura en acrílico + esmaltado semipermanente. Fortalece el grosor de tus uñas",
        priceX10: "$90.000",
        priceUnit: "$10.000",
      },
      {
        name: "Baño en Polygel",
        description:
          "Cobertura en polygel + esmaltado semipermanente. Fortalece y protege tus uñas naturales",
        priceX10: "$90.000",
        priceUnit: "$10.000",
      },
    ],
  },
  {
    heading: "Sistemas",
    items: [
      {
        name: "Softgel / Press On",
        description:
          "Extensión ligera y flexible + esmaltado semipermanente. Minimiza quiebres o fracturas",
        priceX10: "$100.000",
        priceUnit: "$12.000",
      },
      {
        name: "Polygel (Esculpiadas)",
        description:
          "Extensión flexible en uña natural + esmaltado semipermanente",
        priceX10: "$120.000",
        priceUnit: "$15.000",
      },
      {
        name: "Acrílicas (Esculpiadas)",
        description:
          "Extensión rígida en uña natural + esmaltado semipermanente",
        priceX10: "$120.000",
        priceUnit: "$15.000",
      },
      {
        name: "Acrílicas (Tips)",
        description:
          "Extensión en uña natural + esmaltado semipermanente",
        priceX10: "$120.000",
        priceUnit: "$15.000",
      },
    ],
  },
];

const PIES: Section[] = [
  {
    heading: "Pies",
    items: [
      {
        name: "Tradicional",
        description:
          "Kit esterilizado + limpieza + exfoliación + esmaltado MASGLO + burbuja efervescente + bebida caliente",
        priceX10: "$30.000",
        priceUnit: "$2.500",
      },
      {
        name: "Semipermanente",
        description:
          "Kit esterilizado + limpieza + exfoliación + burbuja efervescente + bebida caliente + esmaltado semipermanente",
        priceX10: "$55.000",
        priceUnit: "$7.000",
      },
    ],
  },
  {
    heading: "Tratamientos",
    items: [
      {
        name: "Jelly Spa",
        description:
          "Hidrata, exfolia y suaviza la piel aliviando la fatiga muscular con polvos de colágeno y vitaminas",
        priceX10: "$15.000",
        priceUnit: "N/A",
      },
      {
        name: "Parafina",
        description:
          "Tratamiento terapéutico que hidrata profundamente, suaviza durezas y alivia dolores articulares gracias al calor",
        priceX10: "$20.000",
        priceUnit: "N/A",
      },
    ],
  },
];

const ADICIONALES: Section[] = [
  {
    heading: "Cambios de Esmalte",
    items: [
      {
        name: "Cambio Esmalte Tradicional",
        description: "Kit esterilizado + esmaltado MASGLO + bebida caliente",
        priceX10: "$15.000",
        priceUnit: "$2.500",
      },
      {
        name: "Cambio Esmalte Semipermanente",
        description:
          "Kit esterilizado + esmaltado semipermanente (Hola Señorita) + bebida caliente",
        priceX10: "$40.000",
        priceUnit: "$7.000",
      },
    ],
  },
  {
    heading: "Depilación",
    items: [
      {
        name: "Cejas",
        description: "Diseño y depilación de cejas",
        priceX10: "$15.000",
        priceUnit: "—",
      },
      {
        name: "Bigote",
        description: "Depilación de bigote",
        priceX10: "$15.000",
        priceUnit: "—",
      },
      {
        name: "Combo Cejas + Bigote",
        description: "Cejas y bigote en una sola sesión",
        priceX10: "$25.000",
        priceUnit: "—",
      },
    ],
  },
];

const VIP_NOTE =
  "Complementa cualquier servicio con el Paquete VIP (+$20.000): bebida a elección (gaseosa, té, cóctel, cerveza o bebida caliente) + masaje relajante + mantequilla de hidratación profunda.";

type Tab = "manos" | "pies" | "adicionales";

const TABS: { id: Tab; label: string }[] = [
  { id: "manos", label: "Manos" },
  { id: "pies", label: "Pies" },
  { id: "adicionales", label: "Adicionales" },
];

function ServiceTable({ sections }: { sections: Section[] }) {
  return (
    <div className="space-y-10">
      {sections.map((section) => (
        <div key={section.heading}>
          <h3 className="font-script text-3xl text-[#576158] mb-5">
            {section.heading}
          </h3>
          <div className="rounded-xl overflow-hidden border border-[#b1b3a9]/20">
            {/* Header */}
            <div className="grid grid-cols-[1fr_auto_auto] bg-[#efeee6] px-6 py-3 text-xs font-bold uppercase text-[#5e6058]">
              <span>Servicio</span>
              <span className="text-right pr-6 tabular-nums">×10 uñas</span>
              <span className="text-right tabular-nums">× uni</span>
            </div>
            {/* Rows */}
            {section.items.map((svc, i) => (
              <div
                key={svc.name}
                className={`grid grid-cols-[1fr_auto_auto] px-6 py-4 gap-4 items-start ${
                  i % 2 === 0 ? "bg-white" : "bg-[#fbf9f4]"
                }`}
              >
                <div>
                  <p className="font-bold font-headline text-sm text-[#31332c] mb-1">
                    {svc.name}
                  </p>
                  <p className="text-xs text-[#5e6058] leading-relaxed text-pretty">
                    {svc.description}
                  </p>
                </div>
                <span className="text-sm font-bold tabular-nums text-[#576158] text-right pr-6 mt-0.5 whitespace-nowrap">
                  {svc.priceX10}
                </span>
                <span className="text-sm tabular-nums text-[#5e6058] text-right mt-0.5 whitespace-nowrap">
                  {svc.priceUnit}
                </span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Services() {
  const [tab, setTab] = useState<Tab>("manos");

  const content: Record<Tab, Section[]> = {
    manos: MANOS,
    pies: PIES,
    adicionales: ADICIONALES,
  };

  return (
    <section className="py-24 bg-[#f5f4ed]" id="services">
      <div className="max-w-5xl mx-auto px-6">
        {/* Header */}
        <div className="mb-12">
          <p className="font-script text-[#c4a44a] text-2xl mb-2">
            Carta de servicios
          </p>
          <h2 className="text-4xl md:text-5xl font-headline font-bold text-[#31332c] mb-4 text-balance">
            Tratamientos que Transforman
          </h2>
          <p className="text-[#5e6058] max-w-xl text-pretty">
            Todos los servicios incluyen kit esterilizado desechable. Los precios
            ×10 son para quienes compran el paquete de 10 sesiones.
          </p>
        </div>

        {/* VIP Banner */}
        <div className="flex items-start gap-4 bg-[#f5edcf] border border-[#c4a44a]/30 rounded-xl px-6 py-4 mb-10">
          <span
            className="material-symbols-outlined text-[#c4a44a] text-2xl mt-0.5 shrink-0"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            star
          </span>
          <div>
            <p className="text-sm font-bold text-[#a88a38] mb-1 font-headline">
              Servicio VIP — $20.000 adicionales
            </p>
            <p className="text-xs text-[#5e6058] text-pretty">{VIP_NOTE}</p>
          </div>
        </div>

        {/* Tabs */}
        <div
          role="tablist"
          aria-label="Categorías de servicios"
          className="flex gap-2 mb-8 border-b border-[#b1b3a9]/30"
        >
          {TABS.map(({ id, label }) => (
            <button
              key={id}
              role="tab"
              aria-selected={tab === id}
              aria-controls={`panel-${id}`}
              id={`tab-${id}`}
              onClick={() => setTab(id)}
              className={`px-6 py-3 text-sm font-bold font-headline rounded-t-lg transition-colors cursor-pointer -mb-px border-b-2 ${
                tab === id
                  ? "border-[#576158] text-[#576158]"
                  : "border-transparent text-[#5e6058] hover:text-[#31332c]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Panel */}
        <div
          role="tabpanel"
          id={`panel-${tab}`}
          aria-labelledby={`tab-${tab}`}
        >
          <ServiceTable sections={content[tab]} />
        </div>

        {/* Retiros note */}
        <div className="mt-10 p-5 rounded-xl bg-white border border-[#b1b3a9]/20 text-xs text-[#5e6058] text-pretty leading-relaxed">
          <span className="font-bold text-[#31332c]">Retiros: </span>
          Todo sistema que no se haya realizado en nuestro SPA tiene un costo
          de retiro. Si te lo realizaste aquí, el retiro{" "}
          <span className="font-bold">no tiene costo</span>. Consulta precios de
          retiro al momento de tu cita.
        </div>
      </div>
    </section>
  );
}
