import type { Metadata, Viewport } from "next";
import { Instrument_Sans } from "next/font/google";
import localFont from "next/font/local";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { SplashIntro } from "@/components/intro/SplashIntro";

/** Script del <head>: animaciones al hacer scroll + decisión de mostrar la intro (ver SplashIntro.tsx). */
const INTRO_SCRIPT = `
var d=document.documentElement;
d.classList.add('js-reveal');
try{
  if(!sessionStorage.getItem('bml-intro-visto')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
    d.classList.add('intro-active');
    setTimeout(function(){d.classList.remove('intro-active')},8000);
  }
}catch(e){}
`;
import { organizationSchema } from "@/lib/schema";
import { site } from "@/content/site";
import "./globals.css";

/* Tipografías de la guía de marca */
const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument-sans",
  display: "swap",
});

// Stack Sans Headline no está en el catálogo de Google de Next 15: se sirve desde src/fonts (licencia OFL)
const stackSansHeadline = localFont({
  src: "../fonts/StackSansHeadline-Variable.woff2",
  weight: "200 700",
  variable: "--font-stack-sans-headline",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  /*
   * REGLA DE TITLES
   * - Cada página escribe su title completo, tal cual lo va a ver Google.
   * - Nada se agrega automáticamente: no hay plantilla ni sufijo automático.
   *   Si una página quiere " | BML Collection Services" o " | BML", lo escribe ella.
   * - El nombre de la empresa no se repite dentro de un mismo title.
   * - Referencia: 60 caracteres como máximo, contando todo.
   * Este title solo se usa si una página no declara el suyo.
   */
  title: site.name,
  description: site.description,
};

export const viewport: Viewport = {
  themeColor: "#a60303",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    // suppressHydrationWarning: el script de abajo agrega la clase js-reveal antes de que cargue React
    <html lang="es-AR" className={`${instrumentSans.variable} ${stackSansHeadline.variable}`} suppressHydrationWarning>
      <head>
        {/*
          - js-reveal: activa las animaciones al hacer scroll solo si hay JavaScript.
          - intro-active: muestra la animación de apertura solo en la primera visita de la sesión y si no está
            activado "reducir movimiento". Se decide acá, antes de pintar, para que no se vea la página un instante.
            Por seguridad, la clase se quita sola a los 8 s aunque algo falle.
        */}
        <script dangerouslySetInnerHTML={{ __html: INTRO_SCRIPT }} />
      </head>
      <body>
        {/* Animación de apertura: capa por encima de todo, la página se renderiza normal por debajo */}
        <SplashIntro />
        {/* Schema de la empresa: en todas las páginas */}
        <JsonLd data={organizationSchema} />
        <ScrollReveal />
        <Header />
        <main id="contenido">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
