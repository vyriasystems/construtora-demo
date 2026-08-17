"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Logo } from "@/components/ui/Logo";
import { isIOSDevice } from "@/lib/device";

export function Hero() {
  const [lite, setLite] = useState(true);

  useEffect(() => {
    setLite(isIOSDevice());
  }, []);

  const copy = (
    <>
      <Logo glow />
      <h1 className="mt-12 font-display text-[2.6rem] font-medium leading-[1.05] tracking-tight text-bone sm:text-6xl lg:text-7xl">
        Onde a arquitetura
        <br />
        encontra o horizonte.
      </h1>
      <p className="mt-6 max-w-xl text-base font-light leading-relaxed text-bone/72 sm:text-lg">
        Um novo padrão de morar em Senador Canedo.
      </p>
      <a
        href="#empreendimento"
        className="scroll-hint mt-16 inline-flex flex-col items-center gap-3 text-[11px] uppercase tracking-kicker text-bronze"
      >
        Conheça o empreendimento
        <span aria-hidden="true" className="block h-8 w-px bg-bronze/70" />
      </a>
    </>
  );

  return (
    <section id="hero" className="relative flex min-h-[100svh] items-center justify-center px-5 py-28 sm:px-8">
      <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
        {lite ? (
          copy
        ) : (
          <motion.div
            className="flex flex-col items-center text-center"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            {copy}
          </motion.div>
        )}
      </div>
    </section>
  );
}
