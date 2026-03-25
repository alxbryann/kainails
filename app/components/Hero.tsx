import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <header className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6 overflow-hidden bg-[#fbf9f4]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left content */}
        <div className="relative z-10">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#d7e7ce] text-[#475642] text-xs font-bold mb-8 uppercase">
            Bogotá, Colombia · Estudio Premium
          </span>
          <h1 className="text-5xl md:text-7xl font-headline font-extrabold text-[#31332c] leading-[1.1] mb-8 text-balance">
            Tu belleza,{" "}
            <br />
            <span className="text-[#576158] italic">elevada al arte.</span>
          </h1>
          <p className="text-lg md:text-xl text-[#5e6058] max-w-xl mb-12 leading-relaxed text-pretty">
            En Bogotá hay muchos salones. Solo uno combina precisión técnica,
            productos orgánicos y un ambiente pensado para tu paz. Bienvenida a
            Kai.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/reservar">
              <button className="kai-gradient text-[#f1faee] px-8 py-4 rounded-xl font-headline font-bold shadow-lg shadow-[#576158]/20 hover:scale-[1.02] transition-transform cursor-pointer">
                Reserva tu Cita
              </button>
            </Link>
            <Link href="#services">
              <button className="bg-[#e2e3d9] text-[#31332c] px-8 py-4 rounded-xl font-headline font-bold hover:bg-[#e8e9e0] transition-colors cursor-pointer">
                Ver Servicios
              </button>
            </Link>
          </div>
        </div>

        {/* Right image */}
        <div className="relative lg:h-[600px] flex items-center justify-center">
          <div className="absolute inset-0 bg-[#dbe5d9]/30 blur-[120px] rounded-full" />
          <div className="relative w-full aspect-square rounded-xl overflow-hidden bg-[#f5f4ed] shadow-2xl rotate-3">
            <Image
              className="w-full h-full object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-700"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBb2b3r3XyPdIUZluliN4vPi2JSxC02bGY_3E2TXcV9Q2ITrUOgUAGrwALPU6tA87dCMY24jUOIxwFw5zg8tAie2eLc_gM34T_ZiN9LFAnenGbOOvfUk_3bRRjI9WVh1RfmgqMdKiWvGt-rMK405pC2rCEC1FziCIGoW8qIrke4HkX6dPOdFZtAakWZ4uOpUtjxEEWIKk2g9723h4FcQYzyaOw4w4JwfX6iBjRqAAhVk-x9BcxXRWMM0zwNG32vXPR-zgU5dNCrwro"
              alt="Manicure rojo clásico premium — Kai Nails & Spa Bogotá"
              fill
              unoptimized
            />
          </div>
          {/* Floating Card */}
          <div className="absolute bottom-12 -left-12 bg-white/90 backdrop-blur-md p-6 rounded-xl shadow-xl hidden md:block border border-[#b1b3a9]/10">
            <div className="flex items-center gap-4 mb-3">
              <span className="material-symbols-outlined text-[#576158] text-3xl">
                verified_user
              </span>
              <div>
                <p className="text-sm font-bold font-headline">
                  Calidad Certificada
                </p>
                <p className="text-xs text-[#5e6058]">
                  Estándares de higiene médica
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
