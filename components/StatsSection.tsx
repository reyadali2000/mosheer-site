"use client";
import { motion } from "framer-motion";
import { useCounter } from "@/app/hooks";
import { STATS } from "@/data/company";

function StatCard({ target, suffix, label }: { target: number; suffix: string; label: string }) {
  const { count, ref } = useCounter(target);
  return (
    <div ref={ref} className="text-center">
      <div className="text-3xl sm:text-4xl md:text-5xl font-extrabold gold-text stat-num mb-1">
        {count}
        {suffix}
      </div>
      <div className="text-gray-400 text-xs sm:text-sm">{label}</div>
    </div>
  );
}

export function StatsSection() {
  return (
    <section className="py-12 md:py-20 relative overflow-hidden">
      <div className="divider mb-0" />
      <div className="bg-[#0B132B]/60 py-10 md:py-16 backdrop-blur-sm">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-10">
          {STATS.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, type: "spring" }}
            >
              <StatCard {...s} />
            </motion.div>
          ))}
        </div>
      </div>
      <div className="divider mt-0" />
    </section>
  );
}
