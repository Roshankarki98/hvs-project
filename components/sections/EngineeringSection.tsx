"use client";

import { engineeringPillars } from "@/lib/data";
import {
  ClipboardCheck,
  Layers,
  Mountain,
  Settings2,
} from "lucide-react";
import { GlassCard } from "../ui/GlassCard";
import { StaggerContainer, StaggerItem } from "../ui/Reveal";
import { SectionHeader } from "../ui/SectionHeader";
import { SectionShell } from "../ui/SectionShell";

const iconMap = {
  epc: Settings2,
  quality: ClipboardCheck,
  terrain: Mountain,
  control: Layers,
};

export function EngineeringSection() {
  return (
    <SectionShell id="engineering" ambient="orange">
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeader
          badge="Engineering Excellence"
          title="Precision Built Into Every Package"
          subtitle="HVS applies structured engineering discipline — from terrain adaptation and quality systems to EPC controls — on every highway and civil works assignment."
        />

        <StaggerContainer className="grid gap-6 sm:grid-cols-2 lg:gap-8">
          {engineeringPillars.map((pillar) => {
            const Icon = iconMap[pillar.icon as keyof typeof iconMap] ?? Settings2;
            return (
              <StaggerItem key={pillar.title}>
                <GlassCard className="h-full p-8" hover>
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500/30 to-transparent">
                    <Icon className="h-7 w-7 text-orange-400" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-4 text-sm leading-[1.85] text-zinc-500">
                    {pillar.description}
                  </p>
                </GlassCard>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </SectionShell>
  );
}
