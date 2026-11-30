import Image from "next/image";
import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { VerticalAccentLine } from "@/components/services/VerticalAccentLine";

/**
 * Encabezado de las páginas de servicio: fondo gris claro con la trama de rayos de la diseñadora, sin foto.
 * La bajada va siempre debajo del título (jerarquías distintas), acompañada por el Vector 48 en vertical.
 */
export function ServiceHero({
  eyebrow,
  title,
  intro,
  accentLine = false,
}: {
  eyebrow: string;
  title: ReactNode;
  intro: ReactNode;
  /**
   * Vector 48 al costado de la bajada. Regla del cliente: no se usa cuando la bajada ocupa dos líneas
   * (queda muy corto). Activarlo solo con bajadas más largas.
   */
  accentLine?: boolean;
}) {
  return (
    <section className="relative overflow-hidden bg-light-grey py-16 lg:py-24">
      {/* Trama de rayos (Recursos gráficos > Trama), cortada sobre el borde derecho y suave para no competir con el texto */}
      <Image
        src="/brand/trama-rayos.png"
        alt=""
        width={1200}
        height={1186}
        priority
        className="pointer-events-none absolute -right-56 top-1/2 hidden w-[38rem] max-w-none -translate-y-1/2 animate-hero-image opacity-40 motion-reduce:animate-none md:block xl:-right-32"
      />
      <Container className="relative">
        <div className="max-w-4xl">
          <Eyebrow className="animate-hero-in motion-reduce:animate-none">{eyebrow}</Eyebrow>
          <h1 className="mt-6 animate-hero-in text-4xl font-normal leading-[1.05] tracking-tight text-balance [animation-delay:120ms] motion-reduce:animate-none sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <div className="mt-8 flex animate-hero-in gap-5 [animation-delay:240ms] motion-reduce:animate-none lg:mt-10">
            {accentLine && <VerticalAccentLine />}
            <div className="max-w-2xl space-y-4 text-lg font-medium text-grafito-soft">{intro}</div>
          </div>
        </div>
      </Container>
    </section>
  );
}
