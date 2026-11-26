import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { memberships } from "@/content/company";

/** Membresías a ASARCOB y Latincob: título al costado y logos apilados. */
export function Memberships() {
  return (
    <section aria-labelledby="membresias-titulo" className="pt-16 lg:pt-20">
      <Container>
        <div data-reveal className="relative flex flex-col items-center gap-8 overflow-hidden rounded-3xl border border-grafito/10 p-8 text-center sm:flex-row sm:justify-center sm:gap-20 sm:p-12 sm:text-left">
          {/* Trama de rayos de la diseñadora (Brand Assets > Miselanias & Shapes > Asset 5) */}
          <Image
            src="/brand/trama-rayos.png"
            alt=""
            width={1200}
            height={1185}
            className="pointer-events-none absolute -left-[17rem] top-1/2 hidden w-[34rem] max-w-none -translate-y-1/2 lg:block"
          />
          <Image
            src="/brand/trama-rayos.png"
            alt=""
            width={1200}
            height={1185}
            className="pointer-events-none absolute -right-56 -top-48 hidden w-[24rem] max-w-none lg:block"
          />
          <h2 id="membresias-titulo" className="relative font-sans text-2xl font-semibold sm:text-3xl">
            {memberships.intro.replace(":", "")}
          </h2>
          <ul className="relative flex flex-col items-center gap-12">
            {memberships.items.map((m) => (
              <li key={m.name}>
                <Image
                  src={m.logo.src}
                  alt={m.logo.alt}
                  width={m.logo.width}
                  height={m.logo.height}
                  className={m.name === "ASARCOB" ? "h-32 w-auto sm:h-36" : "h-14 w-auto sm:h-16"}
                />
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
