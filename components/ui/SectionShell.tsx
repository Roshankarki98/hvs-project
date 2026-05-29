import { cn } from "@/lib/utils";
import { type ReactNode } from "react";

type SectionShellProps = {
  id?: string;
  children: ReactNode;
  className?: string;
  ambient?: "orange" | "amber" | "cyan" | "none";
};

export function SectionShell({
  id,
  children,
  className,
  ambient = "none",
}: SectionShellProps) {
  const ambientClass =
    ambient === "orange"
      ? "before:absolute before:inset-0 before:bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(249,115,22,0.08),transparent)]"
      : ambient === "amber"
        ? "before:absolute before:inset-0 before:bg-[radial-gradient(ellipse_60%_40%_at_80%_50%,rgba(251,191,36,0.05),transparent)]"
        : ambient === "cyan"
          ? "before:absolute before:inset-0 before:bg-[radial-gradient(ellipse_60%_40%_at_20%_80%,rgba(34,211,238,0.06),transparent)]"
          : "";

  return (
    <section
      id={id}
      className={cn(
        "section-shell relative overflow-hidden",
        ambient !== "none" && "before:pointer-events-none before:z-0",
        ambientClass,
        className
      )}
    >
      <div className="relative z-10">{children}</div>
    </section>
  );
}
