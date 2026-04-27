"use client";

import { Section, Eyebrow } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { FileText, MessageCircle, Camera, Eye } from "lucide-react";

const dolores = [
  {
    icon: FileText,
    title: "Planillas sueltas",
    desc: "Excels que cada vendedor copia, modifica y desactualiza por su cuenta.",
  },
  {
    icon: MessageCircle,
    title: "Cotizaciones por WhatsApp",
    desc: "Disponibilidad y precios verbales. Sin trazabilidad ni historial.",
  },
  {
    icon: Camera,
    title: "Fotos perdidas en celulares",
    desc: "Cada cartel tiene fotos, pero nadie sabe dónde están ni cuándo se tomaron.",
  },
  {
    icon: Eye,
    title: "Decisiones a ojo",
    desc: "Precios que dependen del humor, sin datos de tráfico ni de rentabilidad real.",
  },
];

export function Problema() {
  return (
    <Section id="problema">
      <Reveal>
        <Eyebrow num="01">El problema hoy</Eyebrow>
      </Reveal>
      <Reveal delay={0.1}>
        <h2 className="display text-4xl md:text-6xl lg:text-7xl max-w-4xl mb-6">
          Una empresa que <span className="text-gradient-orange">vende</span>,
          pero que no se <span className="text-gradient-orange">mide</span>.
        </h2>
      </Reveal>
      <Reveal delay={0.2}>
        <p className="text-lg md:text-xl text-muted max-w-2xl mb-16">
          Así funciona el negocio en muchas empresas de vía pública. No es un
          problema de la gente: es un problema de herramientas.
        </p>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {dolores.map((d, i) => (
          <Reveal key={d.title} delay={0.1 * i}>
            <div className="group relative p-6 md:p-8 rounded-xl bg-surface border border-border hover:border-accent/50 transition-colors">
              <d.icon className="w-7 h-7 text-accent mb-4" />
              <h3 className="text-xl md:text-2xl font-semibold mb-2">
                {d.title}
              </h3>
              <p className="text-muted leading-relaxed">{d.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.4}>
        <div className="mt-16 pt-8 border-t border-border max-w-3xl">
          <p className="text-2xl md:text-3xl font-medium leading-snug">
            El resultado:{" "}
            <span className="text-muted">
              ingresos imposibles de optimizar, riesgo legal invisible y poca
              diferenciación frente a
            </span>{" "}
            <span className="text-foreground">Sarmiento, Nexo y 10 Media</span>.
          </p>
        </div>
      </Reveal>
    </Section>
  );
}
