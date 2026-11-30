import type { ReactNode } from "react";
import { Eyebrow } from "@/components/ui/Eyebrow";

/** Encabezado de sección de las páginas de servicio: etiqueta, H2 y bajada debajo. */
export function SectionHeading({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string;
  /** Etiqueta opcional sobre el título */
  eyebrow?: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <div data-reveal className="max-w-3xl">
      {eyebrow && <Eyebrow className="mb-5">{eyebrow}</Eyebrow>}
      <h2 id={id} className="text-3xl font-medium text-balance sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {children && <div className="mt-6 space-y-4 text-lg text-grafito-soft">{children}</div>}
    </div>
  );
}
