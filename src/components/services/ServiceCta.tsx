import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { QUOTE_ANCHOR } from "@/content/site";

/**
 * Cierre comercial: título + bajada + botón "Contactanos".
 * El botón lleva al formulario "Hablemos" de Inicio (indicado por el cliente).
 * `wideText`: con un título corto (páginas de industria), la bajada ocupa más ancho para entrar en dos líneas.
 */
export function ServiceCta({ title, text, wideText = false }: { title: ReactNode; text: ReactNode; wideText?: boolean }) {
  return (
    <section aria-labelledby="cierre-titulo" className="py-20 lg:py-28">
      <Container>
        {/* Título grande a la izquierda; bajada y botón a la derecha (indicado por el cliente) */}
        <div
          data-reveal
          className="theme-dark grid gap-8 rounded-3xl bg-red px-6 py-12 text-white sm:px-10 lg:grid-cols-12 lg:items-center lg:gap-12 lg:px-14 lg:py-16"
        >
          <h2
            id="cierre-titulo"
            className={`text-3xl font-medium text-balance sm:text-4xl lg:text-5xl ${wideText ? "lg:col-span-5" : "lg:col-span-7"}`}
          >
            {title}
          </h2>
          <div className={wideText ? "lg:col-span-7" : "lg:col-span-5"}>
            <p className="text-lg text-white/90">{text}</p>
            <ButtonLink href={`/${QUOTE_ANCHOR}`} variant="light" className="mt-7">
              {/* Texto indicado por el cliente */}
              Contactanos
              <ArrowRight size={18} strokeWidth={2} aria-hidden="true" />
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
