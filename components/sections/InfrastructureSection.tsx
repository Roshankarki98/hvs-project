"use client";

import { machinery } from "@/lib/data";
import { Cog, Wrench } from "lucide-react";
import Image from "next/image";
import { DataDisclaimer } from "../ui/DataDisclaimer";
import { GlassCard } from "../ui/GlassCard";
import { Reveal } from "../ui/Reveal";
import { StaggerContainer, StaggerItem } from "../ui/Reveal";
import { SectionHeader } from "../ui/SectionHeader";
import { SectionShell } from "../ui/SectionShell";
import { VerificationBadge } from "../ui/VerificationBadge";

export function InfrastructureSection() {
  return (
    <SectionShell id="machinery">
      <div className="relative overflow-hidden py-[var(--section-py)]">
        <div className="absolute inset-0">
        <div className="flex h-full min-h-[500px] items-center justify-center">
  <div className="text-center">
    <p className="text-5xl">🏗️</p>

    <h3 className="mt-4 font-display text-2xl font-bold text-white">
      Coming Soon
    </h3>

    <p className="mt-3 text-zinc-400">
      Project Portfolio
    </p>

    <p className="mt-2 max-w-sm text-sm text-zinc-500">
      Project photographs and execution details
      will be updated soon.
    </p>
  </div>
</div>
          <div className="absolute inset-0 bg-gradient-to-b from-[#040506] via-[#040506]/95 to-[#040506]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
          <SectionHeader
            badge="Equipment & Machinery"
            title="Fleet Strength Behind Every Kilometre"
            subtitle="Heavy equipment is the backbone of HVS execution — enabling earthwork, paving, compaction, and structural works across extended highway alignments."
          />

          <DataDisclaimer className="mb-10">
            Fleet categories represent typical highway EPC capabilities. Confirm
            specific equipment availability through HVS corporate inquiry.
          </DataDisclaimer>

          <StaggerContainer className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {machinery.map((item) => (
              <StaggerItem key={item.name}>
                <GlassCard className="group p-6 lg:p-7" hover>
                  <div className="mb-3 flex items-start justify-between gap-2">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-500/15 text-orange-400">
                      <Cog className="h-5 w-5 transition-transform duration-700 group-hover:rotate-90" />
                    </div>
                    <VerificationBadge level={item.verification} compact />
                  </div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-amber-400/70">
                    {item.category}
                  </p>
                  <h3 className="mt-2 font-semibold text-white group-hover:text-amber-200">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-xs text-zinc-600">{item.note}</p>
                </GlassCard>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <Reveal delay={0.15}>
            <GlassCard
              className="mt-14 flex flex-col gap-5 p-8 sm:flex-row sm:items-center lg:p-10"
              hover={false}
            >
              <Wrench className="h-10 w-10 shrink-0 text-orange-400" />
              <div>
                <p className="font-display text-lg font-bold text-white">
                  Workforce + machinery = execution power
                </p>
                <p className="mt-2 text-sm leading-relaxed text-zinc-500">
                  HVS mobilises operators, engineers, and maintainers alongside
                  graders, pavers, and haulage fleets — keeping hill-corridor packages
                  productive through demanding seasons.
                </p>
              </div>
            </GlassCard>
          </Reveal>
        </div>
      </div>
    </SectionShell>
  );
}
