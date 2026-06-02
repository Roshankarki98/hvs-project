"use client";

import type { HighwayProject } from "@/lib/types";
import { easeLuxury } from "@/lib/motion";
import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, MapPin, Route } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { GlassCard } from "../ui/GlassCard";
import { ProgressBar } from "../ui/ProgressBar";
import { VerificationBadge } from "../ui/VerificationBadge";

export function ProjectCard({ project }: { project: HighwayProject }) {
  const isComplete = project.status === "completed";

  return (
    <GlassCard className="group overflow-hidden !rounded-3xl p-0" hover>
      <div className="relative h-56 overflow-hidden sm:h-64">
      <div className="flex h-full w-full items-center justify-center bg-[#040506]">
  <div className="text-center">
  <p className="text-6xl">🚧</p>

    <h3 className="mt-4 text-3xl font-bold text-white">
      Coming Soon
    </h3>

    <p className="mt-3 text-white">
      Project Portfolio
    </p>

    <p className="mt-2 text-sm text-zinc-300">
      Project photographs and execution details
      will be updated soon.
    </p>
  </div>
</div>
       {/* <Image
          src={project.image}
          alt={project.name}
          fill
          className="object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, 50vw"
        />  */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#040506] via-[#040506]/40 to-transparent" />
        <div className="absolute top-5 left-5 flex flex-wrap gap-2">
          <span
            className={`glass rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.15em] ${
              isComplete ? "text-emerald-300" : "text-orange-300"
            }`}
          >
            {isComplete ? "Delivered" : "In Progress"}
          </span>
          <VerificationBadge level={project.verification} compact />
        </div>
        <div className="absolute top-5 right-5 text-right">
          <p className="text-[10px] uppercase tracking-widest text-zinc-500">
            Project Value
          </p>
          <p className="font-display text-2xl font-bold text-white">
            ₹{project.costCr.toFixed(2)}
            <span className="text-sm font-medium text-amber-400/90"> Cr</span>
          </p>
        </div>
      </div>

      <div className="space-y-5 p-7 lg:p-8">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0 flex-1">
            <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-orange-400/90">
              <Route className="h-3.5 w-3.5" />
              {project.highway}
            </p>
            <h3 className="font-display mt-2 text-xl font-bold leading-snug text-white transition-colors group-hover:text-amber-200 lg:text-2xl">
              {project.name}
            </h3>
            <p className="mt-2 text-xs text-zinc-600">{project.packageCode}</p>
          </div>
          <motion.div
            whileHover={{ scale: 1.08, rotate: 45 }}
            transition={{ duration: 0.4, ease: easeLuxury }}
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl glass text-zinc-400"
          >
            <ArrowUpRight className="h-5 w-5" />
          </motion.div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { label: "Length", value: `${project.lengthKm} km` },
            { label: "Award", value: project.awardDate },
            {
              label: "Timeline",
              value:
                project.actualCompletion ??
                project.likelyCompletion ??
                project.originalCompletion ??
                "—",
            },
            { label: "Mode", value: "EPC" },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-white/[0.06] bg-white/[0.02] px-3 py-2.5"
            >
              <p className="text-[10px] uppercase tracking-wider text-zinc-600">
                {item.label}
              </p>
              <p className="mt-1 text-xs font-medium text-zinc-300 line-clamp-2">
                {item.value}
              </p>
            </div>
          ))}
        </div>

        <p className="flex items-center gap-2 text-sm text-zinc-500">
          <MapPin className="h-3.5 w-3.5 text-orange-500/70" />
          {project.location}
        </p>

        <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-3.5">
          <p className="text-[10px] uppercase tracking-wider text-zinc-600">
            Client
          </p>
          <p className="mt-1 text-sm font-medium text-zinc-200">{project.client}</p>
          {project.projectAuthority && (
            <p className="mt-1.5 text-xs text-zinc-600">
              Project authority: {project.projectAuthority}
            </p>
          )}
        </div>

        <ProgressBar
          value={project.physicalProgress}
          label="Physical Progress"
          variant={isComplete ? "emerald" : "orange"}
        />
        <ProgressBar
          value={project.financialProgress}
          label="Financial Progress"
          variant={isComplete ? "emerald" : "orange"}
        />

        <Link
          href={project.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs text-zinc-600 hover:text-amber-400"
        >
          <ExternalLink className="h-3.5 w-3.5" />
          {project.source}
        </Link>
      </div>
    </GlassCard>
  );
}

export function ProjectCardCompact({ project }: { project: HighwayProject }) {
  const isComplete = project.status === "completed";
  return (
    <GlassCard className="group overflow-hidden !rounded-3xl p-0" hover>
      <div className={`relative overflow-hidden ${isComplete ? "h-52" : "h-44"}`}>
        <Image
          src={project.image}
          alt={project.name}
          fill
          className="object-cover transition-transform duration-[1.2s] group-hover:scale-105"
          sizes="33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#040506] to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-5">
          <h3 className="font-display text-lg font-bold text-white group-hover:text-amber-300">
            {project.name}
          </h3>
          <p className="mt-1 text-sm text-zinc-500">
            ₹{project.costCr} Cr · {project.lengthKm} km
          </p>
        </div>
      </div>
    </GlassCard>
  );
}
