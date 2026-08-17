"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { plants } from "@/lib/content";
import { FloorPlan } from "@/components/ui/FloorPlan";
import { Reveal } from "@/components/ui/Reveal";

export function Plantas() {
  const [active, setActive] = useState<(typeof plants)[number]["id"]>("3-suites");
  const current = plants.find((plant) => plant.id === active) ?? plants[0];

  return (
    <section id="plantas" className="relative bg-bone text-ink">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 lg:px-12">
        <Reveal>
          <p className="mb-5 text-[11px] font-medium uppercase tracking-kicker text-bronze-dim">
            Plantas e metragens
          </p>
          <h2 className="font-display text-4xl font-medium tracking-tight sm:text-5xl">
            Quatro jeitos de ocupar o horizonte.
          </h2>
        </Reveal>

        <div className="mt-10 flex flex-wrap gap-2 border-b border-ink/10 pb-1">
          {plants.map((plant) => {
            const selected = plant.id === active;
            return (
              <button
                key={plant.id}
                type="button"
                onClick={() => setActive(plant.id)}
                className={`relative px-4 py-3 text-[11px] uppercase tracking-kicker transition ${
                  selected ? "text-ink" : "text-ink/40 hover:text-ink/70"
                }`}
              >
                {plant.tab}
                {selected && (
                  <motion.span
                    layoutId="plant-tab"
                    className="absolute inset-x-3 -bottom-px h-px bg-bronze"
                  />
                )}
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="aspect-[4/3] overflow-hidden border border-ink/10 bg-bone-dim">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.01 }}
                transition={{ duration: 0.35 }}
                className="h-full"
              >
                <FloorPlan plan={current.id} />
              </motion.div>
            </AnimatePresence>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35 }}
            >
              <p className="text-[11px] uppercase tracking-kicker text-bronze-dim">{current.name}</p>
              <div className="mt-6 grid grid-cols-2 gap-6">
                <div>
                  <p className="text-[11px] uppercase tracking-kicker text-ink/40">Metragem</p>
                  <p className="mt-2 font-display text-4xl">{current.area}</p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-kicker text-ink/40">Vagas</p>
                  <p className="mt-2 font-display text-4xl">{current.parking}</p>
                </div>
              </div>
              <p className="mt-6 text-sm text-ink/70">{current.rooms}</p>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-ink/55">{current.note}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
