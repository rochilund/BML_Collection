import { Plus } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";

export type FaqItem = { question: string; answer: string };

/** Preguntas frecuentes en formato desplegable (funciona sin JavaScript). */
export function Faq({ items }: { items: FaqItem[] }) {
  return (
    <section aria-labelledby="preguntas-titulo" className="bg-light-grey py-20 lg:py-28">
      <Container className="grid gap-10 lg:grid-cols-12">
        <div data-reveal className="lg:col-span-4">
          {/* TEXTO NUEVO */}
          <Eyebrow>Preguntas frecuentes</Eyebrow>
          <h2 id="preguntas-titulo" className="mt-5 text-3xl font-medium sm:text-4xl">
            {/* TEXTO NUEVO */}
            Lo que suelen preguntarnos
          </h2>
        </div>
        <div data-reveal className="divide-y divide-grafito/15 border-y border-grafito/15 lg:col-span-8">
          {items.map((item) => (
            <details key={item.question} className="group">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 [&::-webkit-details-marker]:hidden">
                <h3 className="font-sans text-lg font-semibold">{item.question}</h3>
                <Plus
                  size={22}
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-accent transition-transform duration-300 group-open:rotate-45"
                />
              </summary>
              <p className="max-w-2xl pb-6 text-grafito-soft">{item.answer}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
