"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type KeyboardEvent, type TouchEvent } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { GradientText } from "@/components/ui/GradientText";
import { HERO_ROTATION_SECONDS, HOME_H1, heroTabs } from "@/content/home-hero";
import { QUOTE_ANCHOR, ui } from "@/content/site";

/**
 * Hero de Inicio con dos tabs: Cobranzas y Contact center (indicado por el cliente).
 *
 * - Los dos paneles están siempre en el HTML (se indexan); el inactivo queda invisible.
 *   Están apilados en la misma celda de la grilla, así el alto del hero no cambia entre tabs.
 * - Patrón ARIA de tabs: tablist / tab / tabpanel, con flechas, Inicio y Fin del teclado.
 * - Rotación automática cada 7 s solo en escritorio y sin "reducir movimiento".
 *   Se pausa con el mouse encima o el foco dentro del hero (y mientras se ve la animación de apertura);
 *   se detiene para siempre si la persona elige una tab.
 * - Celular: cambio con swipe, sin rotación automática.
 */
export function HomeHero() {
  const [active, setActive] = useState(0);
  const [canAutoplay, setCanAutoplay] = useState(false);
  const [stopped, setStopped] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [introPlaying, setIntroPlaying] = useState(false);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const touchX = useRef<number | null>(null);

  // Rotación automática: escritorio y sin "reducir movimiento"
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setCanAutoplay(desktop.matches && !reduce.matches);
    update();
    desktop.addEventListener("change", update);
    reduce.addEventListener("change", update);
    return () => {
      desktop.removeEventListener("change", update);
      reduce.removeEventListener("change", update);
    };
  }, []);

  // Mientras se ve la animación de apertura, la rotación espera
  useEffect(() => {
    const root = document.documentElement;
    const update = () => setIntroPlaying(root.classList.contains("intro-active"));
    update();
    const observer = new MutationObserver(update);
    observer.observe(root, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  const autoplay = canAutoplay && !stopped;
  const paused = hovered || focused || introPlaying;

  /** Elección de la persona: cambia de tab y detiene la rotación para siempre. */
  const choose = (index: number) => {
    setActive(index);
    setStopped(true);
  };

  const onTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = heroTabs.length - 1;
    const next =
      e.key === "ArrowRight" ? (index === last ? 0 : index + 1)
      : e.key === "ArrowLeft" ? (index === 0 ? last : index - 1)
      : e.key === "Home" ? 0
      : e.key === "End" ? last
      : null;
    if (next === null) return;
    e.preventDefault();
    choose(next);
    tabRefs.current[next]?.focus();
  };

  // Swipe en celular
  const onTouchStart = (e: TouchEvent) => {
    touchX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e: TouchEvent) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    touchX.current = null;
    if (Math.abs(dx) < 50) return;
    const last = heroTabs.length - 1;
    choose(dx < 0 ? (active === last ? 0 : active + 1) : active === 0 ? last : active - 1);
  };

  return (
    <section
      aria-labelledby="hero-h1"
      // relative: la imagen de escritorio se ubica respecto de toda la sección (ancho completo a la derecha)
      className="relative overflow-hidden bg-light-grey pb-36 pt-14 lg:pb-44 lg:pt-20"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setFocused(false);
      }}
    >
      {/* Único H1 de la página, visualmente oculto (SEO) */}
      <h1 id="hero-h1" className="sr-only">
        {HOME_H1}
      </h1>

      {/* El Container no lleva "relative": así la imagen de escritorio se ubica respecto de la sección */}
      <Container className="grid items-center gap-12 lg:grid-cols-12">
        {/* Texto por encima de la imagen (z-10) */}
        <div className="relative z-10 lg:col-span-7" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
          {/* Tabs: primer elemento del bloque, en el lugar que ocupaba la etiqueta */}
          <div
            role="tablist"
            aria-label="Servicios destacados"
            className="flex animate-hero-in gap-8 motion-reduce:animate-none"
          >
            {heroTabs.map((tab, i) => {
              const selected = i === active;
              return (
                <button
                  key={tab.id}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  id={`hero-tab-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`hero-panel-${tab.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => choose(i)}
                  onKeyDown={(e) => onTabKeyDown(e, i)}
                  className={`relative pb-3 text-base font-semibold transition-colors ${
                    selected ? "text-red" : "text-grafito-soft/60 hover:text-grafito"
                  }`}
                >
                  {tab.label}
                  {/* Indicador: en la tab activa, una línea roja que se completa durante los 7 s */}
                  <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-0.5 overflow-hidden rounded-full bg-grafito/10">
                    {selected &&
                      (autoplay ? (
                        <span
                          key={`progreso-${active}`}
                          className="block h-full origin-left rounded-full bg-red"
                          style={{
                            animation: `hero-progress ${HERO_ROTATION_SECONDS}s linear forwards`,
                            animationPlayState: paused ? "paused" : "running",
                          }}
                          onAnimationEnd={() => setActive((a) => (a + 1) % heroTabs.length)}
                        />
                      ) : (
                        <span className="block h-full rounded-full bg-red" />
                      ))}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Paneles apilados en la misma celda: el alto queda fijo y el cambio es un fundido */}
          <div className="mt-6 grid animate-hero-in [animation-delay:120ms] motion-reduce:animate-none">
            {heroTabs.map((tab, i) => {
              const selected = i === active;
              return (
                <div
                  key={tab.id}
                  id={`hero-panel-${tab.id}`}
                  role="tabpanel"
                  aria-labelledby={`hero-tab-${tab.id}`}
                  className={`[grid-area:1/1] transition-[opacity,visibility] duration-300 motion-reduce:transition-none ${
                    selected ? "visible opacity-100" : "invisible opacity-0"
                  }`}
                >
                  <h2 className="text-5xl font-normal leading-[1.05] tracking-tight sm:text-6xl xl:text-display">
                    {tab.title.lead} <GradientText>{tab.title.highlight}</GradientText>
                  </h2>

                  {/* Proof points: texto con tilde, sin borde ni fondo, para que no se confundan con botones */}
                  <ul className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-7 sm:gap-y-3">
                    {tab.chips.map((chip) => (
                      <li key={chip} className="inline-flex items-center gap-2.5 text-lg font-medium text-grafito">
                        <span aria-hidden="true" className="flex size-6 shrink-0 items-center justify-center rounded-full bg-red/10">
                          <Check size={15} strokeWidth={3} className="text-red" />
                        </span>
                        {chip}
                      </li>
                    ))}
                  </ul>

                  {/* Dos columnas iguales: el segundo botón tiene el mismo ancho que el primero (indicado por el cliente).
                      En celular, uno debajo del otro y a lo ancho */}
                  <div className="mt-9 grid w-full gap-3 sm:w-fit sm:grid-cols-2">
                    {/* CTA principal: igual en las dos tabs */}
                    <ButtonLink href={QUOTE_ANCHOR}>
                      {ui.quoteCta} <ArrowUpRight size={18} aria-hidden="true" />
                    </ButtonLink>
                    <ButtonLink href={tab.cta.href} variant="outline">
                      {tab.cta.label}
                      {/* Los dos botones dicen "Conocé más": para lectores de pantalla se aclara de qué */}
                      <span className="sr-only"> sobre {tab.label}</span>
                      <ArrowUpRight size={18} aria-hidden="true" />
                    </ButtonLink>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/*
          Imagen de cada tab, apiladas con fundido.
          - Escritorio: ocupa toda la altura del hero y desde el 40 % del ancho hasta el borde derecho de la pantalla,
            con un degradé del gris del fondo hacia la imagen para que el texto se lea bien.
          - Celular: debajo del contenido, con bordes redondeados.
        */}
        <div className="lg:col-span-5">
          <div className="relative aspect-[4/3] animate-hero-image overflow-hidden rounded-3xl shadow-xl shadow-grafito/10 motion-reduce:animate-none lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[60%] lg:rounded-none lg:shadow-none">
            {heroTabs.map((tab, i) => (
              <Image
                key={tab.id}
                src={tab.image.src}
                alt={tab.image.alt}
                fill
                // La primera tab es la que se ve al cargar
                priority={i === 0}
                loading={i === 0 ? undefined : "eager"}
                sizes="(min-width: 1024px) 60vw, 100vw"
                className={`object-cover transition-opacity duration-300 motion-reduce:transition-none ${
                  i === active ? "opacity-100" : "opacity-0"
                }`}
                style={{ objectPosition: tab.image.position ?? "center" }}
                aria-hidden={i === active ? undefined : true}
              />
            ))}
            {/* Degradé (solo escritorio): gris del fondo a la izquierda → imagen a la derecha */}
            <div
              aria-hidden="true"
              className="absolute inset-0 hidden bg-linear-to-r from-light-grey via-light-grey/70 via-30% to-transparent to-65% lg:block"
            />
            {/* Y abajo, para que la tarjeta "Quiénes somos" apoye sobre un fondo parejo */}
            <div aria-hidden="true" className="absolute inset-x-0 bottom-0 hidden h-40 bg-linear-to-t from-light-grey to-transparent lg:block" />
          </div>
        </div>
      </Container>
    </section>
  );
}
