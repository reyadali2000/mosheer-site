import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { CheckCircle2, Layers, Cpu } from "lucide-react";
import { WORKS } from "@/data/works";
import { OrderButton } from "@/components/OrderButton";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WorkCard } from "@/components/WorkCard";

export function generateStaticParams() {
  return WORKS.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const work = WORKS.find((w) => w.slug === slug);
  if (!work) {
    return { title: "المشروع غير موجود | شركة مُشير" };
  }
  return {
    title: `${work.title} | أعمال مُشير`,
    description: work.desc,
  };
}

export default async function WorkDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const work = WORKS.find((w) => w.slug === slug);
  if (!work) notFound();

  const otherWorks = WORKS.filter((w) => w.slug !== work.slug).slice(0, 2);

  return (
    <main className="pt-28 sm:pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto" dir="rtl">
      <Breadcrumb
        items={[
          { label: "الرئيسية", href: "/" },
          { label: "أعمالنا", href: "/works" },
          { label: work.title },
        ]}
      />

      {/* Header Card */}
      <div className="rounded-3xl bg-[#0B132B]/90 border border-white/10 overflow-hidden mb-10">
        <div
          className={`h-60 sm:h-80 relative ${
            work.isLogo ? "bg-white p-8 flex items-center justify-center" : ""
          }`}
        >
          {work.isLogo ? (
            <Image
              src={work.img}
              alt={work.title}
              width={400}
              height={300}
              className="max-h-full max-w-full w-auto h-auto object-contain"
            />
          ) : (
            <Image
              src={work.img}
              alt={work.title}
              fill
              sizes="(max-width: 1024px) 100vw, 960px"
              className="object-cover"
            />
          )}
          {!work.isLogo && (
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B132B] via-[#0B132B]/30 to-transparent" />
          )}
          <span className="absolute top-4 right-4 bg-[#D4AF37] text-[#070D1F] text-xs font-bold px-3.5 py-1.5 rounded-full">
            {work.cat}
          </span>
        </div>

        <div className="p-6 sm:p-10">
          <div className="flex flex-wrap gap-3 text-xs text-gray-400 mb-3">
            <span>العميل: <strong className="text-white">{work.client}</strong></span>
            <span>•</span>
            <span>الخدمة: <strong className="text-[#00F0FF]">{work.serviceType}</strong></span>
          </div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white mb-4">{work.title}</h1>
          <p className="text-gray-300 text-sm sm:text-base md:text-lg leading-relaxed mb-6">{work.desc}</p>
          <OrderButton label="اطلب مشروعاً مشابهاً" defaultService={work.serviceType} />
        </div>
      </div>

      {/* Challenge & Solution */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        <div className="rounded-2xl bg-[#0F1A3A]/70 border border-white/5 p-6 sm:p-7">
          <h2 className="text-xl font-bold text-[#D4AF37] mb-3">التحدي والاحتياج</h2>
          <p className="text-gray-300 text-sm sm:text-base leading-relaxed">{work.challenge}</p>
        </div>

        <div className="rounded-2xl bg-[#0F1A3A]/70 border border-white/5 p-6 sm:p-7">
          <h2 className="text-xl font-bold text-[#00F0FF] mb-3">الحل المنفذ</h2>
          <p className="text-gray-300 text-sm sm:text-base leading-relaxed">{work.solution}</p>
        </div>
      </div>

      {/* Deliverables & Tech */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 rounded-2xl bg-[#0A1020] border border-white/5 p-6 sm:p-7">
          <div className="flex items-center gap-2 mb-4">
            <Layers size={18} className="text-[#D4AF37]" />
            <h2 className="text-xl font-bold text-white">أبرز المخرجات</h2>
          </div>
          <ul className="space-y-3">
            {work.deliverables.map((d) => (
              <li key={d} className="flex items-start gap-2.5 text-sm sm:text-base text-gray-300">
                <CheckCircle2 size={17} className="text-[#D4AF37] shrink-0 mt-0.5" />
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl bg-[#0A1020] border border-white/5 p-6 sm:p-7">
          <div className="flex items-center gap-2 mb-4">
            <Cpu size={18} className="text-[#00F0FF]" />
            <h2 className="text-xl font-bold text-white">التقنيات المستخدمة</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {work.technologies.map((tech) => (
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

      {/* Other Works */}
      {otherWorks.length > 0 && (
        <section className="mt-14">
          <h2 className="text-2xl font-extrabold text-white mb-6">مشاريع أخرى قد تهمك</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {otherWorks.map((w, i) => (
              <WorkCard key={w.id} w={w} i={i} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
