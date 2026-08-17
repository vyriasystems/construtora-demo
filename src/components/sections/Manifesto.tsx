"use client";

import { stats } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";

export function Manifesto() {
  return (
    <section id="manifesto" className="relative px-5 py-28 sm:px-8 lg:px-12">
      <div className="mx-auto grid max-w-6xl gap-16 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
        <Reveal>
          <p className="kicker">Manifesto</p>
          <blockquote className="display max-w-3xl">
            Não construímos apenas edifícios. Projetamos lugares onde a luz entra do jeito certo, onde cada detalhe foi pensado pra durar gerações.
          </blockquote>
          <p className="mt-8 max-w-2xl text-base font-light leading-relaxed text-bone/70 sm:text-lg">
            VÓRTICE nasce da convicção de que morar bem é um direito, não um luxo inacessível — mas também não é qualquer coisa.
          </p>
        </Reveal>

        <Reveal delay={0.12} className="grid grid-cols-3 gap-6 border-t border-white/10 pt-8 lg:border-t-0 lg:border-l lg:pl-10 lg:pt-0">
          {stats.map((item) => (
            <div key={item.label}>
              <p className="font-display text-4xl text-bronze sm:text-5xl">{item.value}</p>
              <p className="mt-2 text-[11px] uppercase tracking-kicker text-bone/55">{item.label}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
