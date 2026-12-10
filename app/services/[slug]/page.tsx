import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CheckCircle2, Wrench, AlertCircle } from "lucide-react";
import { SERVICE_PILLARS, SERVICES } from "@/data/services";
import { WORKS } from "@/data/works";
import { ServiceIcon } from "@/components/ServiceIcon";
import { WorkCard } from "@/components/WorkCard";
import { OrderButton } from "@/components/OrderButton";
import { Breadcrumb } from "@/components/Breadcrumb";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) {
    return { title: "الخدمة غير موجودة | شركة مُشير" };
  }
  return {
    title: `${service.title} | شركة مُشير`,
    description: service.shortDesc,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) notFound();

  const pillar = SERVICE_PILLARS.find((p) => p.id === service.pillar);
  const relatedWorks = WORKS.filter((w) => service.relatedWorkSlugs.includes(w.slug));

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.shortDesc,
    provider: {
      "@type": "Organization",
      name: "شركة مُشير للبرمجيات والتسويق الرقمي",
      url: "https://mosheer-site.vercel.app",
    },
    areaServed: "YE",
    serviceType: pillar?.title ?? "خدمات تقنية وتسويقية",
  };

  return (
    <main className="pt-28 sm:pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto" dir="rtl">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <Breadcrumb
        items={[
          { label: "الرئيسية", href: "/" },
          { label: "خدماتنا", href: "/services" },
          { label: service.title },
        ]}
      />

      {/* Hero */}
      <div className="rounded-3xl bg-[#0B132B]/90 border border-white/10 p-6 sm:p-10 mb-10">
        <div className="flex items-center gap-4 mb-5">
          <div className="w-14 h-14 rounded-2xl bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center shrink-0">
            <ServiceIcon name={service.icon} size={26} className="text-[#D4AF37]" />
          </div>
          <div>
            {pillar && <span className="text-xs font-bold text-[#00F0FF] block mb-1">{pillar.title}</span>}
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white">{service.title}</h1>
          </div>
        </div>
        <p className="text-gray-300 text-sm sm:text-base md:text-lg leading-relaxed mb-6">{service.shortDesc}</p>
        <OrderButton label={`اطلب خدمة: ${service.title}`} defaultService={service.title} />
      </div>

      {/* Problem & Benefits */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        <div className="rounded-2xl bg-[#0F1A3A]/70 border border-white/5 p-6 sm:p-7">
          <div className="flex items-center gap-2.5 mb-3">
            <AlertCircle size={20} className="text-[#D4AF37]" />
            <h2 className="text-xl font-bold text-white">المشكلة التي نحلها</h2>
          </div>
          <p className="text-gray-300 text-sm sm:text-base leading-relaxed">{service.problem}</p>
        </div>

        <div className="rounded-2xl bg-[#0F1A3A]/70 border border-white/5 p-6 sm:p-7">
          <div className="flex items-center gap-2.5 mb-4">
            <CheckCircle2 size={20} className="text-[#00F0FF]" />
            <h2 className="text-xl font-bold text-white">ما الذي تحصل عليه؟</h2>
          </div>
          <ul className="space-y-2.5">
            {service.benefits.map((b) => (
              <li key={b} className="flex items-start gap-2.5 text-sm text-gray-300">
                <CheckCircle2 size={16} className="text-[#D4AF37] shrink-0 mt-0.5" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Execution Steps & Technologies */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
        <div className="md:col-span-2 rounded-2xl bg-[#0A1020] border border-white/5 p-6 sm:p-7">
          <h2 className="text-xl font-bold text-white mb-5">آلية التنفيذ</h2>
          <ol className="space-y-3">
            {service.steps.map((step, idx) => (
              <li key={step} className="flex items-center gap-3 text-sm sm:text-base text-gray-300">
                <span className="w-7 h-7 rounded-lg bg-[#D4AF37]/15 text-[#D4AF37] font-bold text-xs flex items-center justify-center shrink-0">
                  {idx + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="rounded-2xl bg-[#0A1020] border border-white/5 p-6 sm:p-7">
          <div className="flex items-center gap-2 mb-4">
            <Wrench size={18} className="text-[#00F0FF]" />
            <h2 className="text-xl font-bold text-white">التقنيات والأدوات</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {service.technologies.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 rounded-lg bg-[#0F1A3A] border border-white/10 text-xs text-gray-200 font-mono"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Related Works */}
      {relatedWorks.length > 0 && (
        <section>
          <h2 className="text-2xl font-extrabold text-white mb-6">مشاريع مرتبطة بهذه الخدمة</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {relatedWorks.map((w, i) => (
              <WorkCard key={w.id} w={w} i={i} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
