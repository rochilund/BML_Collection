/**
 * Datos generales del sitio: navegación, contacto y redes.
 * Fuente: Contenido/BML Collection Services.docx (salvo lo marcado como TEXTO NUEVO).
 */

import { SITE_URL } from "@/config/site-url";

export const site = {
  name: "BML Collection Services",
  // Dominio definitivo: se define en src/config/site-url.ts
  url: SITE_URL,
  description:
    "Somos una empresa argentina especializada en gestión de cobranzas y contact center. Hace más de 45 años acompañamos a compañías líderes con soluciones integrales en gestión de carteras y recaudación.",
  email: "contacto@bmlcollection.com",
  address: {
    street: "Talcahuano 758 Piso 5° Of. “B”",
    postalCode: "C1013AAP",
    city: "Buenos Aires",
    country: "Argentina",
  },
  linkedin: "https://www.linkedin.com/company/bml-collection-services/",
  foundingYear: 1980,
} as const;

/** Dirección completa en una línea, como figura en el contenido. */
export const fullAddress = `${site.address.street} ${site.address.postalCode}, ${site.address.city}, ${site.address.country}.`;

export const mainNav = [
  { label: "Inicio", href: "/" },
  { label: "Quiénes somos", href: "/quienes-somos" },
  // Lleva a la sección de servicios de Inicio (indicado por el cliente)
  { label: "Servicios", href: "/#servicios" },
  { label: "Tecnología", href: "/tecnologia" },
  { label: "Blog y Prensa", href: "/blog" },
  { label: "Trabajá con nosotros", href: "/trabaja-con-nosotros" },
] as const;

/** Ancla del formulario de cotización ("Hablemos"), al final de Inicio y de las páginas que lo incluyen. */
export const QUOTE_ANCHOR = "#cotizacion";

/** Páginas que NO tienen el formulario de cotización: ahí el botón del header lleva al de Inicio. */
export const PAGES_WITHOUT_QUOTE = ["/quienes-somos", "/tecnologia", "/trabaja-con-nosotros"];

export function quoteHref(pathname: string) {
  return PAGES_WITHOUT_QUOTE.some((p) => pathname.startsWith(p)) ? `/${QUOTE_ANCHOR}` : QUOTE_ANCHOR;
}

export const ui = {
  // TEXTO NUEVO: botón principal del header y de los llamados a la acción
  quoteCta: "Solicitá una cotización",
  // TEXTO NUEVO: enlace de accesibilidad para saltear el menú con el teclado
  skipToContent: "Saltar al contenido",
} as const;
