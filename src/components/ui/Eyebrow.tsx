import type { ReactNode } from "react";

/** Etiqueta chica sobre los títulos: línea corta + texto en mayúsculas. */
export function Eyebrow({
  children,
  light = false,
  as: Tag = "p",
  className = "",
  id,
}: {
  children: ReactNode;
  light?: boolean;
  /** Usar "h2" o "h3" cuando la etiqueta es el título de la sección (por ejemplo, Misión y Visión) */
  as?: "p" | "h2" | "h3";
  className?: string;
  id?: string;
}) {
  return (
    <Tag
      id={id}
      className={`flex items-center gap-3 font-sans text-xs font-semibold uppercase tracking-[0.2em] ${
        light ? "text-white" : "text-accent-text"
      } ${className}`}
    >
      {/* Rojo en todo el sitio; naranja dentro de .accent-orange (ver globals.css) */}
      <span aria-hidden="true" className={`h-0.5 w-6 rounded-full ${light ? "bg-orange" : "bg-accent"}`} />
      {children}
    </Tag>
  );
}
