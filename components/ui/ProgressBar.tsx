"use client";

import { easeLuxury } from "@/lib/motion";
import { motion } from "framer-motion";

type ProgressBarProps = {
  value: number;
  label?: string;
  showValue?: boolean;
  variant?: "orange" | "emerald";
};

export function ProgressBar({
  value,
  label = "Progress",
  showValue = true,
  variant = "orange",
}: ProgressBarProps) {
  const gradient =
    variant === "emerald"
      ? "from-emerald-500 via-emerald-400 to-teal-400"
      : "from-orange-600 via-orange-500 to-amber-400";
  const glow =
    variant === "emerald"
      ? "shadow-[0_0_14px_rgba(16,185,129,0.45)]"
      : "shadow-[0_0_14px_rgba(249,115,22,0.45)]";

  return (
    <div>
      <div className="mb-2.5 flex justify-between text-sm">
        <span className="text-zinc-500">{label}</span>
        {showValue && (
          <span
            className={
              variant === "emerald"
                ? "font-semibold text-emerald-400"
                : "font-semibold text-amber-400"
            }
          >
            {value}%
          </span>
        )}
      </div>
      <div className="relative h-2 overflow-hidden rounded-full bg-white/[0.06]">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${Math.min(value, 100)}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.8, ease: easeLuxury }}
          className={`absolute inset-y-0 left-0 rounded-full bg-gradient-to-r ${gradient} ${glow}`}
        />
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: [0, 1, 0] }}
          viewport={{ once: true }}
          transition={{ duration: 2, delay: 0.5 }}
          className={`absolute inset-y-0 left-0 w-full bg-gradient-to-r ${gradient} opacity-30`}
          style={{ width: `${Math.min(value, 100)}%` }}
        />
      </div>
    </div>
  );
}
