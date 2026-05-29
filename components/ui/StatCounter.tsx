"use client";

import { easeLuxury } from "@/lib/motion";
import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { GlassCard } from "./GlassCard";

type StatCounterProps = {
  value: number;
  suffix?: string;
  label: string;
};

export function StatCounter({ value, suffix = "", label }: StatCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const duration = 2400;
    const startTime = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      setCount(Math.round(eased * value));
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [isInView, value]);

  return (
    <div ref={ref}>
      <GlassCard
        hover
        className="p-8 lg:p-9"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: easeLuxury }}
      >
        <p className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.25rem]">
          {count}
          <span className="gradient-text">{suffix}</span>
        </p>
        <p className="mt-3 text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">
          {label}
        </p>
      </GlassCard>
    </div>
  );
}
