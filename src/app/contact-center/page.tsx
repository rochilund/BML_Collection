import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { JsonLd } from "@/components/seo/JsonLd";
import { CapabilitiesPanel } from "@/components/services/CapabilitiesPanel";
import { Faq } from "@/components/services/Faq";
import { FeatureCards } from "@/components/services/FeatureCards";
import { IndustryCards } from "@/components/services/IndustryCards";
import { SectionHeading } from "@/components/services/SectionHeading";
import { ServiceCta } from "@/components/services/ServiceCta";
import { ServiceHero } from "@/components/services/ServiceHero";
import { certification, servicePath } from "@/content/company";
import { contactCenter as page } from "@/content/service-pages/contact-center";
import { serviceSchema } from "@/lib/schema";

export const metadata: Metadata = {
  // Title completo (ver la regla en src/app/layout.tsx)
  title: page.metaTitle,
  description: page.metaDescription,
};

export default function ContactCenterPage() {
  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: "Contact Center",
          serviceType: "Contact center tercerizado",
          description: page.metaDescription,
          path: servicePath(page.slug),
        })}
      />

      <ServiceHero eyebrow={page.hero.eyebrow} title={page.hero.title} intro={<p>{page.hero.intro}</p>} />

      {/* ---------- Gestión omnicanal integrada (dialoga con la página de Tecnología) ---------- */}
      <section aria-labelledby="omnicanal-titulo" className="py-20 lg:py-28">
        <Container>
          <SectionHeading id="omnicanal-titulo" eyebrow={page.omnichannel.eyebrow} title={page.omnichannel.title}>
            <p>{page.omnichannel.intro}</p>
          </SectionHeading>
          <div className="mt-12 lg:mt-16">
            <FeatureCards items={page.omnichannel.cards} />
          </div>
          <Link
            href="/tecnologia"
            className="mt-10 inline-flex items-center gap-2 font-semibold text-red underline-offset-4 hover:underline"
          >
            {page.omnichannel.linkLabel}
            <ArrowRight size={18} strokeWidth={2} aria-hidden="true" />
          </Link>
        </Container>
      </section>

      {/* ---------- Ética y cumplimiento: cómo trabajan los negociadores (destino de la tarjeta de Recupero de cartera) ---------- */}
      <section
        id={page.negotiators.id}
        aria-labelledby="negociadores-titulo"
        className="bg-light-grey py-20 lg:py-28"
      >
        {/* Texto y certificación a la izquierda; foto de los negociadores a la derecha (abajo en celular) */}
        <Container className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
          <SectionHeading id="negociadores-titulo" eyebrow={page.negotiators.eyebrow} title={page.negotiators.title}>
            <p>{page.negotiators.text}</p>
          </SectionHeading>

          {/* Certificación COPC como respaldo internacional */}
          <div
            data-reveal
            className="mt-10 inline-flex items-center gap-5 rounded-3xl border border-grafito/10 bg-white py-4 pl-4 pr-8"
          >
            <span className="flex size-20 shrink-0 items-center justify-center rounded-full bg-white p-2 ring-1 ring-grafito/10">
              <Image
                src={certification.logo.src}
                alt={certification.logo.alt}
                width={certification.logo.width}
                height={certification.logo.height}
                className="h-auto w-full"
              />
            </span>
            <p>
              <span className="block font-sans text-xs font-semibold uppercase tracking-[0.2em] text-red">
                {page.negotiators.certificationLabel}
              </span>
              <span className="mt-1 block font-headline text-2xl font-medium">{certification.name}</span>
              <span className="block text-grafito-soft">{certification.period}</span>
            </p>
          </div>
          </div>

          <div data-reveal="zoom" className="relative aspect-[4/3] overflow-hidden rounded-3xl lg:col-span-6">
            <Image
              src={page.negotiators.image.src}
              alt={page.negotiators.image.alt}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover object-[30%_center]"
            />
          </div>
        </Container>
      </section>

      {/* ---------- Infraestructura: panel rojo con capacidades (diseño de referencia del cliente) ---------- */}
      <section aria-labelledby="infraestructura-titulo" className="py-20 lg:py-28">
        <Container>
          <CapabilitiesPanel
            id="infraestructura-titulo"
            eyebrow={page.infrastructure.eyebrow}
            title={page.infrastructure.title}
            items={page.infrastructure.items}
          />
        </Container>
      </section>

      <IndustryCards />
      <Faq items={page.faq} />
      <ServiceCta title={page.cta.title} text={page.cta.text} />
    </>
  );
}
