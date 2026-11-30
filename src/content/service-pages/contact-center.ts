/**
 * Textos de la página Contact Center (/contact-center).
 *
 * Versión 2 (indicaciones del cliente):
 * - No se presenta como "contact center de cobranzas": la infraestructura (equipo humano y tecnología)
 *   puede servir para otras operaciones, y la página abre esa puerta desde el relato.
 * - La especialidad sigue siendo la cobranza (negociadores, ética y cumplimiento).
 * - La gestión omnicanal integrada dialoga con la página de Tecnología.
 *
 * Palabra clave principal (propuesta): "contact center tercerizado" (title, H1 y primeros 100 caracteres).
 * Secundarias: gestión omnicanal, negociadores telefónicos, cobranza por WhatsApp.
 *
 * Origen de cada texto:
 *   REFERENCIA  → texto de la pieza de referencia aprobada por el cliente
 *   SITIO       → texto que ya está en el sitio (src/content/company.ts)
 *   TEXTO NUEVO → redactado para esta página, a revisar por el cliente
 */

import type { FaqItem } from "@/components/services/Faq";
import type { FeatureCard } from "@/components/services/FeatureCards";

/** Id de la sección de ética: destino de la tarjeta "Ética y cumplimiento" de Recupero de cartera. */
export const ETHICS_ANCHOR = "etica-y-cumplimiento";

export const contactCenter = {
  slug: "contact-center",

  // Title completo (ver la regla en src/app/layout.tsx): 46 caracteres. Confirmado por el cliente
  metaTitle: "Contact center tercerizado para empresas | BML",
  // TEXTO NUEVO (150–160 caracteres)
  metaDescription:
    "Contact center tercerizado para empresas: negociadores especializados en cobranza, gestión omnicanal integrada e infraestructura escalable para cada campaña.",

  hero: {
    // REFERENCIA (igual que Recupero de cartera)
    eyebrow: "Nuestros servicios",
    // TEXTO NUEVO (confirmado por el cliente, contiene la palabra clave)
    title: "Contact center tercerizado para empresas",
    // TEXTO NUEVO
    intro:
      "Un equipo especializado en negociación y una gestión omnicanal integrada, con más de 45 años de experiencia en cobranzas.",
  },

  omnichannel: {
    // SITIO (título de la tarjeta de Tecnología)
    eyebrow: "Gestión omnicanal integrada",
    // TEXTO NUEVO
    title: "Todos los canales, una sola gestión",
    // TEXTO NUEVO
    intro:
      "Llamadas, SMS, email, WhatsApp, IVR y voice bot funcionan coordinados desde una misma plataforma y sobre el mismo historial de cada usuario.",
    // TEXTO NUEVO (cada tarjeta se apoya en una capacidad de la página de Tecnología)
    // Solo las herramientas que forman parte de la operación del contact center (indicado por el cliente).
    // El CRM y la autogestión se desarrollan en la página de Tecnología.
    cards: [
      {
        title: "Datos para elegir canal y momento",
        text: "El análisis de datos define qué canal usar, cuándo contactar y cuándo conviene la conversación con un negociador.",
        iconSrc: "/brand/iconos-rojo/idea.png",
      },
      {
        // Tarjeta pedida por el cliente; texto TEXTO NUEVO (a confirmar)
        title: "IA y agentes conversacionales",
        text: "Agentes con inteligencia artificial resuelven consultas y gestiones simples por voz y chat, y derivan a un negociador cuando la conversación lo necesita.",
        iconSrc: "/brand/iconos-rojo/telefono.png",
      },
      {
        title: "Resultados en tiempo real",
        text: "Seguís el desempeño de cada canal y de cada campaña con reportes en tiempo real.",
        iconSrc: "/brand/iconos-rojo/engranaje.png",
      },
    ] satisfies FeatureCard[],
    // TEXTO NUEVO
    linkLabel: "Conocé nuestra tecnología",
  },

  negotiators: {
    // Indicado por el cliente. La sección entera es el destino de la tarjeta "Ética y cumplimiento" de Recupero
    id: ETHICS_ANCHOR,
    eyebrow: "Ética y Cumplimiento",
    // TEXTO NUEVO
    title: "Cómo trabajan nuestros negociadores",
    // Texto indicado por el cliente (un solo párrafo)
    // ("equipo" en lugar de "negociadores" para no repetir el título; verbos en singular para concordar)
    text: "Nuestro equipo está capacitado en técnicas de negociación efectiva, normativa BCRA y Ley de Defensa del Consumidor. Escucha antes de proponer, explica con claridad el monto y el origen de la deuda, y ofrece soluciones para resolverla.",
    // Debajo: certificación COPC como respaldo internacional (datos de src/content/company.ts)
    // TEXTO NUEVO
    certificationLabel: "Respaldo internacional",
    // Foto indicada por el cliente (Imagenes de Banco > Servicios > Contact Center Negociadores)
    image: {
      src: "/images/contact-center-negociadores.webp",
      alt: "Negociadora con auriculares sonriendo en su puesto de trabajo",
    },
  },

  infrastructure: {
    // TEXTO NUEVO
    eyebrow: "Infraestructura",
    // TEXTO NUEVO
    title: "Equipo y tecnología para operar a escala",
    // TEXTO NUEVO: descrita por capacidad
    items: [
      { title: "Volumen de contactos", text: "Capacidad para gestionar grandes volúmenes de contactos en simultáneo." },
      { title: "Canales de voz y digitales", text: "Todos los canales de contacto en una misma operación, con un único historial." },
      { title: "Registro y análisis", text: "Cada interacción queda registrada y se analiza para controlar la calidad y mejorar resultados." },
      { title: "Escalabilidad por campaña", text: "La operación se amplía o se ajusta según el volumen y el plazo de cada campaña." },
    ],
  },

  // TEXTO NUEVO
  faq: [
    {
      question: "¿Qué incluye el servicio de contact center tercerizado?",
      answer:
        "La operación de contacto completa: estrategia de canales, negociadores telefónicos, registro de cada interacción en nuestro CRM y reportes de resultados.",
    },
    {
      question: "¿Hacen cobranza por WhatsApp?",
      answer:
        "Sí. WhatsApp es uno de los canales de nuestra gestión omnicanal, junto con llamadas, SMS, email, IVR y voice bot. Se combina con el resto según la etapa de la deuda y el perfil de cada usuario.",
    },
    {
      // Pregunta indicada por el cliente; respuesta TEXTO NUEVO
      question: "¿Cómo se adapta la operación a cada campaña?",
      answer:
        "Dimensionamos el equipo y los canales según el volumen, el plazo y los objetivos de cada campaña, y ajustamos la operación a medida que avanza, según los resultados.",
    },
    {
      question: "¿Cómo controlan la calidad de las gestiones?",
      answer:
        "Cada interacción queda registrada en nuestro CRM propio, lo que permite analizarla y seguir los resultados con reportes en tiempo real.",
    },
  ] satisfies FaqItem[],

  cta: {
    // TEXTO NUEVO
    title: "¿Querés sumar un contact center a tu operación?",
    // TEXTO NUEVO
    text: "Contanos qué necesita tu empresa y diseñamos juntos la operación de contacto.",
  },
};
