"use client";

type LogoProps = {
  glow?: boolean;
  compact?: boolean;
};

export function Logo({ glow = false, compact = false }: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-3 ${glow ? "logo-glow" : ""}`}>
      <svg
        viewBox="0 0 48 48"
        className={compact ? "h-7 w-7" : "h-9 w-9"}
        aria-hidden="true"
      >
        <path
          d="M24 4c7.5 7.2 9.5 14.8 9.5 20S31.5 36.8 24 44C16.5 36.8 14.5 29.2 14.5 24S16.5 11.2 24 4Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          className="text-bronze"
        />
        <circle cx="24" cy="24" r="3.2" className="fill-bronze" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.35rem] tracking-[0.18em] text-bone">
          VÓRTICE
        </span>
        {!compact && (
          <span className="mt-1 text-[9px] uppercase tracking-brand text-bronze/80">
            Empreendimentos
          </span>
        )}
      </span>
    </span>
  );
}
