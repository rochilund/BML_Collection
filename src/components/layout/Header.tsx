"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { mainNav, quoteHref, ui, type NavItem } from "@/content/site";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

/** Un ítem con submenú está activo cuando se está en alguna de sus páginas. */
function isItemActive(pathname: string, item: NavItem) {
  if (item.activePaths?.some((p) => pathname.startsWith(p))) return true;
  return item.children?.length ? item.children.some((c) => pathname.startsWith(c.href)) : isActive(pathname, item.href);
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [submenuOpen, setSubmenuOpen] = useState(false);
  const [mobileSubmenuOpen, setMobileSubmenuOpen] = useState(false);
  const submenuRef = useRef<HTMLLIElement>(null);

  // Cierra los menús al cambiar de página
  useEffect(() => {
    setOpen(false);
    setSubmenuOpen(false);
  }, [pathname]);

  // Submenú de escritorio: se cierra con Escape o con un clic afuera
  useEffect(() => {
    if (!submenuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSubmenuOpen(false);
    const onClick = (e: MouseEvent) => {
      if (!submenuRef.current?.contains(e.target as Node)) setSubmenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, [submenuOpen]);

  // Sombra sutil cuando la página se desplaza
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Con el menú abierto: bloquea el scroll de fondo y permite cerrar con Escape
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header
      // Fondo sólido: un backdrop-blur acá encerraría al menú mobile (position: fixed) dentro del header
      className={`sticky top-0 z-50 bg-white transition-shadow ${
        scrolled ? "shadow-[0_1px_0_0_rgb(35_35_35/0.08)]" : ""
      }`}
    >
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-red focus:px-4 focus:py-2 focus:text-white"
      >
        {ui.skipToContent}
      </a>

      <Container className="flex h-20 items-center justify-between gap-6">
        <Logo header />

        {/* Navegación de escritorio */}
        <nav aria-label="Navegación principal" className="hidden xl:block">
          <ul className="flex items-center gap-7">
            {mainNav.map((item) => {
              const active = isItemActive(pathname, item);
              const linkClasses = `relative flex items-center gap-1 py-2 text-sm font-medium transition-colors hover:text-red ${
                active
                  ? "text-red after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-red"
                  : "text-grafito"
              }`;

              // Servicios: submenú simple con las páginas de servicio
              if (item.children?.length) {
                return (
                  // Se abre con un clic (o Enter): así funciona igual con mouse, teclado y pantallas táctiles
                  <li key={item.href} ref={submenuRef} className="relative">
                    <button
                      type="button"
                      aria-expanded={submenuOpen}
                      aria-controls="submenu-servicios"
                      onClick={() => setSubmenuOpen((v) => !v)}
                      className={linkClasses}
                    >
                      {item.label}
                      <ChevronDown
                        size={16}
                        strokeWidth={2}
                        aria-hidden="true"
                        className={`transition-transform ${submenuOpen ? "rotate-180" : ""}`}
                      />
                    </button>
                    <div id="submenu-servicios" hidden={!submenuOpen} className="absolute left-1/2 top-full -translate-x-1/2 pt-3">
                      <ul className="w-64 rounded-2xl border border-grafito/10 bg-white p-2 shadow-xl shadow-grafito/10">
                        {item.children.map((child) => {
                          const childActive = pathname.startsWith(child.href);
                          return (
                            <li key={child.href}>
                              <Link
                                href={child.href}
                                aria-current={childActive ? "page" : undefined}
                                className={`block rounded-xl px-4 py-3 text-sm font-medium transition-colors hover:bg-light-grey hover:text-red ${
                                  childActive ? "text-red" : "text-grafito"
                                }`}
                              >
                                {child.label}
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </li>
                );
              }

              return (
                <li key={item.href}>
                  <Link href={item.href} aria-current={active ? "page" : undefined} className={linkClasses}>
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <ButtonLink href={quoteHref(pathname)}>{ui.quoteCta}</ButtonLink>
          </div>

          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full text-grafito hover:bg-light-grey xl:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={24} strokeWidth={1.5} /> : <Menu size={24} strokeWidth={1.5} />}
          </button>
        </div>
      </Container>

      {/* Menú mobile */}
      <div
        id="menu-mobile"
        hidden={!open}
        className="fixed inset-x-0 bottom-0 top-20 overflow-y-auto border-t border-grafito/10 bg-white xl:hidden"
      >
        <Container className="py-6">
          <nav aria-label="Navegación principal (mobile)">
            <ul className="divide-y divide-grafito/10">
              {mainNav.map((item) => {
                const active = isItemActive(pathname, item);

                // Servicios: se despliega dentro del menú
                if (item.children?.length) {
                  return (
                    <li key={item.href}>
                      <button
                        type="button"
                        aria-expanded={mobileSubmenuOpen}
                        aria-controls="submenu-servicios-mobile"
                        onClick={() => setMobileSubmenuOpen((v) => !v)}
                        className={`flex w-full items-center justify-between py-4 text-left font-headline text-2xl ${
                          active ? "text-red" : "text-grafito"
                        }`}
                      >
                        {item.label}
                        <ChevronDown
                          size={24}
                          strokeWidth={1.5}
                          aria-hidden="true"
                          className={`transition-transform ${mobileSubmenuOpen ? "rotate-180" : ""}`}
                        />
                      </button>
                      <ul id="submenu-servicios-mobile" hidden={!mobileSubmenuOpen} className="space-y-1 pb-4 pl-4">
                        {item.children.map((child) => {
                          const childActive = pathname.startsWith(child.href);
                          return (
                            <li key={child.href}>
                              <Link
                                href={child.href}
                                aria-current={childActive ? "page" : undefined}
                                onClick={() => setOpen(false)}
                                className={`block py-2 text-lg font-medium ${childActive ? "text-red" : "text-grafito-soft"}`}
                              >
                                {child.label}
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </li>
                  );
                }

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setOpen(false)}
                      className={`block py-4 font-headline text-2xl ${active ? "text-red" : "text-grafito"}`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <div className="mt-8 sm:hidden">
            <ButtonLink href={quoteHref(pathname)} onClick={() => setOpen(false)} className="w-full">
              {ui.quoteCta}
            </ButtonLink>
          </div>
        </Container>
      </div>
    </header>
  );
}
