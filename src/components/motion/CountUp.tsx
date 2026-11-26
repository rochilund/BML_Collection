"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Número que cuenta desde 0 hasta `to` cuando aparece en pantalla.
 * Sin JavaScript o con "reducir movimiento" activado se muestra el número final directamente.
 */
export function CountUp({ to, prefix = "", duration = 1600 }: { to: number; prefix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(to);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let fallback = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min((now - start) / duration, 1);
          setValue(Math.round((1 - Math.pow(1 - progress, 3)) * to));
          if (progress < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
        // Por si el navegador pausa la animación (pestaña en segundo plano): asegura el número final
        fallback = window.setTimeout(() => setValue(to), duration + 300);
      },
      { threshold: 0.5 },
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      clearTimeout(fallback);
    };
  }, [to, duration]);

  return (
    <>
      {/* Los lectores de pantalla leen el número final, no la cuenta */}
      <span className="sr-only">
        {prefix}
        {to}
      </span>
      <span ref={ref} aria-hidden="true">
        {prefix}
        {value}
      </span>
    </>
  );
}
