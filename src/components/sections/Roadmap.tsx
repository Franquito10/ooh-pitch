"use client";

import { Section, Eyebrow } from "@/components/Section";
import { Reveal } from "@/components/Reveal";

const fases = [
  { n: "F1", titulo: "Relevamiento real", duracion: "1-2 sem", desc: "Inventario maestro, fotos, geolocalización, riesgos legales." },
  { n: "F2", titulo: "MVP interno", duracion: "2-3 sem", desc: "Login, listado, mapa, fichas y carga de fotos." },
  { n: "F3", titulo: "QR + páginas públicas", duracion: "1 sem", desc: "URL única por cartel, formulario y WhatsApp directo." },
  { n: "F4", titulo: "CRM + cotizador", duracion: "2 sem", desc: "Clientes, campañas, propuestas PDF e historial." },
  { n: "F5", titulo: "Compliance legal", duracion: "2 sem", desc: "Vencimientos, alertas, tasas e inspecciones." },
  { n: "F6", titulo: "Dashboard de negocio", duracion: "2 sem", desc: "KPIs de ocupación, ingresos, margen y ociosidad." },
  { n: "F7", titulo: "LED inteligente", duracion: "3-6 sem", desc: "Gestor de contenidos, programación y proof of play." },
  { n: "F8", titulo: "Data avanzada", duracion: "Continuo", desc: "Tráfico, ranking, pricing dinámico y reportes." },
];

export function Roadmap() {
  return (
    <Section id="roadmap">
      <Reveal>
        <Eyebrow num="07">Roadmap</Eyebrow>
      </Reveal>
      <Reveal delay={0.1}>
        <h2 className="display text-4xl md:text-6xl lg:text-7xl max-w-4xl mb-6">
          De cero a operador
          <br />
          <span className="text-gradient-orange">en 8 fases</span>.
        </h2>
      </Reveal>
      <Reveal delay={0.2}>
        <p className="text-lg md:text-xl text-muted max-w-2xl mb-16">
          Entregas chicas y visibles cada par de semanas. Nada de proyectos
          eternos sin frutos.
        </p>
      </Reveal>

      <div className="relative">
        {/* Vertical line on mobile, horizontal on desktop */}
        <div className="hidden lg:block absolute top-12 left-0 right-0 h-px bg-border" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4">
          {fases.map((f, i) => (
            <Reveal key={f.n} delay={0.05 * i}>
              <div className="relative">
                {/* Dot */}
                <div className="hidden lg:flex items-center mb-6">
                  <div className="relative z-10 w-3 h-3 rounded-full bg-accent shadow-[0_0_0_4px_#0a0a0a,0_0_0_5px_#1f1f1f]" />
                </div>

                <div className="p-5 md:p-6 rounded-xl bg-surface border border-border h-full">
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-accent text-sm">
                      {f.n}
                    </span>
                    <span className="font-mono text-xs text-muted-2">
                      {f.duracion}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{f.titulo}</h3>
                  <p className="text-sm text-muted leading-relaxed">
                    {f.desc}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
