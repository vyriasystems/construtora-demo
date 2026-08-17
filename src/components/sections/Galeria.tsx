"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { gallery } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";

function ParallaxShot({
  src,
  alt,
  span,
}: {
  src: string;
  alt: string;
  span: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  const spanClass =
    span === "wide" ? "md:col-span-2" : span === "tall" ? "md:row-span-2" : "";

  return (
    <div ref={ref} className={`relative min-h-[16rem] overflow-hidden ${spanClass}`}>
      <motion.img
        src={src}
        alt={alt}
        style={{ y }}
        className="absolute inset-x-0 -top-[8%] h-[116%] w-full object-cover"
      />
    </div>
  );
}

export function Galeria() {
  return (
    <section id="galeria" className="relative bg-ink-deep">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 lg:px-12">
        <Reveal>
          <p className="kicker">Galeria</p>
          <h2 className="display max-w-2xl">Vista aérea, fachada e o interior que a luz desenha.</h2>
        </Reveal>
        <div className="mt-12 grid gap-3 md:grid-cols-2">
          {gallery.map((item) => (
            <ParallaxShot key={item.src} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
}
