import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";

/**
 * Logo horizontal. `light` usa la versión con letras blancas para fondos oscuros.
 * `header`: marca el logo del header, destino de la animación de apertura (SplashIntro).
 */
export function Logo({ light = false, header = false, className = "" }: { light?: boolean; header?: boolean; className?: string }) {
  return (
    <Link
      href="/"
      className={`inline-flex shrink-0 ${className}`}
      aria-label={`${site.name} — Inicio`}
      data-header-logo={header ? "" : undefined}
    >
      <Image
        src={light ? "/brand/logo-blanco.svg" : "/brand/logo.svg"}
        alt={site.name}
        width={856}
        height={300}
        priority={!light}
        // En el header, un poco más grande (indicado por el cliente); en el footer, el tamaño original
        className={header ? "h-12 w-auto sm:h-14" : "h-11 w-auto sm:h-12"}
      />
    </Link>
  );
}
