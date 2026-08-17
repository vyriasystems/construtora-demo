"use client";

import { useEffect, useState } from "react";
import { nearby, site } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";
import { isIOSDevice } from "@/lib/device";

export function Localizacao() {
  const [lite, setLite] = useState(false);

  useEffect(() => {
    setLite(isIOSDevice());
  }, []);

  return (
    <section id="localizacao" className="relative px-5 py-28 sm:px-8 lg:px-12">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <Reveal>
          <p className="kicker">Localização</p>
          <h2 className="display">Alto da Serra, Senador Canedo.</h2>
          <p className="mt-6 max-w-md text-base font-light leading-relaxed text-bone/70">
            Perto do que a cidade já é — e do que ela está virando. O Vórtice fica a cinco minutos do Centro e ao lado do futuro polo Made In Senador Canedo, com acesso rápido à BR-153 e a Goiânia.
          </p>
          <ul className="mt-10 space-y-4">
            {nearby.map((item) => (
              <li key={item.place} className="flex items-baseline justify-between gap-6 border-b border-white/10 pb-3">
                <span className="text-[11px] uppercase tracking-kicker text-bronze">{item.time}</span>
                <span className="text-sm text-bone/80">{item.place}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1} className="relative">
          {lite ? (
            <a
              href={`https://maps.google.com/?q=${encodeURIComponent(site.mapsQuery)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="relative block overflow-hidden border border-white/10"
            >
              <img
                src="/images/galeria/aerea.jpg"
                alt="Vista aérea de Senador Canedo"
                className="h-[22rem] w-full object-cover"
              />
              <span className="absolute bottom-4 left-4 border border-bronze/40 bg-ink/80 px-3 py-2 text-[10px] uppercase tracking-kicker text-bronze">
                Abrir no Maps — Alto da Serra
              </span>
            </a>
          ) : (
            <div className="map-frame relative overflow-hidden border border-white/10">
              <iframe
                title="Mapa de Senador Canedo"
                src={site.mapsEmbed}
                className="h-[28rem] w-full grayscale"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="pointer-events-none absolute inset-0 bg-ink/25" />
              <div className="absolute bottom-4 left-4 border border-bronze/40 bg-ink/80 px-3 py-2 text-[10px] uppercase tracking-kicker text-bronze">
                Vórtice Alto da Serra
              </div>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
