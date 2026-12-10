"use client";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { useTilt } from "@/app/hooks";
import type { WorkItem } from "@/data/works";

export function WorkCard({ w, i }: { w: WorkItem; i: number }) {
  const ref = useTilt();

  return (
    <motion.div
      ref={ref}
      className="tilt-card work-card grad-border rounded-2xl overflow-hidden bg-[#0F1A3A]"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: i * 0.1 }}
      style={{ transition: "transform 0.05s linear", transformStyle: "preserve-3d" }}
    >
      <Link href={`/works/${w.slug}`} className="block h-full">
        <div
          className={`overflow-hidden h-44 sm:h-52 relative ${
            w.isLogo ? "bg-white p-4 flex items-center justify-center" : ""
          }`}
        >
          {w.isLogo ? (
            <Image
              src={w.img}
              alt={w.title}
              width={320}
              height={200}
              className="work-img max-h-full max-w-full w-auto h-auto object-contain"
            />
          ) : (
            <Image
              src={w.img}
              alt={w.title}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="work-img object-cover"
            />
          )}
          {!w.isLogo && (
            <div className="absolute inset-0 bg-gradient-to-t from-[#070D1F] via-[#070D1F]/30 to-transparent" />
          )}
          <div className="absolute top-3 right-3 z-10 bg-[#D4AF37] text-[#070D1F] text-xs font-bold px-3 py-1 rounded-full">
            {w.cat}
          </div>
        </div>
        <div className="p-5 sm:p-6 text-right">
          <h3 className="text-lg font-bold mb-2 text-white hover:text-[#D4AF37] transition-colors">
            {w.title}
          </h3>
          <p className="text-gray-400 text-sm mb-4 leading-relaxed">{w.desc}</p>
          <span className="inline-flex items-center gap-2 text-[#00F0FF] text-sm font-medium group">
            <span>عرض دراسة المشروع</span>
            <ExternalLink size={13} className="group-hover:translate-x-1 transition-transform" />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}
