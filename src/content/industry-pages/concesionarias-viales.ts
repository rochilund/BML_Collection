/**
 * Textos de la página Concesionarias Viales (/concesionarias-viales).
 * Palabra clave principal: "empresa de cobranza de peajes impagos" (H1 y primeros 100 caracteres).
 * Secundarias: telepeaje impago, cobranza vial, pasadas impagas.
 *
 * Lector: gerente de operaciones o de peaje y recaudación.
 * Énfasis (orientación del cliente, no va como texto): millones de tránsitos, deudas de monto bajísimo,
 * costo unitario de gestión crítico y un concedente del Estado auditando.
 *
 * Reglas: sin logos de clientes, sin cifras, sin narrar el mercado. "Usuarios con deuda", nunca "morosos".
 * Todo el texto es TEXTO NUEVO, a revisar por el cliente.
 */

import type { IndustryPageContent } from "@/components/industries/IndustryPage";

export const concesionariasViales: IndustryPageContent = {
  slug: "concesionarias-viales",
  schema: { name: "Cobranza de peajes impagos", serviceType: "Empresa de cobranza de peajes impagos" },

  // Title indicado por el cliente (ver la regla en src/app/layout.tsx): 52 caracteres
  metaTitle: "Cobranza de peajes impagos para concesionarias | BML",
  // 150–160 caracteres
  metaDescription:
    "Empresa de cobranza de peajes impagos: gestión de telepeaje impago y pasadas impagas para concesionarias viales, a gran escala y con bajo costo por gestión.",

  // Nombre de la industria: etiqueta de la sección de desafíos (ya no va en el encabezado)
  label: "Concesionarias Viales",

  hero: {
    // Estructura común de H1 "Cobranzas para empresas de…" (indicada por el cliente). La palabra clave queda en la bajada, el title y la meta description
    title: "Cobranzas para empresas concesionarias viales",
    // Indicado por el cliente
    intro: "Gestionamos la cobranza de peajes impagos a gran escala, con un costo por gestión a la medida de cada deuda.",
  },

  challenges: {
    // Planteados como objetivos, no en negativo (indicado por el cliente)
    items: [
      {
        title: "Gestionar alto volumen al costo justo",
        text: "Resolver muchísimas pasadas impagas de bajo valor con un costo por contacto que acompañe a cada deuda.",
      },
      {
        title: "Cobrar antes de que la deuda crezca",
        text: "Las pasadas impagas se repiten: gestionarlas a tiempo evita que la deuda de cada usuario crezca con cada tránsito.",
      },
      {
        title: "Rendir cuentas ante el concedente",
        text: "Contar con información clara de cada contacto y de cada pago para rendir la gestión ante el concedente.",
      },
    ],
  },

  solutions: {
    eyebrow: "Cómo lo resolvemos",
    title: "Gestión masiva, al costo justo",
    items: [
      {
        service: "recupero-de-cartera",
        title: "Contacto automático desde la primera pasada",
        text: "Recordatorios digitales por SMS, email y WhatsApp apenas se registra la deuda, para resolverla antes de que se acumule.",
      },
      {
        service: "contact-center",
        title: "Pagos simples, sin intervención",
        text: "Agentes conversacionales con inteligencia artificial y canales de autogestión resuelven los pagos simples sin ocupar a un negociador.",
      },
      {
        service: "contact-center",
        title: "Información lista para rendir",
        text: "Cada contacto y cada pago quedan registrados en nuestro CRM, con reportes en tiempo real para el seguimiento y la rendición ante el concedente.",
      },
    ],
  },

  cta: {
    text: "Contanos cómo es tu cartera y diseñamos juntos una estrategia de cobranza a escala.",
  },
};
