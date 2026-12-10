"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "@/data/navigation";
import { SITE_INFO } from "@/data/company";
import { useOrderModal } from "./OrderContext";

export function Navbar() {
  const [menu, setMenu] = useState(false);
  const pathname = usePathname();
  const { openOrderModal } = useOrderModal();

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, type: "spring", stiffness: 80 }}
      className="fixed top-3 sm:top-4 left-1/2 -translate-x-1/2 z-40 w-[94%] sm:w-[95%] max-w-6xl"
    >
      <div
        className="px-4 sm:px-6 py-2.5 sm:py-3 flex justify-between items-center rounded-2xl bg-white/5 backdrop-blur-2xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,.4)]"
        style={{
          background: "rgba(7,13,31,0.78)",
          backdropFilter: "blur(24px)",
          WebkitBackdropFilter: "blur(24px)",
          boxShadow:
            "0 4px 30px rgba(0,0,0,.4),0 0 0 1px rgba(212,175,55,.08),inset 0 1px 0 rgba(255,255,255,.06)",
        }}
      >
        <Link href="/" className="flex items-center gap-2 sm:gap-3 group">
          <Image
            src="/logo.png"
            alt={`شعار ${SITE_INFO.name}`}
            width={48}
            height={36}
            priority
            className="h-7 sm:h-9 w-auto object-contain drop-shadow-[0_0_10px_rgba(212,175,55,0.4)] group-hover:scale-105 transition-transform"
          />
          <span className="text-xl sm:text-2xl font-extrabold gold-text tracking-widest glitch" data-text={SITE_INFO.name}>
            {SITE_INFO.name}
          </span>
        </Link>

        <div className="hidden md:flex gap-6 lg:gap-8 text-sm">
          {NAV_LINKS.map((n) => {
            const active = n.href === "/" ? pathname === "/" : pathname.startsWith(n.href);
            return (
              <Link
                key={n.href}
                href={n.href}
                className={`transition-colors relative group ${
                  active ? "text-[#D4AF37] font-semibold" : "text-gray-300 hover:text-[#D4AF37]"
                }`}
              >
                {n.label}
                <span
                  className={`absolute -bottom-1 left-0 h-px bg-[#D4AF37] transition-all duration-300 ${
                    active ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            );
          })}
        </div>

        <motion.button
          type="button"
          onClick={() => openOrderModal()}
          whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(212,175,55,.5)" }}
          whileTap={{ scale: 0.97 }}
          className="btn-neon hidden md:block bg-gradient-to-r from-[#D4AF37] to-[#b5952f] text-[#070D1F] px-6 py-2 rounded-lg text-sm font-bold cursor-pointer"
        >
          ابدأ معنا
        </motion.button>

        <button
          type="button"
          onClick={() => setMenu(!menu)}
          aria-label={menu ? "إغلاق القائمة" : "فتح القائمة"}
          className="md:hidden text-[#D4AF37] p-1.5 rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
        >
          {menu ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {menu && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden mt-2 rounded-2xl bg-[#0B132B]/95 backdrop-blur-2xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,.5)] px-5 flex flex-col gap-3 py-4 text-sm"
          >
            {NAV_LINKS.map((n) => {
              const active = n.href === "/" ? pathname === "/" : pathname.startsWith(n.href);
              return (
                <Link
                  key={n.href}
                  href={n.href}
                  onClick={() => setMenu(false)}
                  className={`py-1.5 border-b border-white/5 last:border-b-0 transition-colors ${
                    active ? "text-[#D4AF37] font-semibold" : "text-gray-300 hover:text-[#D4AF37]"
                  }`}
                >
                  {n.label}
                </Link>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMenu(false);
                openOrderModal();
              }}
              className="mt-1 bg-gradient-to-r from-[#D4AF37] to-[#b5952f] text-[#070D1F] px-5 py-2.5 rounded-xl text-sm font-bold text-center cursor-pointer"
            >
              ابدأ معنا
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
