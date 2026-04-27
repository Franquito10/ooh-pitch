"use client";

import { Section, Eyebrow } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import {
  MapPin,
  QrCode,
  ShieldCheck,
  Users,
  FileSpreadsheet,
  LayoutDashboard,
  Tv,
  Calculator,
} from "lucide-react";

const modulos = [
  {
    n: "01",
    icon: MapPin,
    title: "Inventario georreferenciado",
    desc: "Cada cartel con código, ubicación, fotos, medidas, estado, contrato y precio.",
  },
  {
    n: "02",
    icon: LayoutDashboard,
    title: "Mapa interactivo",
    desc: "Filtros por municipio, tipo, precio y disponibilidad. Vendés mostrando.",
  },
  {
    n: "03",
    icon: QrCode,
    title: "QR + ficha pública",
    desc: "Cada cartel tiene su URL. El cliente escanea, ve la info y consulta.",
  },
  {
    n: "04",
    icon: ShieldCheck,
    title: "Semáforo legal",
    desc: "Permisos, contratos y vencimientos con alertas. Cero sustos en inspecciones.",
  },
  {
    n: "05",
    icon: Users,
    title: "CRM comercial",
    desc: "Clientes, agencias, contactos, propuestas, renovaciones y pagos en un lugar.",
  },
  {
    n: "06",
    icon: Calculator,
    title: "Cotizador automático",
    desc: "Seleccionás carteles y sale el PDF profesional con mapa, fotos y precio.",
  },
  {
    n: "07",
    icon: FileSpreadsheet,
    title: "Dashboard de cliente",
    desc: "Cada cliente ve su campaña, fotos de instalación y métricas de impacto.",
  },
  {
    n: "08",
    icon: Tv,
    title: "Control de pantallas LED",
    desc: "Programación horaria, rotación de marcas y reporte real de pasadas.",
  },
];

export function Modulos() {
  return (
    <Section id="modulos">
      <Reveal>
        <Eyebrow num="04">Los 8 módulos</Eyebrow>
      </Reveal>
      <Reveal delay={0.1}>
        <h2 className="display text-4xl md:text-6xl lg:text-7xl max-w-4xl mb-6">
          Una plataforma,
          <br />
          <span className="text-gradient-orange">ocho superpoderes</span>.
        </h2>
      </Reveal>
      <Reveal delay={0.2}>
        <p className="text-lg md:text-xl text-muted max-w-2xl mb-16">
          Pensados para arrancar simple y crecer en fases. Cada módulo
          resuelve un dolor concreto de la operación.
        </p>
      </Reveal>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-border rounded-2xl overflow-hidden border border-border">
        {modulos.map((m, i) => (
          <Reveal key={m.title} delay={0.05 * (i % 4)}>
            <div className="group relative h-full p-6 md:p-8 bg-background hover:bg-surface transition-colors">
              <div className="flex items-center justify-between mb-6">
                <m.icon className="w-7 h-7 text-accent" strokeWidth={1.5} />
                <span className="font-mono text-xs text-muted-2">{m.n}</span>
              </div>
              <h3 className="text-lg md:text-xl font-semibold mb-2 leading-tight">
                {m.title}
              </h3>
              <p className="text-sm text-muted leading-relaxed">{m.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
