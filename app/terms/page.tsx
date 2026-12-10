import type { Metadata } from "next";
import { SITE_INFO } from "@/data/company";

export const metadata: Metadata = {
  title: "الشروط والأحكام | شركة مُشير",
  description: "الشروط والأحكام الخاصة باستخدام موقع شركة مُشير للبرمجيات والتسويق الرقمي.",
};

export default function TermsPage() {
  return (
    <main className="pt-28 sm:pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto" dir="rtl">
      <div className="mb-10">
        <span className="text-[#00F0FF] text-xs font-bold tracking-[.25em] block mb-3">السياسات القانونية</span>
        <h1 className="text-3xl sm:text-4xl font-extrabold gold-text mb-4">الشروط والأحكام</h1>
        <p className="text-gray-400 text-sm sm:text-base">
          تحكم هذه الشروط استخدامك لموقع {SITE_INFO.fullName} والخدمات المعروضة فيه.
        </p>
      </div>

      <div className="space-y-6 rounded-3xl bg-[#0B132B]/90 border border-white/10 p-6 sm:p-10 text-gray-300 text-sm sm:text-base leading-relaxed">
        <section>
          <h2 className="text-lg sm:text-xl font-bold text-white mb-2">1. نطاق الموقع</h2>
          <p>
            يهدف هذا الموقع إلى التعريف بخدمات شركة مُشير في البرمجيات والتسويق الرقمي والاستشارات، وعرض نماذج من
            الأعمال واستقبال طلبات العروض الفنية والاستشارات.
          </p>
        </section>

        <section>
          <h2 className="text-lg sm:text-xl font-bold text-white mb-2">2. طلبات المشاريع والاتفاقيات</h2>
          <p>
            إرسال طلب عبر نموذج الموقع أو واتساب لا يُعد عقداً ملزماً بذاته؛ حيث يتم الاتفاق على النطاق الفني، المدة
            الزمنية، والتكلفة عبر عرض رسمي واتفاقية مستقلة بين مُشير والعميل.
          </p>
        </section>

        <section>
          <h2 className="text-lg sm:text-xl font-bold text-white mb-2">3. الملكية الفكرية</h2>
          <p>
            جميع الشعارات والنصوص والتصاميم الخاصة بشركة مُشير محمية بحقوق الملكية الفكرية، كما تعود حقوق شعارات
            العملاء المعروضة في قسم الأعمال لأصحابها.
          </p>
        </section>

        <section>
          <h2 className="text-lg sm:text-xl font-bold text-white mb-2">4. تعديل الشروط</h2>
          <p>
            تحتفظ الشركة بحق تحديث هذه الشروط عند الحاجة بما يتوافق مع تطوير الخدمات والأنظمة المعمول بها.
          </p>
        </section>
      </div>
    </main>
  );
}
