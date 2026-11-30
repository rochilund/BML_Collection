import Image from "next/image";
import { clients } from "@/content/company";

/**
 * Grilla de logos de clientes. El título lo pone cada página.
 * Filas centradas: si la última fila queda incompleta, sus logos quedan al medio y no colgados a la izquierda.
 */
export function ClientLogos() {
  return (
    <ul className="flex flex-wrap justify-center gap-3 sm:gap-4">
      {clients.logos.map((logo, i) => (
        <li
          key={logo.name}
          data-reveal
          data-reveal-delay={i * 60}
          // Ancho de cada logo: 2 por fila en celular, 3 en tablet, 5 en escritorio
          className="flex h-24 w-[calc((100%-0.75rem)/2)] items-center justify-center rounded-2xl border border-grafito/10 bg-white px-6 transition-[translate,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-grafito/10 sm:h-28 sm:w-[calc((100%-2rem)/3)] lg:w-[calc((100%-4rem)/5)]"
        >
          <Image
            src={logo.src}
            alt={`Logo de ${logo.name}`}
            width={logo.width}
            height={logo.height}
            sizes="200px"
            // Los logos que son un bloque de color (AySA, Corredores Viales) se muestran un poco más grandes
            // Los logos marcados como "compact" (Personal, Telecom) se achican para no verse más grandes que el resto
            className={`w-auto object-contain ${"compact" in logo ? "max-w-[72%]" : "max-w-full"} ${
              "tile" in logo ? "max-h-16 rounded-md" : "max-h-14"
            }`}
          />
        </li>
      ))}
    </ul>
  );
}
