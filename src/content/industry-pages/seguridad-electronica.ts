/**
 * Textos de la página Seguridad Electrónica (/seguridad-electronica).
 * Palabra clave principal: "empresa de cobranzas para seguridad electrónica" (H1 y primeros 100 caracteres).
 * Secundarias: cobranza de abonos de monitoreo, cobranza para empresas de alarmas,
 * cobranza de servicios de seguridad. NO se usa "cobranza de abonos impagos" (es de Telecomunicaciones).
 * H1 con "Seguridad Electrónica y Monitoreo de Alarmas" (indicado por el cliente).
 *
 * Lector: gerente de cobranzas o de administración de una empresa de monitoreo de alarmas.
 * Énfasis (orientación del cliente, no va como texto): abonados con cuota mensual, contratos con permanencia
 * y equipamiento instalado; deuda de monto bajo y muy recurrente. El abonado que deja de pagar sigue con el
 * equipo y muchas veces con el servicio activo: hay que resolver el pago sin empujar a la baja, porque la
 * baja implica retirar el equipamiento y perder el contrato de permanencia.
 *
 * Reglas: desafíos planteados como objetivos; sin logos, sin cifras, sin narrar el mercado.
 * "Abonados con deuda", nunca "morosos". Todo el texto es TEXTO NUEVO, a revisar por el cliente.
 */

import type { IndustryPageContent } from "@/components/industries/IndustryPage";

export const seguridadElectronica: IndustryPageContent = {
  slug: "seguridad-electronica",
  schema: {
    name: "Cobranzas para seguridad electrónica",
    serviceType: "Empresa de cobranzas para seguridad electrónica",
  },

  // Title indicado por el cliente (ver la regla en src/app/layout.tsx): 54 caracteres
  metaTitle: "Cobranzas para empresas de seguridad electrónica | BML",
  // 150–160 caracteres
  metaDescription:
    "Empresa de cobranzas para seguridad electrónica: cobranza de abonos de monitoreo para empresas de alarmas, sin empujar a la baja ni perder tus contratos.",

  // Nombre de la industria: etiqueta de la sección de desafíos (ya no va en el encabezado)
  label: "Seguridad Electrónica",

  hero: {
    // Estructura común de H1 "Cobranzas para empresas de…" (indicada por el cliente). La palabra clave queda en el title y la meta description
    title: "Cobranzas para empresas de seguridad electrónica y monitoreo",
    intro:
      "Gestionamos la cobranza de abonos de monitoreo para empresas de alarmas, resolviendo el pago sin empujar al abonado a la baja.",
  },

  challenges: {
    // Planteados como objetivos
    items: [
      {
        title: "Resolver el pago sin llegar a la baja",
        text: "Una baja implica coordinar el retiro del equipamiento y perder un contrato de permanencia: el objetivo es que el abonado regularice y siga.",
      },
      {
        title: "Gestionar una deuda chica y recurrente",
        text: "El abono vence todos los meses: cada gestión tiene que ser eficiente y llegar a tiempo, antes de que la deuda se acumule.",
      },
      {
        title: "Cuidar al abonado con el servicio activo",
        text: "El abonado sigue con el equipo instalado y muchas veces con el servicio funcionando: el contacto tiene que ser claro y respetuoso.",
      },
    ],
  },

  solutions: {
    eyebrow: "Cómo lo resolvemos",
    title: "Recuperar el abono, mantener el contrato",
    items: [
      {
        service: "recupero-de-cartera",
        title: "Contacto desde el vencimiento",
        text: "Recordatorios automáticos por SMS, email y WhatsApp desde que vence el abono, para resolver la deuda mientras todavía es chica.",
      },
      {
        service: "contact-center",
        title: "Negociación que sostiene el contrato",
        text: "Nuestro equipo explica con claridad el monto y el origen de la deuda, y ofrece soluciones que el abonado puede cumplir para seguir con el servicio.",
      },
      {
        service: "contact-center",
        title: "Pagos simples, resueltos al instante",
        text: "Agentes conversacionales con inteligencia artificial y canales de autogestión resuelven los pagos simples sin ocupar a un negociador.",
      },
    ],
  },

  cta: {
    text: "Contanos cómo es tu cartera y diseñamos juntos una estrategia que sostenga tus contratos.",
  },
};
