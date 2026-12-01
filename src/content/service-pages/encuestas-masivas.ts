/**
 * Textos de la página Encuestas masivas (/encuestas-masivas).
 * Palabra clave principal: "empresa de encuestas masivas Argentina".
 * Secundarias: medición de NPS, encuestas de satisfacción para empresas.
 *
 * Otro comprador (Marketing / CX), indicado por el cliente:
 * - Tono más cercano a la experiencia del cliente que a la cobranza.
 * - Etiqueta "Experiencia del cliente" y naranja como acento en lugar del rojo (clase .accent-orange).
 * - Origen: la misma infraestructura omnicanal del contact center.
 * - Ángulo: medir la relación después de una gestión de cobranza, ofrecido de forma integrada.
 *
 * Origen de cada texto:
 *   SITIO       → texto que ya está en el sitio (src/content/company.ts)
 *   TEXTO NUEVO → redactado para esta página, a revisar por el cliente
 */

import type { FaqItem } from "@/components/services/Faq";
import type { Step } from "@/components/services/StepSequence";

export const encuestasMasivas = {
  slug: "encuestas-masivas",

  // Title completo (ver la regla en src/app/layout.tsx): 54 caracteres
  metaTitle: "Encuestas masivas en Argentina y medición de NPS | BML",
  // TEXTO NUEVO (150–160 caracteres)
  metaDescription:
    "Empresa de encuestas masivas en Argentina: medición de NPS, CSAT y encuestas de satisfacción para empresas por teléfono, WhatsApp, SMS y email, con análisis.",

  hero: {
    // Indicado por el cliente
    eyebrow: "Nuestros servicios",
    // TEXTO NUEVO
    title: "Encuestas masivas y medición de NPS",
    // Indicado por el cliente (mismo tiempo verbal que las otras bajadas)
    intro:
      "Impulsamos el diseño, la ejecución y el análisis de encuestas a escala — NPS, CSAT, satisfacción, estudios de mercado y tracking post-contacto.",
  },

  // Sección indicada por el cliente (reemplaza "Qué medimos", "Cómo lo hacemos" y "Después de la cobranza")
  process: {
    title: "Cómo trabajamos",
    steps: [
      {
        title: "Diseño",
        text: "Definimos con tu equipo qué medir, a quién preguntar y por qué canal, para que cada encuesta responda una pregunta de negocio concreta.",
      },
      {
        title: "Ejecución multicanal",
        text: "Llamadas, SMS, email, WhatsApp, IVR y voice bot en una misma operación. Contactamos grandes volúmenes en simultáneo y ajustamos la capacidad al tamaño y al plazo de cada campaña.",
      },
      {
        title: "Análisis y reportes",
        text: "Procesamos las respuestas y te entregamos los resultados con indicadores claros y hallazgos accionables.",
      },
    ] satisfies Step[],
  },

  // TEXTO NUEVO
  faq: [
    {
      question: "¿Qué tipo de encuestas realizan?",
      answer: "NPS, CSAT, encuestas de satisfacción, estudios de mercado y seguimiento después de cada contacto.",
    },
    {
      question: "¿Por qué canales se hacen las encuestas?",
      answer:
        "Por los mismos canales de nuestro contact center: llamadas, SMS, email, WhatsApp, IVR y voice bot. Elegimos el canal según el público y el tipo de estudio.",
    },
    {
      question: "¿Cómo recibo los resultados?",
      answer: "Con reportes que muestran los resultados de cada estudio, listos para compartir con tu equipo.",
    },
  ] satisfies FaqItem[],

  cta: {
    // Indicado por el cliente
    title: "Lo que tus clientes piensan, en datos",
    // TEXTO NUEVO
    text: "Contanos qué necesitás medir y diseñamos juntos la encuesta.",
  },
};
