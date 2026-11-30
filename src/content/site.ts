/**
 * Datos generales del sitio: navegación, contacto y redes.
 * Fuente: Contenido/BML Collection Services.docx (salvo lo marcado como TEXTO NUEVO).
 */

import { SITE_URL } from "@/config/site-url";
import { servicePath, services } from "@/content/company";
import { publishedIndustryPaths } from "@/content/industries";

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

export type NavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
  /** Otras rutas en las que el ítem se marca como activo */
  activePaths?: string[];
};

/** Páginas de servicio ya publicadas, en el orden de src/content/company.ts. */
export const serviceNav = services.items
  .filter((s) => s.published)
  .map((s) => ({ label: s.title, href: servicePath(s.slug) }));

export const mainNav: NavItem[] = [
  { label: "Inicio", href: "/" },
  { label: "Quiénes somos", href: "/quienes-somos" },
  // Submenú simple con las páginas de servicio (indicado por el cliente).
  // Si todavía no hubiera ninguna publicada, lleva a la sección de servicios de Inicio.
  { label: "Servicios", href: "/#servicios", children: serviceNav },
  // Sin submenú (indicado por el cliente): lleva a la sección de industrias de Inicio
  { label: "Industrias", href: "/#industrias", activePaths: publishedIndustryPaths },
  { label: "Tecnología", href: "/tecnologia" },
  { label: "Blog y Prensa", href: "/blog" },
  { label: "Trabajá con nosotros", href: "/trabaja-con-nosotros" },
];

/** Ancla del formulario de cotización ("Hablemos"), que solo está al final de Inicio. */
export const QUOTE_ANCHOR = "#cotizacion";

/** En Inicio el botón baja al formulario; en el resto de las páginas lleva al formulario de Inicio. */
export function quoteHref(pathname: string) {
  return pathname === "/" ? QUOTE_ANCHOR : `/${QUOTE_ANCHOR}`;
}

export const ui = {
  // TEXTO NUEVO: botón principal del header y de los llamados a la acción
  quoteCta: "Solicitá una cotización",
  // TEXTO NUEVO: enlace de accesibilidad para saltear el menú con el teclado
  skipToContent: "Saltar al contenido",
} as const;
