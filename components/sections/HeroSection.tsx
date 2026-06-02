"use client";

import { brandPillars, verifiedStats } from "@/lib/data";
import { easeLuxury } from "@/lib/motion";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { CinematicOverlay } from "../ui/CinematicOverlay";

export function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative flex min-h-[100dvh] items-center justify-center overflow-hidden"
    >
      <div className="pointer-events-none absolute top-0 left-0 right-0 z-[4] h-[3%] bg-black/90" />
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-[4] h-[3%] bg-black/90" />

      <motion.div style={{ y: imageY }} className="absolute inset-0">
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src="/images/hero-road-construction.jpg"
            alt="HVS Infrastructure highway construction in Northeast India"
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
        </div>
        <div className="absolute inset-0 bg-[#040506]/40" />
        <CinematicOverlay />
        <div className="absolute inset-0 grid-pattern opacity-25" />
      </motion.div>

      <div className="pointer-events-none absolute top-[15%] left-[5%] h-[32rem] w-[32rem] rounded-full bg-orange-600/12 blur-[150px] animate-pulse-glow" />
      <div className="pointer-events-none absolute bottom-[10%] right-[5%] h-96 w-96 rounded-full bg-amber-500/8 blur-[130px] animate-float-slow" />

      <motion.div
        style={{ y: contentY, opacity }}
        className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-36 pb-28 lg:px-10 lg:pt-44 lg:pb-36"
      >
        <div className="max-w-5xl">

          <motion.div
            initial={{ opacity: 0, y: 24, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.9, delay: 0.3, ease: easeLuxury }}
            className="glass mb-8 inline-flex items-center gap-3 rounded-full px-5 py-2.5"
          >
            <MapPin className="h-4 w-4 text-amber-400" />
            <span className="text-sm font-medium tracking-wide text-zinc-200">
              NHIDCL Empanelled · Patsoi, Imphal, Manipur · Est. 1996
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45, duration: 0.8 }}
            className="mb-5 text-[11px] font-semibold uppercase tracking-[0.4em] text-orange-400/90"
          >
            Highway Construction · EPC Projects · Engineering
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 40, filter: "blur(12px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1.1, delay: 0.5, ease: easeLuxury }}
            className="font-display text-[2.4rem] font-extrabold leading-[1.05] tracking-tight text-white sm:text-6xl md:text-7xl lg:text-[5.5rem]"
          >
            Building{" "}
            <span className="gradient-text">the Roads</span>
            <br />
            That Connect{" "}
            <span className="gradient-text-subtle">Northeast India</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.7, ease: easeLuxury }}
            className="mt-8 max-w-2xl text-lg leading-[1.85] text-zinc-400 sm:text-xl"
          >
            Delivering highway and infrastructure projects across Northeast
            India since{" "}
            <span className="font-medium text-zinc-200">1996</span>, with{" "}
            <span className="font-medium text-zinc-200">₹871+ Cr</span> in
            verified project value and active{" "}
            <span className="font-medium text-zinc-200">NHIDCL contracts</span>.
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.7 }}
            className="mt-4 text-sm text-zinc-500"
          >
            70.21 km of verified road length across Manipur and Northeast India.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.9, ease: easeLuxury }}
            className="mt-12 flex flex-wrap gap-4"
          >
            
            <Link
              href="#projects"
              className="btn-luxury group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 px-9 py-4 text-sm font-semibold text-white shadow-2xl shadow-orange-500/30"
            >
              View Our Projects
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              href="/hvs-company-profile.pdf"
              download
              className="glass inline-flex items-center gap-2.5 rounded-full px-9 py-4 text-sm font-semibold text-white"
            >
              Download Company Profile
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.05 }}
            className="mt-10 flex flex-wrap gap-x-6 gap-y-2"
          >
            {brandPillars.slice(0, 4).map((item) => (
              <span
                key={item}
                className="text-[10px] font-medium uppercase tracking-wider text-zinc-600"
              >
                {item}
              </span>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.15 }}
            className="mt-16 grid grid-cols-2 gap-6 border-t border-white/[0.06] pt-12 sm:grid-cols-4"
          >
            {verifiedStats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 + i * 0.07, ease: easeLuxury }}
              >
                <p className="font-display text-2xl font-bold text-white sm:text-3xl">
                  {typeof stat.value === "number"
                    ? stat.value % 1 !== 0
                      ? stat.value.toFixed(stat.value < 10 ? 2 : 0)
                      : stat.value
                    : stat.value}
                  <span className="gradient-text text-lg sm:text-xl">
                    {stat.suffix}
                  </span>
                </p>
                <p className="mt-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-zinc-500">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </motion.div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-10 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3 text-zinc-500 hover:text-amber-400"
        aria-label="Scroll"
      >
        <span className="text-[10px] font-semibold uppercase tracking-[0.3em]">
          Discover HVS
        </span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
          className="flex h-10 w-6 justify-center rounded-full border border-white/20 p-1.5"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 2.2 }}
            className="h-2 w-1 rounded-full bg-amber-400"
          />
        </motion.div>
      </motion.a>

      <div className="absolute bottom-0 left-0 right-0 z-[3] h-48 bg-gradient-to-t from-[#040506] to-transparent" />
    </section>
  );
}