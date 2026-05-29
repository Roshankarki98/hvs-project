import { cn } from "@/lib/utils";
import { Info } from "lucide-react";

export function DataDisclaimer({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "glass flex gap-3 rounded-2xl border-amber-500/20 p-5 text-sm leading-relaxed text-zinc-400",
        className
      )}
    >
      <Info className="mt-0.5 h-5 w-5 shrink-0 text-amber-400/80" />
      <p>{children}</p>
    </div>
  );
}
