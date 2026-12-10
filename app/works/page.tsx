import type { Metadata } from "next";
import { WorksGrid } from "@/components/WorksGrid";
import { OrderButton } from "@/components/OrderButton";
import { SectionHeader } from "@/components/SectionHeader";

export const metadata: Metadata = {
  title: "أعمالنا ومشاريعنا | شركة مُشير",
  description:
    "استعرض أبرز المشاريع والأنظمة والمتاجر الإلكترونية وتطبيقات الموبايل التي طورتها شركة مُشير.",
};

export default function WorksPage() {
  return (
    <main className="pt-28 sm:pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto" dir="rtl">
      <SectionHeader
        eyebrow="معرض الأعمال"
        title="أعمالنا ومشاريعنا"
        description="نماذج من الأنظمة الإدارية والمتاجر الإلكترونية وتطبيقات الهواتف التي نفذناها لشركائنا."
      />

      <WorksGrid />

      <div className="mt-16 text-center rounded-3xl bg-[#0B132B] border border-[#D4AF37]/25 p-8 sm:p-12">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">هل لديك مشروع مشابه؟</h2>
        <p className="text-gray-400 text-sm sm:text-base mb-6 max-w-xl mx-auto">
          شاركنا فكرتك وسنساعدك في بناء الحل الأنسب لأعمالك.
        </p>
        <OrderButton label="ابدأ مشروعك الآن" />
      </div>
    </main>
  );
}
