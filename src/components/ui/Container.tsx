import type { ReactNode } from "react";

/** Ancho máximo y márgenes laterales comunes a todas las secciones. */
export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12 ${className}`}>{children}</div>;
}
