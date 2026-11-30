/**
 * Recuadro con capacidades en grilla 2 × 2 (diseño de referencia del cliente):
 * etiqueta con punto naranja, barrita roja sobre cada título y separadores de puntos.
 * Solo con borde de color, sin relleno rojo (indicado por el cliente: el rojo pleno era muy invasivo).
 */
export function CapabilitiesPanel({
  id,
  eyebrow,
  title,
  lead,
  items,
}: {
  id: string;
  eyebrow: string;
  title: string;
  /** Texto opcional debajo del título */
  lead?: string;
  items: { title: string; text: string }[];
}) {
  return (
    <div data-reveal className="rounded-3xl border-2 border-accent/70 bg-white px-6 py-10 sm:px-10 lg:px-14 lg:py-14">
      <p className="flex items-center gap-3 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-accent-text">
        <span aria-hidden="true" className="size-2 rounded-full bg-orange" />
        {eyebrow}
      </p>
      <h2 id={id} className="mt-5 max-w-3xl text-3xl font-medium text-balance sm:text-4xl">
        {title}
      </h2>
      {lead && <p className="mt-5 max-w-3xl text-lg text-grafito-soft">{lead}</p>}

      <ul className="mt-10 grid sm:grid-cols-2">
        {items.map((item, i) => {
          // Separadores de puntos. Celular: una línea entre cada ítem.
          // Desde tablet (2 columnas): línea horizontal bajo la primera fila y vertical entre columnas.
          const isLast = i === items.length - 1;
          const firstRow = i < 2;
          const hasSecondRow = items.length > 2;
          const leftColumn = i % 2 === 0;
          const classes = [
            "border-dotted border-grafito/30 py-8 first:pt-0",
            isLast ? "" : "border-b-2",
            // La línea horizontal solo va si hay una segunda fila debajo
            firstRow ? (hasSecondRow ? "sm:pt-0" : "sm:border-b-0 sm:py-0") : "sm:border-b-0 sm:pb-0",
            leftColumn ? "sm:border-r-2 sm:pr-10" : "sm:pl-10",
          ].join(" ");
          return (
            <li key={item.title} className={classes}>
              <span aria-hidden="true" className="block h-1 w-8 rounded-full bg-accent" />
              <h3 className="mt-4 text-2xl font-medium">{item.title}</h3>
              <p className="mt-2 text-grafito-soft">{item.text}</p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
