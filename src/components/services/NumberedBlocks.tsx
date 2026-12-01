import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { servicePath, services } from "@/content/company";

/**
 * Subpunto en formato tarjeta. Con `link`, enlaza a la página de un servicio (y opcionalmente a una sección):
 * el enlace y la flecha aparecen solo si esa página ya está publicada.
 */
export type BlockPoint = { title: string; text: string; link?: { service: string; anchor?: string } };

/** Bloque numerado: título, texto y, opcionalmente, subpuntos en dos columnas. */
export type NumberedBlock = {
  /** Para enlazar directo a este bloque desde otra página (por ejemplo, /contact-center#etica-y-cumplimiento) */
  id?: string;
  title: string;
  text: string;
  points?: BlockPoint[];
  /** Enlace de texto debajo del bloque a la página de un servicio (solo si está publicada) */
  link?: { service: string; anchor?: string };
};

function pointHref(link: BlockPoint["link"]) {
  if (!link) return undefined;
  const service = services.items.find((s) => s.slug === link.service);
  if (!service?.published) return undefined;
  return servicePath(service.slug) + (link.anchor ? `#${link.anchor}` : "");
}

function PointCard({ point }: { point: BlockPoint }) {
  const href = pointHref(point.link);
  const content = (
    <>
      {href && (
        <ArrowUpRight
          size={22}
          strokeWidth={1.75}
          aria-hidden="true"
          className="absolute right-5 top-5 text-red transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      )}
      <h4 className={`font-semibold text-red ${href ? "pr-8" : ""}`}>{point.title}</h4>
      <p className="mt-2 text-red/90">{point.text}</p>
    </>
  );
  const card = "relative block h-full rounded-2xl border border-grafito/10 bg-white p-6";

  return href ? (
    <Link
      href={href}
      className={`group ${card} transition-[border-color,box-shadow,translate] duration-300 hover:-translate-y-1 hover:border-red/30 hover:shadow-xl hover:shadow-grafito/10`}
    >
      {content}
    </Link>
  ) : (
    <div className={card}>{content}</div>
  );
}

/**
 * Bloques numerados ("01", "02"…) en rojo, sin barra: así se diferencian de las etapas en naranja (indicado por el cliente).
 * El texto va siempre debajo del título: nunca en la misma línea, porque tienen jerarquías distintas.
 */
export function NumberedBlocks({ blocks }: { blocks: NumberedBlock[] }) {
  return (
    <ol className="divide-y divide-grafito/10">
      {blocks.map((block, i) => (
        <li key={block.title} id={block.id} data-reveal className="grid gap-4 py-10 first:pt-0 last:pb-0 sm:grid-cols-[7rem_1fr] sm:gap-8 lg:grid-cols-[9rem_1fr]">
          <span aria-hidden="true" className="font-headline text-5xl leading-none text-red lg:text-6xl">
            {String(i + 1).padStart(2, "0")}
          </span>
          <div className="max-w-3xl">
            <h3 className="font-sans text-2xl font-semibold text-red">{block.title}</h3>
            <p className="mt-3 text-lg text-grafito-soft">{block.text}</p>
            {(() => {
              const href = pointHref(block.link);
              const service = block.link && services.items.find((s) => s.slug === block.link?.service);
              return href && service ? (
                <Link
                  href={href}
                  className="mt-5 inline-flex items-center gap-2 font-semibold text-red underline-offset-4 hover:underline"
                >
                  Ver {service.title}
                  <ArrowRight size={18} strokeWidth={2} aria-hidden="true" />
                </Link>
              ) : null;
            })()}
            {block.points && (
              <>
                {/* Separador de puntos */}
                <span aria-hidden="true" className="mt-8 block border-t-2 border-dotted border-red/40" />
                <ul className="mt-8 grid gap-5 sm:grid-cols-2">
                  {block.points.map((point) => (
                    <li key={point.title}>
                      <PointCard point={point} />
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}
