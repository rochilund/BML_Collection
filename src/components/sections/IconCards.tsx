import Image from "next/image";
import type { IconItem } from "@/content/company";

/**
 * Tarjetas gris claro con ícono de la diseñadora, título y texto.
 * Con 5 tarjetas quedan 3 arriba y 2 centradas abajo.
 */
export function IconCards({ items }: { items: IconItem[] }) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
      {items.map((item, i) => (
        <li
          key={item.title}
          data-reveal
          data-reveal-delay={i * 100}
          className={`rounded-3xl bg-light-grey p-8 transition-[translate,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-grafito/10 lg:col-span-2 ${
            items.length === 5 && i === 3 ? "lg:col-start-2" : ""
          } ${
            items.length === 5 && i === 4
              ? "sm:col-span-2 sm:mx-auto sm:max-w-[calc(50%-0.625rem)] lg:mx-0 lg:max-w-none"
              : ""
          }`}
        >
          <Image src={item.iconSrc} alt="" width={56} height={56} className="size-14 object-contain" />
          <h3 className="mt-6 text-xl font-semibold">{item.title}</h3>
          <p className="mt-3 text-grafito-soft">
            {item.bold && <strong className="font-semibold text-grafito">{item.bold}</strong>}
            {item.text}
          </p>
        </li>
      ))}
    </ul>
  );
}
