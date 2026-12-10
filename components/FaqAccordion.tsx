"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { FAQS, FAQ_CATEGORIES } from "@/data/faq";

export function FaqAccordion() {
  const [category, setCategory] = useState<(typeof FAQ_CATEGORIES)[number]>("الكل");
  const [openId, setOpenId] = useState<string | null>(FAQS[0]?.id ?? null);

  const filtered = category === "الكل" ? FAQS : FAQS.filter((f) => f.category === category);

  return (
    <div>
      {/* Category Filter */}
      <div className="flex flex-wrap justify-center gap-2.5 sm:gap-3 mb-10">
        {FAQ_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer ${
              category === cat
                ? "bg-[#D4AF37] text-[#070D1F] shadow-[0_0_15px_rgba(212,175,55,.4)]"
                : "border border-white/10 text-gray-400 hover:border-[#D4AF37] hover:text-[#D4AF37]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Items */}
      <div className="space-y-4">
        {filtered.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div
              key={item.id}
              className={`rounded-2xl border transition-colors ${
                isOpen
                  ? "bg-[#0F1A3A] border-[#D4AF37]/40"
                  : "bg-[#0B132B]/80 border-white/5 hover:border-white/15"
              }`}
            >
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : item.id)}
                aria-expanded={isOpen}
                className="w-full px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 text-right cursor-pointer"
              >
                <span className="text-sm sm:text-base font-bold text-white leading-snug">{item.question}</span>
                <ChevronDown
                  size={18}
                  className={`text-[#D4AF37] shrink-0 transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 sm:px-6 pb-5 pt-1 text-gray-300 text-sm leading-relaxed border-t border-white/5">
                      {item.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
