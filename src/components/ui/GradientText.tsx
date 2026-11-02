import type { ReactNode } from "react";

/** Texto con el degradé de marca (rojo → naranja). Solo para títulos grandes. */
export function GradientText({ children }: { children: ReactNode }) {
  return (
    <span className="bg-linear-to-r from-red to-orange bg-clip-text text-transparent [-webkit-box-decoration-break:clone] [box-decoration-break:clone]">
      {children}
    </span>
  );
}
