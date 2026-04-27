"use client";

import { useEffect, useState } from "react";

const sections = [
  { id: "hero", label: "Inicio" },
  { id: "problema", label: "Problema" },
  { id: "mercado", label: "Mercado" },
  { id: "solucion", label: "Solución" },
  { id: "modulos", label: "Módulos" },
  { id: "antes-despues", label: "Antes / Después" },
  { id: "diferencial", label: "Diferencial" },
  { id: "roadmap", label: "Roadmap" },
  { id: "stack", label: "Stack" },
  { id: "mi-aporte", label: "Mi aporte" },
  { id: "vision", label: "Visión" },
];

export function DotNav() {
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) setActive(s.id);
          });
        },
        { threshold: 0.4 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const idx = sections.findIndex((s) => s.id === active);
      if (idx === -1) return;
      let nextIdx = idx;
      if (
        e.key === "ArrowDown" ||
        e.key === "PageDown" ||
        e.key === " " ||
        e.key === "ArrowRight"
      ) {
        e.preventDefault();
        nextIdx = Math.min(sections.length - 1, idx + 1);
      } else if (
        e.key === "ArrowUp" ||
        e.key === "PageUp" ||
        e.key === "ArrowLeft"
      ) {
        e.preventDefault();
        nextIdx = Math.max(0, idx - 1);
      } else if (e.key === "Home") {
        e.preventDefault();
        nextIdx = 0;
      } else if (e.key === "End") {
        e.preventDefault();
        nextIdx = sections.length - 1;
      }
      if (nextIdx !== idx) {
        document
          .getElementById(sections[nextIdx].id)
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  return (
    <nav
      aria-label="Navegación de secciones"
      className="fixed right-4 md:right-6 top-1/2 -translate-y-1/2 z-50 hidden md:flex flex-col gap-3"
    >
      {sections.map((s) => {
        const isActive = active === s.id;
        return (
          <a
            key={s.id}
            href={`#${s.id}`}
            aria-label={s.label}
            className="group relative flex items-center justify-end h-3"
          >
            <span
              className={`absolute right-6 mr-2 px-2 py-0.5 rounded text-[10px] font-mono uppercase tracking-wider whitespace-nowrap transition-opacity ${
                isActive
                  ? "opacity-100 text-accent"
                  : "opacity-0 group-hover:opacity-100 text-muted"
              }`}
            >
              {s.label}
            </span>
            <span
              className={`block rounded-full transition-all ${
                isActive
                  ? "w-3 h-3 bg-accent"
                  : "w-1.5 h-1.5 bg-muted-2 group-hover:bg-foreground"
              }`}
            />
          </a>
        );
      })}
    </nav>
  );
}
