"use client";

import { useEffect, useRef, useState } from "react";
import type * as LogoPaths from "./logo-paths";

/**
 * Animación de apertura (solo la primera visita de la sesión).
 *
 * Cómo funciona:
 * - Un script en el <head> (layout.tsx) agrega la clase `intro-active` al <html> antes de pintar, si es la
 *   primera visita de la sesión y no está activado "reducir movimiento". Con esa clase, la capa blanca tapa
 *   la página, se bloquea el scroll y se oculta el logo del header (globals.css).
 * - La página se renderiza normal por debajo desde el primer momento: la intro es solo una capa visual.
 * - Los trazados del logo (70 KB) se cargan solo cuando la intro se reproduce.
 * - Al final, el logo viaja hasta el logo del header (técnica FLIP), la capa blanca se retira en diagonal,
 *   se quita la clase y el logo real del header queda en el mismo lugar.
 * - Un clic, una tecla o un scroll saltean directo al viaje final, en versión rápida.
 */

const STORAGE_KEY = "bml-intro-visto";

/** viewBox del logo del header (public/brand/logo.svg): el destino del viaje se calcula con este recorte. */
const HEADER_LOGO_VIEWBOX = { x: 110, y: 392, width: 856, height: 300 };

const EASE_FLIGHT = "cubic-bezier(0.65, 0, 0.35, 1)";

/* Tiempos de la secuencia (ms) */
const T = {
  petals: { delay: 200, duration: 800 },
  word: { delay: 900, duration: 500 },
  tagline: { delay: 1200, duration: 500 },
  pulse: { delay: 1700, duration: 800 },
  flight: { delay: 2500, duration: 800 },
  skipFlight: 400,
};

type Art = typeof LogoPaths;

export function SplashIntro() {
  const [phase, setPhase] = useState<"pending" | "playing" | "done">("pending");
  const [art, setArt] = useState<Art | null>(null);

  const bgRef = useRef<HTMLDivElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const petalsRef = useRef<SVGSVGElement>(null);
  const stopRef = useRef<SVGStopElement>(null);
  const wordRef = useRef<SVGGElement>(null);
  const tagRefs = useRef<(SVGGElement | null)[]>([]);

  // 1. ¿Hay que reproducir la intro? Lo decidió el script del <head> con la clase intro-active
  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains("intro-active")) {
      setPhase("done");
      return;
    }
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      /* sin sessionStorage: la intro se verá en cada carga, sin romper nada */
    }
    let cancelled = false;
    import("./logo-paths")
      .then((m) => {
        if (cancelled) return;
        setArt(m);
        setPhase("playing");
      })
      .catch(() => {
        // Si no cargan los trazados, se quita la intro y se ve la página
        root.classList.remove("intro-active");
        setPhase("done");
      });
    return () => {
      cancelled = true;
    };
  }, []);

  // 2. Secuencia de animación
  useEffect(() => {
    if (phase !== "playing" || !art) return;
    const root = document.documentElement;
    const box = boxRef.current;
    const bg = bgRef.current;
    const petals = petalsRef.current;
    const stop = stopRef.current;
    const word = wordRef.current;
    const tags = tagRefs.current.filter(Boolean) as SVGGElement[];
    if (!box || !bg || !petals || !stop || !word) return;

    const { LOGO_VIEWBOX, PETAL_GRADIENT } = art;
    const animations: Animation[] = [];
    const timers: number[] = [];
    let raf = 0;
    let flying = false;

    // Escala del logo centrado: px de pantalla por unidad del SVG
    const pxPerUnit = box.getBoundingClientRect().width / LOGO_VIEWBOX.width;

    // Paso 2: el círculo de pétalos se completa en sentido horario (máscara cónica)
    animations.push(
      petals.animate([{ "--intro-angle": "0deg" }, { "--intro-angle": "370deg" }] as Keyframe[], {
        delay: T.petals.delay,
        duration: T.petals.duration,
        easing: "ease-in-out",
        fill: "both",
      }),
    );

    // Paso 3: "bml" aparece y sube 12 px
    const rise = 12 / pxPerUnit;
    animations.push(
      word.animate(
        [
          { opacity: 0, transform: `translateY(${rise}px)` },
          { opacity: 1, transform: "translateY(0)" },
        ],
        { delay: T.word.delay, duration: T.word.duration, easing: "ease-out", fill: "both" },
      ),
    );

    // Paso 4: "Collection Services" aparece mientras las letras se juntan hacia el centro de la palabra
    const boxes = tags.map((g) => g.getBBox());
    const left = Math.min(...boxes.map((b) => b.x));
    const right = Math.max(...boxes.map((b) => b.x + b.width));
    const center = (left + right) / 2;
    tags.forEach((g, i) => {
      const b = boxes[i];
      const dx = (b.x + b.width / 2 - center) * 0.1;
      animations.push(
        g.animate(
          [
            { opacity: 0, transform: `translateX(${dx}px)` },
            { opacity: 1, transform: "translateX(0)" },
          ],
          { delay: T.tagline.delay, duration: T.tagline.duration, easing: "ease-out", fill: "both" },
        ),
      );
    });

    // Paso 5: pulso leve del círculo + el naranja del degradado se expande y vuelve
    animations.push(
      petals.animate([{ transform: "scale(1)" }, { transform: "scale(1.02)" }, { transform: "scale(1)" }], {
        delay: T.pulse.delay,
        duration: T.pulse.duration,
        easing: "ease-in-out",
      }),
    );
    const start = performance.now();
    const pulseGradient = (now: number) => {
      const t = (now - start - T.pulse.delay) / T.pulse.duration;
      if (t >= 1) {
        stop.setAttribute("offset", String(PETAL_GRADIENT.orangeOffset));
        return;
      }
      if (t > 0) {
        // Curva suave de ida y vuelta: .28 → .55 → .28
        const offset = PETAL_GRADIENT.orangeOffset + (0.55 - PETAL_GRADIENT.orangeOffset) * Math.sin(Math.PI * t);
        stop.setAttribute("offset", offset.toFixed(4));
      }
      raf = requestAnimationFrame(pulseGradient);
    };
    raf = requestAnimationFrame(pulseGradient);

    // Paso 6: viaje al logo del header (FLIP) y retiro del fondo en diagonal
    const flight = (duration: number) => {
      if (flying) return;
      flying = true;
      timers.forEach(clearTimeout);
      cancelAnimationFrame(raf);
      animations.forEach((a) => a.finish());
      stop.setAttribute("offset", String(PETAL_GRADIENT.orangeOffset));

      const headerImg = document.querySelector<HTMLElement>("[data-header-logo] img");
      const from = box.getBoundingClientRect();
      let transform = "translate(0px, 0px) scale(0.2)";
      if (headerImg) {
        // El logo del header usa otro recorte (viewBox): se ubica el contenido del logo dentro de su caja
        const h = headerImg.getBoundingClientRect();
        const s = h.width / HEADER_LOGO_VIEWBOX.width;
        const toLeft = h.left + (LOGO_VIEWBOX.x - HEADER_LOGO_VIEWBOX.x) * s;
        const toTop = h.top + (LOGO_VIEWBOX.y - HEADER_LOGO_VIEWBOX.y) * s;
        const scale = (LOGO_VIEWBOX.width * s) / from.width;
        transform = `translate(${toLeft - from.left}px, ${toTop - from.top}px) scale(${scale})`;
      }

      const move = box.animate([{ transform: "translate(0px, 0px) scale(1)" }, { transform }], {
        duration,
        easing: EASE_FLIGHT,
        fill: "forwards",
      });
      bg.animate([{ clipPath: "polygon(0 0, 200% 0, 0 200%)" }, { clipPath: "polygon(0 0, 0 0, 0 0)" }], {
        duration,
        easing: EASE_FLIGHT,
        fill: "forwards",
      });

      move.finished.then(() => {
        // El logo del header aparece exactamente debajo del logo animado; recién después se desmonta la intro
        root.classList.remove("intro-active");
        requestAnimationFrame(() => setPhase("done"));
      });
    };
    timers.push(window.setTimeout(() => flight(T.flight.duration), T.flight.delay));

    // Saltear: clic, tecla o scroll
    const skip = () => flight(T.skipFlight);
    const events = ["pointerdown", "keydown", "wheel", "touchstart"] as const;
    events.forEach((e) => window.addEventListener(e, skip, { passive: true }));

    return () => {
      events.forEach((e) => window.removeEventListener(e, skip));
      timers.forEach(clearTimeout);
      cancelAnimationFrame(raf);
    };
  }, [phase, art]);

  if (phase === "done") return null;

  // Posición del centro de los pétalos dentro del recorte (para la máscara cónica y el pulso)
  const vb = art?.LOGO_VIEWBOX;
  const g = art?.PETAL_GRADIENT;
  const origin = vb && g ? `${((g.cx - vb.x) / vb.width) * 100}% ${((g.cy - vb.y) / vb.height) * 100}%` : "50% 50%";
  const mask = `conic-gradient(from 0deg at ${origin}, #000 calc(var(--intro-angle) - 10deg), transparent var(--intro-angle))`;

  return (
    <div aria-hidden="true" className="intro-layer fixed inset-0 z-[100]">
      {/* Fondo blanco: se retira en diagonal hacia el ángulo superior izquierdo */}
      <div ref={bgRef} className="absolute inset-0 bg-white" />

      <div className="absolute inset-0 flex items-center justify-center">
        {art && vb && g && (
          // Logo centrado: 560 px en escritorio, como máximo el 70 % del ancho en celular
          <div
            ref={boxRef}
            className="relative w-[min(560px,70vw)]"
            style={{ aspectRatio: `${vb.width} / ${vb.height}`, transformOrigin: "0 0" }}
          >
            {/* Signo: 18 pétalos, revelados por la máscara cónica */}
            <svg
              ref={petalsRef}
              viewBox={`${vb.x} ${vb.y} ${vb.width} ${vb.height}`}
              className="absolute inset-0 size-full overflow-visible"
              style={{
                ["--intro-angle" as string]: "0deg",
                maskImage: mask,
                WebkitMaskImage: mask,
                transformOrigin: origin,
              }}
            >
              <defs>
                <radialGradient id="intro-petal-gradient" cx={g.cx} cy={g.cy} fx={g.cx} fy={g.cy} r={g.r} gradientUnits="userSpaceOnUse">
                  <stop ref={stopRef} offset={g.orangeOffset} stopColor={g.orange} />
                  <stop offset="1" stopColor={g.red} />
                </radialGradient>
              </defs>
              {art.PETALS.map((d, i) => (
                <path key={i} d={d} fill="url(#intro-petal-gradient)" />
              ))}
            </svg>

            {/* "bml" y "Collection Services" */}
            <svg viewBox={`${vb.x} ${vb.y} ${vb.width} ${vb.height}`} className="absolute inset-0 size-full overflow-visible">
              <g ref={wordRef} style={{ opacity: 0 }}>
                {art.WORDMARK.map((d, i) => (
                  <path key={i} d={d} fill="#a60303" />
                ))}
              </g>
              {art.TAGLINE.map((d, i) => (
                <g
                  key={i}
                  ref={(el) => {
                    tagRefs.current[i] = el;
                  }}
                  style={{ opacity: 0 }}
                >
                  <path d={d} fill="#353333" />
                </g>
              ))}
            </svg>
          </div>
        )}
      </div>
    </div>
  );
}
