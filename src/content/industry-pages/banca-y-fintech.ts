/**
 * Textos de la página Banca y Fintech (/banca-y-fintech).
 * Palabra clave principal: "empresa de cobranzas para bancos y fintech" (H1 y primeros 100 caracteres).
 * Secundarias: cobranza de préstamos personales, cobranza de créditos impagos (reemplaza a
 * "recupero de cartera financiera", aprobado por el cliente), cobranza para entidades financieras.
 *
 * Lector: head of collections o gerente de recupero de un banco mediano, financiera, emisora de tarjeta
 * no bancaria o fintech de crédito. Perfil analítico, viene de riesgo o datos, reporta al CRO o al CFO.
 * Énfasis (orientación del cliente, NO va como texto): lo que BML aporta cuando la cobranza digital se agota
 * (negociación telefónica e instancia judicial, que muchas veces no tienen) y el cuidado reputacional.
 * No se describe el fenómeno ni el estado del sector.
 *
 * Reglas: desafíos planteados como objetivos; sin logos, sin cifras, sin narrar el mercado.
 * "Clientes con deuda", nunca "morosos". Todo el texto es TEXTO NUEVO, a revisar por el cliente.
 */

import type { IndustryPageContent } from "@/components/industries/IndustryPage";

export const bancaYFintech: IndustryPageContent = {
  slug: "banca-y-fintech",
  schema: { name: "Cobranzas para bancos y fintech", serviceType: "Empresa de cobranzas para bancos y fintech" },

  // Title indicado por el cliente (ver la regla en src/app/layout.tsx): 37 caracteres
  metaTitle: "Cobranzas para bancos y fintech | BML",
  // 150–160 caracteres
  metaDescription:
    "Empresa de cobranzas para bancos y fintech: cobranza de préstamos personales y créditos impagos con negociación telefónica, instancia judicial y reportes.",

  // Nombre de la industria: etiqueta de la sección de desafíos (ya no va en el encabezado)
  label: "Banca y Fintech",

  hero: {
    // Estructura común de H1 "Cobranzas para empresas de…" (indicada por el cliente). La palabra clave queda en el title y la meta description
    title: "Cobranzas para empresas de banca y fintech",
    intro:
      "Gestionamos la cobranza de préstamos personales y créditos impagos de entidades financieras, con negociación telefónica e instancia judicial propia.",
  },

  challenges: {
    // Planteados como objetivos
    items: [
      {
        title: "Sostener el recupero cuando lo digital no alcanza",
        text: "Seguir recuperando cuando los recordatorios automáticos dejan de tener respuesta y la deuda necesita otra instancia.",
      },
      {
        title: "Cuidar la reputación en cada contacto",
        text: "Que cada gestión respete la normativa y el trato con el cliente, sin exponer a la entidad.",
      },
      {
        title: "Decidir con datos",
        text: "Contar con información de cada segmento y de cada acción para medir resultados y reportarlos.",
      },
    ],
  },

  solutions: {
    eyebrow: "Cómo lo resolvemos",
    title: "Lo que sumamos a tu cobranza",
    items: [
      {
        service: "contact-center",
        title: "Negociación telefónica especializada",
        text: "Un equipo capacitado en normativa BCRA y Ley de Defensa del Consumidor toma la cartera donde termina la gestión digital y negocia acuerdos que el cliente puede cumplir.",
      },
      {
        service: "gestion-judicial",
        title: "Instancia judicial propia",
        text: "Nuestro equipo de abogados notifica formalmente a cada cliente con deuda y, si no hay respuesta o acuerdo, inicia la demanda ante los tribunales.",
      },
      {
        service: "recupero-de-cartera",
        title: "Segmentación y reportes",
        text: "Segmentamos la cartera con business intelligence y machine learning, y medimos cada acción con reportes en tiempo real.",
      },
    ],
  },

  cta: {
    text: "Contanos cómo es tu cartera y diseñamos juntos una estrategia para cada segmento.",
  },
};
