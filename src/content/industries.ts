/**
 * Industrias que atendemos, en el orden indicado por el cliente (el mismo en menú, tarjetas y pestañas).
 *
 * Cada industria tiene su página en /{slug}.
 * `published`: solo las industrias con página ya creada se enlazan (tarjetas y pestañas),
 * para no enlazar nunca a una página que todavía no existe.
 */

export type Industry = {
  slug: string;
  name: string;
  published: boolean;
  /** Foto vertical para las tarjetas con imagen */
  image: { src: string; alt: string };
  /** Foto horizontal para el encabezado de su página */
  heroImage?: { src: string; alt: string };
};

export const industryPath = (slug: string) => `/${slug}`;

export const industries: Industry[] = [
  {
    slug: "energia-y-servicios-publicos",
    name: "Energía y Servicios Públicos",
    published: true,
    image: { src: "/images/industrias/energia-servicios-publicos.webp", alt: "Torres de alta tensión con líneas eléctricas" },
    heroImage: {
      src: "/images/industrias/hero-energia-servicios-publicos.webp",
      alt: "Torres de alta tensión con líneas eléctricas contra el cielo",
    },
  },
  {
    slug: "concesionarias-viales",
    name: "Concesionarias Viales",
    published: true,
    image: { src: "/images/industrias/concesionarias-viales.webp", alt: "Autopista de varios carriles rodeada de vegetación" },
    heroImage: {
      src: "/images/industrias/hero-concesionarias-viales.webp",
      alt: "Autopista de varios carriles con su separador central de vegetación",
    },
  },
  {
    slug: "telecomunicaciones",
    name: "Telecomunicaciones",
    published: true,
    // Foto V2 (indicada por el cliente: reemplaza a la del celular con la pantalla negra)
    image: {
      src: "/images/industrias/telecomunicaciones-v2.webp",
      alt: "Operadora con auriculares atendiendo una llamada frente a su computadora",
    },
    heroImage: {
      src: "/images/industrias/hero-telecomunicaciones-v2.webp",
      alt: "Operadora con auriculares atendiendo una llamada en un contact center",
    },
  },
  {
    slug: "banca-y-fintech",
    name: "Banca y Fintech",
    published: true,
    image: { src: "/images/industrias/banca-fintech.webp", alt: "Pago con el celular en una terminal de cobro" },
    heroImage: {
      src: "/images/industrias/hero-banca-y-fintech.webp",
      alt: "Pago sin contacto con el celular sobre una terminal de cobro",
    },
  },
  {
    slug: "seguridad-electronica",
    name: "Seguridad Electrónica",
    published: true,
    image: {
      src: "/images/industrias/seguridad-electronica-monitoreo.webp",
      alt: "Cámara de seguridad instalada en la pared de un edificio",
    },
    // Foto espejada: la cámara queda a la derecha, fuera del difuminado, apuntando hacia el título
    heroImage: {
      src: "/images/industrias/hero-seguridad-electronica.webp",
      alt: "Cámara de seguridad de monitoreo instalada en la pared de un edificio",
    },
  },
];

/** Rutas de las industrias publicadas (para marcar "Industrias" como activo en el menú). */
export const publishedIndustryPaths = industries.filter((i) => i.published).map((i) => industryPath(i.slug));
