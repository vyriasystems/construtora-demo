"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useState } from "react";
import { Contato } from "@/components/sections/Contato";
import { Empreendimento } from "@/components/sections/Empreendimento";
import { Galeria } from "@/components/sections/Galeria";
import { Hero } from "@/components/sections/Hero";
import { Lazer } from "@/components/sections/Lazer";
import { Localizacao } from "@/components/sections/Localizacao";
import { Manifesto } from "@/components/sections/Manifesto";
import { Plantas } from "@/components/sections/Plantas";
import { SmoothScroll, useLenis } from "@/components/experience/SmoothScroll";
import { VideoStage } from "@/components/experience/VideoStage";
import { Logo } from "@/components/ui/Logo";
import { isIOSDevice, prefersReducedMotion } from "@/lib/device";
import { bindInlineVideo, clamp, readScrollProgress, unlockVideo } from "@/lib/video";
import { nav, site } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger);

const MAX_RATE = 8;
const MIN_RATE = 0.35;

export function CinematicSite() {
  const [reduced, setReduced] = useState(false);
  const [ios, setIos] = useState(false);
  const [booted, setBooted] = useState(false);

  useEffect(() => {
    setReduced(prefersReducedMotion());
    setIos(isIOSDevice());
    setBooted(true);
  }, []);

  if (!booted) {
    return <Loader visible />;
  }

  return (
    <SmoothScroll enabled={!reduced && !ios}>
      <ExperienceBody reduced={reduced} ios={ios} />
    </SmoothScroll>
  );
}

function ExperienceBody({ reduced, ios }: { reduced: boolean; ios: boolean }) {
  const lenis = useLenis();
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<(typeof nav)[number]["id"]>("hero");

  useEffect(() => {
    if (lenis) ScrollTrigger.refresh();
  }, [lenis]);

  useEffect(() => {
    const stage = stageRef.current;
    const track = trackRef.current;
    const video = stage?.querySelector<HTMLVideoElement>("[data-scrub-video]");
    if (!stage || !track || !video) return;

    let cancelled = false;
    let raf = 0;
    let trigger: ScrollTrigger | undefined;
    let progress = 0;
    let lastTime = 0;
    let lastY = window.scrollY;
    let liveRate = 1;

    bindInlineVideo(video);
    video.loop = ios;
    video.pause();

    function updateBar(value: number) {
      if (barRef.current) barRef.current.style.transform = `scaleX(${value})`;
    }

    function tickIOS(now: number) {
      raf = requestAnimationFrame(tickIOS);
      if (!lastTime) {
        lastTime = now;
        lastY = window.scrollY;
        return;
      }
      const dt = Math.max(0.008, (now - lastTime) / 1000);
      const y = window.scrollY;
      const velocity = (y - lastY) / dt;
      lastY = y;
      lastTime = now;

      const scrolling = Math.abs(velocity) > 28;
      const targetRate = scrolling ? clamp(1 + velocity / 1400, 0.7, 2.15) : 1;
      liveRate += (targetRate - liveRate) * 0.18;
      if (Math.abs(video.playbackRate - liveRate) > 0.03) {
        video.playbackRate = liveRate;
      }
      if (video.paused) void unlockVideo(video);
      updateBar(readScrollProgress());
    }

    function tickDesktop(now: number) {
      raf = requestAnimationFrame(tickDesktop);
      if (!video.duration || Number.isNaN(video.duration)) return;
      if (!lastTime) {
        lastTime = now;
        return;
      }
      const dt = Math.max(0.008, (now - lastTime) / 1000);
      lastTime = now;

      const end = Math.max(0.05, video.duration - 0.05);
      const target = progress * end;
      const drift = target - video.currentTime;

      updateBar(progress);

      if (Math.abs(drift) < 0.04) {
        if (!video.paused) video.pause();
        video.playbackRate = 1;
        return;
      }

      let rate = clamp(drift * 3.2, -MAX_RATE, MAX_RATE);
      if (Math.abs(rate) < MIN_RATE) {
        rate = drift > 0 ? MIN_RATE : -MIN_RATE;
      }

      if (rate < 0) {
        video.playbackRate = rate;
        if (video.playbackRate >= 0) {
          if (typeof video.fastSeek === "function") video.fastSeek(target);
          else video.currentTime = target;
          video.pause();
          return;
        }
      } else {
        video.playbackRate = rate;
      }

      if (video.paused) {
        void video.play().catch(() => {
          video.pause();
        });
      }
      void dt;
    }

    async function boot() {
      const waitReady = new Promise<void>((resolve) => {
        if (video.readyState >= 2) resolve();
        else {
          video.addEventListener("canplay", () => resolve(), { once: true });
          video.addEventListener("loadeddata", () => resolve(), { once: true });
        }
      });

      await Promise.race([waitReady, new Promise<void>((r) => setTimeout(r, 3000))]);
      if (cancelled) return;

      bindInlineVideo(video);

      if (ios) {
        const unlock = () => void unlockVideo(video);
        unlock();
        window.addEventListener("touchstart", unlock, { passive: true });
        window.addEventListener("scroll", unlock, { passive: true, once: true });
        if (!reduced) raf = requestAnimationFrame(tickIOS);
        setReady(true);
        return () => {
          window.removeEventListener("touchstart", unlock);
        };
      }

      if (!reduced) {
        trigger = ScrollTrigger.create({
          trigger: track,
          start: "top top",
          end: "bottom bottom",
          onUpdate: (self) => {
            progress = self.progress;
          },
        });
        raf = requestAnimationFrame(tickDesktop);
      }

      setReady(true);
      requestAnimationFrame(() => ScrollTrigger.refresh());
      return undefined;
    }

    let extraCleanup: (() => void) | undefined;
    void boot().then((cleanup) => {
      extraCleanup = cleanup;
    });

    return () => {
      cancelled = true;
      extraCleanup?.();
      trigger?.kill();
      if (raf) cancelAnimationFrame(raf);
      video.pause();
    };
  }, [ios, reduced]);

  useEffect(() => {
    const nodes = nav
      .map((item) => document.getElementById(item.id))
      .filter((node): node is HTMLElement => Boolean(node));
    if (!nodes.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        const id = visible?.target.id as (typeof nav)[number]["id"] | undefined;
        if (id) setActiveId(id);
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: [0.15, 0.4, 0.7] },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  function scrollToId(id: string) {
    const node = document.getElementById(id);
    if (!node) return;
    setMenuOpen(false);
    if (lenis) lenis.scrollTo(node, { offset: 0, duration: 1.15 });
    else node.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <>
      <Loader visible={!ready} />
      <VideoStage ref={stageRef} />

      <div
        ref={barRef}
        className="fixed left-0 top-0 z-40 h-[2px] w-full origin-left bg-bronze"
        style={{ transform: "scaleX(0)" }}
      />

      <header className="site-header fixed inset-x-0 top-0 z-30 border-b border-white/5 bg-ink/80">
        <div className="mx-auto flex h-[4.5rem] max-w-6xl items-center justify-between px-5 sm:px-8">
          <button type="button" onClick={() => scrollToId("hero")} aria-label="VÓRTICE — Início">
            <Logo compact />
          </button>
          <nav className="hidden items-center gap-6 lg:flex" aria-label="Seções">
            {nav.slice(1).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToId(item.id)}
                className={`text-[10px] uppercase tracking-kicker transition ${
                  activeId === item.id ? "text-bronze" : "text-bone/45 hover:text-bone"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => scrollToId("contato")}
              className="hidden border border-bronze/50 px-4 py-2 text-[10px] uppercase tracking-kicker text-bronze transition hover:bg-bronze hover:text-ink sm:inline-flex"
            >
              Agendar visita
            </button>
            <button
              type="button"
              className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 lg:hidden"
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span className={`block h-px w-5 bg-bone transition ${menuOpen ? "translate-y-[4px] rotate-45" : ""}`} />
              <span className={`block h-px w-5 bg-bone transition ${menuOpen ? "-translate-y-[4px] -rotate-45" : ""}`} />
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav className="border-t border-white/10 bg-ink px-5 py-6 lg:hidden" aria-label="Menu móvel">
            <ul className="grid gap-4">
              {nav.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => scrollToId(item.id)}
                    className="text-[12px] uppercase tracking-kicker text-bone/80"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </header>

      <div ref={trackRef} className="relative z-10">
        <Hero />
        <Manifesto />
        <Empreendimento />
        <Plantas />
        <Lazer />
        <Localizacao />
        <Galeria />
        <Contato />
        <footer className="relative z-10 border-t border-white/10 px-5 py-8 text-center text-[10px] uppercase tracking-kicker text-bone/35">
          © 2026 {site.legal} — Senador Canedo / GO · CREA e CNPJ placeholder
        </footer>
      </div>
    </>
  );
}

function Loader({ visible }: { visible: boolean }) {
  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-ink-deep transition-opacity duration-700 ${
        visible ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      <Logo glow />
    </div>
  );
}
