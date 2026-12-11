import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={cn("h-8 w-8", className)} aria-hidden="true">
      <circle cx="16" cy="16" r="16" fill="currentColor" />
      <ellipse cx="16" cy="16" rx="6.5" ry="9.5" transform="rotate(30 16 16)" fill="var(--background)" />
      <path d="M12.2 9.6c3.2 2.6 4.4 9.6 7.6 12.8" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-2.5" aria-label="Brew & Bean Cafe home">
      <LogoMark className={light ? "text-accent" : "text-primary"} />
      <span className="leading-none">
        <span className="block font-display text-xl font-semibold tracking-tight">Brew &amp; Bean</span>
        <span className={cn("block text-[10px] uppercase tracking-[0.3em]", light ? "text-espresso-foreground/60" : "text-muted-foreground")}>
          Cafe · Est. 2016
        </span>
      </span>
    </Link>
  );
}
