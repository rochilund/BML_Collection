import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { JsonLd } from "@/components/seo/JsonLd";
import { Faq } from "@/components/services/Faq";
import { IndustryCards } from "@/components/services/IndustryCards";
import { NumberedBlocks } from "@/components/services/NumberedBlocks";
import { ServiceHero } from "@/components/services/ServiceHero";
import { StepSequence } from "@/components/services/StepSequence";
import { servicePath } from "@/content/company";
import { recuperoDeCartera as page } from "@/content/service-pages/recupero-de-cartera";
import { serviceSchema } from "@/lib/schema";

export const metadata: Metadata = {
  // Title completo (ver la regla en src/app/layout.tsx)
  title: page.metaTitle,
  description: page.metaDescription,
};

export default function RecuperoDeCarteraPage() {
  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: "Recupero de cartera",
          serviceType: "Cobranza masiva para empresas",
          description: page.metaDescription,
          path: servicePath(page.slug),
        })}
      />

      <ServiceHero
        eyebrow={page.hero.eyebrow}
        title={page.hero.title}
        intro={<p>{page.hero.intro}</p>}
        accentLine={page.hero.accentLine}
      />

      {/* ---------- Ciclo completo: preventiva, temprana, tardía ---------- */}
      <section aria-labelledby="ciclo-titulo" className="py-20 lg:py-28">
        <Container>
          <div data-reveal className="max-w-3xl">
            <Eyebrow>{page.cycle.eyebrow}</Eyebrow>
            <h2 id="ciclo-titulo" className="mt-5 text-3xl font-medium sm:text-4xl lg:text-5xl">
              {page.cycle.title}
            </h2>
            <p className="mt-6 text-lg text-grafito-soft">{page.cycle.intro}</p>
          </div>
          <div className="mt-14 lg:mt-16">
            <StepSequence steps={page.cycle.steps} />
          </div>
        </Container>
      </section>

      {/* ---------- Mora tardía: la sección con más peso ---------- */}
      <section aria-labelledby="tardia-titulo" className="bg-light-grey py-20 lg:py-28">
        <Container>
          <div data-reveal className="max-w-3xl">
            <Eyebrow>{page.lateStage.eyebrow}</Eyebrow>
            <h2 id="tardia-titulo" className="mt-5 text-3xl font-medium sm:text-4xl lg:text-5xl">
              {page.lateStage.title}
            </h2>
            <p className="mt-6 text-lg text-grafito-soft">{page.lateStage.intro}</p>
          </div>
          <div className="mt-14 lg:mt-16">
            <NumberedBlocks blocks={page.lateStage.blocks} />
          </div>
        </Container>
      </section>

      {/* ---------- Seguimiento y reportes ---------- */}
      <section aria-labelledby="seguimiento-titulo" className="py-20 lg:py-28">
        <Container>
          <div data-reveal className="max-w-3xl">
            <Eyebrow>{page.tracking.eyebrow}</Eyebrow>
            <h2 id="seguimiento-titulo" className="mt-5 text-3xl font-medium sm:text-4xl lg:text-5xl">
              {page.tracking.title}
            </h2>
            <p className="mt-6 text-lg text-grafito-soft">{page.tracking.text}</p>
            <Link
              href="/tecnologia"
              className="mt-6 inline-flex items-center gap-2 font-semibold text-red underline-offset-4 hover:underline"
            >
              {page.tracking.linkLabel}
              <ArrowRight size={18} strokeWidth={2} aria-hidden="true" />
            </Link>
          </div>
        </Container>
      </section>

      <IndustryCards />
      <Faq items={page.faq} />
    </>
  );
}
