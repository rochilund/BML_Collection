import Link from "next/link";
import { Linkedin, Mail, MapPin } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { Container } from "@/components/ui/Container";
import { fullAddress, mainNav, serviceNav, site } from "@/content/site";

function FooterTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="flex items-center gap-3 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-white">
      <span aria-hidden="true" className="h-0.5 w-5 rounded-full bg-orange" />
      {children}
    </h2>
  );
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="theme-dark bg-grafito text-white">
      <Container className="pb-10 pt-16 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Marca */}
          <div className="lg:col-span-3">
            <Logo light />
            <p className="mt-5 max-w-sm text-sm text-white/70">{site.description}</p>
          </div>

          {/* Navegación */}
          <nav aria-label="Navegación del pie de página" className="lg:col-span-2">
            <FooterTitle>
              {/* TEXTO NUEVO */}
              Navegación
            </FooterTitle>
            <ul className="mt-5 space-y-3 text-sm">
              {mainNav.map((item) => (
                <li key={item.href}>
                  {/* "Servicios" lleva a la sección de Inicio; las páginas están en la columna de al lado */}
                  <Link href={item.href} className="text-white/70 transition-colors hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Servicios: solo las páginas ya publicadas */}
          {serviceNav.length > 0 && (
            <nav aria-label="Servicios" className="lg:col-span-2">
              <FooterTitle>Servicios</FooterTitle>
              <ul className="mt-5 space-y-3 text-sm">
                {serviceNav.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="text-white/70 transition-colors hover:text-white">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          {/* Contacto */}
          <div className="lg:col-span-3">
            <FooterTitle>Contacto</FooterTitle>
            <address className="mt-5 space-y-4 text-sm not-italic">
              <a href={`mailto:${site.email}`} className="flex items-start gap-3 text-white/70 transition-colors hover:text-white">
                <Mail size={18} strokeWidth={1.5} className="mt-0.5 shrink-0 text-orange" aria-hidden="true" />
                {site.email}
              </a>
              <p className="flex items-start gap-3 text-white/70">
                <MapPin size={18} strokeWidth={1.5} className="mt-0.5 shrink-0 text-orange" aria-hidden="true" />
                {fullAddress}
              </p>
            </address>
          </div>

          {/* Redes */}
          <div className="lg:col-span-2">
            <FooterTitle>
              {/* TEXTO NUEVO */}
              Seguinos
            </FooterTitle>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`LinkedIn de ${site.name} (se abre en una pestaña nueva)`}
              className="mt-5 inline-flex size-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-red"
            >
              <Linkedin size={20} strokeWidth={1.5} aria-hidden="true" />
            </a>
          </div>
        </div>

        <p className="mt-14 border-t border-white/15 pt-8 text-center text-xs text-white/60">
          {/* TEXTO NUEVO */}
          © {year} {site.name}. Todos los derechos reservados.
        </p>
      </Container>
    </footer>
  );
}
