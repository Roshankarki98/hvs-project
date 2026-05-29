"use client";

import { capabilities } from "@/lib/data";
import {
  BrickWall,
  Building2,
  Cog,
  Route,
  Truck,
  Users,
} from "lucide-react";
import { GlassCard } from "../ui/GlassCard";
import { StaggerContainer, StaggerItem } from "../ui/Reveal";
import { SectionHeader } from "../ui/SectionHeader";
import { SectionShell } from "../ui/SectionShell";
import { VerificationBadge } from "../ui/VerificationBadge";

const iconMap = {
  highway: Route,
  road: Truck,
  bridge: Building2,
  brick: BrickWall,
  workforce: Users,
  machinery: Cog,
};

export function CapabilitiesSection() {
  return (
    <SectionShell id="capabilities" ambient="amber">
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeader
          badge="Construction Capability"
          title="What HVS Delivers"
          subtitle="Integrated highway engineering, civil execution, workforce, and equipment — the full capability stack of an independent Northeast infrastructure contractor."
        />

        <StaggerContainer className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {capabilities.map((cap) => {
            const Icon = iconMap[cap.icon as keyof typeof iconMap] ?? Route;
            return (
              <StaggerItem key={cap.title}>
                <GlassCard className="flex h-full flex-col p-7 lg:p-8">
                  <div className="mb-5 flex items-start justify-between gap-3">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500/25 to-amber-500/5 text-orange-400">
                      <Icon className="h-7 w-7" />
                    </div>
                    <VerificationBadge level={cap.verification} compact />
                  </div>
                  <h3 className="font-display text-lg font-bold text-white">
                    {cap.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-[1.8] text-zinc-500">
                    {cap.description}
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
