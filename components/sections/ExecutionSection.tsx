"use client";

import { executionDisciplines } from "@/lib/data";
import { easeLuxury } from "@/lib/motion";
import { motion } from "framer-motion";
import { Building2, Check, Route, Truck } from "lucide-react";
import Image from "next/image";
import { Reveal } from "../ui/Reveal";
import { SectionHeader } from "../ui/SectionHeader";
import { SectionShell } from "../ui/SectionShell";

const iconMap = { highway: Route, road: Truck, bridge: Building2 };

export function ExecutionSection() {
  return (
    <SectionShell id="execution">
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeader
          badge="Road & Bridge Execution"
          title="Disciplined Delivery Across Civil Disciplines"
          subtitle="Highway corridors, road networks, and bridge structures — executed with integrated teams, equipment, and quality oversight from Imphal."
        />

        <div className="space-y-20 lg:space-y-28">
          {executionDisciplines.map((discipline, i) => (
            <Reveal key={discipline.title} delay={i * 0.05}>
              <div
                className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${
                  i % 2 === 1 ? "lg:[direction:rtl]" : ""
                }`}
              >
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.5, ease: easeLuxury }}
                  className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-white/[0.08] lg:[direction:ltr]"
                >
                  <Image
                    src={discipline.image}
                    alt={discipline.title}
                    fill
                    className="object-cover"
                    sizes="50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#040506] via-[#040506]/30 to-transparent" />
                  <div className="absolute bottom-6 left-6 glass rounded-full px-4 py-2">
                    {(() => {
                      const Icon =
                        iconMap[discipline.icon as keyof typeof iconMap] ?? Route;
                      return (
                        <span className="flex items-center gap-2 text-sm font-medium text-zinc-300">
                          <Icon className="h-4 w-4 text-orange-400" />
                          {discipline.subtitle}
                        </span>
                      );
                    })()}
                  </div>
                </motion.div>

                <div className="lg:[direction:ltr]">
                  <h3 className="font-display text-2xl font-bold text-white lg:text-3xl">
                    {discipline.title}
                  </h3>
                  <p className="mt-4 text-base leading-[1.85] text-zinc-500">
                    {discipline.description}
                  </p>
                  <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                    {discipline.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-zinc-400"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
