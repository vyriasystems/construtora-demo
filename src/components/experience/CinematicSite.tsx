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
import { nav, site } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger);

type FrameManifest = {
  files: string[];
};

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function needsCanvasFallback() {
  const ua = navigator.userAgent;
  return (
    /iP(hone|ad|od)/.test(ua) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)
  );
}

async function loadFrames(): Promise<HTMLImageElement[] | null> {
  try {
    const response = await fetch("/frames/manifest.json", { cache: "force-cache" });
    if (!response.ok) return null;
    const manifest = (await response.json()) as FrameManifest;
    if (!manifest.files?.length) return null;
    return Promise.all(
      manifest.files.map(
        (src) =>
          new Promise<HTMLImageElement>((resolve, reject) => {
            const image = new Image();
            image.onload = () => resolve(image);
            image.onerror = () => reject(new Error(src));
            image.src = src;
          }),
      ),
    );
  } catch {
    return null;
  }
}

function coverDraw(
  ctx: CanvasRenderingContext2D,
  image: HTMLImageElement,
  width: number,
  height: number,
) {
  const imageRatio = image.width / image.height;
  const canvasRatio = width / height;
  let dw = width;
  let dh = height;
  let dx = 0;
  let dy = 0;
  if (imageRatio > canvasRatio) {
    dw = height * imageRatio;
    dx = (width - dw) / 2;
  } else {
    dh = width / imageRatio;
    dy = (height - dh) / 2;
  }
  ctx.drawImage(image, dx, dy, dw, dh);
}

export function CinematicSite() {
  const [reduced, setReduced] = useState(false);
  const [booted, setBooted] = useState(false);

  useEffect(() => {
    setReduced(prefersReducedMotion());
    setBooted(true);
  }, []);

  if (!booted) {
    return <Loader visible />;
  }

  return (
    <SmoothScroll enabled={!reduced}>
      <ExperienceBody reduced={reduced} />
    </SmoothScroll>
  );
}

function ExperienceBody({ reduced }: { reduced: boolean }) {
  const lenis = useLenis();
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const framesRef = useRef<HTMLImageElement[]>([]);
  const progressRef = useRef(0);
  const modeRef = useRef<"video" | "canvas">("video");
  const [mode, setMode] = useState<"video" | "canvas">("video");
  const [ready, setReady] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<(typeof nav)[number]["id"]>("hero");

  useEffect(() => {
    if (lenis) ScrollTrigger.refresh();
  }, [lenis]);

  useEffect(() => {
    const stage = stageRef.current;
    const track = trackRef.current;
    if (!stage || !track) return;

    const foundVideo = stage.querySelector<HTMLVideoElement>("[data-scrub-video]");
    const foundCanvas = stage.querySelector<HTMLCanvasElement>("[data-scrub-canvas]");
    if (!foundVideo || !foundCanvas) return;

    const video = foundVideo;
    const canvas = foundCanvas;
    const ctx = canvas.getContext("2d", { alpha: false });

    let cancelled = false;
    let trigger: ScrollTrigger | undefined;
    let raf = 0;
    let targetTime = 0;

    const preventPlay = () => {
      video.pause();
    };

    function paint(progress: number) {
      if (modeRef.current === "canvas" && ctx && framesRef.current.length) {
        const last = framesRef.current.length - 1;
        const index = Math.min(last, Math.max(0, Math.round(progress * last)));
        coverDraw(ctx, framesRef.current[index], canvas.width, canvas.height);
        return;
      }
      if (!video.duration || Number.isNaN(video.duration)) return;
      targetTime = Math.min(video.duration - 0.04, Math.max(0, progress * video.duration));
      if (!raf) {
        raf = requestAnimationFrame(() => {
          raf = 0;
          if (Math.abs(video.currentTime - targetTime) > 0.008) {
            video.currentTime = targetTime;
          }
        });
      }
    }

    function resizeCanvas() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      paint(progressRef.current);
    }

    function updateChrome(progress: number) {
      progressRef.current = progress;
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${progress})`;
      }
      paint(progress);
    }

    async function boot() {
      video.pause();
      video.addEventListener("play", preventPlay);

      await Promise.race([
        new Promise<void>((resolve) => {
          if (video.readyState >= 1) resolve();
          else video.addEventListener("loadedmetadata", () => resolve(), { once: true });
        }),
        new Promise<void>((resolve) => setTimeout(resolve, 4000)),
      ]);
      if (cancelled) return;

      const frames = await loadFrames();
      if (cancelled) return;
      if (frames?.length) framesRef.current = frames;

      const useCanvas = needsCanvasFallback() && Boolean(frames?.length);
      modeRef.current = useCanvas ? "canvas" : "video";
      setMode(modeRef.current);

      video.pause();
      video.currentTime = 0;
      resizeCanvas();

      if (!reduced) {
        trigger = ScrollTrigger.create({
          trigger: track,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.5,
          onUpdate: (self) => updateChrome(self.progress),
        });
      } else {
        paint(0);
      }

      setReady(true);
      requestAnimationFrame(() => ScrollTrigger.refresh());
    }

    void boot();
    window.addEventListener("resize", resizeCanvas);

    return () => {
      cancelled = true;
      window.removeEventListener("resize", resizeCanvas);
      video.removeEventListener("play", preventPlay);
      trigger?.kill();
      if (raf) cancelAnimationFrame(raf);
    };
  }, [reduced]);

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
      <VideoStage ref={stageRef} mode={mode} />

      <div
        ref={barRef}
        className="fixed left-0 top-0 z-40 h-[2px] w-full origin-left bg-bronze"
        style={{ transform: "scaleX(0)" }}
      />

      <header className="fixed inset-x-0 top-0 z-30 border-b border-white/5 bg-ink/35 backdrop-blur-md">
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
