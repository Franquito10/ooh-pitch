"use client";

import { Section, Eyebrow } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { ArrowRight } from "lucide-react";

const aportes = [
  {
    titulo: "Dirección tecnológica",
    desc: "Decido el stack, la arquitectura y el camino. La empresa no tiene que aprender de tecnología: yo tomo esas decisiones.",
  },
  {
    titulo: "Producto y diseño",
    desc: "Cada pantalla pensada para que un comercial la use sin manual. UX limpia, mobile-first, en castellano.",
  },
  {
    titulo: "Construcción",
    desc: "Programo el sistema entero. No hay tercerización, no hay agencias ofuscando. Código mío, mantenible y entregado.",
  },
  {
    titulo: "Datos y métricas",
    desc: "Conecto el negocio con datos públicos (aforo, tráfico) y privados (ocupación, ingresos) para tomar mejores decisiones.",
  },
  {
    titulo: "Compliance digital",
    desc: "Respaldo de contratos, alertas de vencimiento, auditoría. Cero papelitos perdidos, cero multas por olvido.",
  },
  {
    titulo: "Escalabilidad",
    desc: "Lo que hoy maneja a 50 carteles mañana puede manejar a 5.000. Sin reescribir nada, sin frenar la operación.",
  },
];

export function MiAporte() {
  return (
    <Section id="mi-aporte">
      <Reveal>
        <Eyebrow num="09">Lo que aporto</Eyebrow>
      </Reveal>
      <Reveal delay={0.1}>
        <h2 className="display text-4xl md:text-6xl lg:text-7xl max-w-4xl mb-6">
          No vengo a hacer
          <br />
          <span className="text-muted-2">una web.</span>{" "}
          <span className="text-gradient-orange">Vengo a hacer
          <br />
          el cerebro digital</span>.
        </h2>
      </Reveal>
      <Reveal delay={0.2}>
        <p className="text-lg md:text-xl text-muted max-w-2xl mb-16">
          Mi rol es convertir el negocio en algo medible, vendible y
          escalable. Estos son los seis frentes en los que trabajo.
        </p>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {aportes.map((a, i) => (
          <Reveal key={a.titulo} delay={0.06 * i}>
            <div className="group h-full p-6 md:p-8 rounded-xl bg-surface border border-border hover:border-accent/50 transition-all">
              <div className="flex items-center gap-3 mb-4">
                <span className="font-mono text-xs text-muted-2">
                  0{i + 1}
                </span>
                <ArrowRight className="w-4 h-4 text-accent" />
              </div>
              <h3 className="text-xl font-semibold mb-3">{a.titulo}</h3>
              <p className="text-sm text-muted leading-relaxed">{a.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.3}>
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 pt-12 border-t border-border">
          <Numero n="+" texto="ingresos por mejor pricing" />
          <Numero n="−" texto="errores y pérdidas operativas" />
          <Numero n="×" texto="capacidad de venta del equipo" />
        </div>
      </Reveal>
    </Section>
  );
}

function Numero({ n, texto }: { n: string; texto: string }) {
  return (
    <div className="flex items-center gap-4">
      <div className="display text-7xl md:text-8xl text-gradient-orange leading-none">
        {n}
      </div>
      <div className="text-muted text-base md:text-lg max-w-[18ch]">
        {texto}
      </div>
    </div>
  );
}
