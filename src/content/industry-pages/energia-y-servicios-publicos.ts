/**
 * Textos de la página Energía y Servicios Públicos (/energia-y-servicios-publicos).
 * Palabra clave principal: "empresa de cobranzas para servicios públicos" (H1 y primeros 100 caracteres).
 * Secundarias: cobranza de facturas impagas, distribuidoras de energía, cobranza de agua y gas.
 *
 * Lector: gerenta de recaudación de una distribuidora de energía, gas o agua.
 * Énfasis (orientación del cliente, no va como texto): cartera atomizada de montos bajos, servicio esencial
 * con un ente regulador mirando; el miedo principal es el conflicto público y el reclamo.
 *
 * Reglas: sin logos de clientes, sin cifras, sin narrar el mercado. "Usuarios con deuda", nunca "morosos".
 * Todo el texto es TEXTO NUEVO, a revisar por el cliente.
 */

import type { IndustryPageContent } from "@/components/industries/IndustryPage";

export const energiaYServiciosPublicos: IndustryPageContent = {
  slug: "energia-y-servicios-publicos",
  schema: { name: "Cobranzas para servicios públicos", serviceType: "Empresa de cobranzas para servicios públicos" },

  // Title indicado por el cliente (ver la regla en src/app/layout.tsx): 51 caracteres
  metaTitle: "Cobranzas para empresas de servicios públicos | BML",
  // 150–160 caracteres
  metaDescription:
    "Empresa de cobranzas para servicios públicos: gestión de facturas impagas para distribuidoras de energía, agua y gas, cuidando el vínculo con cada usuario.",

  // Nombre de la industria: etiqueta de la sección de desafíos (ya no va en el encabezado)
  label: "Energía y Servicios Públicos",

  hero: {
    // Estructura común de H1 "Cobranzas para empresas de…" (indicada por el cliente). La palabra clave queda en el title y la meta description
    title: "Cobranzas para empresas de servicios públicos",
    intro:
      "Gestionamos la cobranza de facturas impagas de distribuidoras de energía, agua y gas, con un trato cuidado y cada contacto registrado.",
  },

  challenges: {
    // Planteados como objetivos, no en negativo (indicado por el cliente)
    items: [
      {
        title: "Recuperar a escala con bajo costo",
        text: "Gestionar muchos usuarios con deudas chicas de forma eficiente, para que el recupero compense el costo de cada gestión.",
      },
      {
        title: "Cumplir con el regulador",
        text: "Que cada contacto respete la normativa vigente y pueda explicarse ante el ente regulador.",
      },
      {
        title: "Evitar el reclamo",
        text: "Cobrar con un trato que no termine en un reclamo formal ni en una queja pública que afecte la imagen de la empresa.",
      },
    ],
  },

  solutions: {
    eyebrow: "Cómo lo resolvemos",
    title: "Recupero a escala, sin conflicto",
    items: [
      {
        service: "recupero-de-cartera",
        title: "Cobranza masiva y segmentada",
        text: "Segmentamos la cartera y priorizamos los canales digitales para gestionar grandes volúmenes con un costo por contacto bajo, desde la etapa preventiva.",
      },
      {
        service: "contact-center",
        title: "Un trato que evita el reclamo",
        text: "Nuestro equipo está capacitado en Ley de Defensa del Consumidor y buenas prácticas, y explica con claridad el monto y el origen de cada deuda.",
      },
      {
        service: "contact-center",
        title: "Cada contacto, registrado",
        text: "Todas las gestiones quedan registradas en nuestro CRM, para responder ante cualquier reclamo o auditoría con el historial completo.",
      },
    ],
  },

  cta: {
    text: "Contanos cómo es tu cartera y diseñamos juntos una estrategia que cuide la relación con tus usuarios.",
  },
};
