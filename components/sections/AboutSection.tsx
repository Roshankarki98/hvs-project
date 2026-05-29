"use client";

import { company, leadership } from "@/lib/data";
import { Target } from "lucide-react";
import Image from "next/image";
import { GlassCard } from "../ui/GlassCard";
import { Reveal } from "../ui/Reveal";
import { SectionHeader } from "../ui/SectionHeader";
import { SectionShell } from "../ui/SectionShell";

export function AboutSection() {
  return (
    <SectionShell id="about" ambient="orange">
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeader
          badge="About HVS"
          title="An Independent Infrastructure Company"
          subtitle={company.description}
        />

        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal direction="left">
            <div className="group relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/[0.08]">
              <Image
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&q=85"
                alt="HVS construction execution"
                fill
                className="object-cover transition-transform duration-[1.4s] group-hover:scale-105"
                sizes="50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#040506] to-transparent" />
            </div>
          </Reveal>

          <Reveal direction="right" delay={0.1}>
            <div className="space-y-8">
              <GlassCard hover={false} className="p-7">
                <div className="flex gap-4">
                  <Target className="h-8 w-8 shrink-0 text-amber-400" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-orange-400/80">
                      Vision
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                      {company.vision}
                    </p>
                  </div>
                </div>
              </GlassCard>
              <GlassCard hover={false} className="p-7">
                <p className="text-xs font-semibold uppercase tracking-wider text-orange-400/80">
                  Mission
                </p>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {company.mission}
                </p>
              </GlassCard>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  Leadership
                </p>
                <ul className="mt-4 space-y-3">
                  {leadership.map((person) => (
                    <li
                      key={person.name}
                      className="flex justify-between border-b border-white/[0.06] pb-3 text-sm last:border-0"
                    >
                      <span className="text-zinc-300">{person.name}</span>
                      <span className="text-zinc-600">{person.role}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </SectionShell>
  );
}
