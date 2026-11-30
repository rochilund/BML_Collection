/**
 * Hero de Inicio con dos tabs (textos indicados por el cliente).
 * Cada tab: título (H2) con la parte destacada en degradé de marca, chips de apoyo, CTA secundario e imagen.
 * El CTA principal ("Solicitá una cotización") es el mismo en las dos.
 */

export type HeroTab = {
  id: string;
  label: string;
  title: { lead: string; highlight: string };
  chips: string[];
  cta: { label: string; href: string };
  image: { src: string; alt: string; position?: string };
};

/** H1 de la página: visualmente oculto, al inicio del hero (SEO). */
export const HOME_H1 = "Gestión de cobranzas y contact center en Argentina";

/** Segundos entre tabs en la rotación automática. */
export const HERO_ROTATION_SECONDS = 7;

export const heroTabs: HeroTab[] = [
  {
    id: "cobranzas",
    label: "Cobranzas",
    title: { lead: "Convertimos mora", highlight: "en recupero." },
    chips: ["Estrategias por etapa de mora", "IA y análisis de datos", "Reportes en tiempo real"],
    cta: { label: "Conocé recupero de cartera", href: "/recupero-de-cartera" },
    // Imagenes de Banco > Tab-1-reporte.jpg (elegida por el cliente)
    image: { src: "/images/hero-cobranzas.webp", alt: "Reporte de gestión de cobranzas en tiempo real" },
  },
  {
    id: "contact-center",
    label: "Contact center",
    title: { lead: "Conversaciones que", highlight: "cuidan tu marca." },
    chips: ["Gestión omnicanal integrada", "Empatía en cada contacto", "Negociadores especializados"],
    cta: { label: "Conocé nuestro contact center", href: "/contact-center" },
    // La foto que ya tenía el hero (equipo con auriculares)
    image: {
      src: "/images/inicio-hero-contact-center.webp",
      alt: "Equipo de contact center de BML atendiendo usuarios",
      position: "60% center",
    },
  },
];
