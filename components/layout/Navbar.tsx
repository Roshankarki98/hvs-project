"use client";

import { company, navLinks } from "@/lib/data";
import { easeLuxury } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, HardHat, Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: easeLuxury }}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-700",
          scrolled ? "px-4 pt-4 lg:px-8" : "px-0 pt-0"
        )}
      >
        <nav
          className={cn(
            "mx-auto flex max-w-7xl items-center justify-between transition-all duration-700",
            scrolled
              ? "glass-nav rounded-2xl px-5 py-3 lg:rounded-full lg:px-8 lg:py-3.5"
              : "px-6 py-5 lg:px-10 lg:py-6"
          )}
        >
          <Link href="#" className="group flex items-center gap-3.5">
            <motion.div
              whileHover={{ scale: 1.05, rotate: -3 }}
              transition={{ duration: 0.4, ease: easeLuxury }}
              className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500 via-orange-600 to-amber-500 shadow-lg shadow-orange-500/30"
            >
              <div className="absolute inset-0 rounded-2xl bg-white/20 opacity-0 transition-opacity group-hover:opacity-100" />
              <HardHat className="relative h-6 w-6 text-white" />
            </motion.div>
            <div className="hidden sm:block">
              <p className="font-display text-[15px] font-bold tracking-tight text-white">
                HVS
              </p>
              <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-zinc-500">
                Construction
              </p>
            </div>
          </Link>

          <ul className="hidden items-center gap-0.5 lg:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="group relative px-4 py-2.5 text-[13px] font-medium tracking-wide text-zinc-400 transition-colors duration-500 hover:text-white"
                >
                  {link.label}
                  <span className="absolute bottom-1 left-4 right-4 h-px origin-center scale-x-0 bg-gradient-to-r from-transparent via-amber-400 to-transparent transition-transform duration-500 group-hover:scale-x-100" />
                </Link>
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-3 lg:flex">
            <Link
              href="#contact"
              className="btn-luxury group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 px-7 py-3 text-[13px] font-semibold text-white shadow-xl shadow-orange-500/25 transition-all duration-500 hover:shadow-orange-500/45 hover:brightness-110"
            >
              <span className="relative z-10">Get in Touch</span>
              <ArrowUpRight className="relative z-10 h-4 w-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          <motion.button
            type="button"
            whileTap={{ scale: 0.95 }}
            onClick={() => setMobileOpen(!mobileOpen)}
            className="flex h-11 w-11 items-center justify-center rounded-xl glass text-white lg:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </motion.button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            <div className="absolute inset-0 bg-black/80 backdrop-blur-2xl" />
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.5, ease: easeLuxury }}
              className="relative flex h-full flex-col justify-center px-10 pt-24"
            >
              <p className="mb-10 text-[11px] font-semibold uppercase tracking-[0.25em] text-orange-400/80">
                {company.shortName}
              </p>
              <ul className="space-y-1">
                {navLinks.map((link, i) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, x: 32, filter: "blur(8px)" }}
                    animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                    transition={{ delay: 0.08 + i * 0.06, ease: easeLuxury }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="font-display block py-4 text-3xl font-bold text-white transition-colors hover:text-amber-400"
                    >
                      {link.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45, ease: easeLuxury }}
              >
                <Link
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="btn-luxury mt-12 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-10 py-4 text-sm font-semibold text-white shadow-xl shadow-orange-500/30"
                >
                  Contact Us
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
