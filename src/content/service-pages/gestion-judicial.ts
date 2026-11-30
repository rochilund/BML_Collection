/**
 * Textos de la página Gestión judicial (/gestion-judicial).
 * Palabra clave principal: "estudio de cobranzas judiciales para empresas" (title, H1 y primeros 100 caracteres).
 *
 * Enfoque (versión 2, indicado por el cliente):
 * - El servicio se presta cuando las prácticas de cobro amistosas o las gestiones extrajudiciales no dieron resultado.
 * - No se explican pasos lógicos que un cliente B2B da por sentados (criterio, integración, alcance geográfico).
 * - Nada sobre gestiones anteriores a la judicial.
 * - Comunicar de forma sintética qué pasa en la gestión judicial: notificaciones e inicio de demandas ante los tribunales.
 *
 * Origen de cada texto:
 *   SITIO       → texto que ya está en el sitio (src/content/company.ts)
 *   TEXTO NUEVO → redactado para esta página, a revisar por el cliente
 */

import type { FaqItem } from "@/components/services/Faq";

export const gestionJudicial = {
  slug: "gestion-judicial",

  // Title completo (ver la regla en src/app/layout.tsx): 51 caracteres
  metaTitle: "Estudio de cobranzas judiciales para empresas | BML",
  // TEXTO NUEVO (150–160 caracteres)
  metaDescription:
    "Estudio de cobranzas judiciales para empresas: abogados propios a cargo de notificaciones e inicio de demandas cuando la gestión extrajudicial no da resultado.",

  hero: {
    eyebrow: "Nuestros servicios",
    // H1 indicado por el cliente (la palabra clave queda en el title y la meta description)
    title: "Gestión Judicial",
    // Indicado por el cliente
    intro:
      "Nuestro equipo de abogados especializados inicia acciones legales cuando las gestiones extrajudiciales no alcanzan.",
  },

  // Textos indicados por el cliente
  process: {
    title: "Equipo de abogados propio",
    paragraphs: [
      "En la instancia judicial, notificamos formalmente al usuario el estado de su deuda y le explicamos qué pasa si no la regulariza antes de avanzar con una demanda.",
      "Negociamos acuerdos posibles con usuarios con capacidad de pago para recuperar la deuda sin pasar por el costo y los tiempos de un juicio.",
      "Si no hay respuesta o no se llega a un acuerdo, nuestros abogados inician la demanda judicial ante los tribunales y hacen el seguimiento de cada caso de forma ordenada.",
    ],
  },

  // TEXTO NUEVO (versión 2: solo sobre la instancia judicial)
  faq: [
    {
      question: "¿Cuándo interviene el equipo judicial?",
      answer:
        "Cuando las prácticas de cobro amistosas o las gestiones extrajudiciales no dieron resultado y el caso necesita avanzar por la vía legal.",
    },
    {
      question: "¿Qué incluye la gestión judicial?",
      // Actualizada según los pasos indicados por el cliente
      answer:
        "La notificación formal al usuario con deuda, la negociación de acuerdos con quienes pueden pagar y, si no hay respuesta o acuerdo, el inicio de la demanda ante los tribunales, con seguimiento de cada caso.",
    },
    {
      question: "¿Los abogados son parte del equipo de BML?",
      answer: "Sí. La gestión judicial la lleva adelante un equipo propio de abogados especializados en cobranzas.",
    },
  ] satisfies FaqItem[],

  cta: {
    // TEXTO NUEVO
    title: "¿Tenés casos que necesitan una instancia legal?",
    // TEXTO NUEVO
    text: "Contanos cómo es tu cartera y nuestro equipo de abogados te propone cómo avanzar.",
  },
};
