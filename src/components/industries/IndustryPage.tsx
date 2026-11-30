import { Container } from "@/components/ui/Container";
import { JsonLd } from "@/components/seo/JsonLd";
import { IndustryHero } from "@/components/industries/IndustryHero";
import { IndustryTabs } from "@/components/industries/IndustryTabs";
import { TextCards, type TextCard } from "@/components/industries/TextCards";
import { SectionHeading } from "@/components/services/SectionHeading";
import { ServiceCta } from "@/components/services/ServiceCta";
import { industries, industryPath } from "@/content/industries";
import { serviceSchema } from "@/lib/schema";

/** H2 de la sección de desafíos, igual en todas las industrias (indicado por el cliente). */
const CHALLENGES_TITLE = "Desafíos frecuentes en el sector";

/** Título del recuadro rojo de cierre, igual en todas las industrias, en dos líneas (indicado por el cliente). */
const CTA_TITLE = (
  <>
    Hablemos
    <br />
    de tu operación.
  </>
);

/**
 * Bajada del cierre en dos líneas en escritorio (indicado por el cliente): corta después de la primera
 * "estrategia" ("Contanos cómo es tu cartera y diseñamos juntos una estrategia" / el resto).
 * En pantallas más chicas el texto fluye normal.
 */
function ctaText(text: string) {
  const cut = text.indexOf("estrategia");
  if (cut < 0) return text;
  const end = cut + "estrategia".length;
  return (
    <>
      <span className="xl:whitespace-nowrap">{text.slice(0, end)}</span>
      <br className="hidden xl:block" />
      {text.slice(end)}
    </>
  );
}

/** Contenido de una página de industria (cada una lo define en src/content/industry-pages/). */
export type IndustryPageContent = {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  schema: { name: string; serviceType: string };
  /** Nombre de la industria: se muestra como etiqueta de la sección de desafíos (indicado por el cliente) */
  label: string;
  hero: { title: string; intro: string };
  /** El H2 de esta sección es el mismo en todas las industrias (ver CHALLENGES_TITLE). */
  challenges: { items: TextCard[] };
  solutions: { eyebrow: string; title: string; items: TextCard[] };
  /** Bajada del recuadro rojo de cierre. El título es el mismo en todas las industrias (ver CTA_TITLE). */
  cta: { text: string };
};

/**
 * Estructura común a las 5 industrias (indicada por el cliente):
 * encabezado, desafíos, soluciones de BML, otras industrias (pestañas) y cierre rojo.
 * Sin preguntas frecuentes (el cliente las sacó de las páginas de industria).
 * Diseño simple: solo texto y tarjetas, sin íconos, secuencias ni numeración.
 */
export function IndustryPage({ page }: { page: IndustryPageContent }) {
  const industry = industries.find((i) => i.slug === page.slug);

  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: page.schema.name,
          serviceType: page.schema.serviceType,
          description: page.metaDescription,
          path: industryPath(page.slug),
        })}
      />

      {/* Sin etiqueta en el encabezado: el nombre de la industria va como etiqueta de los desafíos */}
      <IndustryHero title={page.hero.title} intro={page.hero.intro} image={industry?.heroImage} />

      {/* ---------- Desafíos de la industria ---------- */}
      <section aria-labelledby="desafios-titulo" className="py-20 lg:py-28">
        <Container>
          <SectionHeading id="desafios-titulo" eyebrow={page.label} title={CHALLENGES_TITLE} />
          <div className="mt-12">
            <TextCards items={page.challenges.items} variant="grey" />
          </div>
        </Container>
      </section>

      {/* ---------- Soluciones que aporta BML (cada una enlaza a su servicio) ---------- */}
      <section aria-labelledby="soluciones-titulo" className="pb-20 lg:pb-28">
        <Container>
          <SectionHeading id="soluciones-titulo" eyebrow={page.solutions.eyebrow} title={page.solutions.title} />
          <div className="mt-12">
            <TextCards items={page.solutions.items} variant="outline" />
          </div>
        </Container>
      </section>

      <IndustryTabs current={page.slug} />
      <ServiceCta title={CTA_TITLE} text={ctaText(page.cta.text)} wideText />
    </>
  );
}
