"use client";

import { easeLuxury } from "@/lib/motion";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

export function PageLoader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: easeLuxury }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#040506]"
        >
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.7, ease: easeLuxury }}
            className="relative"
          >
            <div className="absolute inset-0 rounded-2xl bg-orange-500/25 blur-2xl" />
            <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500 to-amber-500">
              <span className="font-display text-xl font-bold text-white">HVS</span>
            </div>
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mt-8 text-[11px] font-semibold uppercase tracking-[0.4em] text-zinc-500"
          >
            Independent Infrastructure · Est. 1996
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
