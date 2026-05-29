"use client";

import { company, majorProjects, regionalImpact } from "@/lib/data";
import { MapPin, Users } from "lucide-react";
import Image from "next/image";
import { GlassCard } from "../ui/GlassCard";
import { Reveal, StaggerContainer, StaggerItem } from "../ui/Reveal";
import { SectionHeader } from "../ui/SectionHeader";
import { SectionShell } from "../ui/SectionShell";

export function RegionalImpactSection() {
  const totalKm = majorProjects.reduce((s, p) => s + p.lengthKm, 0);

  return (
    <SectionShell id="impact" ambient="amber">
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeader
          badge="Regional Impact"
          title="Connecting Northeast India"
          subtitle="HVS infrastructure works create lasting connectivity, employment, and economic opportunity — executed as an independent contractor on government-awarded public works."
        />

        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal direction="left">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/[0.08]">
              <Image
                src="https://images.unsplash.com/photo-1469854523086-cc02afe5c88f?w=1200&q=85"
                alt="Northeast India connectivity"
                fill
                className="object-cover"
                sizes="50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-[#040506] via-transparent to-orange-900/20" />
              <GlassCard
                hover={false}
                className="absolute bottom-6 left-6 right-6 !rounded-2xl p-6"
              >
                <MapPin className="h-6 w-6 text-amber-400" />
                <p className="font-display mt-3 text-3xl font-bold text-white">
                  {totalKm.toFixed(0)}+ km
                </p>
                <p className="text-sm text-zinc-500">Highway corridors · HVS execution</p>
              </GlassCard>
            </div>
          </Reveal>

          <Reveal direction="right">
            <StaggerContainer className="grid gap-5">
              {regionalImpact.map((point) => (
                <StaggerItem key={point.title}>
                  <GlassCard className="p-6" hover>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-display font-bold text-white">
                          {point.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-zinc-500">
                          {point.description}
                        </p>
                      </div>
                      {point.metric && (
                        <span className="shrink-0 rounded-lg bg-orange-500/10 px-3 py-1.5 text-xs font-semibold text-amber-400">
                          {point.metric}
                        </span>
                      )}
                    </div>
                  </GlassCard>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <GlassCard
            hover={false}
            className="mt-14 flex flex-col items-center gap-4 p-8 text-center sm:flex-row sm:text-left lg:p-10"
          >
            <Users className="h-12 w-12 shrink-0 text-orange-400" />
            <div>
              <p className="font-display text-xl font-bold text-white">
                {company.shortName} — Independent. Regional. Accountable.
              </p>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-500">
                When public infrastructure programs require proven contractors, HVS
                brings engineering teams, machinery, and execution experience. We
                partner with government authorities — we are not part of them.
              </p>
            </div>
          </GlassCard>
        </Reveal>
      </div>
    </SectionShell>
  );
}
