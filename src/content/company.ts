import { Heart, type LucideIcon } from "lucide-react";

/**
 * Textos de la empresa que se usan en varias páginas.
 * Fuente: Contenido/BML Collection Services.docx — copiados tal cual.
 * Lo que no viene del documento está marcado como TEXTO NUEVO.
 */

/* ---------- Quiénes somos ---------- */

export const about = {
  paragraphs: [
    "BML Collection Services brinda soluciones integrales en gestión de carteras y recaudación.",
    "Desde 1980, contamos con una sólida trayectoria y especialización en cobranzas extrajudiciales y judiciales de carteras en mora.",
    "Combinamos procesos de calidad, tecnología y un equipo especializado para alcanzar resultados efectivos, cuidando el vínculo entre nuestros clientes y sus usuarios.",
  ],
  // Bajada del hero de Inicio: versión corregida por el cliente ("relación" en lugar de "vínculo" para no repetir el claim)
  heroIntro:
    "Diseñamos soluciones a medida para los procesos críticos de nuestros clientes, con tecnología propia, procesos de calidad y un equipo especializado.",
  directors: [
    { name: "Silvina Barbosa Moyano", role: "Presidente", email: "sbarbosa@bmlcollection.com" },
    { name: "Fernando Muttini", role: "Director", email: "fmuttini@bmlcollection.com" },
  ],
} as const;

/* ---------- Clientes ---------- */

export const clients = {
  title: "Clientes",
  // Versión corregida por el cliente para Inicio
  sectors: "Trabajamos para grandes empresas del sector de servicios, telecomunicaciones, banca y fintech",
  intro: "Confían en nosotros:",
  logos: [
    { name: "AySA", src: "/clientes/aysa.png", width: 296, height: 300, tile: true },
    { name: "Edesur", src: "/clientes/edesur.png", width: 600, height: 139 },
    { name: "Directv", src: "/clientes/directv.png", width: 600, height: 114 },
    { name: "Autopistas del Sol", src: "/clientes/autopistas-del-sol.png", width: 349, height: 192 },
    { name: "Grupo Concesionario del Oeste (GCO – ruta 7)", src: "/clientes/grupo-concesionario-oeste.png", width: 481, height: 119 },
    { name: "Corredores Viales SA", src: "/clientes/corredores-viales.png", width: 500, height: 193, tile: true },
    { name: "Metrogas", src: "/clientes/metrogas.png", width: 600, height: 204 },
    { name: "Metroenergia", src: "/clientes/metroenergia.png", width: 226, height: 44 },
    { name: "ADT", src: "/clientes/adt.png", width: 300, height: 300, tile: true },
    // Telecomunicaciones, al final (indicado por el cliente)
    { name: "Movistar", src: "/clientes/movistar.png", width: 600, height: 129 },
    // compact: logos solo de texto y en letra gruesa, se achican para que se vean parejos con el resto
    { name: "Personal", src: "/clientes/personal.png", width: 600, height: 139, compact: true },
    { name: "Telecom", src: "/clientes/telecom.png", width: 546, height: 110, compact: true },
    { name: "Telefónica", src: "/clientes/telefonica.png", width: 600, height: 144 },
  ],
} as const;

/* ---------- Certificaciones y membresías ---------- */

export const certification = {
  title: "Certificaciones",
  // Textos indicados por el cliente para la sección de Inicio
  eyebrow: "Calidad",
  heading: "Certificaciones Internacionales que nos respaldan",
  intro: "Certificaciones Internacionales que respaldan la calidad en nuestra gestión:",
  // Formato indicado por el cliente: nombre grande y período más chico debajo
  name: "COPC GMD",
  period: "2017 – 2019",
  logo: { src: "/certificaciones/copc.png", width: 361, height: 341, alt: "Sello de certificación COPC GMD" },
} as const;

export const memberships = {
  intro: "Somos miembros de:",
  items: [
    {
      name: "ASARCOB",
      fullName: "Asociación Argentina de Empresas de Cobranzas y de Servicios Jurídicos.",
      logo: { src: "/certificaciones/asarcob.png", width: 343, height: 229, alt: "Logo de ASARCOB" },
    },
    {
      name: "Latincob",
      logo: { src: "/certificaciones/latincob.png", width: 171, height: 49, alt: "Logo de Latincob, Federación Latinoamericana de Asociaciones Nacionales de Empresas de Cobranzas" },
    },
  ],
} as const;

/* ---------- Propuesta de valor ---------- */

/**
 * Íconos de la diseñadora: Brand Assets > Recurso gráficos > Iconografía > Gradiente.
 * `bold` es el comienzo del texto que va en negrita (indicado por el cliente); `text` es el resto.
 */
export type IconItem = { title: string; bold?: string; text: string; iconSrc: string };

export const valueProposition: { title: string; items: IconItem[] } = {
  title: "Propuesta de Valor",
  items: [
    {
      title: "Trayectoria",
      iconSrc: "/brand/iconos/estrella.png",
      bold: "Contamos con más de 45 años de experiencia en el sector,",
      text: " respaldada por resultados comprobables y un desempeño que nos posiciona entre los referentes del mercado en índices de recupero y satisfacción.",
    },
    {
      title: "A medida",
      iconSrc: "/brand/iconos/ajustes.png",
      bold: "No vendemos un combo estándar:",
      text: " diseñamos la estrategia según la cartera, la etapa de mora y el objetivo de cada cliente.",
    },
    {
      title: "Cercanía",
      iconSrc: "/brand/iconos/chat.png",
      bold: "Somos socios estratégicos de nuestros clientes:",
      text: " mantenemos una interacción permanente y una comunicación proactiva, anticipándonos a sus necesidades.",
    },
    {
      title: "Innovación tecnológica",
      iconSrc: "/brand/iconos/idea.png",
      bold: "Trabajamos con análisis de datos e inteligencia artificial",
      text: " para tomar decisiones más precisas y aportar agilidad operativa.",
    },
    {
      title: "Profesionalismo",
      iconSrc: "/brand/iconos/sello.png",
      bold: "Nuestro equipo especializado se capacita constantemente",
      text: " para brindar un servicio de calidad, alcanzar resultados efectivos y preservar el vínculo entre nuestros clientes y sus usuarios.",
    },
  ],
};

/* ---------- Servicios ---------- */

/**
 * Cada servicio tiene su página en /{slug}.
 * `published`: solo los servicios con página ya creada aparecen en el menú, el footer y los enlaces,
 * para no enlazar nunca a una página que todavía no existe.
 */
export type Service = { slug: string; title: string; text: string; image: { src: string; alt: string }; published: boolean };

export const servicePath = (slug: string) => `/${slug}`;

export const services: { title: string; items: Service[] } = {
  title: "Nuestros servicios",
  items: [
    {
      slug: "recupero-de-cartera", published: true,
      title: "Recupero de cartera",
      image: { src: "/images/servicios-recupero-de-carteras.webp", alt: "Reunión de trabajo con documentos y gráficos sobre la mesa" },
      text: "Gestión de cobranzas preventiva, temprana y tardía. Diseñamos estrategias a medida adaptadas a cada cartera y según la etapa de mora.",
    },
    {
      slug: "contact-center", published: true,
      title: "Contact Center",
      image: { src: "/images/servicios-contact-center.webp", alt: "Operadora de contact center sonriendo con auriculares" },
      text: "Estrategias omnicanal integradas y negociadores especializados en cobranza telefónica para cuando es necesario tener una conversación humana.",
    },
    {
      slug: "gestion-judicial", published: true,
      title: "Gestión Judicial",
      image: { src: "/images/servicios-gestion-judicial.webp", alt: "Apretón de manos sobre un escritorio con una balanza de la justicia" },
      text: "Equipo de abogados especializados que negocia acuerdos y, cuando hace falta, inicia las acciones judiciales.",
    },
    {
      slug: "encuestas-masivas", published: true,
      title: "Encuestas Masivas",
      image: { src: "/images/servicios-encuestas-masivas.webp", alt: "Equipo con auriculares trabajando frente a sus computadoras" },
      text: "Diseño, ejecución y análisis de encuestas a escala — NPS, CSAT, satisfacción, estudios de mercado y tracking post-contacto.",
    },
  ],
};

/* ---------- Misión, visión y valores ---------- */

export const mission = {
  title: "Misión",
  text: "Brindar soluciones integrales y a medida para los procesos críticos de nuestros clientes, con foco en la gestión de carteras y la recaudación, para asegurar sus ingresos y cuidar el vínculo con sus usuarios.",
} as const;

export const vision = {
  title: "Visión",
  text: "Ser la empresa referente en Argentina en soluciones de gestión y recaudación, reconocida por el valor estratégico que aportamos a cada cliente a través de la innovación tecnológica, la calidad de nuestros procesos y el profesionalismo de nuestro equipo.",
} as const;

/**
 * Valores: íconos rojos lisos de la diseñadora (Iconografía > Rojo). El set no tiene corazón ni manos:
 * para Respeto se usa el corazón de Lucide relleno y para Colaboración un ícono propio relleno (manos.svg).
 */
export type ValueItem = { title: string; text: string; iconSrc?: string; icon?: LucideIcon; iconFilled?: boolean };

export const values: { title: string; items: ValueItem[] } = {
  title: "Nuestros valores",
  items: [
    {
      title: "Respeto",
      icon: Heart,
      iconFilled: true,
      text: "Tratamos a cada persona con empatía y cordialidad, sea cliente, usuario o colaborador, y cuidamos el vínculo en cada interacción.",
    },
    {
      title: "Transparencia",
      iconSrc: "/brand/iconos-rojo/documento.png",
      text: "Compartimos información precisa y trazable sobre cada gestión para construir relaciones de confianza a largo plazo.",
    },
    {
      title: "Colaboración",
      // Ícono relleno propio (manos estrechadas), igual de liso que el resto (indicado por el cliente)
      iconSrc: "/brand/iconos-rojo/manos.svg",
      text: "Trabajamos de manera articulada con nuestros clientes y equipos para alinear esfuerzos y alcanzar objetivos comunes.",
    },
    {
      title: "Mejora continua",
      iconSrc: "/brand/iconos-rojo/engranaje.png",
      text: "Analizamos los resultados de cada gestión para tomar decisiones basadas en datos y proponer mejoras que aporten valor.",
    },
    {
      title: "Desarrollo de las personas",
      iconSrc: "/brand/iconos-rojo/personas.png",
      text: "Acompañamos el crecimiento de nuestro equipo con capacitación constante y nuevas oportunidades profesionales.",
    },
  ],
};

/* ---------- ¿Cómo trabajamos? ---------- */

export const howWeWork = {
  // Recortado por indicación del cliente (se quitaron "En marcha en menos de una semana." y la última oración)
  // En dos líneas y con la primera parte en rojo (indicado por el cliente)
  highlight: "Hacemos un rápido catch-up",
  lines: [" de cada cartera y ponemos el servicio", "en funcionamiento en días, no en semanas."],
  // Pasos reescritos por el cliente (versión corta). Íconos blancos de la diseñadora (Iconografía > Blanco)
  steps: [
    {
      number: "01",
      title: "Diagnóstico",
      text: "Analizamos la cartera de punta a punta según la etapa de mora para identificar su potencial de recupero.",
      iconSrc: "/brand/iconos-blanco/documento.png",
    },
    {
      number: "02",
      title: "Diseño",
      text: "Definimos una estrategia a medida para cada segmento, con el canal, el momento y la propuesta de pago adecuados.",
      iconSrc: "/brand/iconos-blanco/idea.png",
    },
    {
      number: "03",
      title: "Ejecución",
      text: "Impulsamos una gestión omnicanal con tecnología propia, procesos de calidad bajo estándares COPC y un equipo profesional de alto rendimiento.",
      iconSrc: "/brand/iconos-blanco/rayo.png",
    },
    {
      number: "04",
      title: "Medición + Optimización",
      text: "Medimos los KPIs todos los días, ajustamos según los resultados y proponemos mejoras de forma proactiva.",
      iconSrc: "/brand/iconos-blanco/flecha.png",
    },
  ],
} as const;

/* ---------- Tecnología ---------- */

export const technology: {
  title: string;
  items: (IconItem & { number: string; link?: { label: string; href: string } })[];
} = {
  // Título indicado por el cliente
  title: "Tecnología propia para escalar tu operación",
  items: [
    {
      number: "01",
      title: "Análisis de datos",
      iconSrc: "/brand/iconos-rojo/idea.png",
      text: "Combinamos business intelligence y machine learning para segmentar cada cartera, predecir el mejor canal y momento de contacto y proyectar resultados.",
    },
    {
      number: "02",
      title: "Trazabilidad y reportes en tiempo real",
      iconSrc: "/brand/iconos-rojo/documento.png",
      text: "Seguimos cada gestión con nuestro CRM propio y reportes en tiempo real, para que tengas un control claro del estado de tu cartera en todo momento.",
    },
    {
      number: "03",
      title: "Gestión omnicanal integrada",
      iconSrc: "/brand/iconos-rojo/telefono.png",
      // Texto original (el cliente pidió volver a esta versión, sin enlace)
      text: "Coordinamos llamadas, SMS, email, WhatsApp, IVR y voice bot desde una misma plataforma, lo que nos permite gestionar grandes volúmenes con alta efectividad.",
    },
    {
      number: "04",
      title: "Marketing digital y autogestión",
      iconSrc: "/brand/iconos-rojo/enviar.png",
      text: "Diseñamos campañas segmentadas que invitan a cada persona a resolver su situación en nuestro portal de autogestión con mensajes claros y oportunos, que generan respuesta sin necesidad de insistir.",
    },
    {
      number: "05",
      title: "Escalabilidad",
      iconSrc: "/brand/iconos-rojo/rayo.png",
      text: "Nuestra plataforma funciona en la nube, lo que nos permite acompañar el crecimiento de cada cartera, absorber picos de volumen y operar sin interrupciones desde cualquier lugar.",
    },
  ],
};
