"use client";

import { company, footerServices, navLinks } from "@/lib/data";
import { easeLuxury } from "@/lib/motion";
import { motion } from "framer-motion";
import { ArrowUpRight, HardHat } from "lucide-react";
import Link from "next/link";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/[0.06] bg-[#030405]">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-orange-500/40 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-24">
        <div className="grid gap-14 md:grid-cols-2 lg:grid-cols-4 lg:gap-12">
          <div>
            <Link href="#" className="flex items-center gap-4">
              <motion.div
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.4, ease: easeLuxury }}
                className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500 to-amber-500"
              >
                <HardHat className="h-6 w-6 text-white" />
              </motion.div>
              <div>
                <p className="font-display font-bold text-white">
                  {company.shortName}
                </p>
                <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-zinc-600">
                  Since 1996 · Manipur
                </p>
              </div>
            </Link>
            <p className="mt-6 text-sm leading-[1.85] text-zinc-500">
              {company.tagline}
            </p>
          </div>

          <div>
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-400">
              Company
            </h4>
            <ul className="mt-6 space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-1 text-sm text-zinc-500 hover:text-amber-400"
                  >
                    {link.label}
                    <ArrowUpRight className="h-3 w-3 opacity-0 transition-all group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-400">
              Expertise
            </h4>
            <ul className="mt-6 space-y-3">
              {footerServices.map((s) => (
                <li key={s}>
                  <span className="text-sm text-zinc-500">{s}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-400">
              Contact
            </h4>
            <ul className="mt-6 space-y-3 text-sm text-zinc-500">
              <li>{company.registeredAddress}</li>
              <li>
                <a
                  href={`mailto:${company.emailOfficial}`}
                  className="hover:text-amber-400"
                >
                  {company.emailOfficial}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 space-y-3 border-t border-white/[0.06] pt-10">
        <p className="text-xs leading-relaxed text-zinc-600">
  This website is an educational case study and portfolio project created
  for learning purposes. Company information, project references and
  infrastructure data are presented for research and demonstration only.
  This website is not an official website of any organization and should
  not be used for procurement, hiring, investment or business decisions.
</p>
          <div className="flex flex-col justify-between gap-4 sm:flex-row">
            <p className="text-sm text-zinc-600">
              © {year} {company.legalName}
            </p>
            <p className="text-[11px] font-medium uppercase tracking-[0.15em] text-zinc-600">
              Highway · Bridge · Road · Northeast India
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
