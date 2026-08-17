"use client";

import { specs } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";

export function Empreendimento() {
  return (
    <section id="empreendimento" className="relative px-5 py-28 sm:px-8 lg:px-12">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_1fr] lg:items-center">
        <Reveal>
          <span className="inline-flex items-center rounded-full border border-bronze/50 bg-bronze/10 px-3 py-1 text-[10px] uppercase tracking-kicker text-bronze">
            Lançamento
          </span>
          <p className="kicker mt-8">O empreendimento</p>
          <h2 className="display">Vórtice Alto da Serra</h2>
          <p className="mt-6 max-w-xl text-base font-light leading-relaxed text-bone/72">
            Uma torre contemporânea no Alto da Serra, em Senador Canedo: 120 unidades, 18 pavimentos e quatro plantas exclusivas. A fachada combina pedra, bronze e planos de vidro para acompanhar a luz do fim de tarde — o horizonte entra no living, não só na varanda.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <dl className="divide-y divide-white/10 border-y border-white/10">
            {specs.map((spec) => (
              <div key={spec.label} className="flex items-baseline justify-between gap-6 py-4">
                <dt className="text-[11px] uppercase tracking-kicker text-bone/45">{spec.label}</dt>
                <dd className="text-right text-sm text-bone/90">{spec.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
