import Image from "next/image";
import { partners } from "@/content/partners";

// Bandeau logos clients/partenaires — preuve sociale (brief §1.5).
export function Partners() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-8">
      {partners.map((p) => (
        <div
          key={p.nom}
          className="relative h-12 w-36 opacity-80 grayscale transition-all hover:opacity-100 hover:grayscale-0 sm:h-14 sm:w-40"
        >
          <Image src={p.logo} alt={p.nom} fill sizes="160px" className="object-contain" />
        </div>
      ))}
    </div>
  );
}
