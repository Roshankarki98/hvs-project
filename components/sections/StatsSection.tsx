"use client";

import { illustrativeStats, verifiedStats } from "@/lib/data";
import { Reveal, StaggerContainer, StaggerItem } from "../ui/Reveal";
import { SectionHeader } from "../ui/SectionHeader";
import { SectionShell } from "../ui/SectionShell";
import { VerificationBadge } from "../ui/VerificationBadge";
import { GlassCard } from "../ui/GlassCard";

function formatStatValue(value: number | string, suffix?: string) {
  if (typeof value === "number") {
    const display =
      value % 1 !== 0 ? value.toFixed(2) : String(Math.round(value));
    return (
      <>
        {display}
        {suffix && <span className="gradient-text text-2xl">{suffix}</span>}
      </>
    );
  }
  return (
    <>
      {value}
      {suffix && <span className="gradient-text text-xl">{suffix}</span>}
    </>
  );
}

export function StatsSection() {
  return (
    <SectionShell id="stats">
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeader
          badge="HVS at a Glance"
          title="Scale Built Over 29 Years"
          subtitle="Independent infrastructure execution — measured by experience, corridor length, portfolio value, and regional commitment."
        />

        <StaggerContainer className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {verifiedStats.map((stat) => (
            <StaggerItem key={stat.label}>
              <GlassCard className="p-8 lg:p-9" hover>
                <VerificationBadge
                  level={stat.verification}
                  compact
                  className="mb-4"
                />
                <p className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
                  {formatStatValue(stat.value, stat.suffix)}
                </p>
                <p className="mt-3 text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">
                  {stat.label}
                </p>
              </GlassCard>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <Reveal delay={0.2}>
          <div className="mt-12 grid gap-4 sm:grid-cols-3">
            {illustrativeStats.map((stat) => (
              <GlassCard key={stat.label} hover={false} className="p-6 text-center sm:text-left">
                <p className="font-display text-2xl font-bold text-white">
                  {formatStatValue(stat.value, stat.suffix)}
                </p>
                <p className="mt-2 text-sm text-zinc-500">{stat.label}</p>
              </GlassCard>
            ))}
          </div>
        </Reveal>
      </div>
    </SectionShell>
  );
}
