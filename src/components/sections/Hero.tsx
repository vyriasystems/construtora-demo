"use client";

import { motion } from "framer-motion";
import { Logo } from "@/components/ui/Logo";

export function Hero() {
  return (
    <section id="hero" className="relative flex min-h-[100svh] items-center justify-center px-5 py-28 sm:px-8">
      <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <Logo glow />
        </motion.div>

        <motion.h1
          className="mt-12 font-display text-[2.6rem] font-medium leading-[1.05] tracking-tight text-bone sm:text-6xl lg:text-7xl"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
        >
          Onde a arquitetura
          <br />
          encontra o horizonte.
        </motion.h1>

        <motion.p
          className="mt-6 max-w-xl text-base font-light leading-relaxed text-bone/72 sm:text-lg"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
        >
          Um novo padrão de morar em Senador Canedo.
        </motion.p>

        <motion.a
          href="#empreendimento"
          className="scroll-hint mt-16 inline-flex flex-col items-center gap-3 text-[11px] uppercase tracking-kicker text-bronze"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.8 }}
        >
          Conheça o empreendimento
          <span aria-hidden="true" className="block h-8 w-px bg-bronze/70" />
        </motion.a>
      </div>
    </section>
  );
}
