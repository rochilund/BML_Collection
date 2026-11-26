import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "outline" | "light" | "outline-light";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-[color,background-color,border-color,translate,box-shadow] duration-200 hover:-translate-y-0.5 active:translate-y-0 motion-reduce:hover:translate-y-0";

const variants: Record<Variant, string> = {
  // Rojo de marca: contraste 8:1 con texto blanco
  primary: "bg-red text-white hover:bg-grafito",
  outline: "border border-grafito/25 text-grafito hover:border-red hover:text-red",
  // Para usar sobre fondos oscuros o rojos
  light: "bg-white text-red hover:bg-light-grey",
  "outline-light": "border border-white/50 text-white hover:border-white hover:bg-white/10",
};

export function buttonClasses(variant: Variant = "primary", className = "") {
  return `${base} ${variants[variant]} ${className}`;
}

type ButtonLinkProps = ComponentProps<typeof Link> & { variant?: Variant; children: ReactNode };

export function ButtonLink({ variant = "primary", className = "", children, ...props }: ButtonLinkProps) {
  return (
    <Link className={buttonClasses(variant, className)} {...props}>
      {children}
    </Link>
  );
}
