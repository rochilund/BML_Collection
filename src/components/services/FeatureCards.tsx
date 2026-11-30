import Image from "next/image";

export type FeatureCard = { title: string; text: string; iconSrc: string };

/**
 * Tarjetas con ícono: mismo diseño que las de la página de Tecnología, para que ambas páginas dialoguen.
 * Íconos rojos lisos de la diseñadora.
 * Con 3 tarjetas van en tres columnas y el ícono pasa arriba del texto, para que no queden angostas.
 */
export function FeatureCards({ items }: { items: FeatureCard[] }) {
  const three = items.length === 3;

  return (
    <ul className={`grid gap-6 md:grid-cols-2 ${three ? "lg:grid-cols-3" : ""}`}>
      {items.map((item, i) => (
        <li
          key={item.title}
          data-reveal
          data-reveal-delay={(i % (three ? 3 : 2)) * 120}
          className={`flex gap-6 rounded-3xl border border-grafito/10 bg-white p-6 sm:p-8 ${three ? "lg:flex-col" : ""} ${
            // Con 3 en tablet (2 columnas), la última ocupa el ancho completo
            three && i === 2 ? "md:col-span-2 lg:col-span-1" : ""
          }`}
        >
          <span
            aria-hidden="true"
            className="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-light-grey sm:size-20"
          >
            <Image src={item.iconSrc} alt="" width={48} height={48} className="size-8 object-contain sm:size-10" />
          </span>
          <div>
            <h3 className="font-sans text-xl font-semibold text-red">{item.title}</h3>
            <p className="mt-2 text-grafito-soft">{item.text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
