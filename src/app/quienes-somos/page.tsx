import type { Metadata } from "next";
import Image from "next/image";
import { Mail } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PageHero } from "@/components/sections/PageHero";
import { about, mission, values, vision } from "@/content/company";

export const metadata: Metadata = {
  // Title completo (ver la regla en src/app/layout.tsx)
  title: "Quiénes somos | BML Collection Services",
  description:
    "Desde 1980 brindamos soluciones integrales de gestión y recaudación. Conocé nuestra misión, visión, valores y equipo directivo.",
};

export default function QuienesSomosPage() {
  return (
    <>
      {/* Encabezado con el fondo rojo de la diseñadora (Fondo 1). Título indicado por el cliente, en dos líneas */}
      <PageHero
        variant="brand"
        title={
          <>
            Somos socios estratégicos
            <br />
            de cada cliente
          </>
        }
      />

      {/* ---------- Misión y visión: foto a la izquierda, una debajo de la otra a la derecha ---------- */}
      <section aria-label="Misión y visión" className="py-20 lg:py-28">
        {/* Etiqueta debajo del banner (indicado por el cliente) */}
        <Container className="mb-12 flex items-center justify-between gap-6">
          {/* data-reveal: aparición suave al hacer scroll (ver ScrollReveal.tsx) */}
          <div data-reveal>
            <Eyebrow>Quiénes somos</Eyebrow>
          </div>
          {/* Etiqueta sin relleno indicada por el cliente */}
          <p
            data-reveal="zoom"
            data-reveal-delay={150}
            className="rounded-full border-2 border-red px-6 py-2 font-headline text-xl font-medium text-red sm:text-2xl"
          >
            Desde 1980
          </p>
        </Container>
        <Container className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div data-reveal="zoom" className="relative aspect-[480/429] overflow-hidden rounded-3xl lg:col-span-5">
            <Image
              src="/images/como-trabajamos-equipo.webp"
              alt="Integrantes del equipo de BML planificando con notas adhesivas sobre un ventanal"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="divide-y divide-grafito/15 lg:col-span-7">
            {[mission, vision].map((item, i) => (
              <article key={item.title} data-reveal data-reveal-delay={150 + i * 150} className="py-10 first:pt-0 last:pb-0">
                <h2 className="text-5xl font-medium text-red sm:text-6xl">{item.title}</h2>
                <span aria-hidden="true" data-reveal="line" className="mt-5 block h-1 w-14 rounded-full bg-linear-to-r from-red to-orange" />
                <p className="mt-8 text-lg leading-relaxed text-grafito-soft">{item.text}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* ---------- Valores: lista simple con ícono chico (distinta de la propuesta de valor de Inicio) ---------- */}
      <section aria-labelledby="valores-titulo" className="pb-20 lg:pb-28">
        <Container>
          <div data-reveal>
            <Eyebrow as="h2" id="valores-titulo">
              {values.title}
            </Eyebrow>
          </div>
          <ul className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
            {values.items.map((item, i) => (
              <li key={item.title} data-reveal data-reveal-delay={i * 100} className="border-t border-grafito/15 pt-6">
                {item.icon ? (
                  <item.icon
                    aria-hidden="true"
                    className="size-9 text-red"
                    strokeWidth={2.25}
                    fill={item.iconFilled ? "currentColor" : "none"}
                  />
                ) : (
                  <Image src={item.iconSrc!} alt="" width={40} height={40} className="h-9 w-auto max-w-12 object-contain" />
                )}
                <h3 className="mt-4 font-sans text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-grafito-soft">{item.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* ---------- Equipo directivo ---------- */}
      <section aria-labelledby="equipo-titulo" className="bg-light-grey py-20 lg:py-28">
        <Container className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <div data-reveal="zoom" className="relative aspect-[3/2] overflow-hidden rounded-3xl lg:col-span-7">
            <Image
              src="/images/equipo-directivo.webp"
              alt="Silvina Barbosa Moyano y Fernando Muttini, equipo directivo de BML Collection Services, en un coloquio anual del sector"
              fill
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="object-cover object-[40%_center]"
            />
          </div>
          <div data-reveal data-reveal-delay={150} className="lg:col-span-5">
            {/* TEXTO NUEVO */}
            <Eyebrow>Liderazgo</Eyebrow>
            <h2 id="equipo-titulo" className="mt-5 text-3xl font-medium sm:text-4xl lg:text-5xl">
              Equipo Directivo
            </h2>
            <ul className="mt-8 space-y-4">
              {about.directors.map((d) => (
                <li key={d.name} className="rounded-2xl bg-white p-6">
                  <p className="text-xl font-semibold">{d.name}</p>
                  <p className="mt-1 text-red">{d.role}</p>
                  <a
                    href={`mailto:${d.email}`}
                    className="mt-3 inline-flex items-center gap-2 text-grafito-soft underline-offset-4 hover:text-red hover:underline"
                  >
                    <Mail size={18} strokeWidth={1.5} aria-hidden="true" />
                    {d.email}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

    </>
  );
}
