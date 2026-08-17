"use client";

export function AmenityIcon({ id }: { id: string }) {
  const common = "h-8 w-8 stroke-bronze";
  switch (id) {
    case "piscina":
      return (
        <svg viewBox="0 0 32 32" fill="none" className={common} aria-hidden="true">
          <path d="M4 20c2.4-1.6 4.8-1.6 7.2 0s4.8 1.6 7.2 0 4.8-1.6 7.2 0" strokeWidth="1.4" />
          <path d="M4 24c2.4-1.6 4.8-1.6 7.2 0s4.8 1.6 7.2 0 4.8-1.6 7.2 0" strokeWidth="1.4" />
          <path d="M8 8h16v8H8z" strokeWidth="1.4" />
        </svg>
      );
    case "academia":
      return (
        <svg viewBox="0 0 32 32" fill="none" className={common} aria-hidden="true">
          <path d="M6 12v8M10 10v12M22 10v12M26 12v8M10 16h12" strokeWidth="1.4" />
        </svg>
      );
    case "coworking":
      return (
        <svg viewBox="0 0 32 32" fill="none" className={common} aria-hidden="true">
          <rect x="5" y="8" width="22" height="14" strokeWidth="1.4" />
          <path d="M5 22h22M12 26h8" strokeWidth="1.4" />
        </svg>
      );
    case "pet":
      return (
        <svg viewBox="0 0 32 32" fill="none" className={common} aria-hidden="true">
          <circle cx="11" cy="12" r="2.2" strokeWidth="1.4" />
          <circle cx="21" cy="12" r="2.2" strokeWidth="1.4" />
          <circle cx="8" cy="18" r="2" strokeWidth="1.4" />
          <circle cx="24" cy="18" r="2" strokeWidth="1.4" />
          <ellipse cx="16" cy="21" rx="4.5" ry="3.5" strokeWidth="1.4" />
        </svg>
      );
    case "salao":
      return (
        <svg viewBox="0 0 32 32" fill="none" className={common} aria-hidden="true">
          <path d="M6 24V12l10-6 10 6v12" strokeWidth="1.4" />
          <path d="M13 24v-7h6v7" strokeWidth="1.4" />
        </svg>
      );
    case "kids":
      return (
        <svg viewBox="0 0 32 32" fill="none" className={common} aria-hidden="true">
          <circle cx="16" cy="11" r="4" strokeWidth="1.4" />
          <path d="M8 26c1.5-5 4.5-8 8-8s6.5 3 8 8" strokeWidth="1.4" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 32 32" fill="none" className={common} aria-hidden="true">
          <rect x="7" y="10" width="18" height="14" strokeWidth="1.4" />
          <path d="M12 10V8h8v2M16 14v6" strokeWidth="1.4" />
          <circle cx="16" cy="22" r="1.2" fill="currentColor" className="fill-bronze" />
        </svg>
      );
  }
}
