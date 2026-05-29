"use client";

import { companyHistory } from "@/lib/data";
import { easeLuxury } from "@/lib/motion";
import { motion } from "framer-motion";
import { Reveal } from "../ui/Reveal";
import { SectionHeader } from "../ui/SectionHeader";
import { SectionShell } from "../ui/SectionShell";
import { VerificationBadge } from "../ui/VerificationBadge";

export function HistorySection() {
  return (
    <SectionShell id="history">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_0%_50%,rgba(249,115,22,0.06),transparent)]" />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeader
          badge="Our Story"
          title="Nearly Three Decades of Building Northeast India"
          subtitle="From a Manipur-founded civil construction company in 1996 to today's multi-package highway EPC execution — HVS has grown through discipline, regional expertise, and delivery on the ground."
        />

        <div className="relative">
          <div className="absolute left-[11px] top-0 hidden h-full w-px bg-gradient-to-b from-orange-500/50 via-amber-500/30 to-transparent md:left-1/2 md:block md:-translate-x-px" />

          <div className="space-y-12 md:space-y-16">
            {companyHistory.map((milestone, i) => (
              <Reveal key={milestone.year} delay={i * 0.06}>
                <motion.div
                  initial={{ opacity: 0, x: i % 2 === 0 ? -24 : 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.8, ease: easeLuxury }}
                  className={`relative flex flex-col gap-4 md:w-[calc(50%-2rem)] ${
                    i % 2 === 0 ? "md:mr-auto md:pr-8" : "md:ml-auto md:pl-8 md:text-right"
                  }`}
                >
                  <div
                    className={`absolute top-2 hidden h-3 w-3 rounded-full border-2 border-orange-500 bg-[#040506] md:block ${
                      i % 2 === 0 ? "md:-right-[calc(2rem+5px)]" : "md:-left-[calc(2rem+5px)]"
                    }`}
                  />
                  <div className="glass rounded-2xl p-6 lg:p-8">
                    <div
                      className={`mb-3 flex flex-wrap items-center gap-3 ${
                        i % 2 === 1 ? "md:justify-end" : ""
                      }`}
                    >
                      <span className="font-display text-2xl font-bold gradient-text">
                        {milestone.year}
                      </span>
                      <VerificationBadge level={milestone.verification} compact />
                    </div>
                    <h3 className="font-display text-lg font-bold text-white">
                      {milestone.title}
                    </h3>
                    <p className="mt-3 text-sm leading-[1.8] text-zinc-500">
                      {milestone.description}
                    </p>
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
