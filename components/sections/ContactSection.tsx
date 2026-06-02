"use client";

import { company } from "@/lib/data";
import { easeLuxury } from "@/lib/motion";
import { motion } from "framer-motion";
import { Clock, Mail, MapPin, Phone, Send } from "lucide-react";
import { useState } from "react";
import { GlassCard } from "../ui/GlassCard";
import { Reveal } from "../ui/Reveal";
import { SectionHeader } from "../ui/SectionHeader";
import { SectionShell } from "../ui/SectionShell";

export function ContactSection() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputClass =
    "input-glass w-full rounded-xl px-5 py-3.5 text-white placeholder:text-zinc-600";

  return (
    <SectionShell id="contact" ambient="orange">
      <div className="absolute inset-0 grid-pattern opacity-[0.12]" />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeader
          badge="Contact HVS"
          title="Partner on Infrastructure Programs"
          subtitle="EPC subcontracting, materials supply, careers, and corporate enquiries — connect with HVS Construction Materials."
        />

        <div className="grid gap-12 lg:grid-cols-5 lg:gap-16">
          <Reveal direction="left" className="lg:col-span-2">
            <div className="space-y-5">
              {[
                {
                  icon: MapPin,
                  title: "Registered Office",
                  detail: company.registeredAddress,
                },
                {
                  icon: MapPin,
                  title: "Principal Place (GST)",
                  detail: company.principalAddress,
                },
                {
                  icon: Mail,
                  title: "Email",
                  detail: company.emailOfficial,
                },
                {
                  icon: Phone,
                  title: "Phone",
                  detail: company.phone,
                },
                {
                  icon: Clock,
                  title: "Business Hours",
                  detail: "Mon – Sat · 8:00 AM – 6:00 PM IST",
                },
              ].map(({ icon: Icon, title, detail }) => (
                <GlassCard key={title} className="flex gap-5 p-6" hover>
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500/25 to-amber-500/5 text-orange-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">{title}</p>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-500">
                      {detail}
                    </p>
                  </div>
                </GlassCard>
              ))}
            </div>
          </Reveal>

          <Reveal direction="right" delay={0.15} className="lg:col-span-3">
            <GlassCard hover={false} shine={false} className="!rounded-3xl p-8 lg:p-10">
              <motion.form onSubmit={handleSubmit}>
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.96, filter: "blur(8px)" }}
                    animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                    transition={{ duration: 0.6, ease: easeLuxury }}
                    className="flex flex-col items-center justify-center py-20 text-center"
                  >
                    <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-orange-500/30 to-amber-500/10">
                      <Send className="h-9 w-9 text-orange-400" />
                    </div>
                    <h3 className="font-display mt-8 text-2xl font-bold text-white">
                      Thank You — HVS Will Respond
                    </h3>
                    <p className="mt-3 text-zinc-500">
                      Our team reviews infrastructure and partnership inquiries promptly.
                    </p>
                  </motion.div>
                ) : (
                  <div className="space-y-6">
                    <div className="grid gap-6 sm:grid-cols-2">
                      <div>
                        <label className="mb-2.5 block text-xs font-semibold uppercase tracking-wider text-zinc-500">
                          Full Name
                        </label>
                        <input required type="text" placeholder="Your name" className={inputClass} />
                      </div>
                      <div>
                        <label className="mb-2.5 block text-xs font-semibold uppercase tracking-wider text-zinc-500">
                          Organization
                        </label>
                        <input type="text" placeholder="Company / Agency" className={inputClass} />
                      </div>
                    </div>
                    <div className="grid gap-6 sm:grid-cols-2">
                      <div>
                        <label className="mb-2.5 block text-xs font-semibold uppercase tracking-wider text-zinc-500">
                          Email
                        </label>
                        <input required type="email" placeholder="you@company.com" className={inputClass} />
                      </div>
                      <div>
                        <label className="mb-2.5 block text-xs font-semibold uppercase tracking-wider text-zinc-500">
                          Phone
                        </label>
                        <input type="tel" placeholder="+91" className={inputClass} />
                      </div>
                    </div>
                    <div>
                      <label className="mb-2.5 block text-xs font-semibold uppercase tracking-wider text-zinc-500">
                        Inquiry Type
                      </label>
                      <select className={`${inputClass} cursor-pointer`}>
                        <option>Highway / EPC Partnership</option>
                        <option>Subcontracting</option>
                        <option>Construction Materials</option>
                        <option>Medical Oxygen Supply</option>
                        <option>Careers at HVS</option>
                        <option>Other</option>
                      </select>
                    </div>
                    <div>
                      <label className="mb-2.5 block text-xs font-semibold uppercase tracking-wider text-zinc-500">
                        Message
                      </label>
                      <textarea
                        required
                        rows={5}
                        placeholder="Tell us about your project, partnership, or requirements..."
                        className={`${inputClass} resize-none`}
                      />
                    </div>
                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="btn-luxury flex w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 py-4 text-sm font-semibold text-white shadow-xl shadow-orange-500/25"
                    >
                      Submit Inquiry
                      <Send className="h-4 w-4" />
                    </motion.button>
                  </div>
                )}
              </motion.form>
            </GlassCard>
          </Reveal>
        </div>
      </div>
    </SectionShell>
  );
}
