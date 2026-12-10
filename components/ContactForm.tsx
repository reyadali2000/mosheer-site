"use client";
import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { SITE_INFO } from "@/data/company";

export function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: "تصميم وتطوير موقع إلكتروني",
    stage: "فكرة جديدة",
    details: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = [
      "مرحباً فريق مُشير، لدي طلب تواصل / استشارة:",
      `• الاسم / النشاط: ${form.name.trim()}`,
      `• رقم التواصل: ${form.phone.trim()}`,
      `• نوع الخدمة: ${form.service}`,
      `• حالة المشروع: ${form.stage}`,
      form.details.trim() ? `• التفاصيل: ${form.details.trim()}` : "",
    ].filter(Boolean);
    const url = `https://wa.me/${SITE_INFO.whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 text-right">
      <div>
        <label className="block text-xs sm:text-sm font-medium text-gray-300 mb-1.5">
          الاسم أو اسم النشاط التجاري *
        </label>
        <input
          type="text"
          required
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          placeholder="مثال: شركة سلسال للمياه"
          className="w-full bg-[#070D1F] border border-white/10 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-500 outline-none transition-colors"
        />
      </div>

      <div>
        <label className="block text-xs sm:text-sm font-medium text-gray-300 mb-1.5">رقم الجوال / الواتساب *</label>
        <input
          type="tel"
          required
          dir="ltr"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          placeholder="+967 777 000 000"
          className="w-full bg-[#070D1F] border border-white/10 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-500 outline-none transition-colors text-right"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs sm:text-sm font-medium text-gray-300 mb-1.5">نوع الخدمة</label>
          <select
            value={form.service}
            onChange={(e) => setForm({ ...form, service: e.target.value })}
            className="w-full bg-[#070D1F] border border-white/10 focus:border-[#D4AF37] rounded-xl px-3.5 py-2.5 text-sm text-white outline-none transition-colors"
          >
            <option value="تصميم وتطوير موقع إلكتروني">تصميم وتطوير موقع إلكتروني</option>
            <option value="متجر إلكتروني">متجر إلكتروني</option>
            <option value="تطبيق موبايل (iOS / Android)">تطبيق موبايل (iOS / Android)</option>
            <option value="نظام برمجي مخصص (ERP / CRM)">نظام برمجي مخصص (ERP / CRM)</option>
            <option value="تسويق رقمي وإدارة منصات">تسويق رقمي وإدارة منصات</option>
            <option value="استشارات وأتمتة العمليات">استشارات وأتمتة العمليات</option>
          </select>
        </div>

        <div>
          <label className="block text-xs sm:text-sm font-medium text-gray-300 mb-1.5">حالة المشروع</label>
          <select
            value={form.stage}
            onChange={(e) => setForm({ ...form, stage: e.target.value })}
            className="w-full bg-[#070D1F] border border-white/10 focus:border-[#D4AF37] rounded-xl px-3.5 py-2.5 text-sm text-white outline-none transition-colors"
          >
            <option value="فكرة جديدة">فكرة جديدة</option>
            <option value="مشروع قائم">مشروع قائم</option>
            <option value="تطوير نظام حالي">تطوير نظام حالي</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs sm:text-sm font-medium text-gray-300 mb-1.5">تفاصيل المشروع أو الاستشارة</label>
        <textarea
          rows={4}
          value={form.details}
          onChange={(e) => setForm({ ...form, details: e.target.value })}
          placeholder="اكتب نبذة عن مشروعك أو احتياجات شركتك..."
          className="w-full bg-[#070D1F] border border-white/10 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-500 outline-none transition-colors resize-none"
        />
      </div>

      <button
        type="submit"
        className="w-full bg-gradient-to-r from-[#D4AF37] to-[#b5952f] text-[#070D1F] py-3.5 rounded-xl font-bold text-sm sm:text-base flex items-center justify-center gap-2 hover:shadow-[0_0_25px_rgba(212,175,55,0.45)] transition-shadow cursor-pointer"
      >
        <MessageCircle size={18} />
        <span>إرسال الطلب عبر واتساب</span>
      </button>
    </form>
  );
}
