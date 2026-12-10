import type { Metadata } from "next";
import { FAQS } from "@/data/faq";
import { FaqAccordion } from "@/components/FaqAccordion";
import { OrderButton } from "@/components/OrderButton";
import { SectionHeader } from "@/components/SectionHeader";

export const metadata: Metadata = {
  title: "الأسئلة الشائعة | شركة مُشير",
  description:
    "إجابات واضحة حول خدمات شركة مُشير في البرمجيات والتسويق الرقمي، آلية التعاقد، مدة التنفيذ، والدعم الفني.",
};

export default function FaqPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <main className="pt-28 sm:pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto" dir="rtl">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <SectionHeader
        eyebrow="إجابات سريعة"
        title="الأسئلة الشائعة"
        description="كل ما تحتاج معرفته حول آلية العمل، تطوير الأنظمة والمتاجر، التسعير، والدعم الفني بعد الإطلاق."
      />

      <FaqAccordion />

      <div className="mt-16 text-center rounded-3xl bg-[#0B132B] border border-[#D4AF37]/25 p-8 sm:p-10">
        <h2 className="text-xl sm:text-2xl font-extrabold text-white mb-2">لديك سؤال آخر أو مشروع جاهز؟</h2>
        <p className="text-gray-400 text-sm mb-6">تواصل معنا مباشرة وسيجيبك فريقنا المختص.</p>
        <OrderButton label="اطلب استشارة الآن" />
      </div>
    </main>
  );
}
