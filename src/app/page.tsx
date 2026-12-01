import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { GradientText } from "@/components/ui/GradientText";
import { Certifications } from "@/components/sections/Certifications";
import { ClientLogos } from "@/components/sections/ClientLogos";
import { HowWeWork } from "@/components/sections/HowWeWork";
import { IconCards } from "@/components/sections/IconCards";
import { Memberships } from "@/components/sections/Memberships";
import { CountUp } from "@/components/motion/CountUp";
import { QuoteSection } from "@/components/sections/QuoteSection";
import { HomeHero } from "@/components/sections/HomeHero";
import { IndustryCards } from "@/components/services/IndustryCards";
import { about, clients, servicePath, services, valueProposition } from "@/content/company";

export const metadata: Metadata = {
  // Title completo (ver la regla en src/app/layout.tsx)
  // Marca primero solo en Inicio (indicado por el cliente); en el resto de las páginas va al final.
  // Texto indicado por el cliente: 76 caracteres, supera los 60 a sabiendas (Google puede cortar "y Contact Center").
  title: "BML Collection Services | Empresa de Cobranzas en Argentina y Contact Center",
  description:
    "Soluciones integrales de gestión y recaudación adaptadas a cada empresa. Desde 1980, especialistas en cobranzas extrajudiciales y judiciales de carteras en mora.",
};

export default function HomePage() {
  return (
    <>
      {/* ---------- Hero con dos tabs: Cobranzas y Contact center (textos en src/content/home-hero.ts) ---------- */}
      <HomeHero />

      {/* ---------- Quiénes somos (resumen) ---------- */}
      <section aria-labelledby="quienes-titulo" className="relative">
        <Container className="-mt-24 lg:-mt-28">
          <div data-reveal className="rounded-3xl bg-white p-8 shadow-[0_20px_60px_-20px_rgb(35_35_35/0.18)] sm:p-12 lg:p-14">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
              <div className="min-w-0 lg:col-span-6">
                <Eyebrow>Quiénes somos</Eyebrow>
                {/* Título indicado por el cliente */}
                <h2 id="quienes-titulo" className="mt-5 flex items-center gap-3 font-headline sm:gap-5">
                  <span className="text-7xl font-normal leading-[0.85] tracking-tight sm:text-[9rem]">
                    {/* Cuenta de 0 a 45 al aparecer */}
                    <GradientText>
                      <CountUp to={45} prefix="+" />
                    </GradientText>
                  </span>
                  <span className="flex flex-col">
                    <span className="text-3xl font-medium leading-none sm:text-5xl">
                      <GradientText>años</GradientText>
                    </span>
                    <span className="mt-2 font-sans text-base font-bold leading-snug text-grafito sm:text-xl">
                      acompañando
                      <br />a grandes empresas
                    </span>
                  </span>
                </h2>
              </div>
              <div className="space-y-4 text-grafito-soft lg:col-span-6">
                <p>{about.paragraphs[0]}</p>
                <p>{about.paragraphs[1]}</p>
                <Link href="/quienes-somos" className="group inline-flex items-center gap-2 pt-2 font-semibold text-red hover:underline">
                  {/* TEXTO NUEVO */}
                  Conocé más sobre nosotros{" "}
                  <ArrowRight size={18} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ---------- Membresías ---------- */}
      <Memberships />

      {/* ---------- Clientes ---------- */}
      <section aria-labelledby="clientes-titulo" className="pt-20 lg:pt-28">
        <Container>
          <div data-reveal className="mx-auto max-w-3xl text-center">
            <Eyebrow className="justify-center">{clients.title}</Eyebrow>
            {/* Jerarquía indicada por el cliente: la frase de sectores como título (mismo tamaño que
                "Somos miembros de", con "Trabajamos" en rojo) y "Confían en nosotros" debajo */}
            <h2 id="clientes-titulo" className="mt-5 font-sans text-2xl font-semibold sm:text-3xl">
              <span className="text-red">Trabajamos</span>
              {clients.sectors.replace(/^Trabajamos/, "")}
            </h2>
            <p className="mt-4 text-lg font-semibold text-grafito sm:text-xl">{clients.intro.replace(":", "")}</p>
          </div>
          <div className="mt-10">
            <ClientLogos />
          </div>
        </Container>
      </section>

      {/* ---------- Propuesta de valor ---------- */}
      <section aria-labelledby="propuesta-titulo" className="py-20 lg:py-28">
        <Container>
          <div data-reveal className="mx-auto max-w-2xl text-center">
            <Eyebrow className="justify-center">{valueProposition.title}</Eyebrow>
            <h2 id="propuesta-titulo" className="mt-5 text-3xl font-medium sm:text-4xl lg:text-5xl">
              {/* TEXTO NUEVO */}
              <span className="text-red">Por qué</span> las empresas nos eligen
            </h2>
          </div>

          <div className="mt-12">
            <IconCards items={valueProposition.items} />
          </div>
        </Container>
      </section>

      {/* ---------- Servicios (resumen) ---------- */}
      {/* id="servicios": destino del botón del hero y de "Servicios" en el menú */}
      <section id="servicios" aria-labelledby="servicios-titulo" className="bg-light-grey py-20 lg:py-28">
        <Container>
          <div data-reveal className="max-w-2xl">
            <Eyebrow>{services.title}</Eyebrow>
            <h2 id="servicios-titulo" className="mt-5 text-3xl font-medium sm:text-4xl lg:text-5xl">
              {/* Título indicado por el cliente */}
              <span className="text-red">Soluciones a medida</span> para tu empresa
            </h2>
          </div>

          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.items.map((service, i) => (
              <li
                key={service.slug}
                data-reveal
                data-reveal-delay={i * 100}
                className="group relative flex flex-col overflow-hidden rounded-3xl bg-white transition-[translate,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-grafito/10"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={service.image.src}
                    alt={service.image.alt}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex-1 p-7">
                  <h3 className="text-xl font-semibold">
                    {/* Si el servicio ya tiene página, toda la tarjeta enlaza a ella (el enlace se estira sobre la tarjeta) */}
                    {service.published ? (
                      <Link
                        href={servicePath(service.slug)}
                        className="flex items-start justify-between gap-3 transition-colors after:absolute after:inset-0 group-hover:text-red"
                      >
                        {service.title}
                        <ArrowUpRight size={20} strokeWidth={1.75} aria-hidden="true" className="mt-1 shrink-0 text-red" />
                      </Link>
                    ) : (
                      service.title
                    )}
                  </h3>
                  <p className="mt-3 text-sm text-grafito-soft">{service.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Industrias que atendemos: destino de "Industrias" en el menú (indicado por el cliente) */}
      <IndustryCards id="industrias" />

      <Certifications />
      <HowWeWork />
      <QuoteSection />
    </>
  );
}
