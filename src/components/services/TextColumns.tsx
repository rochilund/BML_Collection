import { VerticalAccentLine } from "@/components/services/VerticalAccentLine";

/** Ítem de texto: título y párrafo. `id` permite enlazarlo directo desde otra página. */
export type TextColumn = { id?: string; title: string; text: string };

/**
 * Ítems en columnas, sin numeración (indicado por el cliente: la enumeración es un recurso muy usado).
 * Cada ítem lleva el Vector 48 en vertical al costado. Con 3 ítems, van en tres columnas en escritorio.
 */
export function TextColumns({ items }: { items: TextColumn[] }) {
  return (
    <ul className={`grid gap-10 md:grid-cols-2 md:gap-12 ${items.length === 3 ? "lg:grid-cols-3 lg:gap-10" : ""}`}>
      {items.map((item, i) => (
        <li key={item.title} id={item.id} data-reveal data-reveal-delay={i * 120} className="flex gap-5">
          <VerticalAccentLine />
          <div>
            <h3 className="font-sans text-2xl font-semibold text-accent">{item.title}</h3>
            <p className="mt-3 text-lg text-grafito-soft">{item.text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
