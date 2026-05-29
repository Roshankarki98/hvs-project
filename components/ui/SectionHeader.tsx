"use client";

import { Reveal } from "./Reveal";

type SectionHeaderProps = {
  badge: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
};

export function SectionHeader({
  badge,
  title,
  subtitle,
  align = "center",
}: SectionHeaderProps) {
  const alignClass = align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <div className={`mb-20 max-w-3xl ${alignClass}`}>
      <Reveal>
        <span className="glass inline-flex items-center gap-2.5 rounded-full px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-orange-300/90">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-gradient-to-r from-orange-500 to-amber-400" />
          </span>
          {badge}
        </span>
      </Reveal>
      <Reveal delay={0.12}>
        <h2 className="font-display mt-7 text-3xl font-bold leading-[1.15] tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
          {title}
        </h2>
        <div
          className={`mt-6 h-px w-24 bg-gradient-to-r from-orange-500 via-amber-400 to-transparent ${
            align === "center" ? "mx-auto" : ""
          }`}
        />
      </Reveal>
      {subtitle && (
        <Reveal delay={0.22}>
          <p className="mt-7 text-base leading-[1.8] text-zinc-400/90 sm:text-lg">
            {subtitle}
          </p>
        </Reveal>
      )}
    </div>
  );
}
