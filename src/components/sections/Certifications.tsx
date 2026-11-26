import Image from "next/image";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Container } from "@/components/ui/Container";
import { certification } from "@/content/company";

/** Certificación COPC, destacada en una sección propia. */
export function Certifications() {
  const [lead, highlight] = certification.heading.split(" que ");

  return (
    <section aria-labelledby="certificaciones-titulo" className="py-20 lg:py-28">
      <Container className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
        <div data-reveal className="lg:col-span-5">
          <Eyebrow>{certification.eyebrow}</Eyebrow>
          <h2 id="certificaciones-titulo" className="mt-5 text-3xl font-medium sm:text-4xl lg:text-5xl">
            {lead} que <span className="text-red">{highlight}</span>
          </h2>
        </div>

        <div data-reveal="zoom" data-reveal-delay={150} className="theme-dark relative overflow-hidden rounded-3xl text-white lg:col-span-7">
          <Image src="/brand/fondos/fondo-rojo-textura.webp" alt="" fill sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover" />
          <div className="relative flex flex-col items-start gap-8 p-8 sm:flex-row sm:items-center sm:justify-between sm:p-12">
            <p className="font-headline">
              <span className="block text-4xl font-medium leading-tight sm:text-5xl">{certification.name}</span>
              <span className="mt-2 block text-xl text-white/90 sm:text-2xl">{certification.period}</span>
            </p>
            <div className="flex size-44 shrink-0 items-center justify-center rounded-full bg-white p-5 shadow-xl sm:size-52">
              <Image
                src={certification.logo.src}
                alt={certification.logo.alt}
                width={certification.logo.width}
                height={certification.logo.height}
                className="h-auto w-full"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
