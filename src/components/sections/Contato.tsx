"use client";

import { FormEvent, useState } from "react";
import { site } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";

export function Contato() {
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  return (
    <section id="contato" className="relative px-5 py-28 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-2xl text-center">
        <Reveal>
          <p className="kicker">Contato</p>
          <h2 className="display">Agende sua visita ao apartamento decorado.</h2>
          <p className="mt-5 text-base font-light text-bone/65">
            Fale com o time comercial da VÓRTICE. WhatsApp e telefone fictícios — esta página é uma demonstração.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-12">
          {sent ? (
            <p className="border border-bronze/40 bg-bronze/10 px-6 py-8 font-display text-2xl text-bone">
              Recebemos seu interesse. Em um lançamento real, o time retornaria em minutos.
            </p>
          ) : (
            <form onSubmit={onSubmit} className="grid gap-4 text-left">
              <label className="block">
                <span className="mb-2 block text-[11px] uppercase tracking-kicker text-bone/50">Nome</span>
                <input
                  required
                  name="nome"
                  className="w-full border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-bone outline-none transition focus:border-bronze"
                  placeholder="Seu nome"
                />
              </label>
              <label className="block">
                <span className="mb-2 block text-[11px] uppercase tracking-kicker text-bone/50">Telefone</span>
                <input
                  required
                  name="telefone"
                  className="w-full border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-bone outline-none transition focus:border-bronze"
                  placeholder="(62) 99999-0000"
                />
              </label>
              <label className="block">
                <span className="mb-2 block text-[11px] uppercase tracking-kicker text-bone/50">Tenho interesse em</span>
                <select
                  name="interesse"
                  className="w-full border border-white/15 bg-ink-raised px-4 py-3 text-sm text-bone outline-none transition focus:border-bronze"
                  defaultValue="apartamento"
                >
                  <option value="apartamento">Apartamento</option>
                  <option value="investimento">Investimento</option>
                </select>
              </label>
              <button
                type="submit"
                className="mt-2 border border-bronze bg-bronze px-6 py-3 text-[11px] uppercase tracking-kicker text-ink transition hover:bg-transparent hover:text-bronze"
              >
                Solicitar visita
              </button>
            </form>
          )}

          <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-[11px] uppercase tracking-kicker text-bronze">
            <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer">
              WhatsApp {site.phoneDisplay}
            </a>
            <a href={site.phoneHref}>{site.phoneDisplay}</a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
