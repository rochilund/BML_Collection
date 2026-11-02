import Image from "next/image";
import { clients } from "@/content/company";

/** Grilla de logos de clientes. El título lo pone cada página. */
export function ClientLogos() {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
      {clients.logos.map((logo) => (
        <li key={logo.name} className="flex h-24 items-center justify-center rounded-2xl border border-grafito/10 bg-white px-6 sm:h-28">
          <Image
            src={logo.src}
            alt={`Logo de ${logo.name}`}
            width={logo.width}
            height={logo.height}
            sizes="200px"
            // Los logos que son un bloque de color (AySA, Corredores Viales) se muestran un poco más grandes
            className={`w-auto max-w-full object-contain ${"tile" in logo ? "max-h-16 rounded-md" : "max-h-14"}`}
          />
        </li>
      ))}
    </ul>
  );
}
