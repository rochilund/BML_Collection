import Image from "next/image";
import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";

/**
 * Encabezado de las páginas internas: etiqueta, H1 y, a la derecha, la bajada.
 * `variant="brand"`: fondo rojo con el sol de la diseñadora (Backgrounds > Fondo 1) y texto blanco.
 */
export function PageHero({
  eyebrow,
  title,
  children,
  sideImage,
  variant = "light",
}: {
  eyebrow?: string;
  title: ReactNode;
  children?: ReactNode;
  /** Foto en la mitad derecha, difuminada hacia el fondo rojo (solo con variant="dots") */
  sideImage?: { src: string; alt: string };
  variant?: "light" | "brand" | "dots";
}) {
  // "brand" y "dots" son fondos rojos con texto blanco
  const brand = variant !== "light";

  return (
    <section className={`relative overflow-hidden ${brand ? "theme-dark bg-red text-white" : "bg-light-grey"} py-16 lg:py-24`}>
      {variant === "dots" && (
        <>
          {/* Puntitos rojos de la diseñadora (puntos fondo 3), suavizados con una capa roja para que el texto se lea bien */}
          <Image src="/brand/fondos/fondo-rojo-textura.webp" alt="" fill priority sizes="100vw" className="object-cover" />
          <div aria-hidden="true" className="absolute inset-0 bg-red/40" />
          {sideImage && (
            <div className="absolute inset-y-0 right-0 hidden w-1/2 animate-hero-image motion-reduce:animate-none lg:block">
              <Image src={sideImage.src} alt={sideImage.alt} fill priority sizes="50vw" className="object-cover object-[70%_center]" />
              {/* Difuminado hacia el rojo del fondo (#ab1010 = textura + capa roja) */}
              <div aria-hidden="true" className="absolute inset-0 bg-linear-to-r from-[#ab1010] via-[#ab1010]/40 via-35% to-transparent" />
            </div>
          )}
        </>
      )}
      {variant === "brand" && (
        <>
          <Image src="/brand/fondos/fondo-rojo-sol.webp" alt="" fill priority sizes="100vw" className="object-cover" />
          {/* Capa roja suave: oscurece el centro naranja para que el texto blanco se lea bien */}
          <div aria-hidden="true" className="absolute inset-0 bg-red/35" />
        </>
      )}
      <Container className={`relative grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12`}>
        {/* Sin bajada al costado, el título usa todo el ancho */}
        <div className={children ? "lg:col-span-7" : sideImage ? "lg:col-span-7" : "lg:col-span-12"}>
          {/* Entrada animada: etiqueta, título y bajada aparecen escalonados */}
          {eyebrow && (
            <Eyebrow light={brand} className="animate-hero-in motion-reduce:animate-none">
              {eyebrow}
            </Eyebrow>
          )}
          <h1 className={`animate-hero-in motion-reduce:animate-none ${eyebrow ? "mt-6" : ""} text-4xl [animation-delay:120ms] font-normal leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl`}>
            {title}
          </h1>
        </div>
        {children && (
          <div className={`animate-hero-in motion-reduce:animate-none space-y-4 text-lg [animation-delay:240ms] lg:col-span-5 ${brand ? "text-white" : "text-grafito-soft"}`}>{children}</div>
        )}
        {/* En celular la foto va debajo del título */}
        {sideImage && (
          <div className="relative aspect-[16/9] animate-hero-in motion-reduce:animate-none overflow-hidden rounded-3xl [animation-delay:240ms] lg:hidden">
            <Image src={sideImage.src} alt="" fill sizes="100vw" className="object-cover object-[70%_center]" />
          </div>
        )}
      </Container>
    </section>
  );
}
