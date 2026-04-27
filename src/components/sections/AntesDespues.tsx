"use client";

import { Section, Eyebrow } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { X, Check } from "lucide-react";

const filas = [
  ["Inventario", "Excel desactualizado", "Base centralizada en vivo"],
  ["Cotización", "WhatsApp + memoria", "PDF automático con mapa"],
  ["Disponibilidad", "Llamada al encargado", "Visible en mapa al instante"],
  ["Permisos", "Carpetas físicas", "Semáforo con alerta de vencimiento"],
  ["Reportes a cliente", "Foto suelta por mail", "Dashboard con métricas"],
  ["Pantallas LED", "USB con playlist", "Programación remota + proof of play"],
  ["Pricing", "Lo que se cobra siempre", "Por zona, soporte y demanda"],
  ["Conocimiento", "En la cabeza del dueño", "En la base de datos"],
];

export function AntesDespues() {
  return (
    <Section id="antes-despues">
      <Reveal>
        <Eyebrow num="05">El antes y el después</Eyebrow>
      </Reveal>
      <Reveal delay={0.1}>
        <h2 className="display text-4xl md:text-6xl lg:text-7xl max-w-4xl mb-16">
          De la libreta
          <br />
          al <span className="text-gradient-orange">control real</span>.
        </h2>
      </Reveal>

      <div className="rounded-2xl overflow-hidden border border-border">
        {/* Header */}
        <div className="grid grid-cols-3 bg-surface-2 text-sm md:text-base">
          <div className="p-4 md:p-6 eyebrow text-muted-2">Operación</div>
          <div className="p-4 md:p-6 eyebrow text-muted-2 border-l border-border">
            Hoy
          </div>
          <div className="p-4 md:p-6 eyebrow text-accent border-l border-border">
            Con OOH Control Center
          </div>
        </div>

        {filas.map(([op, antes, despues], i) => (
          <Reveal key={op} delay={0.04 * i}>
            <div
              className={`grid grid-cols-3 text-sm md:text-base border-t border-border ${
                i % 2 === 0 ? "bg-background" : "bg-surface/50"
              }`}
            >
              <div className="p-4 md:p-6 font-semibold">{op}</div>
              <div className="p-4 md:p-6 border-l border-border text-muted flex items-start gap-2">
                <X className="w-4 h-4 mt-1 text-muted-2 shrink-0" />
                <span>{antes}</span>
              </div>
              <div className="p-4 md:p-6 border-l border-border flex items-start gap-2">
                <Check className="w-4 h-4 mt-1 text-accent shrink-0" />
                <span>{despues}</span>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
