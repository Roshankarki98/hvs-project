"use client";

import { company, leadership } from "@/lib/data";
import { Award, MapPin, Shield, Target } from "lucide-react";
import Image from "next/image";
import { GlassCard } from "../ui/GlassCard";
import { Reveal } from "../ui/Reveal";
import { SectionHeader } from "../ui/SectionHeader";
import { SectionShell } from "../ui/SectionShell";

const credentials = [
  { value: "₹871 Cr+", label: "Project Portfolio" },
  { value: "70.21 km", label: "Highway Portfolio" },
  { value: "Est. 1996", label: "Year Founded" },
  { value: "NHIDCL", label: "Project Authority" },
];

export function AboutSection() {
  return (
    <SectionShell id="about" ambient="orange">
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeader
          badge="About HVS"
          title="Building Roads and Infrastructure Since 1996"
          subtitle="HVS Construction Materials Pvt. Ltd. has been delivering government highway projects across Manipur and Northeast India since 1996 — executing complex EPC contracts under NHIDCL and the Bharatmala Pariyojana."
        />

        <div className="grid items-start gap-14 lg:grid-cols-2 lg:gap-20">

          {/* Left — image with credential overlays */}
          <Reveal direction="left">
            <div className="group relative overflow-hidden rounded-3xl border border-white/[0.08]">
              <div className="relative aspect-[4/3]">
                <Image
                  src="/images/hvs-project-site.jpg"
                  alt="HVS Infrastructure active project site, Northeast India"
                  fill
                  className="object-cover transition-transform duration-[1.4s] group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#040506] via-[#040506]/30 to-transparent" />

                {/* NHIDCL badge top left */}
                <div className="absolute top-5 left-5">
                  <div className="glass inline-flex items-center gap-2 rounded-full px-4 py-2">
                    <Shield className="h-3.5 w-3.5 text-orange-400" />
                    <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-orange-300">
                      NHIDCL Empanelled
                    </span>
                  </div>
                </div>

                {/* Bharatmala badge top right */}
                <div className="absolute top-5 right-5">
                  <div className="glass inline-flex items-center gap-2 rounded-full px-4 py-2">
                    <Award className="h-3.5 w-3.5 text-amber-400" />
                    <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-amber-300">
                      Bharatmala Pariyojana
                    </span>
                  </div>
                </div>

                {/* Stat overlays bottom */}
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-3">
                  <div className="glass rounded-2xl px-5 py-3.5">
                    <p className="font-display text-2xl font-bold text-white">
                      ₹871 Cr+
                    </p>
                    <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-400">
                      Project Portfolio
                    </p>
                  </div>
                  <div className="glass rounded-2xl px-5 py-3.5 text-right">
                    <p className="font-display text-2xl font-bold text-white">
                      70.21 km
                    </p>
                    <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-400">
                      Highway Portfolio
                    </p>
                  </div>
                </div>
              </div>

              {/* Credential strip below image */}
              <div className="grid grid-cols-4 divide-x divide-white/[0.06] border-t border-white/[0.06] bg-white/[0.02]">
                {credentials.map((item) => (
                  <div key={item.label} className="px-4 py-4 text-center">
                    <p className="font-display text-base font-bold text-white">
                      {item.value}
                    </p>
                    <p className="mt-1 text-[9px] font-semibold uppercase tracking-[0.14em] text-zinc-600">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Right — company narrative + vision/mission/leadership */}
          <Reveal direction="right" delay={0.1}>
            <div className="space-y-7">

              {/* Company narrative */}
              <div className="space-y-4 border-b border-white/[0.06] pb-7">
                <div className="inline-flex items-center gap-2">
                  <MapPin className="h-3.5 w-3.5 text-zinc-600" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-500">
                    Patsoi, Imphal, Manipur
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-zinc-400">
                  Founded in 1996 and headquartered in Patsoi, Imphal, HVS has
                  grown from a regional contractor into one of Manipur's
                  established highway execution firms. Our active portfolio
                  includes two ongoing NHIDCL packages on NH-202 and NH-29
                  under the Imphal–Ukhrul–Jessami Economic Corridor, with a
                  combined contract value of{" "}
                  <span className="font-medium text-zinc-200">₹719.55 Cr</span>{" "}
                  and{" "}
                  <span className="font-medium text-zinc-200">55.49 km</span>{" "}
                  of road under construction.
                </p>
                <p className="text-sm leading-relaxed text-zinc-400">
                  Our completed works include the{" "}
                  <span className="font-medium text-zinc-200">
                    Akash Bridge to Jessami — NH-202 (Pkg-II Manipur)
                  </span>
                  , a ₹152.11 Cr EPC package delivered in March 2025 under
                  NHIDCL — on schedule and within scope.
                </p>
              </div>

              {/* Vision */}
              <GlassCard hover={false} className="p-6">
                <div className="flex gap-4">
                  <Target className="h-7 w-7 shrink-0 text-amber-400" />
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-orange-400/80">
                      Vision
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                      {company.vision}
                    </p>
                  </div>
                </div>
              </GlassCard>

              {/* Mission */}
              <GlassCard hover={false} className="p-6">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-orange-400/80">
                  Mission
                </p>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {company.mission}
                </p>
              </GlassCard>

              {/* Leadership */}
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-500">
                  Board of Directors
                </p>
                <ul className="mt-4 space-y-3">
                  {leadership.map((person) => (
                    <li
                      key={person.name}
                      className="flex items-center justify-between border-b border-white/[0.06] pb-3 text-sm last:border-0"
                    >
                      <span className="font-medium text-zinc-300">
                        {person.name}
                      </span>
                      <span className="text-[11px] text-zinc-600">
                        {person.role}
                      </span>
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