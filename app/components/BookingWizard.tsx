"use client";

import Link from "next/link";
import { useState } from "react";
import { supabase } from "@/lib/supabase";

// ─── Data ────────────────────────────────────────────────────────────────────

type ServiceItem = {
  id: string;
  name: string;
  description: string;
  priceUnit: string;
  priceX10: string;
  tag?: string;
};

type ServiceSection = { heading: string; items: ServiceItem[] };

type Category = {
  id: string;
  name: string;
  icon: string;
  description: string;
  priceFrom: string;
  accent: string;
  accentBg: string;
  sections: ServiceSection[];
};

const CATEGORIES: Category[] = [
  {
    id: "manos",
    name: "Manos",
    icon: "back_hand",
    description: "Manicure, recubrimientos y sistemas para tus uñas naturales",
    priceFrom: "Desde $2.500 / uña",
    accent: "text-[#576158]",
    accentBg: "bg-[#dbe5d9]",
    sections: [
      {
        heading: "Básicos",
        items: [
          {
            id: "trad-manos",
            name: "Tradicional",
            description: "Limpieza + exfoliación + esmaltado MASGLO + velo terapia + bebida caliente",
            priceUnit: "$2.500",
            priceX10: "$25.000",
          },
          {
            id: "semi-manos",
            name: "Semipermanente",
            description: "Limpieza + exfoliación + velo terapia + esmaltado semipermanente + bebida caliente",
            priceUnit: "$7.000",
            priceX10: "$50.000",
            tag: "Popular",
          },
        ],
      },
      {
        heading: "Recubrimientos",
        items: [
          {
            id: "rubber",
            name: "Gel Nivelador (Rubber)",
            description: "Gel nivelador + semipermanente. Ideal para nivelar la superficie de la uña",
            priceUnit: "$6.000",
            priceX10: "$60.000",
          },
          {
            id: "dipping",
            name: "Dipping",
            description: "Capa acrílica + semipermanente. Minimiza quiebres y fracturas",
            priceUnit: "$8.000",
            priceX10: "$70.000",
            tag: "Recomendado",
          },
          {
            id: "kapping",
            name: "Kapping",
            description: "Gel de construcción + semipermanente. Fortalece y da estructura a la uña",
            priceUnit: "$8.000",
            priceX10: "$80.000",
          },
        ],
      },
      {
        heading: "Baños / Retoques",
        items: [
          {
            id: "bano-acrilico",
            name: "Baño en Acrílico",
            description: "Cobertura en acrílico + semipermanente. Fortalece el grosor de la uña natural",
            priceUnit: "$10.000",
            priceX10: "$90.000",
          },
          {
            id: "bano-polygel",
            name: "Baño en Polygel",
            description: "Cobertura en polygel + semipermanente. Protección ligera y flexible",
            priceUnit: "$10.000",
            priceX10: "$90.000",
          },
        ],
      },
      {
        heading: "Sistemas",
        items: [
          {
            id: "softgel",
            name: "Softgel / Press On",
            description: "Extensión ligera y flexible + semipermanente. Resultado natural y duradero",
            priceUnit: "$12.000",
            priceX10: "$100.000",
            tag: "Trending",
          },
          {
            id: "polygel-esc",
            name: "Polygel Esculpiadas",
            description: "Extensión flexible en uña natural + semipermanente",
            priceUnit: "$15.000",
            priceX10: "$120.000",
          },
          {
            id: "acrilicas-esc",
            name: "Acrílicas Esculpiadas",
            description: "Extensión rígida sobre uña natural + semipermanente",
            priceUnit: "$15.000",
            priceX10: "$120.000",
          },
          {
            id: "acrilicas-tips",
            name: "Acrílicas (Tips)",
            description: "Extensión con tips + semipermanente. Larga duración y firmeza",
            priceUnit: "$15.000",
            priceX10: "$120.000",
          },
        ],
      },
    ],
  },
  {
    id: "pies",
    name: "Pies",
    icon: "self_care",
    description: "Pedicure, tratamientos y rituales de hidratación para tus pies",
    priceFrom: "Desde $2.500 / uña",
    accent: "text-[#54634f]",
    accentBg: "bg-[#d7e7ce]",
    sections: [
      {
        heading: "Básicos",
        items: [
          {
            id: "trad-pies",
            name: "Tradicional",
            description: "Limpieza + exfoliación + burbuja efervescente + esmaltado MASGLO + bebida caliente",
            priceUnit: "$2.500",
            priceX10: "$30.000",
          },
          {
            id: "semi-pies",
            name: "Semipermanente",
            description: "Limpieza + exfoliación + burbuja efervescente + semipermanente + bebida caliente",
            priceUnit: "$7.000",
            priceX10: "$55.000",
            tag: "Popular",
          },
        ],
      },
      {
        heading: "Tratamientos",
        items: [
          {
            id: "jelly",
            name: "Jelly Spa",
            description: "Polvos de colágeno y vitaminas que hidratan, exfolian y alivian la fatiga muscular",
            priceUnit: "Add-on",
            priceX10: "$15.000",
          },
          {
            id: "parafina",
            name: "Parafina",
            description: "Calor terapéutico que hidrata profundamente y alivia dolores articulares",
            priceUnit: "Add-on",
            priceX10: "$20.000",
          },
        ],
      },
    ],
  },
  {
    id: "adicionales",
    name: "Adicionales",
    icon: "auto_fix_high",
    description: "Cambios de esmalte y depilación facial",
    priceFrom: "Desde $2.500 / uña",
    accent: "text-[#6f5a5a]",
    accentBg: "bg-[#ffe1e1]",
    sections: [
      {
        heading: "Cambios de Esmalte",
        items: [
          {
            id: "cambio-trad",
            name: "Cambio Esmalte Tradicional",
            description: "Kit esterilizado + esmaltado MASGLO + bebida caliente",
            priceUnit: "$2.500",
            priceX10: "$15.000",
          },
          {
            id: "cambio-semi",
            name: "Cambio Esmalte Semipermanente",
            description: "Kit esterilizado + esmaltado semipermanente (Hola Señorita) + bebida caliente",
            priceUnit: "$7.000",
            priceX10: "$40.000",
          },
        ],
      },
      {
        heading: "Depilación",
        items: [
          {
            id: "cejas",
            name: "Depilación Cejas",
            description: "Diseño y depilación de cejas",
            priceUnit: "$15.000",
            priceX10: "—",
          },
          {
            id: "bigote",
            name: "Depilación Bigote",
            description: "Depilación de bigote",
            priceUnit: "$15.000",
            priceX10: "—",
          },
          {
            id: "combo-dep",
            name: "Combo Cejas + Bigote",
            description: "Cejas y bigote en una sola sesión",
            priceUnit: "$25.000",
            priceX10: "—",
            tag: "Ahorra $5.000",
          },
        ],
      },
    ],
  },
];

const HORAS = [
  "9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM",
  "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM",
];

// ─── Step indicator ───────────────────────────────────────────────────────────

const STEPS = ["Servicio", "Tu sesión", "Confirmar"];

function StepBar({ current }: { current: number }) {
  return (
    <div className="flex items-center justify-center gap-0 mb-12">
      {STEPS.map((label, i) => {
        const done = i < current;
        const active = i === current;
        return (
          <div key={label} className="flex items-center">
            <div className="flex flex-col items-center gap-1.5">
              <div
                className={`size-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                  done
                    ? "bg-[#576158] text-[#f1faee]"
                    : active
                    ? "bg-[#0e0e0c] text-[#f1faee]"
                    : "bg-[#e2e3d9] text-[#9e9d99]"
                }`}
              >
                {done ? (
                  <span className="material-symbols-outlined text-sm">check</span>
                ) : (
                  i + 1
                )}
              </div>
              <span
                className={`text-xs font-medium hidden sm:block ${
                  active ? "text-[#31332c]" : "text-[#9e9d99]"
                }`}
              >
                {label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div
                className={`w-16 sm:w-24 h-px mx-2 mb-4 transition-colors ${
                  done ? "bg-[#576158]" : "bg-[#e2e3d9]"
                }`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

// ─── Tag badge ────────────────────────────────────────────────────────────────

function Tag({ label }: { label: string }) {
  const isGold = label === "Trending" || label.startsWith("Ahorra");
  return (
    <span
      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
        isGold
          ? "bg-[#f5edcf] text-[#a88a38]"
          : "bg-[#dbe5d9] text-[#476044]"
      }`}
    >
      {label}
    </span>
  );
}

// ─── Step 1 — Categoría ───────────────────────────────────────────────────────

function Step1({
  onSelect,
}: {
  onSelect: (cat: Category) => void;
}) {
  return (
    <div>
      <div className="text-center mb-10">
        <p className="font-script text-[#c4a44a] text-2xl mb-2">
          Paso 1 de 3
        </p>
        <h1 className="text-4xl md:text-5xl font-headline font-bold text-[#31332c] text-balance">
          ¿Qué servicio buscas?
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => onSelect(cat)}
            className="group text-left bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow border border-[#b1b3a9]/10 cursor-pointer"
          >
            <div
              className={`size-14 rounded-xl ${cat.accentBg} flex items-center justify-center mb-5`}
            >
              <span
                className={`material-symbols-outlined text-3xl ${cat.accent}`}
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                {cat.icon}
              </span>
            </div>
            <h2 className="text-2xl font-headline font-bold text-[#31332c] mb-2">
              {cat.name}
            </h2>
            <p className="text-sm text-[#5e6058] mb-5 leading-relaxed text-pretty">
              {cat.description}
            </p>
            <div className="flex items-center justify-between">
              <span className={`text-sm font-bold tabular-nums ${cat.accent}`}>
                {cat.priceFrom}
              </span>
              <span
                className={`material-symbols-outlined ${cat.accent} group-hover:translate-x-1 transition-transform`}
              >
                arrow_forward
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* VIP note */}
      <div className="flex items-start gap-3 max-w-4xl mx-auto mt-8 bg-[#f5edcf] border border-[#c4a44a]/30 rounded-xl px-5 py-4">
        <span
          className="material-symbols-outlined text-[#c4a44a] text-xl mt-0.5 shrink-0"
          style={{ fontVariationSettings: "'FILL' 1" }}
        >
          star
        </span>
        <p className="text-xs text-[#5e6058] text-pretty">
          <span className="font-bold text-[#a88a38]">Paquete VIP +$20.000</span>{" "}
          — Bebida a elección (gaseosa, té, cóctel, cerveza o caliente) +
          masaje relajante + mantequilla de hidratación profunda. Disponible para
          cualquier servicio.
        </p>
      </div>
    </div>
  );
}

// ─── Step 2 — Servicio ────────────────────────────────────────────────────────

function Step2({
  category,
  selected,
  onSelect,
  onBack,
  onNext,
}: {
  category: Category;
  selected: ServiceItem | null;
  onSelect: (svc: ServiceItem) => void;
  onBack: () => void;
  onNext: () => void;
}) {
  return (
    <div>
      <div className="mb-8">
        <button
          onClick={onBack}
          className="flex items-center gap-1 text-sm text-[#5e6058] hover:text-[#31332c] transition-colors mb-4 cursor-pointer"
        >
          <span className="material-symbols-outlined text-base">arrow_back</span>
          Volver
        </button>
        <p className="font-script text-[#c4a44a] text-2xl mb-1">Paso 2 de 3</p>
        <h1 className="text-4xl font-headline font-bold text-[#31332c] text-balance">
          Elige tu servicio
          <span className={`ml-3 text-2xl ${category.accent}`}>
            · {category.name}
          </span>
        </h1>
      </div>

      <div className="space-y-10 max-w-4xl">
        {category.sections.map((section) => (
          <div key={section.heading}>
            <h3 className="font-script text-2xl text-[#576158] mb-4">
              {section.heading}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {section.items.map((svc) => {
                const isSelected = selected?.id === svc.id;
                return (
                  <button
                    key={svc.id}
                    onClick={() => onSelect(svc)}
                    className={`text-left p-5 rounded-xl border-2 transition-all cursor-pointer ${
                      isSelected
                        ? "border-[#576158] bg-[#dbe5d9]/30 shadow-sm"
                        : "border-[#b1b3a9]/20 bg-white hover:border-[#576158]/40 hover:shadow-sm"
                    }`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <p className="font-headline font-bold text-[#31332c] text-sm leading-snug text-balance pr-2">
                        {svc.name}
                      </p>
                      {svc.tag && <Tag label={svc.tag} />}
                    </div>
                    <p className="text-xs text-[#5e6058] mb-4 leading-relaxed text-pretty">
                      {svc.description}
                    </p>
                    <div className="flex items-end justify-between border-t border-[#e2e3d9] pt-3">
                      <div>
                        <p className="text-[10px] text-[#9e9d99] uppercase font-bold mb-0.5">
                          Por uña
                        </p>
                        <p className="text-xl font-bold tabular-nums text-[#576158]">
                          {svc.priceUnit}
                        </p>
                      </div>
                      {svc.priceX10 !== "—" && (
                        <div className="text-right">
                          <p className="text-[10px] text-[#9e9d99] uppercase font-bold mb-0.5">
                            Paquete ×10
                          </p>
                          <p className="text-sm font-bold tabular-nums text-[#5e6058]">
                            {svc.priceX10}
                          </p>
                        </div>
                      )}
                    </div>
                    {isSelected && (
                      <div className="mt-3 flex items-center gap-1.5 text-xs font-bold text-[#576158]">
                        <span className="material-symbols-outlined text-sm">check_circle</span>
                        Seleccionado
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Continue */}
      <div className="sticky bottom-6 mt-10 max-w-4xl">
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl border border-[#b1b3a9]/20 p-4 flex items-center justify-between gap-4">
          {selected ? (
            <div className="flex-1 min-w-0">
              <p className="text-xs text-[#9e9d99] font-bold uppercase">Seleccionado</p>
              <p className="font-headline font-bold text-[#31332c] truncate">
                {selected.name}
              </p>
            </div>
          ) : (
            <p className="text-sm text-[#9e9d99] flex-1">
              Selecciona un servicio para continuar
            </p>
          )}
          <button
            onClick={onNext}
            disabled={!selected}
            className="kai-gradient text-[#f1faee] px-6 py-3 rounded-xl font-headline font-bold text-sm cursor-pointer hover:opacity-90 transition-opacity disabled:opacity-40 disabled:cursor-not-allowed shrink-0"
          >
            Continuar
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Step 3 — Datos y confirmación ───────────────────────────────────────────

type FormState = {
  nombre: string;
  telefono: string;
  email: string;
  fecha: string;
  hora: string;
  vip: boolean;
  notas: string;
};

function Step3({
  category,
  service,
  onBack,
}: {
  category: Category;
  service: ServiceItem;
  onBack: () => void;
}) {
  const [form, setForm] = useState<FormState>({
    nombre: "",
    telefono: "",
    email: "",
    fecha: "",
    hora: "",
    vip: false,
    notas: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    const { name, value, type } = e.target;
    setForm((p) => ({
      ...p,
      [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    const [time, period] = form.hora.split(" ");
    const [rawH, rawM] = time.split(":");
    let h = parseInt(rawH);
    if (period === "PM" && h !== 12) h += 12;
    if (period === "AM" && h === 12) h = 0;
    const horaSQL = `${String(h).padStart(2, "0")}:${rawM}:00`;

    const notasFinal = [
      form.vip ? "🌟 Paquete VIP solicitado" : "",
      form.notas,
    ]
      .filter(Boolean)
      .join(" | ");

    const { error } = await supabase.from("citas").insert({
      nombre: form.nombre,
      telefono: form.telefono,
      email: form.email || null,
      servicio: `${category.name} · ${service.name}`,
      fecha: form.fecha,
      hora: horaSQL,
      notas: notasFinal || null,
    });

    if (error) {
      setStatus("error");
      setErrorMsg("Hubo un error al guardar tu cita. Intenta de nuevo.");
    } else {
      setStatus("success");
    }
  }

  const today = new Date().toISOString().split("T")[0];

  if (status === "success") {
    return (
      <div className="max-w-md mx-auto text-center py-16">
        <div className={`size-20 rounded-full ${category.accentBg} flex items-center justify-center mx-auto mb-6`}>
          <span
            className={`material-symbols-outlined text-4xl ${category.accent}`}
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            check_circle
          </span>
        </div>
        <p className="font-script text-[#c4a44a] text-2xl mb-2">¡Listo!</p>
        <h2 className="text-3xl font-headline font-bold text-[#31332c] mb-4 text-balance">
          Tu cita está reservada
        </h2>
        <div className="bg-white rounded-2xl border border-[#b1b3a9]/20 p-6 text-left mb-8 space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-[#9e9d99] font-bold uppercase text-xs">Servicio</span>
            <span className="font-bold text-[#31332c]">{service.name}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-[#9e9d99] font-bold uppercase text-xs">Fecha</span>
            <span className="font-bold text-[#31332c] tabular-nums">{form.fecha}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-[#9e9d99] font-bold uppercase text-xs">Hora</span>
            <span className="font-bold text-[#31332c] tabular-nums">{form.hora}</span>
          </div>
          {form.vip && (
            <div className="flex justify-between text-sm">
              <span className="text-[#9e9d99] font-bold uppercase text-xs">Extra</span>
              <span className="font-bold text-[#a88a38]">🌟 Paquete VIP</span>
            </div>
          )}
        </div>
        <p className="text-sm text-[#5e6058] mb-6 text-pretty">
          Si necesitas cambiar algo, escríbenos por WhatsApp al{" "}
          <a
            href="https://wa.me/573224284565"
            className="font-bold text-[#576158] underline underline-offset-4"
          >
            322 428 4565
          </a>
          . ¡Te esperamos!
        </p>
        <Link
          href="/"
          className="text-sm font-semibold text-[#576158] underline underline-offset-4"
        >
          Volver al inicio
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <button
          onClick={onBack}
          className="flex items-center gap-1 text-sm text-[#5e6058] hover:text-[#31332c] transition-colors mb-4 cursor-pointer"
        >
          <span className="material-symbols-outlined text-base">arrow_back</span>
          Volver
        </button>
        <p className="font-script text-[#c4a44a] text-2xl mb-1">Paso 3 de 3</p>
        <h1 className="text-4xl font-headline font-bold text-[#31332c] text-balance">
          Confirma tu cita
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-10 max-w-4xl">
        {/* Left — service summary + VIP */}
        <div className="space-y-4">
          {/* Summary card */}
          <div className={`rounded-2xl p-6 ${category.accentBg} border border-[#b1b3a9]/10`}>
            <p className="text-xs font-bold uppercase text-[#5e6058] mb-1">Tu servicio</p>
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="font-headline font-bold text-[#31332c] text-xl mb-1">
                  {service.name}
                </h3>
                <p className="text-xs text-[#5e6058] text-pretty leading-relaxed max-w-xs">
                  {service.description}
                </p>
              </div>
              <div className="text-right shrink-0">
                <p className="text-[10px] text-[#9e9d99] uppercase font-bold">Por uña</p>
                <p className={`text-2xl font-bold tabular-nums ${category.accent}`}>
                  {service.priceUnit}
                </p>
                {service.priceX10 !== "—" && (
                  <p className="text-xs tabular-nums text-[#5e6058]">
                    ×10: {service.priceX10}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* VIP toggle */}
          <label className="flex items-start gap-4 bg-[#f5edcf] border border-[#c4a44a]/30 rounded-2xl p-5 cursor-pointer select-none">
            <input
              type="checkbox"
              name="vip"
              checked={form.vip}
              onChange={handleChange}
              className="mt-0.5 size-4 accent-[#c4a44a] cursor-pointer shrink-0"
            />
            <div>
              <p className="text-sm font-bold text-[#a88a38] font-headline mb-1">
                Agregar Paquete VIP — +$20.000
              </p>
              <p className="text-xs text-[#5e6058] text-pretty leading-relaxed">
                Bebida a elección · masaje relajante en cuello y hombros ·
                mantequilla de hidratación profunda
              </p>
            </div>
          </label>

          {/* Notes */}
          <div>
            <label className="block text-xs font-bold text-[#5e6058] mb-2 uppercase">
              Notas adicionales
            </label>
            <textarea
              name="notas"
              value={form.notas}
              onChange={handleChange}
              rows={3}
              placeholder="Diseño en mente, alergias, preferencias de color…"
              className="w-full px-4 py-3 rounded-xl border border-[#b1b3a9]/40 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#576158]/30 focus:border-[#576158] resize-none"
            />
          </div>
        </div>

        {/* Right — date, time, contact */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Fecha */}
          <div>
            <label className="block text-xs font-bold text-[#5e6058] mb-2 uppercase">
              Fecha *
            </label>
            <input
              type="date"
              name="fecha"
              value={form.fecha}
              onChange={handleChange}
              required
              min={today}
              className="w-full px-4 py-3 rounded-xl border border-[#b1b3a9]/40 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#576158]/30 focus:border-[#576158] tabular-nums cursor-pointer"
            />
          </div>

          {/* Hora — chips */}
          <div>
            <label className="block text-xs font-bold text-[#5e6058] mb-2 uppercase">
              Hora *
            </label>
            <div
              role="group"
              aria-label="Selecciona una hora"
              className="grid grid-cols-3 gap-2"
            >
              {HORAS.map((h) => (
                <button
                  key={h}
                  type="button"
                  onClick={() => setForm((p) => ({ ...p, hora: h }))}
                  className={`py-2.5 rounded-xl text-xs font-bold tabular-nums transition-colors cursor-pointer ${
                    form.hora === h
                      ? "bg-[#576158] text-[#f1faee]"
                      : "bg-[#f5f4ed] text-[#5e6058] hover:bg-[#e8e9e0]"
                  }`}
                >
                  {h}
                </button>
              ))}
            </div>
          </div>

          {/* Nombre */}
          <div>
            <label className="block text-xs font-bold text-[#5e6058] mb-2 uppercase">
              Nombre completo *
            </label>
            <input
              type="text"
              name="nombre"
              value={form.nombre}
              onChange={handleChange}
              required
              placeholder="Valentina Gómez"
              className="w-full px-4 py-3 rounded-xl border border-[#b1b3a9]/40 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#576158]/30 focus:border-[#576158]"
            />
          </div>

          {/* Teléfono */}
          <div>
            <label className="block text-xs font-bold text-[#5e6058] mb-2 uppercase">
              WhatsApp / Teléfono *
            </label>
            <input
              type="tel"
              name="telefono"
              value={form.telefono}
              onChange={handleChange}
              required
              placeholder="300 000 0000"
              className="w-full px-4 py-3 rounded-xl border border-[#b1b3a9]/40 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#576158]/30 focus:border-[#576158] tabular-nums"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-xs font-bold text-[#5e6058] mb-2 uppercase">
              Email <span className="text-[#9e9d99] font-normal normal-case">(opcional)</span>
            </label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="tucorreo@gmail.com"
              className="w-full px-4 py-3 rounded-xl border border-[#b1b3a9]/40 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#576158]/30 focus:border-[#576158]"
            />
          </div>

          {/* Error */}
          {status === "error" && (
            <p className="text-xs text-[#9e422c] font-medium">{errorMsg}</p>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={status === "loading" || !form.hora}
            className="w-full kai-gradient text-[#f1faee] py-4 rounded-xl font-headline font-bold cursor-pointer hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {status === "loading" ? "Guardando…" : "Confirmar mi Cita"}
          </button>

          <p className="text-xs text-center text-[#9e9d99] text-pretty">
            Al confirmar aceptas que te contactemos por WhatsApp para coordinar tu visita.
          </p>
        </form>
      </div>
    </div>
  );
}

// ─── Main wizard ──────────────────────────────────────────────────────────────

export default function BookingWizard() {
  const [step, setStep] = useState(0);
  const [category, setCategory] = useState<Category | null>(null);
  const [service, setService] = useState<ServiceItem | null>(null);

  function selectCategory(cat: Category) {
    setCategory(cat);
    setService(null);
    setStep(1);
  }

  function selectService(svc: ServiceItem) {
    setService(svc);
  }

  function goToStep3() {
    if (!service) return;
    setStep(2);
  }

  return (
    <div className="max-w-5xl mx-auto">
      {/* Brand mark */}
      <div className="text-center mb-8">
        <Link href="/" className="inline-block">
          <span className="font-headline font-bold text-2xl text-[#31332c]">
            Kai Nails &amp; Spa
          </span>
        </Link>
      </div>

      <StepBar current={step} />

      {step === 0 && <Step1 onSelect={selectCategory} />}

      {step === 1 && category && (
        <Step2
          category={category}
          selected={service}
          onSelect={selectService}
          onBack={() => { setStep(0); setCategory(null); }}
          onNext={goToStep3}
        />
      )}

      {step === 2 && category && service && (
        <Step3
          category={category}
          service={service}
          onBack={() => setStep(1)}
        />
      )}
    </div>
  );
}
