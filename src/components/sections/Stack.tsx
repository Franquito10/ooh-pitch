"use client";

import { Section, Eyebrow } from "@/components/Section";
import { Reveal } from "@/components/Reveal";

const stack = [
  { nombre: "Next.js 15", desc: "Framework web de Vercel, mismo que usan TikTok, Notion y Twitch." },
  { nombre: "TypeScript", desc: "Código tipado: menos bugs, más velocidad de equipo." },
  { nombre: "PostgreSQL + PostGIS", desc: "Base de datos espacial. Cada cartel con coordenadas reales." },
  { nombre: "Mapbox GL", desc: "Mapas a medida con estilo propio, sin dependencia de Google." },
  { nombre: "Vercel", desc: "Hosting global, deploys automáticos, escala sola." },
  { nombre: "Cloudflare R2", desc: "Almacenamiento de fotos y PDFs. Rápido y económico." },
  { nombre: "Auth.js", desc: "Autenticación segura por roles (admin, comercial, operaciones, legal)." },
  { nombre: "Sentry + PostHog", desc: "Monitoreo de errores y comportamiento desde el día uno." },
];

export function Stack() {
  return (
    <Section id="stack">
      <Reveal>
        <Eyebrow num="08">Stack tecnológico</Eyebrow>
      </Reveal>
      <Reveal delay={0.1}>
        <h2 className="display text-4xl md:text-6xl lg:text-7xl max-w-4xl mb-6">
          Tecnología
          <br />
          <span className="text-gradient-orange">de primer nivel</span>.
        </h2>
      </Reveal>
      <Reveal delay={0.2}>
        <p className="text-lg md:text-xl text-muted max-w-2xl mb-16">
          Las mismas herramientas que usan las empresas más grandes del mundo,
          aplicadas a una empresa de Mendoza. Sin reinventar nada, sin lock-in.
        </p>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border rounded-2xl overflow-hidden border border-border">
        {stack.map((s, i) => (
          <Reveal key={s.nombre} delay={0.04 * i}>
            <div className="p-6 md:p-8 bg-background hover:bg-surface transition-colors">
              <div className="flex items-baseline justify-between mb-2">
                <h3 className="text-xl font-semibold">{s.nombre}</h3>
                <span className="font-mono text-xs text-muted-2">
                  0{i + 1}
                </span>
              </div>
              <p className="text-sm text-muted leading-relaxed">{s.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.3}>
        <div className="mt-12 p-6 md:p-8 rounded-2xl border border-accent/30 bg-accent/5">
          <p className="text-base md:text-lg leading-relaxed">
            <span className="text-accent font-semibold">En criollo:</span>{" "}
            <span className="text-foreground">
              esto no es una página web ni una app armada con plantillas.
            </span>{" "}
            <span className="text-muted">
              Es un sistema construido a medida, con la misma calidad técnica
              que tienen los productos que usás todos los días.
            </span>
          </p>
        </div>
      </Reveal>
    </Section>
  );
}
