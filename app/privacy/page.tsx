import type { Metadata } from "next";
import { SITE_INFO } from "@/data/company";

export const metadata: Metadata = {
  title: "سياسة الخصوصية | شركة مُشير",
  description: "سياسة الخصوصية وحماية البيانات في موقع شركة مُشير للبرمجيات والتسويق الرقمي.",
};

export default function PrivacyPage() {
  return (
    <main className="pt-28 sm:pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto" dir="rtl">
      <div className="mb-10">
        <span className="text-[#00F0FF] text-xs font-bold tracking-[.25em] block mb-3">السياسات القانونية</span>
        <h1 className="text-3xl sm:text-4xl font-extrabold gold-text mb-4">سياسة الخصوصية</h1>
        <p className="text-gray-400 text-sm sm:text-base">
          تلتزم {SITE_INFO.fullName} باحترام خصوصية زوارها وحماية البيانات التي يتم مشاركتها عبر الموقع.
        </p>
      </div>

      <div className="space-y-6 rounded-3xl bg-[#0B132B]/90 border border-white/10 p-6 sm:p-10 text-gray-300 text-sm sm:text-base leading-relaxed">
        <section>
          <h2 className="text-lg sm:text-xl font-bold text-white mb-2">1. البيانات التي نجمعها</h2>
          <p>
            عند تعبئة نموذج طلب المشروع أو الاستشارة في الموقع (الاسم أو النشاط التجاري، رقم الهاتف/الواتساب، وتفاصيل
            الطلب)، تُستخدم هذه البيانات فقط لتوجيه رسالتك عبر واتساب والتواصل معك بخصوص خدمتك المطلوبة.
          </p>
        </section>

        <section>
          <h2 className="text-lg sm:text-xl font-bold text-white mb-2">2. استخدام البيانات ومشاركتها</h2>
          <p>
            لا نقوم ببيع أو تأجير أو مشاركة بياناتك الشخصية أو تفاصيل مشروعك مع أي طرف ثالث غير ذي صلة بتنفيذ طلبك،
            ونحافظ على سرية أفكار المشاريع ومتطلبات الشركات.
          </p>
        </section>

        <section>
          <h2 className="text-lg sm:text-xl font-bold text-white mb-2">3. الروابط والخدمات الخارجية</h2>
          <p>
            قد يحتوي الموقع على روابط لخدمات خارجية مثل واتساب أو نماذج أعمال العملاء؛ وتخضع تلك المنصات لسياسات
            الخصوصية الخاصة بها عند انتقالك إليها.
          </p>
        </section>

        <section>
          <h2 className="text-lg sm:text-xl font-bold text-white mb-2">4. التواصل والاستفسارات</h2>
          <p>
            لأي استفسار يتعلق بخصوصية بياناتك، يمكنك التواصل معنا مباشرة عبر الأرقام الموضحة في صفحة{" "}
            <strong className="text-[#D4AF37]">تواصل معنا</strong>.
          </p>
        </section>
      </div>
    </main>
  );
}
