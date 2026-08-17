"use client";

import { motion } from "framer-motion";
import { amenities } from "@/lib/content";
import { AmenityIcon } from "@/components/ui/AmenityIcon";
import { Reveal } from "@/components/ui/Reveal";

export function Lazer() {
  return (
    <section id="lazer" className="relative px-5 py-28 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="kicker">Área de lazer</p>
          <h2 className="display max-w-3xl">O térreo é um clube. O horizonte, o restante.</h2>
        </Reveal>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {amenities.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: index * 0.05, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="group border border-white/10 bg-white/[0.03] p-6 transition duration-500 hover:-translate-y-1 hover:border-bronze/35 hover:bg-white/[0.05]"
            >
              <AmenityIcon id={item.id} />
              <h3 className="mt-5 font-display text-2xl text-bone">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-bone/60">{item.copy}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
