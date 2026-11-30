import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/sections/PageHero";
import { technology } from "@/content/company";

export const metadata: Metadata = {
  // Title completo (ver la regla en src/app/layout.tsx)
  title: "Tecnología | BML Collection Services",
  description:
    "Análisis de datos, trazabilidad y reportes en tiempo real, gestión omnicanal integrada, marketing digital y autogestión, y una plataforma escalable en la nube.",
};

export default function TecnologiaPage() {
  return (
    <>
      <PageHero
        variant="dots"
        eyebrow="Tecnología"
        title={
          <>
            {/* En dos líneas */}
            Tecnología propia
            <br />
            <span className="lg:whitespace-nowrap">para escalar tu operación</span>
          </>
        }
        sideImage={{
          src: "/images/tecnologia-datos.webp",
          alt: "Mano señalando una pantalla con datos y gráficos digitales",
        }}
      />

      <section aria-labelledby="tecnologia-grilla-titulo" className="relative overflow-hidden py-20 lg:py-28">
        {/* Puntitos de la diseñadora (Backgrounds > puntos fondo 1) solo en el costado derecho, fuera del texto */}
        <div
          aria-hidden="true"
          className="absolute inset-y-0 right-0 hidden w-[calc((100vw-74rem)/2)] bg-[url(/brand/fondos/puntos-costado.webp)] bg-[length:300px_auto] bg-right bg-repeat-y mask-l-from-60% xl:block"
        />
        <Container className="relative">
          {/* Título indicado por el cliente */}
          <h2 id="tecnologia-grilla-titulo" data-reveal className="max-w-4xl text-3xl font-medium sm:text-4xl">
            <span className="text-red">Datos, canales y reportes integrados</span> para decidir mejor y actuar más rápido en
            cada gestión.
          </h2>

          {/* Dos columnas de tarjetas; la última, centrada. Íconos rojos lisos de la diseñadora (Iconografía > Rojo) */}
          <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:mt-16">
            {technology.items.map((item, i) => (
              <li
                key={item.number}
                data-reveal
                data-reveal-delay={(i % 2) * 120}
                className={`flex gap-6 rounded-3xl border border-grafito/10 bg-white p-6 transition-[translate,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-red/20 hover:shadow-xl hover:shadow-grafito/10 sm:p-8 ${
                  i === technology.items.length - 1 ? "md:col-span-2 md:mx-auto md:w-[calc(50%-0.75rem)]" : ""
                }`}
              >
                <span
                  aria-hidden="true"
                  className="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-light-grey sm:size-20"
                >
                  <Image src={item.iconSrc} alt="" width={48} height={48} className="size-8 object-contain sm:size-10" />
                </span>
                <div>
                  <h3 className="font-sans text-xl font-semibold text-red">{item.title}</h3>
                  <p className="mt-2 text-grafito-soft">{item.text}</p>
                  {item.link && (
                    <Link
                      href={item.link.href}
                      className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-red underline-offset-4 hover:underline"
                    >
                      {item.link.label}
                      <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
