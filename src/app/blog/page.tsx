import type { Metadata } from "next";
import Image from "next/image";
import { ArrowLeft, Linkedin } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { GradientText } from "@/components/ui/GradientText";
import { site } from "@/content/site";

export const metadata: Metadata = {
  // Title completo (ver la regla en src/app/layout.tsx)
  title: "Blog y Prensa | BML Collection Services",
  // TEXTO NUEVO
  description:
    "El blog y la sección de prensa de BML Collection Services están en construcción. Muy pronto vas a encontrar acá artículos de actualidad y las últimas noticias.",
  // Página en construcción: que Google no la indexe todavía. Quitar esto cuando el blog tenga contenido.
  robots: { index: false, follow: true },
};

/**
 * Blog y Prensa: página provisoria "En construcción" (indicada por el cliente),
 * con diseño de placeholder propio, distinto al encabezado de las demás páginas.
 */
export default function BlogPage() {
  return (
    <section className="relative flex min-h-[calc(100svh-5rem)] items-center overflow-hidden bg-light-grey py-20">
      {/* Trama de rayos de la diseñadora, grande y suave detrás del texto, girando muy despacio */}
      <Image
        src="/brand/trama-rayos.png"
        alt=""
        width={1200}
        height={1186}
        priority
        className="pointer-events-none absolute left-1/2 top-1/2 w-[46rem] max-w-none -translate-x-1/2 -translate-y-1/2 opacity-25 sm:w-[56rem]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 size-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-light-grey blur-3xl sm:size-[36rem]"
      />

      <Container className="relative">
        <div className="mx-auto flex max-w-2xl animate-hero-in flex-col items-center text-center motion-reduce:animate-none">
          <Eyebrow>Blog y Prensa</Eyebrow>
          {/* Texto indicado por el cliente */}
          <h1 className="mt-6 text-5xl font-normal leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            <GradientText>En construcción</GradientText>
          </h1>
          {/* Texto indicado por el cliente */}
          <p className="mt-6 text-lg text-grafito-soft text-balance">
            Muy pronto vas a encontrar artículos de actualidad y noticias sobre BML Collection Services acá.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <ButtonLink href={site.linkedin} target="_blank" rel="noopener noreferrer">
              <Linkedin size={18} aria-hidden="true" />
              {/* TEXTO NUEVO */}
              Seguinos en LinkedIn
              <span className="sr-only"> (se abre en una pestaña nueva)</span>
            </ButtonLink>
            <ButtonLink href="/" variant="outline">
              <ArrowLeft size={18} aria-hidden="true" />
              {/* TEXTO NUEVO */}
              Volver al inicio
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
