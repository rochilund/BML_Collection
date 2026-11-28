import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { GradientText } from "@/components/ui/GradientText";
import { ApplicationForm } from "@/components/forms/ApplicationForm";
import { PageHero } from "@/components/sections/PageHero";

export const metadata: Metadata = {
  // Title completo (ver la regla en src/app/layout.tsx)
  title: "Trabajá con nosotros | BML Collection Services",
  description: "Sumate al equipo de BML Collection Services. Dejanos tus datos y tu CV para futuras búsquedas.",
};

export default function TrabajaConNosotrosPage() {
  return (
    <>
      <PageHero
        eyebrow="Trabajá con nosotros"
        title={
          <>
            {/* TEXTO NUEVO */}
            Sumate a <GradientText>nuestro equipo</GradientText>
          </>
        }
      >
        {/* TEXTO NUEVO */}
        <p>
          Buscamos personas comprometidas y con ganas de crecer. Si te interesa formar parte de BML, dejanos tus datos y
          tu CV.
        </p>
      </PageHero>

      {/* Esta página no lleva "Hablemos": tiene su propio formulario y dos seguidos confunden */}
      <section aria-labelledby="postulacion-titulo" className="py-20 lg:py-28">
        <Container className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div data-reveal className="lg:col-span-4">
            {/* TEXTO NUEVO */}
            <Eyebrow>Postulación</Eyebrow>
            <h2 id="postulacion-titulo" className="mt-5 text-3xl font-medium sm:text-4xl">
              {/* TEXTO NUEVO */}
              Dejanos tu CV
            </h2>
          </div>
          <div data-reveal data-reveal-delay={150} className="rounded-3xl border border-grafito/10 p-6 sm:p-10 lg:col-span-8">
            <ApplicationForm />
          </div>
        </Container>
      </section>

    </>
  );
}
