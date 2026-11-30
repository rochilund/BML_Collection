/**
 * Textos de la página Telecomunicaciones (/telecomunicaciones).
 * Palabra clave principal: "agencia de cobranzas para telecomunicaciones" (H1 y primeros 100 caracteres).
 * Secundarias: cobranza de abonos impagos, cobranza sin perder clientes.
 *
 * Lector: gerente de créditos y cobranzas de un operador.
 * Énfasis (orientación del cliente, no va como texto): a diferencia de otros rubros, el cliente se puede ir;
 * cada gestión agresiva es una baja potencial.
 *
 * Reglas: sin logos de clientes, sin cifras, sin narrar el mercado. "Clientes con deuda", nunca "morosos".
 * Todo el texto es TEXTO NUEVO, a revisar por el cliente.
 */

import type { IndustryPageContent } from "@/components/industries/IndustryPage";

export const telecomunicaciones: IndustryPageContent = {
  slug: "telecomunicaciones",
  schema: {
    name: "Cobranzas para telecomunicaciones",
    serviceType: "Agencia de cobranzas para telecomunicaciones",
  },

  // Title indicado por el cliente (ver la regla en src/app/layout.tsx): 52 caracteres
  metaTitle: "Cobranzas para telecomunicaciones y suscripción | BML",
  // 150–160 caracteres
  metaDescription:
    "Agencia de cobranzas para telecomunicaciones: cobranza de abonos impagos para operadores y servicios por suscripción, sin perder clientes en cada gestión.",

  // Nombre de la industria: etiqueta de la sección de desafíos (ya no va en el encabezado)
  label: "Telecomunicaciones",

  hero: {
    // Estructura común de H1 "Cobranzas para empresas de…" (indicada por el cliente). La palabra clave queda en el title y la meta description
    title: "Cobranzas para empresas de telecomunicaciones",
    intro:
      "Gestionamos la cobranza de abonos impagos de operadores y servicios por suscripción, sin perder clientes en el camino.",
  },

  challenges: {
    // Planteados como objetivos, no en negativo (indicado por el cliente)
    items: [
      {
        title: "Retener y fidelizar al cliente",
        text: "Que el abonado pague y siga eligiendo la compañía: cada gestión tiene que cuidar la relación.",
      },
      {
        title: "Resolver la deuda a tiempo",
        text: "El abono vence todos los meses: gestionarlo apenas vence evita que la deuda se acumule.",
      },
      {
        title: "Llegar a cada perfil por su canal",
        text: "Cada cliente responde a un canal y a un mensaje distinto, y la gestión tiene que adaptarse a cada uno.",
      },
    ],
  },

  solutions: {
    eyebrow: "Cómo lo resolvemos",
    title: "Recuperar el pago, conservar al cliente",
    items: [
      {
        service: "recupero-de-cartera",
        title: "Gestión preventiva y temprana",
        text: "Recordatorios digitales antes y apenas vence el abono, para resolver la deuda cuando todavía es chica.",
      },
      {
        service: "contact-center",
        title: "Negociación que retiene",
        text: "Nuestro equipo escucha antes de proponer y ofrece soluciones que el cliente puede cumplir, para que pague y siga siendo tu cliente.",
      },
      {
        // Reemplaza a la tarjeta de encuestas (indicado por el cliente)
        service: "recupero-de-cartera",
        title: "Estrategia por perfil",
        text: "Segmentamos la cartera y adaptamos el canal, el momento y el mensaje a cada perfil, para que cada cliente reciba la gestión que mejor le funciona.",
      },
    ],
  },

  cta: {
    text: "Contanos cómo es tu cartera y diseñamos juntos una estrategia que cuide a tus abonados.",
  },
};
