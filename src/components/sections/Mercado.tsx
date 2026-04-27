"use client";

import { Section, Eyebrow } from "@/components/Section";
import { Reveal } from "@/components/Reveal";

const competidores = [
  {
    nombre: "Publicidad Sarmiento",
    nota: "OOH + DOOH. Renovó circuito PPL LED en 2025 (Ciudad, Godoy Cruz, Luján).",
    fuerte: "Volumen y trayectoria",
    debil: "Procesos tradicionales, baja medición pública",
  },
  {
    nombre: "Nexo Publicidad Exterior",
    nota: "+25 años. Mendoza, San Luis, Córdoba, CABA. Pantallas LED 5×3, 3×2, 6×3 m.",
    fuerte: "Multi-provincia, formatos variados",
    debil: "Sin datos, sin dashboard, cotización manual",
  },
  {
    nombre: "10 Media",
    nota: "Vía pública digital. Comunica gran cantidad de m² de pantallas LED.",
    fuerte: "Especialistas en digital",
    debil: "Catálogo cerrado, sin transparencia comercial",
  },
  {
    nombre: "Carteca",
    nota: "Publicidad exterior con presencia en redes y pantallas LED.",
    fuerte: "Marca activa en redes",
    debil: "Operación pequeña",
  },
];

export function Mercado() {
  return (
    <Section id="mercado">
      <Reveal>
        <Eyebrow num="02">El mercado en Mendoza</Eyebrow>
      </Reveal>
      <Reveal delay={0.1}>
        <h2 className="display text-4xl md:text-6xl lg:text-7xl max-w-4xl mb-6">
          Un mercado <span className="text-gradient-orange">grande</span>,
          pero <span className="text-gradient-orange">poco digitalizado</span>.
        </h2>
      </Reveal>
      <Reveal delay={0.2}>
        <p className="text-lg md:text-xl text-muted max-w-2xl mb-16">
          Los principales jugadores compiten por ubicación. Casi ninguno
          compite por <em className="text-foreground not-italic">datos</em>.
          Ahí está la grieta.
        </p>
      </Reveal>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {competidores.map((c, i) => (
          <Reveal key={c.nombre} delay={0.05 * i}>
            <div className="p-6 md:p-8 rounded-xl bg-surface border border-border h-full">
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-xl md:text-2xl font-semibold">{c.nombre}</h3>
                <span className="text-xs font-mono text-muted-2">0{i + 1}</span>
              </div>
              <p className="text-muted leading-relaxed mb-6 text-sm md:text-base">
                {c.nota}
              </p>
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
                <div>
                  <div className="eyebrow text-muted-2 mb-1">Fuerte</div>
                  <div className="text-sm">{c.fuerte}</div>
                </div>
                <div>
                  <div className="eyebrow text-muted-2 mb-1">Débil</div>
                  <div className="text-sm">{c.debil}</div>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.3}>
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-12 pt-12 border-t border-border">
          <Stat numero="6+" label="Municipios con regulación propia" />
          <Stat numero="3" label="Empresas dominantes en Mendoza" />
          <Stat numero="0" label="Plataformas con dashboard de cliente" />
          <Stat numero="100%" label="Cotización por WhatsApp / mail" />
        </div>
      </Reveal>
    </Section>
  );
}

function Stat({ numero, label }: { numero: string; label: string }) {
  return (
    <div>
      <div className="display text-4xl md:text-6xl text-gradient-orange">
        {numero}
      </div>
      <div className="mt-2 text-sm text-muted leading-snug max-w-[14ch]">
        {label}
      </div>
    </div>
  );
}
