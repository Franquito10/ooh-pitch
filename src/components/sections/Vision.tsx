"use client";

import { Section, Eyebrow } from "@/components/Section";
import { Reveal } from "@/components/Reveal";

export function Vision() {
  return (
    <Section id="vision" className="py-32 md:py-48">
      <Reveal>
        <Eyebrow num="10">Visión final</Eyebrow>
      </Reveal>

      <Reveal delay={0.15}>
        <h2 className="display text-4xl md:text-7xl lg:text-8xl leading-[0.95] max-w-6xl">
          Convertir la empresa
          <br />
          en la <span className="text-gradient-orange">red</span> de vía
          pública
          <br />
          más <span className="text-gradient-orange">moderna</span> de
          Mendoza.
        </h2>
      </Reveal>

      <Reveal delay={0.35}>
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            "Basada en datos",
            "Digitalizada",
            "Profesional",
            "Escalable",
          ].map((t) => (
            <div
              key={t}
              className="p-6 rounded-xl border border-border bg-surface text-center"
            >
              <div className="text-sm md:text-base font-semibold">{t}</div>
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal delay={0.5}>
        <div className="mt-32 pt-12 border-t border-border">
          <p className="text-2xl md:text-4xl font-medium leading-tight max-w-4xl">
            <span className="text-muted-2">No vendemos carteles.</span>
            <br />
            <span className="text-foreground">
              Construimos la primera red de medios fuera del hogar
            </span>{" "}
            <span className="text-gradient-orange">
              que se mide como un medio digital
            </span>
            <span className="text-foreground">.</span>
          </p>
        </div>
      </Reveal>
    </Section>
  );
}
