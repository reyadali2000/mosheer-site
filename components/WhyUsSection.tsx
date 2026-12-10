"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { WHY_US } from "@/data/company";

export function WhyUsSection() {
  return (
    <section className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-14 md:mb-20">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-4">لماذا مُشيـر؟</h2>
        <p className="text-gray-400 text-base sm:text-lg font-medium">نحن لا ننافس.. وصلنا لرتبة مشير بالفعل</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 md:gap-8 lg:gap-10">
        {WHY_US.map((w, i) => (
          <motion.div
            key={w.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15, duration: 0.5 }}
            className="relative h-[410px] sm:h-[440px] lg:h-[480px] w-full group"
          >
            <div className="absolute top-0 left-0 w-[85%] h-[260px] sm:h-[290px] lg:h-[320px] rounded-[2rem] overflow-hidden border border-white/5">
              <Image
                src={w.img}
                alt={w.title}
                fill
                sizes="(max-width: 768px) 85vw, (max-width: 1024px) 45vw, 30vw"
                className="object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070D1F] via-transparent to-transparent opacity-90" />
            </div>

            <div className="absolute bottom-6 right-0 w-[90%] bg-[#0B132B]/95 backdrop-blur-md border border-white/10 rounded-[2rem] p-5 sm:p-8 shadow-2xl transition-all duration-500 group-hover:border-[#D4AF37]/40 group-hover:-translate-y-2">
              <h3 className="text-lg sm:text-xl font-bold mb-2 sm:mb-3 text-white group-hover:text-[#D4AF37] transition-colors">
                {w.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">{w.desc}</p>
              <div className="absolute -bottom-5 sm:-bottom-6 left-5 sm:left-8 w-12 h-12 sm:w-14 sm:h-14 bg-[#070D1F] border border-white/10 rounded-2xl flex items-center justify-center font-black text-lg sm:text-xl text-white shadow-lg group-hover:border-[#D4AF37]/50 group-hover:text-[#D4AF37] transition-colors duration-500">
                {w.id}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
