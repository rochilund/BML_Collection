import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { industries, industryPath } from "@/content/industries";

/**
 * Industrias que atendemos: tarjetas con foto y nombre.
 * Una tarjeta enlaza solo cuando su industria tiene página (campo `published` en src/content/industries.ts).
 * `id`: en Inicio la sección lleva id="industrias", destino de "Industrias" en el menú.
 */
export function IndustryCards({ id, className = "" }: { id?: string; className?: string }) {
  return (
    <section id={id} aria-labelledby="industrias-titulo" className={`py-20 lg:py-28 ${className}`}>
      <Container>
        <div data-reveal>
          {/* TEXTO NUEVO */}
          <Eyebrow>Industrias</Eyebrow>
          <h2 id="industrias-titulo" className="mt-5 text-3xl font-medium sm:text-4xl">
            {/* TEXTO NUEVO */}
            Industrias que atendemos
          </h2>
        </div>

        <ul className="mt-12 grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 lg:grid-cols-5">
          {industries.map((industry, i) => {
            const card = (
              <>
                <Image
                  src={industry.image.src}
                  alt={industry.image.alt}
                  fill
                  sizes="(min-width: 1024px) 20vw, (min-width: 768px) 33vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {/* Degradé para que el nombre se lea sobre cualquier foto */}
                <span aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-grafito/85 via-grafito/20 via-55% to-transparent" />
                <h3 className="absolute inset-x-0 bottom-0 p-5 font-sans text-lg font-semibold leading-snug text-white">
                  {industry.name}
                </h3>
              </>
            );
            return (
              <li
                key={industry.slug}
                data-reveal
                data-reveal-delay={i * 80}
                className="group relative aspect-[4/5] overflow-hidden rounded-3xl bg-light-grey"
              >
                {industry.published ? (
                  <Link href={industryPath(industry.slug)} className="absolute inset-0">
                    {card}
                  </Link>
                ) : (
                  card
                )}
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
