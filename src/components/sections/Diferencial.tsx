"use client";

import { Section, Eyebrow } from "@/components/Section";
import { Reveal } from "@/components/Reveal";

export function Diferencial() {
  return (
    <Section id="diferencial" className="py-32 md:py-48">
      <Reveal>
        <Eyebrow num="06">El diferencial</Eyebrow>
      </Reveal>

      <Reveal delay={0.15}>
        <p className="display text-3xl md:text-5xl lg:text-6xl leading-[1.05] max-w-5xl">
          <span className="text-muted-2">Mientras la competencia vende</span>
          <br />
          <span className="text-foreground">carteles</span>
          <span className="text-muted-2">,</span>
          <br className="hidden md:block" />
          <span className="text-muted-2">nosotros vendemos</span>{" "}
          <span className="text-gradient-orange">audiencia</span>
          <span className="text-muted-2">,</span>{" "}
          <span className="text-gradient-orange">datos</span>{" "}
          <span className="text-muted-2">y</span>{" "}
          <span className="text-gradient-orange">estrategia</span>
          <span className="text-muted-2">.</span>
        </p>
      </Reveal>

      <Reveal delay={0.4}>
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 pt-8 border-t border-border">
          <div>
            <div className="eyebrow mb-3">Audiencia</div>
            <p className="text-muted leading-relaxed">
              Tráfico estimado por ubicación con datos públicos de aforo y
              modelos abiertos. Cada cartel deja de ser un &quot;6×3 en
              Godoy&quot; y pasa a ser <em className="text-foreground not-italic">X
              impactos por día</em>.
            </p>
          </div>
          <div>
            <div className="eyebrow mb-3">Datos</div>
            <p className="text-muted leading-relaxed">
              Histórico de ocupación, rentabilidad por soporte, ranking de
              ubicaciones, vencimientos. Decisiones con números, no con
              intuición.
            </p>
          </div>
          <div>
            <div className="eyebrow mb-3">Estrategia</div>
            <p className="text-muted leading-relaxed">
              Pricing dinámico por zona y demanda, paquetes de campaña,
              rotación inteligente en LED. Una propuesta comercial que la
              competencia no puede igualar.
            </p>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
