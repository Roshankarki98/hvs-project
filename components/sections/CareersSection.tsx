"use client";

import { careerRoles } from "@/lib/data";
import { ArrowRight, Briefcase } from "lucide-react";
import { DataDisclaimer } from "../ui/DataDisclaimer";
import { GlassCard } from "../ui/GlassCard";
import { StaggerContainer, StaggerItem } from "../ui/Reveal";
import { SectionHeader } from "../ui/SectionHeader";
import { SectionShell } from "../ui/SectionShell";
import { VerificationBadge } from "../ui/VerificationBadge";

export function CareersSection() {
  return (
    <SectionShell id="careers" ambient="orange">
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeader
          badge="Careers"
          title="Build Northeast India With HVS"
          subtitle="Sample role cards for future HR integration. Submit inquiries via the contact form for current openings."
        />

        <DataDisclaimer className="mb-10">
          Positions below are illustrative website placeholders unless HVS publishes
          official vacancies. We do not claim active hiring for specific roles without
          company confirmation.
        </DataDisclaimer>

        <StaggerContainer className="grid gap-6 md:grid-cols-3 lg:gap-8">
          {careerRoles.map((role) => (
            <StaggerItem key={role.id}>
              <GlassCard className="flex h-full flex-col p-7">
                <Briefcase className="h-8 w-8 text-orange-400" />
                <VerificationBadge
                  level={role.verification}
                  className="mt-4 w-fit"
                />
                <h3 className="font-display mt-4 text-xl font-bold text-white">
                  {role.title}
                </h3>
                <p className="mt-2 text-sm text-zinc-500">{role.department}</p>
                <p className="mt-4 text-sm text-zinc-600">
                  {role.location} · {role.type}
                </p>
                <a
                  href="#contact"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-amber-400 transition-colors hover:text-amber-300"
                >
                  Express interest
                  <ArrowRight className="h-4 w-4" />
                </a>
              </GlassCard>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </SectionShell>
  );
}
