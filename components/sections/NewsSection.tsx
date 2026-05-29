"use client";

import { newsItems } from "@/lib/data";
import { ExternalLink } from "lucide-react";
import Link from "next/link";
import { GlassCard } from "../ui/GlassCard";
import { StaggerContainer, StaggerItem } from "../ui/Reveal";
import { SectionHeader } from "../ui/SectionHeader";
import { SectionShell } from "../ui/SectionShell";
import { VerificationBadge } from "../ui/VerificationBadge";

export function NewsSection() {
  return (
    <SectionShell id="news">
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeader
          badge="HVS News"
          title="Milestones & Industry Updates"
          subtitle="Company-focused updates and publicly reported project milestones — sourced from industry publications and official project dashboards."
        />

        <StaggerContainer className="grid gap-6 md:grid-cols-3 lg:gap-8">
          {newsItems.map((item) => (
            <StaggerItem key={item.id}>
              <GlassCard className="flex h-full flex-col p-7">
                <div className="mb-4 flex items-center justify-between gap-2">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-orange-400/90">
                    {item.category}
                  </span>
                  <VerificationBadge level={item.verification} compact />
                </div>
                <p className="text-xs text-zinc-600">{item.date}</p>
                <h3 className="font-display mt-3 text-lg font-bold leading-snug text-white">
                  {item.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-500">
                  {item.excerpt}
                </p>
                {item.sourceUrl && (
                  <Link
                    href={item.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-amber-400/90 hover:text-amber-300"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Read source
                  </Link>
                )}
              </GlassCard>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </SectionShell>
  );
}
