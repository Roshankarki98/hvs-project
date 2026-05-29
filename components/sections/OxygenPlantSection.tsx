"use client";

import { oxygenVertical } from "@/lib/data";
import { HeartPulse, Shield, Truck } from "lucide-react";
import Image from "next/image";
import { DataDisclaimer } from "../ui/DataDisclaimer";
import { GlassCard } from "../ui/GlassCard";
import { Reveal } from "../ui/Reveal";
import { SectionHeader } from "../ui/SectionHeader";
import { SectionShell } from "../ui/SectionShell";
import { VerificationBadge } from "../ui/VerificationBadge";

export function OxygenPlantSection() {
  return (
    <SectionShell id="oxygen" ambient="cyan">
      <div className="pointer-events-none absolute right-0 top-1/2 h-[600px] w-[600px] -translate-y-1/2 translate-x-1/3 rounded-full bg-cyan-500/[0.06] blur-[140px]" />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeader
          badge="Oxygen Plant"
          title={oxygenVertical.title}
          subtitle="Stated business vertical. Confirm operational details directly with HVS before procurement decisions."
        />

        <DataDisclaimer className="mb-12">
          {oxygenVertical.disclaimer}
        </DataDisclaimer>

        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
          <Reveal direction="left">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-cyan-500/20">
              <Image
                src="https://images.unsplash.com/photo-1579684385127-1ef15f558a1c?w=1200&q=85"
                alt="Medical healthcare infrastructure"
                fill
                className="object-cover"
                sizes="50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-[#040506]/90 via-cyan-950/20 to-transparent" />
              <VerificationBadge
                level={oxygenVertical.verification}
                className="absolute top-5 left-5"
              />
            </div>
          </Reveal>

          <Reveal direction="right" delay={0.12}>
            <div className="space-y-8">
              <ul className="space-y-3">
                {oxygenVertical.capabilities.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-sm text-zinc-400"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="grid grid-cols-2 gap-5">
                {oxygenVertical.illustrativeFacts.map((fact) => (
                  <GlassCard key={fact.label} glow="cyan" className="p-6">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-zinc-600">
                      {fact.label}
                    </p>
                    <p className="font-display mt-2 text-xl font-bold text-white">
                      {fact.value}
                      {fact.unit && (
                        <span className="ml-1 text-xs font-normal text-cyan-400">
                          {fact.unit}
                        </span>
                      )}
                    </p>
                  </GlassCard>
                ))}
              </div>

              <div className="flex flex-wrap gap-3">
                {[
                  { icon: Shield, text: "Quality systems (confirm)" },
                  { icon: Truck, text: "Cylinder logistics" },
                  { icon: HeartPulse, text: "Healthcare supply" },
                ].map(({ icon: Icon, text }) => (
                  <div
                    key={text}
                    className="glass flex items-center gap-2.5 rounded-full px-5 py-2.5"
                  >
                    <Icon className="h-4 w-4 text-cyan-400" />
                    <span className="text-sm text-zinc-400">{text}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </SectionShell>
  );
}
