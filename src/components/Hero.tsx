import type { ReactNode } from "react";
import { HeroDepartmentShowcase } from "./HeroDepartmentShowcase";

function FadeIn({ delay = 0, className = "", children }: { delay?: number; className?: string; children: ReactNode }) {
  return (
    <div className={`animate-fade-up ${className}`} style={{ animationDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-ink-950 pt-28 pb-14 sm:pt-36 lg:pb-20">
      <div aria-hidden className="absolute inset-0 -z-10 bg-grid mask-radial" />
      <div aria-hidden className="glow absolute -top-72 left-1/2 -z-10 h-[56rem] w-[90rem] -translate-x-1/2 text-palm-600/30" />
      <div aria-hidden className="glow absolute top-1/4 -right-60 -z-10 size-[44rem] text-palm-400/15" />
      <div aria-hidden className="glow absolute -bottom-40 -left-60 -z-10 size-[40rem] text-palm-900/50" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <FadeIn>
          <HeroDepartmentShowcase />
        </FadeIn>
      </div>
    </section>
  );
}
