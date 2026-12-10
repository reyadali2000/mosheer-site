import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Layers, CheckCircle2 } from "lucide-react";
import { PROCESS_STEPS, SITE_INFO } from "@/data/company";
import { SERVICE_PILLARS, SERVICES } from "@/data/services";
import { WORKS } from "@/data/works";
import { WorkCard } from "@/components/WorkCard";
import { ServiceIcon } from "@/components/ServiceIcon";
import { HomeHero } from "@/components/HomeHero";
import { StatsSection } from "@/components/StatsSection";
import { WhyUsSection } from "@/components/WhyUsSection";
import { OrderButton } from "@/components/OrderButton";

export const metadata: Metadata = {
  title: `${SITE_INFO.name} | ${SITE_INFO.fullName}`,
  description:
    "شركة مُشير للبرمجيات والتسويق الرقمي: تطوير أنظمة ERP وCRM، تطبيقات الموبايل، المتاجر الإلكترونية، التسويق الرقمي، والاستشارات التقنية.",
};

export default function Home() {
  const featuredServices = SERVICES.filter((s) => s.featured).slice(0, 6);
  const featuredWorks = WORKS.slice(0, 4);

  return (
    <main className="min-h-screen bg-[#070D1F] text-white overflow-x-hidden" dir="rtl">
      <HomeHero />

      <StatsSection />

      {/* 3 CORE PILLARS */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <span className="text-[#00F0FF] text-xs font-bold tracking-[.25em] block mb-3">مجالات عملنا</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-4">
            ثلاث ركائز لنمو أعمالك
          </h2>
          <p className="text-gray-400 text-sm sm:text-base max-w-2xl mx-auto">
            نجمع بين الهندسة البرمجية، التسويق الرقمي، والاستشارات التقنية لنقدم لشركتك منظومة متكاملة.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SERVICE_PILLARS.map((p, idx) => (
            <Link
              key={p.id}
              href={`/services#${p.id}`}
              className="grad-border rounded-3xl bg-[#0B132B]/80 border border-white/5 p-6 sm:p-8 hover:border-[#D4AF37]/40 transition-all group block"
            >
              <div className="flex items-center justify-between mb-5">
                <div className="w-12 h-12 rounded-2xl bg-[#D4AF37]/10 border border-[#D4AF37]/25 flex items-center justify-center">
                  <Layers size={20} className="text-[#D4AF37]" />
                </div>
                <span className="text-xs font-mono text-gray-500">0{idx + 1}</span>
              </div>
              <h3 className="text-xl font-bold text-white group-hover:text-[#D4AF37] transition-colors mb-2">
                {p.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-4">{p.desc}</p>
              <span className="inline-flex items-center gap-1.5 text-[#00F0FF] text-xs sm:text-sm font-medium">
                <span>استكشف الخدمات</span>
                <ArrowLeft size={14} />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* FEATURED SERVICES */}
      <section className="py-16 md:py-24 bg-[#0B132B]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-[#00F0FF] text-xs font-bold tracking-[.25em] block mb-2">ماذا نقدم</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold gold-text">أبرز خدماتنا</h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm text-[#00F0FF] hover:text-[#D4AF37] transition-colors"
            >
              <span>عرض جميع الخدمات</span>
              <ArrowLeft size={15} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {featuredServices.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="bg-[#0A1020]/90 border border-white/5 hover:border-[#D4AF37]/40 rounded-3xl p-6 sm:p-7 transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#1A2235] border border-white/5 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                    <ServiceIcon name={s.icon} size={20} className="text-[#D4AF37]" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-white mb-2.5 group-hover:text-[#D4AF37] transition-colors">
                    {s.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed mb-5">{s.shortDesc}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-[#00F0FF] font-medium">
                  <span>تفاصيل الخدمة</span>
                  <ArrowLeft size={14} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED WORKS */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-[#00F0FF] text-xs font-bold tracking-[.25em] block mb-2">ما أنجزناه</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold gold-text">مشاريع مختارة</h2>
            </div>
            <Link
              href="/works"
              className="inline-flex items-center gap-2 text-sm text-[#00F0FF] hover:text-[#D4AF37] transition-colors"
            >
              <span>عرض جميع الأعمال ({WORKS.length})</span>
              <ArrowLeft size={15} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {featuredWorks.map((w, i) => (
              <WorkCard key={w.id} w={w} i={i} />
            ))}
          </div>
        </div>
      </section>

      <WhyUsSection />

      {/* HOW WE WORK */}
      <section className="py-16 md:py-24 bg-[#0B132B]/50 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16">
            <span className="text-[#00F0FF] text-xs font-bold tracking-[.25em] block mb-3">منهجية واضحة</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold gold-text mb-4">كيف نعمل معك؟</h2>
            <p className="text-gray-400 text-sm sm:text-base max-w-2xl mx-auto">
              نلتزم بمسار عمل منظم يضمن وضوح الرؤية وجودة المخرجات في كل مرحلة.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="p-6 rounded-2xl bg-[#0F1A3A]/70 border border-white/5 hover:border-[#D4AF37]/30 transition-colors"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl font-black gold-text">{item.step}</span>
                  <CheckCircle2 size={18} className="text-[#00F0FF]/70" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-24 md:py-28 px-4 sm:px-6 text-center relative overflow-hidden">
        <div className="max-w-2xl mx-auto relative z-10">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold mb-5 sm:mb-6 leading-tight">
            جاهز لتحويل فكرتك إلى
            <br />
            <span className="gold-text">واقع رقمي؟</span>
          </h2>
          <p className="text-gray-400 text-base sm:text-lg mb-8 sm:mb-10">
            تواصل معنا الآن وسنبني معاً نظاماً أو منتجاً رقمياً يخدم أهداف شركتك.
          </p>
          <OrderButton
            label="ابدأ الآن 🚀"
            className="btn-neon w-full sm:w-auto inline-block bg-gradient-to-r from-[#D4AF37] to-[#b5952f] text-[#070D1F] px-8 sm:px-14 py-4 sm:py-5 rounded-xl font-bold text-lg sm:text-xl cursor-pointer hover:shadow-[0_0_40px_rgba(212,175,55,.55)] transition-shadow"
          />
        </div>
      </section>
    </main>
  );
}
