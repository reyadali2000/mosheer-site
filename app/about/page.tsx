import type { Metadata } from "next";
import { Target, Eye, Award, Building2, CheckCircle2 } from "lucide-react";
import { ABOUT_DATA, PROCESS_STEPS, SITE_INFO } from "@/data/company";
import { OrderButton } from "@/components/OrderButton";
import { SectionHeader } from "@/components/SectionHeader";

export const metadata: Metadata = {
  title: "من نحن | شركة مُشير",
  description:
    "تعرف على شركة مُشير للبرمجيات والتسويق الرقمي: رؤيتنا، رسالتنا، قيمنا، ومنهجيتنا في تطوير الأنظمة والمواقع.",
};

export default function AboutPage() {
  return (
    <main className="pt-28 sm:pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto" dir="rtl">
      <SectionHeader eyebrow="من نحن" title={SITE_INFO.fullName} description={ABOUT_DATA.intro} />

      {/* Vision & Mission */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
        <div className="grad-border rounded-3xl bg-[#0B132B]/80 border border-white/10 p-6 sm:p-8">
          <div className="w-12 h-12 rounded-2xl bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center mb-5">
            <Eye size={22} className="text-[#D4AF37]" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-3">رؤيتنا</h2>
          <p className="text-gray-300 text-sm sm:text-base leading-relaxed">{ABOUT_DATA.vision}</p>
        </div>

        <div className="grad-border rounded-3xl bg-[#0B132B]/80 border border-white/10 p-6 sm:p-8">
          <div className="w-12 h-12 rounded-2xl bg-[#00F0FF]/10 border border-[#00F0FF]/30 flex items-center justify-center mb-5">
            <Target size={22} className="text-[#00F0FF]" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-3">رسالتنا</h2>
          <p className="text-gray-300 text-sm sm:text-base leading-relaxed">{ABOUT_DATA.mission}</p>
        </div>
      </div>

      {/* Values */}
      <section className="mb-16">
        <div className="flex items-center gap-3 mb-8">
          <Award className="text-[#D4AF37]" size={24} />
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">قيمنا ومبادئنا</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {ABOUT_DATA.values.map((v) => (
            <div key={v.title} className="rounded-2xl bg-[#0F1A3A]/70 border border-white/5 p-6">
              <h3 className="text-lg font-bold text-[#D4AF37] mb-2">{v.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Target Sectors */}
      <section className="mb-16 rounded-3xl bg-[#0B132B]/70 border border-white/5 p-6 sm:p-10">
        <div className="flex items-center gap-3 mb-6">
          <Building2 className="text-[#00F0FF]" size={24} />
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">القطاعات التي نخدمها</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {ABOUT_DATA.sectors.map((sector) => (
            <div key={sector} className="flex items-center gap-3 bg-[#070D1F] rounded-xl px-5 py-4 border border-white/5">
              <CheckCircle2 size={18} className="text-[#D4AF37] shrink-0" />
              <span className="text-sm sm:text-base font-medium text-gray-200">{sector}</span>
            </div>
          ))}
        </div>
      </section>

      {/* How we work */}
      <section className="mb-16">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-8 text-center">مراحل العمل في مُشير</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {PROCESS_STEPS.map((s) => (
            <div key={s.step} className="rounded-2xl bg-[#0A1020] border border-white/5 p-6">
              <span className="text-xl font-black gold-text block mb-2">{s.step}</span>
              <h3 className="text-lg font-bold text-white mb-2">{s.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <div className="text-center rounded-3xl bg-gradient-to-r from-[#0F1A3A] to-[#0B132B] border border-[#D4AF37]/25 p-8 sm:p-12">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">هل تبحث عن شريك تقني موثوق؟</h2>
        <p className="text-gray-400 text-sm sm:text-base mb-6 max-w-xl mx-auto">
          تواصل معنا لمناقشة احتياجات شركتك وبناء خطة تنفيذ واضحة ومناسبة لأهدافك.
        </p>
        <OrderButton label="اطلب استشارة الآن" />
      </div>
    </main>
  );
}
