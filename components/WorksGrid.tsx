"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { WORKS } from "@/data/works";
import { WorkCard } from "./WorkCard";

const FILTERS = ["الكل", "ويب", "موبايل"] as const;

export function WorksGrid() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("الكل");
  const filtered = filter === "الكل" ? WORKS : WORKS.filter((w) => w.tag === filter);

  return (
    <>
      <div className="flex justify-center gap-3 mb-10 flex-wrap">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            className={`px-5 sm:px-6 py-2 rounded-full text-sm font-medium transition-all cursor-pointer ${
              filter === f
                ? "bg-[#D4AF37] text-[#070D1F] shadow-[0_0_15px_rgba(212,175,55,.4)]"
                : "border border-white/10 text-gray-400 hover:border-[#D4AF37] hover:text-[#D4AF37]"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={filter}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8"
        >
          {filtered.map((w, i) => (
            <WorkCard key={w.id} w={w} i={i} />
          ))}
        </motion.div>
      </AnimatePresence>
    </>
  );
}
