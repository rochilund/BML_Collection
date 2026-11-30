import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { industries, industryPath } from "@/content/industries";

/**
 * Otras industrias: pestañas de texto, sin imagen (indicado por el cliente).
 * Cada pestaña lleva a la página de su industria; la actual queda marcada.
 * Solo se muestran las industrias que ya tienen página publicada.
 */
export function IndustryTabs({ current }: { current: string }) {
  const items = industries.filter((i) => i.published);

  return (
    <section aria-labelledby="otras-industrias-titulo" className="border-t border-grafito/10 pt-16 lg:pt-20">
      <Container>
        <h2 id="otras-industrias-titulo" data-reveal className="text-2xl font-medium sm:text-3xl">
          {/* TEXTO NUEVO */}
          Industrias que atendemos
        </h2>
        <nav aria-label="Industrias" data-reveal className="mt-8">
          <ul className="flex flex-wrap gap-3">
            {items.map((industry) => {
              const active = industry.slug === current;
              return (
                <li key={industry.slug}>
                  <Link
                    href={industryPath(industry.slug)}
                    aria-current={active ? "page" : undefined}
                    className={`inline-flex rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors ${
                      active
                        ? "border-red bg-red text-white"
                        : "border-grafito/20 text-grafito hover:border-red hover:text-red"
                    }`}
                  >
                    {industry.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </Container>
    </section>
  );
}
