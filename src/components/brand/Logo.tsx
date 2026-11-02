import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";

/** Logo horizontal. `light` usa la versión con letras blancas para fondos oscuros. */
export function Logo({ light = false, className = "" }: { light?: boolean; className?: string }) {
  return (
    <Link href="/" className={`inline-flex shrink-0 ${className}`} aria-label={`${site.name} — Inicio`}>
      <Image
        src={light ? "/brand/logo-blanco.svg" : "/brand/logo.svg"}
        alt={site.name}
        width={856}
        height={300}
        priority={!light}
        className="h-11 w-auto sm:h-12"
      />
    </Link>
  );
}
