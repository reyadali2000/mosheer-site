"use client";
import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, MessageCircle } from "lucide-react";

export type OrderFormState = {
  name: string;
  phone: string;
  service: string;
  stage: string;
  details: string;
};

export const ORDER_SERVICE_OPTIONS = [
  "تصميم وتطوير موقع إلكتروني",
  "متجر إلكتروني",
  "تطبيق موبايل (iOS / Android)",
  "نظام برمجي مخصص (ERP / CRM)",
  "تسويق رقمي وإدارة منصات",
  "استشارات وأتمتة العمليات",
  "أخرى",
];

export function OrderModal({
  open,
  onClose,
  form,
  setForm,
  onSubmit,
}: {
  open: boolean;
  onClose: () => void;
  form: OrderFormState;
  setForm: React.Dispatch<React.SetStateAction<OrderFormState>>;
  onSubmit: (e: React.FormEvent) => void;
}) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg max-h-[90vh] overflow-y-auto bg-[#0B132B] border border-[#D4AF37]/30 rounded-3xl p-5 sm:p-8 shadow-2xl relative"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="إغلاق النافذة"
              className="absolute top-4 left-4 text-gray-400 hover:text-white p-1.5 rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
            >
              <X size={20} />
            </button>

            <div className="text-right mb-6">
              <span className="text-[#00F0FF] text-xs font-bold tracking-[.2em] block mb-1">ابدأ مشروعك</span>
              <h3 className="text-xl sm:text-2xl font-extrabold gold-text">استبيان طلب مشروع جديد</h3>
              <p className="text-gray-400 text-xs sm:text-sm mt-1">
                أكمل البيانات التالية وسيتم تحويل طلبك مباشرة إلى واتساب فريقنا.
              </p>
            </div>

            <form onSubmit={onSubmit} className="space-y-4 text-right">
              <div>
                <label className="block text-xs sm:text-sm font-medium text-gray-300 mb-1.5">
                  الاسم أو اسم النشاط التجاري *
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="مثال: شركة مكة للأثاث"
                  className="w-full bg-[#070D1F] border border-white/10 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-500 outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-medium text-gray-300 mb-1.5">
                  رقم الجوال / الواتساب *
                </label>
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
                  <label className="block text-xs sm:text-sm font-medium text-gray-300 mb-1.5">
                    نوع الخدمة المطلوبة
                  </label>
                  <select
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                    className="w-full bg-[#070D1F] border border-white/10 focus:border-[#D4AF37] rounded-xl px-3.5 py-2.5 text-sm text-white outline-none transition-colors"
                  >
                    {ORDER_SERVICE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                    {!ORDER_SERVICE_OPTIONS.includes(form.service) && (
                      <option value={form.service}>{form.service}</option>
                    )}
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
                <label className="block text-xs sm:text-sm font-medium text-gray-300 mb-1.5">
                  تفاصيل المشروع أو الملاحظات
                </label>
                <textarea
                  rows={3}
                  value={form.details}
                  onChange={(e) => setForm({ ...form, details: e.target.value })}
                  placeholder="اشرح باختصار فكرتك أو متطلباتك..."
                  className="w-full bg-[#070D1F] border border-white/10 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-500 outline-none transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-[#D4AF37] to-[#b5952f] text-[#070D1F] py-3 sm:py-3.5 rounded-xl font-bold text-sm sm:text-base flex items-center justify-center gap-2 hover:shadow-[0_0_25px_rgba(212,175,55,0.45)] transition-shadow cursor-pointer"
              >
                <MessageCircle size={18} />
                <span>إرسال الطلب عبر واتساب</span>
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
