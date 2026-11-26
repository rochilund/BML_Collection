import { QuoteForm } from "@/components/forms/QuoteForm";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";

/**
 * "Hablemos" + formulario de cotización.
 * Va al final de cada página, antes del footer. El botón del header lleva acá (#cotizacion).
 */
export function QuoteSection() {
  return (
    <section id="cotizacion" aria-labelledby="cotizacion-titulo" className="py-20 lg:py-28">
      <Container>
        <div data-reveal className="grid gap-10 rounded-3xl bg-red p-6 sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-14">
          <div className="theme-dark text-white lg:col-span-5 lg:py-4">
            {/* TEXTO NUEVO */}
            <Eyebrow light>Hablemos</Eyebrow>
            <h2 id="cotizacion-titulo" className="mt-5 text-3xl font-medium sm:text-4xl">
              {/* TEXTO NUEVO */}
              ¿Querés mejorar el recupero de tu cartera?
            </h2>
            <p className="mt-4 text-white/90">
              {/* TEXTO NUEVO */}
              Contanos qué necesita tu empresa y diseñamos juntos una estrategia a medida.
            </p>
          </div>

          <div className="rounded-2xl bg-white p-6 sm:p-8 lg:col-span-7">
            <QuoteForm />
          </div>
        </div>
      </Container>
    </section>
  );
}
