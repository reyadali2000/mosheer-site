import type { Metadata } from "next";
import { ServicesExplorer } from "@/components/ServicesExplorer";
import { OrderButton } from "@/components/OrderButton";
import { SectionHeader } from "@/components/SectionHeader";

export const metadata: Metadata = {
  title: "خدماتنا | شركة مُشير",
  description:
    "خدمات شركة مُشير في البرمجيات والأنظمة المخصصة، التسويق الرقمي، والاستشارات والتحول الرقمي للشركات.",
};

export default function ServicesPage() {
  return (
    <main className="pt-28 sm:pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto" dir="rtl">
      <SectionHeader
        eyebrow="خدماتنا"
        title="حلول متكاملة لنمو أعمالك الرقمية"
        description="نقدم منظومة متكاملة من الخدمات التقنية والتسويقية والاستشارية المصممة لتلبية احتياجات الشركات والمؤسسات."
      />

      <ServicesExplorer />

      <div className="mt-20 text-center rounded-3xl bg-[#0B132B] border border-[#D4AF37]/25 p-8 sm:p-12">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">هل تحتاج إلى حل مخصص لشركتك؟</h2>
        <p className="text-gray-400 text-sm sm:text-base mb-6 max-w-xl mx-auto">
          أرسل لنا متطلباتك وسنتواصل معك لتقديم تصور تقني وعرض مناسب.
        </p>
        <OrderButton label="اطلب عرض سعر عبر واتساب" />
      </div>
    </main>
  );
}
