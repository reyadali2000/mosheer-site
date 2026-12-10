"use client";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronDown, Star } from "lucide-react";
import { SITE_INFO } from "@/data/company";
import { useOrderModal } from "./OrderContext";

const PARTICLES = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  size: 2 + ((i * 1.3) % 4),
  left: (i * 17 + 7) % 100,
  delay: (i * 0.7) % 8,
  duration: 8 + ((i * 0.9) % 10),
  color: i % 3 === 0 ? "#D4AF37" : i % 3 === 1 ? "#00F0FF" : "#a855f7",
}));

export function HomeHero() {
  const { openOrderModal } = useOrderModal();

  return (
    <section className="relative min-h-screen flex items-center px-4 sm:px-6 lg:px-8 overflow-hidden pt-24 sm:pt-28 pb-16 sm:pb-20">
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute top-1/3 left-1/3 w-64 sm:w-96 h-64 sm:h-96 rounded-full"
          style={{ background: "#D4AF37", filter: "blur(130px)", opacity: 0.07 }}
          animate={{ scale: [1, 1.2, 1], x: [0, 40, 0] }}
          transition={{ duration: 9, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-56 sm:w-80 h-56 sm:h-80 rounded-full"
          style={{ background: "#00F0FF", filter: "blur(120px)", opacity: 0.06 }}
          animate={{ scale: [1.2, 1, 1.2], x: [0, -30, 0] }}
          transition={{ duration: 11, repeat: Infinity }}
        />
      </div>

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {PARTICLES.map((p) => (
          <motion.div
            key={p.id}
            style={{
              position: "absolute",
              bottom: "-10px",
              left: `${p.left}%`,
              width: p.size,
              height: p.size,
              borderRadius: "50%",
              background: p.color,
              boxShadow: `0 0 ${p.size * 2}px ${p.color}`,
            }}
            animate={{ y: [0, -1200], opacity: [0, 1, 1, 0] }}
            transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: "linear" }}
          />
        ))}
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto">
        <div className="flex flex-col-reverse lg:flex-row items-center gap-10 sm:gap-12 lg:gap-20">
          {/* RIGHT: Text */}
          <div className="flex-1 text-center lg:text-right mt-0">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-white/5 border border-[#D4AF37]/30 rounded-full px-4 sm:px-5 py-2 text-xs sm:text-sm text-[#D4AF37] mb-5 sm:mb-6"
            >
              <Star size={13} fill="#D4AF37" /> شريكك الاستراتيجي في البرمجيات والتسويق الرقمي
            </motion.div>

            <motion.h1
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-snug mb-5 sm:mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
            >
              نبني أنظمة أعمالك..
              <br />
              <span className="gold-text">ونقود نموك الرقمي باحترافية.</span>
            </motion.h1>

            <motion.p
              className="text-gray-400 text-sm sm:text-base md:text-lg leading-relaxed mb-7 sm:mb-8 max-w-2xl mx-auto lg:mx-0"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 }}
            >
              في <span className="text-white font-semibold">{SITE_INFO.fullName}</span> نساعد الشركات والمؤسسات على
              التحول الرقمي وبناء الأنظمة الإدارية والمتاجر والتطبيقات، إلى جانب إدارة الحملات التسويقية وتحسين محركات
              البحث.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55 }}
            >
              <button
                type="button"
                onClick={() => openOrderModal()}
                className="w-full sm:w-auto inline-block bg-gradient-to-r from-[#D4AF37] to-[#b5952f] text-[#070D1F] px-8 sm:px-10 py-3.5 sm:py-4 rounded-xl font-bold text-sm sm:text-base text-center hover:shadow-[0_0_28px_rgba(212,175,55,.55)] transition-shadow cursor-pointer"
              >
                اطلب استشارة / ابدأ مشروعك
              </button>
              <Link
                href="/works"
                className="w-full sm:w-auto inline-block border border-[#00F0FF] text-[#00F0FF] px-8 sm:px-10 py-3.5 sm:py-4 rounded-xl font-bold text-sm sm:text-base text-center hover:bg-[#00F0FF]/10 transition-colors"
              >
                تصفح أعمالنا
              </Link>
            </motion.div>
          </div>

          {/* LEFT: Logo */}
          <motion.div
            className="flex-shrink-0 flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 80, delay: 0.2 }}
          >
            <div className="relative flex items-center justify-center">
              <motion.div
                className="absolute w-48 h-48 sm:w-64 sm:h-64 md:w-72 md:h-72 rounded-full border border-[#D4AF37]/20"
                animate={{ rotate: 360 }}
                transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
              />
              <motion.div
                className="absolute w-40 h-40 sm:w-52 sm:h-52 md:w-60 md:h-60 rounded-full border border-[#00F0FF]/15"
                animate={{ rotate: -360 }}
                transition={{ duration: 13, repeat: Infinity, ease: "linear" }}
              />
              <motion.div
                className="absolute w-56 h-56 sm:w-72 sm:h-72 md:w-80 md:h-80 rounded-full"
                style={{ background: "radial-gradient(circle,rgba(212,175,55,.12),transparent 70%)" }}
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 4, repeat: Infinity }}
              />
              <Image
                src="/logo.png"
                alt="شعار مشير"
                width={288}
                height={216}
                priority
                className="w-40 sm:w-52 md:w-64 lg:w-72 h-auto relative z-10 drop-shadow-[0_0_28px_rgba(212,175,55,.45)]"
              />
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div
        className="absolute bottom-4 sm:bottom-8 left-1/2 -translate-x-1/2 text-[#D4AF37]/50"
        animate={{ y: [0, 12, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <ChevronDown size={30} />
      </motion.div>
    </section>
  );
}
