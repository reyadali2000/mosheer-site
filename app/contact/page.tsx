import type { Metadata } from "next";
import { Phone, MapPin, MessageCircle } from "lucide-react";
import { SITE_INFO } from "@/data/company";
import { ContactForm } from "@/components/ContactForm";
import { SectionHeader } from "@/components/SectionHeader";

export const metadata: Metadata = {
  title: "تواصل معنا | شركة مُشير",
  description: "تواصل مع شركة مُشير لطلب عرض سعر أو استشارة تقنية وتسويقية عبر الهاتف أو واتساب.",
};

export default function ContactPage() {
  return (
    <main className="pt-28 sm:pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto" dir="rtl">
      <SectionHeader
        eyebrow="نحن هنا لك"
        title="تواصل معنا"
        description="يسعدنا استقبال استفسارات الشركات ورواد الأعمال وطلبات العروض الفنية والتسويقية."
      />

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Info Cards */}
        <div className="lg:col-span-2 space-y-4">
          {SITE_INFO.phones.map((p) => (
            <a
              key={p.value}
              href={p.href}
              className="grad-border p-5 bg-[#0F1A3A] rounded-2xl flex gap-4 items-center border border-white/5 hover:border-[#D4AF37]/40 transition-colors"
            >
              <div className="w-11 h-11 bg-[#D4AF37]/10 rounded-xl flex items-center justify-center shrink-0">
                <Phone size={18} className="text-[#D4AF37]" />
              </div>
              <div className="min-w-0">
                <div className="text-xs text-gray-400 mb-1">{p.label}</div>
                <div className="text-sm sm:text-base font-semibold text-white" dir="ltr">
                  {p.value}
                </div>
              </div>
            </a>
          ))}

          <div className="grad-border p-5 bg-[#0F1A3A] rounded-2xl flex gap-4 items-center border border-white/5">
            <div className="w-11 h-11 bg-[#D4AF37]/10 rounded-xl flex items-center justify-center shrink-0">
              <MapPin size={18} className="text-[#D4AF37]" />
            </div>
            <div>
              <div className="text-xs text-gray-400 mb-1">الموقع</div>
              <div className="text-sm sm:text-base font-semibold text-white">{SITE_INFO.location}</div>
            </div>
          </div>

          <a
            href={`https://wa.me/${SITE_INFO.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full p-4 rounded-2xl bg-[#0B132B] border border-[#00F0FF]/30 text-[#00F0FF] flex items-center justify-center gap-2 font-bold text-sm hover:bg-[#00F0FF]/10 transition-colors"
          >
            <MessageCircle size={18} />
            <span>محادثة مباشرة عبر واتساب</span>
          </a>
        </div>

        {/* Form */}
        <div className="lg:col-span-3 rounded-3xl bg-[#0B132B]/90 border border-white/10 p-6 sm:p-8">
          <h2 className="text-xl sm:text-2xl font-extrabold text-white mb-2">أرسل طلب مشروع أو استشارة</h2>
          <p className="text-gray-400 text-xs sm:text-sm mb-6">
            املأ النموذج التالي ليتم إرسال تفاصيل طلبك مباشرة إلى واتساب فريق مُشير.
          </p>
          <ContactForm />
        </div>
      </div>
    </main>
  );
}
