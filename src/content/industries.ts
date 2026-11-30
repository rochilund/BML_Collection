/**
 * Industrias que atendemos, en el orden indicado por el cliente.
 * Se muestran en todas las páginas de servicio (solo foto y nombre).
 *
 * `href`: cuando exista la página de una industria, se completa con su ruta y la tarjeta pasa a ser un enlace.
 * Mientras esté vacío, la tarjeta no enlaza a ningún lado.
 */

export type Industry = { slug: string; name: string; image: { src: string; alt: string }; href?: string };

export const industries: Industry[] = [
  {
    slug: "telecomunicaciones",
    name: "Telecomunicaciones",
    image: { src: "/images/industrias/telecomunicaciones.webp", alt: "Mujer usando su celular en la calle" },
  },
  {
    slug: "energia-servicios-publicos",
    name: "Energía y Servicios Públicos",
    image: { src: "/images/industrias/energia-servicios-publicos.webp", alt: "Torres de alta tensión con líneas eléctricas" },
  },
  {
    slug: "banca-fintech",
    name: "Banca y Fintech",
    image: { src: "/images/industrias/banca-fintech.webp", alt: "Pago con el celular en una terminal de cobro" },
  },
  {
    slug: "concesionarias-viales",
    name: "Concesionarias Viales",
    image: { src: "/images/industrias/concesionarias-viales.webp", alt: "Autopista de varios carriles rodeada de vegetación" },
  },
  {
    slug: "seguridad-electronica-monitoreo",
    name: "Seguridad Electrónica y Monitoreo",
    image: { src: "/images/industrias/seguridad-electronica-monitoreo.webp", alt: "Cámara de seguridad instalada en la pared de un edificio" },
  },
];
