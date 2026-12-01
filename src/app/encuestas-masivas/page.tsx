import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { JsonLd } from "@/components/seo/JsonLd";
import { Faq } from "@/components/services/Faq";
import { IndustryCards } from "@/components/services/IndustryCards";
import { SectionHeading } from "@/components/services/SectionHeading";
import { ServiceHero } from "@/components/services/ServiceHero";
import { StepSequence } from "@/components/services/StepSequence";
import { servicePath } from "@/content/company";
import { encuestasMasivas as page } from "@/content/service-pages/encuestas-masivas";
import { serviceSchema } from "@/lib/schema";

export const metadata: Metadata = {
  // Title completo (ver la regla en src/app/layout.tsx)
  title: page.metaTitle,
  description: page.metaDescription,
};

export default function EncuestasMasivasPage() {
  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: "Encuestas masivas",
          serviceType: "Encuestas masivas y medición de NPS",
          description: page.metaDescription,
          path: servicePath(page.slug),
        })}
      />

      {/* Encabezado fuera del acento naranja: la etiqueta "Nuestros servicios" va en rojo, como en los otros servicios */}
      <ServiceHero eyebrow={page.hero.eyebrow} title={page.hero.title} intro={<p>{page.hero.intro}</p>} />

      {/* accent-orange: en el resto de la página el naranja reemplaza al rojo como acento (otro comprador: Marketing / CX) */}
      <div className="accent-orange">
      {/* ---------- Cómo trabajamos: diseño, ejecución multicanal, análisis y reportes ---------- */}
      <section aria-labelledby="como-trabajamos-titulo" className="py-20 lg:py-28">
        <Container>
          <SectionHeading id="como-trabajamos-titulo" title={page.process.title} />
          <div className="mt-12 lg:mt-16">
            <StepSequence steps={page.process.steps} />
          </div>
        </Container>
      </section>

      <IndustryCards />
      <Faq items={page.faq} />
      </div>
    </>
  );
}
