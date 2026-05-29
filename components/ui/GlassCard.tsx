"use client";

import { cn } from "@/lib/utils";
import { easeLuxury } from "@/lib/motion";
import { motion, type HTMLMotionProps } from "framer-motion";
import { type ReactNode, useRef } from "react";

type GlassCardProps = HTMLMotionProps<"div"> & {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  shine?: boolean;
  glow?: "orange" | "amber" | "cyan" | "none";
};

export function GlassCard({
  children,
  className,
  hover = true,
  shine = true,
  glow = "orange",
  ...props
}: GlassCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    el.style.setProperty("--mouse-x", `${x}%`);
    el.style.setProperty("--mouse-y", `${y}%`);
  };

  const glowRing =
    glow === "cyan"
      ? "hover:shadow-[0_0_50px_rgba(34,211,238,0.12)]"
      : glow === "amber"
        ? "hover:shadow-[0_0_50px_rgba(251,191,36,0.12)]"
        : glow === "orange"
          ? "hover:shadow-[0_0_50px_rgba(249,115,22,0.12)]"
          : "";

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      whileHover={hover ? { y: -6, scale: 1.01 } : undefined}
      transition={{ duration: 0.5, ease: easeLuxury }}
      className={cn(
        "glass-card rounded-2xl",
        shine && "card-shine",
        glowRing,
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
}
