import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { QUOTE_ANCHOR } from "@/content/site";

/**
 * Cierre comercial de las páginas de servicio: título + bajada + botón "Contactanos".
 * El botón lleva al formulario "Hablemos" de Inicio (indicado por el cliente).
 */
export function ServiceCta({ title, text }: { title: string; text: string }) {
  return (
    <section aria-labelledby="cierre-titulo" className="py-20 lg:py-28">
      <Container>
        {/* Pregunta grande a la izquierda; bajada y botón a la derecha (indicado por el cliente) */}
        <div
          data-reveal
          className="theme-dark grid gap-8 rounded-3xl bg-red px-6 py-12 text-white sm:px-10 lg:grid-cols-12 lg:items-center lg:gap-12 lg:px-14 lg:py-16"
        >
          <h2 id="cierre-titulo" className="text-3xl font-medium text-balance sm:text-4xl lg:col-span-7 lg:text-5xl">
            {title}
          </h2>
          <div className="lg:col-span-5">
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
