import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";

/**
 * Encabezado de las páginas de industria (distinto al de servicios, indicado por el cliente):
 * degradé naranja → rojo del "Fondo 3" de la diseñadora, sin la trama de rayos,
 * y la foto de la industria a la derecha, difuminada hacia el rojo.
 */
export function IndustryHero({
  eyebrow,
  title,
  intro,
  image,
}: {
  /** Opcional: en las páginas de industria el nombre de la industria va en la sección de desafíos, no acá */
  eyebrow?: string;
  title: string;
  intro: string;
  image?: { src: string; alt: string };
}) {
  return (
    <section className="theme-dark relative overflow-hidden bg-red py-16 text-white lg:py-24">
      {/* Degradé del Fondo 3: centro naranja, bordes rojos. El centro va entre el texto y la foto, no detrás del texto */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,var(--color-orange)_0%,var(--color-red)_60%)]"
      />
      {/* Capa roja que baja el naranja: el texto blanco queda con contraste suficiente (mínimo 4,5:1) en todo el ancho */}
      <div aria-hidden="true" className="absolute inset-0 bg-red/55" />

      {image && (
        // Difuminado progresivo (mask-l-from): la foto se vuelve transparente hacia la izquierda y se funde con el degradé
        <div className="absolute inset-y-0 right-0 hidden w-[55%] animate-hero-image mask-l-from-40% motion-reduce:animate-none lg:block">
          <Image src={image.src} alt={image.alt} fill priority sizes="55vw" className="object-cover" />
          {/* Tinte rojo suave para que la foto conviva con la paleta de marca */}
          <div aria-hidden="true" className="absolute inset-0 bg-red/30 mix-blend-multiply" />
        </div>
      )}

      <Container className="relative grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          {eyebrow && (
            <Eyebrow light className="mb-6 animate-hero-in motion-reduce:animate-none">
              {eyebrow}
            </Eyebrow>
          )}
          <h1 className="animate-hero-in text-4xl font-normal leading-[1.05] tracking-tight text-balance [animation-delay:120ms] motion-reduce:animate-none sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="mt-8 max-w-2xl animate-hero-in text-lg text-white/95 [animation-delay:240ms] motion-reduce:animate-none">
            {intro}
          </p>
        </div>

        {/* En celular y tablet la foto va debajo del texto */}
        {image && (
          <div className="relative aspect-[16/9] animate-hero-in overflow-hidden rounded-3xl [animation-delay:240ms] motion-reduce:animate-none lg:hidden">
            <Image src={image.src} alt="" fill sizes="100vw" className="object-cover" />
          </div>
        )}
      </Container>
    </section>
  );
}
