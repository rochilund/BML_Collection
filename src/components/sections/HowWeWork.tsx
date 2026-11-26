import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { howWeWork } from "@/content/company";

/** ¿Cómo trabajamos?: el proceso como línea de tiempo (horizontal en escritorio, vertical en celular). */
export function HowWeWork() {
  const last = howWeWork.steps.length - 1;

  return (
    <section id="como-trabajamos" aria-labelledby="como-trabajamos-titulo" className="bg-light-grey py-20 lg:py-28">
      <Container>
        {/* Sin título grande (indicado por el cliente): la etiqueta funciona como título de la sección */}
        <div data-reveal>
          <Eyebrow as="h2" id="como-trabajamos-titulo">
            Cómo trabajamos
          </Eyebrow>
          <p className="mt-6 font-headline text-2xl leading-snug text-grafito sm:text-3xl lg:text-4xl">
            <span className="text-red">{howWeWork.highlight}</span>
            {howWeWork.lines[0]}
            <br className="hidden lg:block" /> {howWeWork.lines[1]}
          </p>
        </div>

        <ol className="relative mt-16 grid gap-10 lg:mt-20 lg:grid-cols-4 lg:gap-8">
          {/* Línea que une los círculos (escritorio): se dibuja al aparecer */}
          <span
            aria-hidden="true"
            data-reveal="line"
            className="absolute left-[12.5%] right-[12.5%] top-12 hidden h-px bg-grafito/25 lg:block"
          />
          {howWeWork.steps.map((step, i) => (
            <li
              key={step.number}
              data-reveal
              data-reveal-delay={200 + i * 150}
              className="relative flex gap-6 lg:flex-col lg:items-center lg:text-center"
            >
              {/* Línea vertical hacia el paso siguiente (celular) */}
              {i < last && (
                <span aria-hidden="true" className="absolute -bottom-10 left-8 top-16 w-px bg-grafito/25 lg:hidden" />
              )}
              <span
                aria-hidden="true"
                className={`relative flex size-16 shrink-0 items-center justify-center rounded-full lg:size-24 ${
                  i === last ? "bg-orange" : "bg-red"
                }`}
              >
                <Image src={step.iconSrc} alt="" width={48} height={48} className="size-8 object-contain lg:size-11" />
              </span>
              <div>
                <span aria-hidden="true" className="block font-headline text-3xl italic text-orange lg:mt-6 lg:text-4xl">
                  {step.number}
                </span>
                <h3 className="mt-2 text-lg font-semibold sm:text-xl">
                  <span className="sr-only">Paso {step.number}: </span>
                  {step.title}
                </h3>
                <p className="mt-2 text-grafito-soft">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
