import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { servicePath, services } from "@/content/company";

/**
 * Tarjeta de texto (sin íconos ni numeración, indicado por el cliente).
 * Con `service`, la tarjeta muestra el nombre del servicio arriba y un enlace a su página
 * (solo si esa página está publicada).
 */
export type TextCard = { title: string; text: string; service?: string };

export function TextCards({ items, variant = "grey" }: { items: TextCard[]; variant?: "grey" | "outline" }) {
  return (
    <ul className={`grid gap-6 md:grid-cols-2 ${items.length === 3 ? "lg:grid-cols-3" : ""}`}>
      {items.map((item, i) => {
        const service = item.service ? services.items.find((s) => s.slug === item.service) : undefined;
        return (
          <li
            key={item.title}
            data-reveal
            data-reveal-delay={(i % 3) * 120}
            className={`flex flex-col rounded-3xl p-7 sm:p-8 ${
              variant === "grey" ? "bg-light-grey" : "border border-grafito/10 bg-white"
            } ${
              // Con 3 tarjetas en tablet (2 columnas), la última ocupa el ancho completo
              items.length === 3 && i === 2 ? "md:col-span-2 lg:col-span-1" : ""
            }`}
          >
            {service && (
              <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-red">{service.title}</p>
            )}
            <h3 className={`font-sans text-xl font-semibold ${service ? "mt-3" : ""}`}>{item.title}</h3>
            <p className="mt-3 flex-1 text-grafito-soft">{item.text}</p>
            {service?.published && (
              <Link
                href={servicePath(service.slug)}
                className="mt-6 inline-flex items-center gap-2 self-start text-sm font-semibold text-red underline-offset-4 hover:underline"
              >
                Ver {service.title}
                <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
              </Link>
            )}
          </li>
        );
      })}
    </ul>
  );
}
