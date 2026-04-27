"use client";

import { Section, Eyebrow } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { motion } from "motion/react";

export function Solucion() {
  return (
    <Section id="solucion">
      <Reveal>
        <Eyebrow num="03">La solución</Eyebrow>
      </Reveal>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6">
          <Reveal delay={0.1}>
            <h2 className="display text-4xl md:text-6xl lg:text-7xl mb-6">
              <span className="text-gradient-orange">OOH</span>
              <br />
              Control
              <br />
              Center.
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="text-lg md:text-xl text-muted leading-relaxed mb-6 max-w-md">
              Una sola plataforma que reemplaza planillas, mensajes y carpetas
              sueltas. Cada cartel, cada permiso, cada cliente, cada peso, en
              un solo lugar.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <ul className="space-y-3 text-base md:text-lg max-w-md">
              {[
                "Inventario georreferenciado de todos los carteles",
                "Mapa interactivo con disponibilidad en vivo",
                "Semáforo legal por permiso y contrato",
                "Cotizador con propuesta PDF en 2 clicks",
                "Pantallas LED con prueba de emisión",
                "Dashboard para clientes y agencias",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* Mockup */}
        <div className="lg:col-span-6">
          <Reveal delay={0.3}>
            <Mockup />
          </Reveal>
        </div>
      </div>
    </Section>
  );
}

function Mockup() {
  return (
    <div className="relative">
      <div
        className="absolute -inset-4 rounded-3xl blur-2xl opacity-30 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 30% 30%, #ff6b35 0%, transparent 70%)",
        }}
      />
      <div className="relative rounded-2xl border border-border bg-surface overflow-hidden shadow-2xl">
        {/* Window chrome */}
        <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-surface-2">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
          </div>
          <div className="flex-1 text-center text-xs font-mono text-muted-2">
            ooh-control.app / mapa
          </div>
        </div>

        {/* Body */}
        <div className="grid grid-cols-12 min-h-[420px]">
          {/* Sidebar */}
          <div className="col-span-3 border-r border-border p-4 space-y-3">
            <div className="text-[10px] font-mono uppercase tracking-wider text-muted-2 mb-2">
              Filtros
            </div>
            {["Disponibles", "Reservados", "Ocupados", "Mantenimiento"].map(
              (f, i) => (
                <div key={f} className="flex items-center gap-2 text-xs">
                  <div
                    className={`w-2.5 h-2.5 rounded-full ${
                      i === 0
                        ? "bg-emerald-400"
                        : i === 1
                        ? "bg-amber-400"
                        : i === 2
                        ? "bg-accent"
                        : "bg-muted-2"
                    }`}
                  />
                  <span className="text-muted">{f}</span>
                  <span className="ml-auto text-muted-2 font-mono">
                    {[42, 8, 31, 4][i]}
                  </span>
                </div>
              )
            )}
            <div className="pt-4 mt-4 border-t border-border">
              <div className="text-[10px] font-mono uppercase tracking-wider text-muted-2 mb-2">
                Municipio
              </div>
              {["Capital", "Godoy Cruz", "Guaymallén", "Luján"].map((m) => (
                <div key={m} className="text-xs text-muted py-1">
                  · {m}
                </div>
              ))}
            </div>
          </div>

          {/* Map */}
          <div
            className="col-span-9 relative"
            style={{
              backgroundImage:
                "linear-gradient(to right, #1a1a1a 1px, transparent 1px), linear-gradient(to bottom, #1a1a1a 1px, transparent 1px)",
              backgroundSize: "32px 32px",
              backgroundColor: "#0d0d0d",
            }}
          >
            {/* Roads */}
            <svg
              className="absolute inset-0 w-full h-full"
              preserveAspectRatio="none"
              viewBox="0 0 100 100"
            >
              <path
                d="M 0 60 Q 30 40 50 50 T 100 45"
                stroke="#2a2a2a"
                strokeWidth="0.5"
                fill="none"
              />
              <path
                d="M 30 0 L 35 50 L 30 100"
                stroke="#2a2a2a"
                strokeWidth="0.5"
                fill="none"
              />
              <path
                d="M 70 0 L 65 100"
                stroke="#2a2a2a"
                strokeWidth="0.5"
                fill="none"
              />
            </svg>

            {/* Pulsing dots */}
            {[
              { x: 22, y: 35, color: "emerald" },
              { x: 48, y: 52, color: "accent" },
              { x: 72, y: 28, color: "emerald" },
              { x: 60, y: 70, color: "amber" },
              { x: 35, y: 75, color: "emerald" },
              { x: 82, y: 60, color: "accent" },
              { x: 18, y: 62, color: "emerald" },
              { x: 55, y: 22, color: "amber" },
            ].map((dot, i) => (
              <motion.div
                key={i}
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 + i * 0.05, duration: 0.4 }}
                className="absolute"
                style={{ left: `${dot.x}%`, top: `${dot.y}%` }}
              >
                <div className="relative">
                  <div
                    className={`w-3 h-3 rounded-full ${
                      dot.color === "emerald"
                        ? "bg-emerald-400"
                        : dot.color === "amber"
                        ? "bg-amber-400"
                        : "bg-accent"
                    } pulse-dot`}
                  />
                  <div
                    className={`absolute inset-0 w-3 h-3 rounded-full pulse-ring ${
                      dot.color === "emerald"
                        ? "bg-emerald-400"
                        : dot.color === "amber"
                        ? "bg-amber-400"
                        : "bg-accent"
                    }`}
                  />
                </div>
              </motion.div>
            ))}

            {/* Card popup */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 1.2, duration: 0.5 }}
              className="absolute top-12 right-4 w-44 p-3 rounded-lg bg-surface-2 border border-border text-xs"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-accent">GC-LED-001</span>
                <span className="px-1.5 py-0.5 rounded text-[9px] font-mono bg-emerald-400/10 text-emerald-400">
                  DISPONIBLE
                </span>
              </div>
              <div className="text-muted-2 text-[10px] mb-1">Godoy Cruz</div>
              <div className="text-muted text-[10px]">Pantalla LED · 6×3 m</div>
              <div className="mt-2 pt-2 border-t border-border text-[10px] text-muted">
                Permiso vigente
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
