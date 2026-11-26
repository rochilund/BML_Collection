import type { Metadata, Viewport } from "next";
import { Instrument_Sans } from "next/font/google";
import localFont from "next/font/local";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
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
  title: {
    default: site.name,
    template: `%s | ${site.name}`,
  },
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
        {/* Activa las animaciones al hacer scroll solo si hay JavaScript (si no, todo se ve igual, sin animar) */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js-reveal')" }} />
      </head>
      <body>
        <ScrollReveal />
        <Header />
        <main id="contenido">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
