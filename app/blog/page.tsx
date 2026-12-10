import type { Metadata } from "next";
import { BlogGrid } from "@/components/BlogGrid";
import { OrderButton } from "@/components/OrderButton";
import { SectionHeader } from "@/components/SectionHeader";

export const metadata: Metadata = {
  title: "المدونة والمعرفة | شركة مُشير",
  description:
    "مقالات وأدلة عملية من شركة مُشير حول التحول الرقمي، تطوير الأنظمة والمتاجر، والتسويق الرقمي وتحسين محركات البحث.",
};

export default function BlogPage() {
  return (
    <main className="pt-28 sm:pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto" dir="rtl">
      <SectionHeader
        eyebrow="المعرفة والتوعية"
        title="المدونة والمعرفة"
        description="مقالات عملية تساعد الشركات ورواد الأعمال على اتخاذ قرارات تقنية وتسويقية صحيحة."
      />

      <BlogGrid />

      <div className="mt-16 text-center rounded-3xl bg-[#0B132B] border border-[#D4AF37]/25 p-8 sm:p-10">
        <h2 className="text-xl sm:text-2xl font-extrabold text-white mb-2">هل تحتاج استشارة لمشروعك القادم؟</h2>
        <p className="text-gray-400 text-sm mb-6">تواصل مع فريق مُشير لتحويل أفكارك إلى خطة تنفيذية واضحة.</p>
        <OrderButton label="اطلب استشارة مجانية" />
      </div>
    </main>
  );
}
