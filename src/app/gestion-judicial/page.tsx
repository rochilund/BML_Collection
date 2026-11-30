import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { JsonLd } from "@/components/seo/JsonLd";
import { Faq } from "@/components/services/Faq";
import { IndustryCards } from "@/components/services/IndustryCards";
import { SectionHeading } from "@/components/services/SectionHeading";
import { ServiceCta } from "@/components/services/ServiceCta";
import { ServiceHero } from "@/components/services/ServiceHero";
import { servicePath } from "@/content/company";
import { gestionJudicial as page } from "@/content/service-pages/gestion-judicial";
import { serviceSchema } from "@/lib/schema";

export const metadata: Metadata = {
  // Title completo (ver la regla en src/app/layout.tsx)
  title: page.metaTitle,
  description: page.metaDescription,
};

export default function GestionJudicialPage() {
  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: "Gestión judicial",
          serviceType: "Cobranza judicial",
          description: page.metaDescription,
          path: servicePath(page.slug),
        })}
      />

      <ServiceHero eyebrow={page.hero.eyebrow} title={page.hero.title} intro={<p>{page.hero.intro}</p>} />

      {/* ---------- Equipo de abogados propio: notificación, negociación e inicio de demandas ---------- */}
      <section aria-labelledby="gestion-judicial-titulo" className="py-20 lg:py-28">
        <Container>
          <SectionHeading id="gestion-judicial-titulo" title={page.process.title}>
            {page.process.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </SectionHeading>
        </Container>
      </section>

      <IndustryCards />
      <Faq items={page.faq} />
      <ServiceCta title={page.cta.title} text={page.cta.text} />
    </>
  );
}
