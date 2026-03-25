import Image from "next/image";

const galleryImages = [
  {
    src: "/img/Screenshot-2026-03-23-at-1.00.57-PM.png",
    alt: "Trabajo de uñas — Kai Nails & Spa Bogotá",
    aspect: "aspect-[3/4]",
  },
  {
    src: "/img/Screenshot-2026-03-23-at-1.01.16-PM.png",
    alt: "Arte en uñas — Kai Nails & Spa Bogotá",
    aspect: "aspect-square",
  },
  {
    src: "/img/Screenshot-2026-03-23-at-1.01.28-PM.png",
    alt: "Diseño de uñas — Kai Nails & Spa Bogotá",
    aspect: "aspect-square",
  },
  {
    src: "/img/Screenshot-2026-03-23-at-1.01.45-PM.png",
    alt: "Esmaltado premium — Kai Nails & Spa Bogotá",
    aspect: "aspect-[3/4]",
  },
  {
    src: "/img/Screenshot-2026-03-23-at-1.01.53-PM.png",
    alt: "Manicure profesional — Kai Nails & Spa Bogotá",
    aspect: "aspect-[3/4]",
  },
  {
    src: "/img/Screenshot-2026-03-23-at-1.02.13-PM.png",
    alt: "Nail art — Kai Nails & Spa Bogotá",
    aspect: "aspect-square",
  },
];

const columns = [
  { images: [galleryImages[0], galleryImages[1]], offset: false },
  { images: [galleryImages[2], galleryImages[3]], offset: true },
  { images: [galleryImages[4], galleryImages[5]], offset: false },
];

export default function Gallery() {
  return (
    <section className="py-24 bg-[#f5f4ed] overflow-hidden" id="gallery">
      <div className="max-w-5xl mx-auto px-6">
        <div className="mb-16 text-center">
          <p className="font-script text-[#c4a44a] text-2xl mb-2">
            Nuestro trabajo
          </p>
          <h2 className="text-4xl font-headline font-bold text-[#31332c] text-balance">
            Arte que Habla por Ti
          </h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {columns.map((col, colIdx) => (
            <div
              key={colIdx}
              className={`space-y-4 md:space-y-6 ${col.offset ? "pt-10" : ""}`}
            >
              {col.images.map((img) => (
                <div
                  key={img.src}
                  className={`rounded-2xl overflow-hidden bg-[#e8e9e0] ${img.aspect} relative`}
                >
                  <Image
                    className="object-cover hover:scale-105 transition-transform duration-500"
                    src={img.src}
                    alt={img.alt}
                    fill
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
