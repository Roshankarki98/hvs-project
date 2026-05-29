import { cn } from "@/lib/utils";
import type { VerificationLevel } from "@/lib/types";
import { BadgeCheck, BookOpen, Sparkles } from "lucide-react";

const config: Record<
  VerificationLevel,
  { label: string; className: string; icon: typeof BadgeCheck }
> = {
  verified: {
    label: "Verified Public Record",
    className: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
    icon: BadgeCheck,
  },
  public_record: {
    label: "Public Corporate Record",
    className: "border-sky-500/30 bg-sky-500/10 text-sky-300",
    icon: BookOpen,
  },
  illustrative: {
    label: "Illustrative / Confirm with HVS",
    className: "border-amber-500/30 bg-amber-500/10 text-amber-300",
    icon: Sparkles,
  },
};

export function VerificationBadge({
  level,
  className,
  compact = false,
}: {
  level: VerificationLevel;
  className?: string;
  compact?: boolean;
}) {
  const { label, className: style, icon: Icon } = config[level];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider",
        style,
        className
      )}
    >
      <Icon className="h-3 w-3 shrink-0" />
      {!compact && label}
    </span>
  );
}
