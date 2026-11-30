/** Paso de una secuencia (etapas, pasos de un proceso). */
export type Step = { title: string; text: string };

/**
 * Etapas o secuencia: versión simplificada de "Cómo trabajamos", solo con números (sin íconos ni círculos).
 * En escritorio, horizontal y unida por una línea; en celular, vertical.
 */
export function StepSequence({ steps }: { steps: Step[] }) {
  return (
    // Celular: 1 columna. Tablet: 2 (o 3 si son 3 etapas). Escritorio: todas en una fila.
    <ol
      className={`grid gap-10 sm:grid-cols-2 md:gap-8 ${
        steps.length === 3 ? "md:grid-cols-3" : steps.length >= 4 ? "lg:grid-cols-4" : ""
      }`}
    >
      {steps.map((step, i) => {
        const number = String(i + 1).padStart(2, "0");
        return (
          <li key={step.title} data-reveal data-reveal-delay={i * 150}>
            <span aria-hidden="true" className="block font-headline text-5xl text-orange lg:text-6xl">
              {number}
            </span>
            {/* Punto + línea (también en la última etapa, indicado por el cliente) */}
            <span aria-hidden="true" className="mt-5 flex items-center gap-3">
              <span className="size-2.5 shrink-0 rounded-full bg-accent" />
              <span className="h-px flex-1 bg-grafito/20" />
            </span>
            <h3 className="mt-5 text-xl font-semibold">
              <span className="sr-only">{`Etapa ${number}: `}</span>
              {step.title}
            </h3>
            <p className="mt-2 text-grafito-soft">{step.text}</p>
          </li>
        );
      })}
    </ol>
  );
}
