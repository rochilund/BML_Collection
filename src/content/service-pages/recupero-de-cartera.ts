/**
 * Textos de la página Recupero de cartera (/recupero-de-cartera).
 * Palabra clave principal: "cobranza masiva para empresas" (title, H1 y primeros 100 caracteres).
 *
 * Origen de cada texto:
 *   REFERENCIA → texto de la pieza de referencia aprobada por el cliente ("deudor" cambiado por "usuario con deuda")
 *   SITIO      → texto que ya está en el sitio (src/content/company.ts)
 *   TEXTO NUEVO → redactado para esta página, a revisar por el cliente
 */

import type { FaqItem } from "@/components/services/Faq";
import type { NumberedBlock } from "@/components/services/NumberedBlocks";
import type { Step } from "@/components/services/StepSequence";

export const recuperoDeCartera = {
  slug: "recupero-de-cartera",

  // Title completo (ver la regla en src/app/layout.tsx): 56 caracteres
  metaTitle: "Cobranza masiva para empresas: preventiva a tardía | BML",
  // TEXTO NUEVO
  metaDescription:
    "Cobranza masiva para empresas: gestión preventiva, temprana y tardía de carteras en mora, con segmentación, estrategia por perfil y negociación especializada.",

  hero: {
    // REFERENCIA
    eyebrow: "Nuestros servicios",
    // H1 indicado por el cliente
    title: "Recupero de cartera: cobranza masiva para empresas",
    // REFERENCIA ("Desde la gestión preventiva hasta la instancia judicial" pasó al título de la sección del ciclo)
    intro:
      "Combinamos datos, tecnología propia y un equipo especializado para recuperar más, cuidando la relación entre nuestros clientes y sus usuarios.",
    // Sin el Vector 48 al costado de la bajada: con una bajada corta queda muy chico (indicado por el cliente)
    accentLine: false,
  },

  cycle: {
    // TEXTO NUEVO
    eyebrow: "El ciclo completo",
    // REFERENCIA (indicado por el cliente para este título)
    title: "Desde la gestión preventiva hasta la instancia judicial",
    // REFERENCIA
    intro:
      "Diseñamos estrategias de cobranza según cada cartera y cada etapa de la deuda. Combinamos contactos automáticos y personalizados para llegar al usuario con deuda por el canal correcto, en el momento indicado y con una propuesta de pago concreta.",
    // Textos indicados por el cliente
    steps: [
      {
        title: "Cobranza preventiva",
        text: "Recordatorios digitales por SMS, email y WhatsApp para que el pago llegue en término antes del vencimiento.",
      },
      {
        title: "Mora temprana",
        text: "Contactos automáticos y personalizados para regularizar la deuda los primeros días de atraso.",
      },
      {
        title: "Mora tardía",
        text: "Segmentación de la cartera, estrategia por perfil y negociación con un equipo especializado cuando la deuda ya está consolidada.",
      },
      {
        // SITIO (texto de Gestión Judicial en Inicio, con "equipo propio" confirmado por el cliente)
        title: "Instancia judicial",
        text: "Un equipo propio de abogados negocia acuerdos y, cuando hace falta, inicia las acciones judiciales.",
      },
    ] satisfies Step[],
  },

  lateStage: {
    // TEXTO NUEVO
    eyebrow: "Mora tardía",
    // TEXTO NUEVO (versión 2: sin repetir "estrategia" ni sugerir que solo importa esta etapa)
    title: "Cuando la deuda ya está consolidada",
    // TEXTO NUEVO (versión 2)
    intro:
      "Con el paso del tiempo, un mismo mensaje para todos pierde efecto. Por eso, en la mora tardía trabajamos sobre tres ejes.",
    blocks: [
      {
        // TEXTO NUEVO (basado en "Análisis de datos" de Tecnología)
        title: "Segmentación",
        text: "Analizamos cada cartera con business intelligence y machine learning para agrupar a los usuarios con deuda según su comportamiento, su historial de pagos y su respuesta a contactos anteriores.",
      },
      {
        // TEXTO NUEVO
        title: "Estrategia por perfil",
        text: "Cada segmento recibe su propio esquema: canal, momento de contacto, tono del mensaje y propuesta de pago. Lo que funciona con un perfil no se repite a ciegas con otro.",
      },
      {
        // TEXTO NUEVO
        title: "Negociación",
        text: "Negociadores especializados conversan con cada usuario con deuda para llegar a un acuerdo de pago que pueda cumplir, cuidando su relación con tu empresa.",
        // REFERENCIA. Tarjetas que enlazan a Contact Center (indicado por el cliente):
        // el enlace se activa solo cuando esa página esté publicada.
        points: [
          {
            title: "Contact center especializado",
            text: "Cobranza telefónica y multicanal con un equipo capacitado en negociación.",
            link: { service: "contact-center" },
          },
          {
            title: "Ética y cumplimiento",
            text: "Capacitación en normativa BCRA, Ley de Defensa del Consumidor y buenas prácticas.",
            // Lleva a la sección "Ética y cumplimiento" de la página de Contact Center
            link: { service: "contact-center", anchor: "etica-y-cumplimiento" },
          },
        ],
      },
    ] satisfies NumberedBlock[],
  },

  tracking: {
    // TEXTO NUEVO
    eyebrow: "Seguimiento",
    // TEXTO NUEVO
    title: "Cada gestión, registrada y medida",
    // TEXTO NUEVO (basado en "Trazabilidad" de Tecnología)
    text: "Cada contacto y cada acuerdo quedan registrados en nuestro CRM propio. Seguís la evolución de la cartera con reportes en tiempo real, por etapa, por segmento y por canal, y ajustamos la estrategia según los resultados.",
    // TEXTO NUEVO
    linkLabel: "Conocé nuestra tecnología",
  },

  related: {
    // TEXTO NUEVO
    eyebrow: "Otros caminos",
    // TEXTO NUEVO
    title: "Cuando la deuda necesita otra instancia",
    // TEXTO NUEVO: frase de cada servicio relacionado (solo se muestra si su página ya existe)
    items: [
      {
        slug: "contact-center",
        text: "Cuando hace falta una conversación humana: negociadores especializados en cobranza telefónica.",
      },
      {
        slug: "gestion-judicial",
        text: "Cuando la vía extrajudicial se agota: un equipo propio de abogados evalúa e inicia las acciones judiciales.",
      },
    ],
  },

  // TEXTO NUEVO
  faq: [
    {
      question: "¿Qué incluye tercerizar las cobranzas con BML?",
      answer:
        "La gestión operativa del recupero: estrategia, contactos, negociación, registro de cada acuerdo y reportes de resultados. Tu empresa define los objetivos y sigue en todo momento cómo evoluciona la cartera.",
    },
    {
      question: "¿Cómo se define la estrategia para cada cartera?",
      answer:
        "Empezamos con un diagnóstico: analizamos los datos de la cartera, la segmentamos y diseñamos los canales, los tiempos y las propuestas de pago para cada perfil. Después medimos los resultados y ajustamos la estrategia.",
    },
    {
      question: "¿Qué canales usan para la cobranza masiva?",
      answer:
        "Llamadas, SMS, email, WhatsApp, IVR y voice bot, coordinados desde una misma plataforma. El canal se elige según la etapa de la deuda y el perfil de cada usuario.",
    },
    {
      question: "¿Cómo cuidan la relación con nuestros clientes?",
      answer:
        "Nuestro equipo se capacita en normativa BCRA, Ley de Defensa del Consumidor y buenas prácticas, y cada contacto queda registrado para su seguimiento.",
    },
  ] satisfies FaqItem[],

  // Textos indicados por el cliente
  cta: {
    title: "¿Querés mejorar el recupero de tu cartera?",
    text: "Contanos qué necesita tu empresa y diseñamos juntos una estrategia a medida.",
  },
};
