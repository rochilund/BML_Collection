"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Tiempo de la transición de aparición (globals.css) más un margen. */
const REVEAL_MS = 1300;

/**
 * Hace aparecer los elementos marcados con data-reveal cuando entran en pantalla.
 * Para escalonar una lista, cada elemento puede llevar data-reveal-delay (en milisegundos).
 * Va una sola vez en el layout y vuelve a buscar elementos en cada cambio de página.
 */
export function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const done = (el: HTMLElement) => {
      // Al terminar se quita la marca: así los efectos al pasar el mouse usan sus propias transiciones
      el.removeAttribute("data-reveal");
      el.classList.remove("is-visible");
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      elements.forEach(done);
      return;
    }

    const timers: number[] = [];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          observer.unobserve(el);
          const delay = Number(el.dataset.revealDelay ?? 0);
          timers.push(window.setTimeout(() => el.classList.add("is-visible"), delay));
          timers.push(window.setTimeout(() => done(el), delay + REVEAL_MS));
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    elements.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
      timers.forEach(clearTimeout);
    };
  }, [pathname]);

  return null;
}
