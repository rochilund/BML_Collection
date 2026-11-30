import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { JsonLd } from "@/components/seo/JsonLd";
import { Faq } from "@/components/services/Faq";
import { IndustryCards } from "@/components/services/IndustryCards";
import { NumberedBlocks } from "@/components/services/NumberedBlocks";
import { ServiceCta } from "@/components/services/ServiceCta";
import { ServiceHero } from "@/components/services/ServiceHero";
import { StepSequence } from "@/components/services/StepSequence";
import { servicePath, services } from "@/content/company";
import { recuperoDeCartera as page } from "@/content/service-pages/recupero-de-cartera";
import { serviceSchema } from "@/lib/schema";

export const metadata: Metadata = {
  // Title completo (ver la regla en src/app/layout.tsx)
  title: page.metaTitle,
  description: page.metaDescription,
};

// Servicios relacionados: solo los que ya tienen página publicada
const related = page.related.items.flatMap((item) => {
  const service = services.items.find((s) => s.slug === item.slug);
  return service?.published ? [{ ...item, title: service.title, href: servicePath(service.slug) }] : [];
});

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

          {/* Otros caminos: aparece cuando Contact Center o Gestión judicial tengan su página */}
          {related.length > 0 && (
            <div className="mt-20 border-t border-grafito/10 pt-16">
              <div data-reveal>
                <Eyebrow>{page.related.eyebrow}</Eyebrow>
                <h2 className="mt-5 text-2xl font-medium sm:text-3xl">{page.related.title}</h2>
              </div>
              <ul className="mt-8 grid gap-5 md:grid-cols-2">
                {related.map((item) => (
                  <li key={item.slug} data-reveal>
                    <Link
                      href={item.href}
                      className="group flex h-full items-start justify-between gap-6 rounded-3xl border border-grafito/10 p-7 transition-[border-color,box-shadow] hover:border-red/30 hover:shadow-xl hover:shadow-grafito/10"
                    >
                      <span>
                        <span className="block text-xl font-semibold text-red">{item.title}</span>
                        <span className="mt-2 block text-grafito-soft">{item.text}</span>
                      </span>
                      <ArrowUpRight
                        size={22}
                        strokeWidth={1.5}
                        aria-hidden="true"
                        className="shrink-0 text-red transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </Container>
      </section>

      <IndustryCards />
      <Faq items={page.faq} />
      <ServiceCta title={page.cta.title} text={page.cta.text} />
    </>
  );
}
