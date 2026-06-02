"use client";

import { brickVertical } from "@/lib/data";
import { Factory, Leaf, Layers, Package } from "lucide-react";
import { DataDisclaimer } from "../ui/DataDisclaimer";
import { GlassCard } from "../ui/GlassCard";
import { Reveal } from "../ui/Reveal";
import { SectionHeader } from "../ui/SectionHeader";
import { SectionShell } from "../ui/SectionShell";
import { VerificationBadge } from "../ui/VerificationBadge";

export function BrickManufacturingSection() {
  return (
    <SectionShell id="bricks" ambient="amber">
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeader
          badge="Brick Manufacturing"
          title={brickVertical.title}
          subtitle="Materials vertical aligned with GST Factory/Manufacturing registration — production metrics are illustrative."
        />

        <DataDisclaimer className="mb-12">
          {brickVertical.disclaimer}
        </DataDisclaimer>

        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
          <Reveal direction="right" delay={0.1} className="order-2 lg:order-1">
            <div className="grid gap-5 sm:grid-cols-2">
              {brickVertical.illustrativeFacts.map((fact) => (
                <GlassCard key={fact.label} glow="amber" className="p-6 lg:p-7">
                  <VerificationBadge
                    level={brickVertical.verification}
                    compact
                    className="mb-3"
                  />
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-zinc-600">
                    {fact.label}
                  </p>
                  <p className="font-display mt-3 text-2xl font-bold gradient-text">
                    {fact.value}
                    {fact.unit && (
                      <span className="text-sm font-normal text-amber-400/80">
                        {" "}
                        {fact.unit}
                      </span>
                    )}
                  </p>
                </GlassCard>
              ))}
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {[
                { icon: Factory, label: "Production" },
                { icon: Leaf, label: "Fly ash blend" },
                { icon: Package, label: "Bulk supply" },
              ].map(({ icon: Icon, label }) => (
                <GlassCard
                  key={label}
                  className="flex flex-col items-center gap-3 p-5 text-center"
                >
                  <Icon className="h-6 w-6 text-amber-400" />
                  <span className="text-xs font-bold text-zinc-400">
                    {label}
                  </span>
                </GlassCard>
              ))}
            </div>
          </Reveal>

          <Reveal direction="left" className="order-1 lg:order-2">
            <div className="group relative aspect-[4/3] overflow-hidden rounded-3xl border border-amber-500/20">
              <div className="flex h-full items-center justify-center">
                <div className="text-center px-6">
                  <p className="text-6xl">🏭</p>

                  <h3 className="mt-4 font-display text-3xl font-bold text-white">
                    Coming Soon
                  </h3>

                  <p className="mt-3 text-zinc-300">
                    Brick & Building Materials Manufacturing
                  </p>

                  <p className="mt-2 max-w-sm text-sm text-zinc-400">
                    Factory photographs and production facility
                    details will be updated soon.
                  </p>
                </div>
              </div>

              <div className="absolute inset-0 bg-gradient-to-t from-[#040506] to-transparent" />

              <div className="glass absolute top-6 left-6 flex items-center gap-2.5 rounded-full px-5 py-2.5">
                <Layers className="h-4 w-4 text-amber-400" />
                <span className="text-sm font-semibold text-white">
                  Manufacturing Facility
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </SectionShell>
  );
}