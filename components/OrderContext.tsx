"use client";
import React, { createContext, useContext, useEffect, useState } from "react";
import { SITE_INFO } from "@/data/company";
import { OrderModal, ORDER_SERVICE_OPTIONS, type OrderFormState } from "./OrderModal";

type OrderContextValue = {
  openOrderModal: (defaultService?: string) => void;
};

const OrderContext = createContext<OrderContextValue | null>(null);

export function useOrderModal() {
  const ctx = useContext(OrderContext);
  if (!ctx) {
    throw new Error("useOrderModal must be used within OrderProvider");
  }
  return ctx;
}

export function OrderProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<OrderFormState>({
    name: "",
    phone: "",
    service: ORDER_SERVICE_OPTIONS[0],
    stage: "فكرة جديدة",
    details: "",
  });

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const openOrderModal = (defaultService?: string) => {
    if (defaultService) {
      setForm((prev) => ({ ...prev, service: defaultService }));
    }
    setOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = [
      "مرحباً فريق مُشير، لدي طلب مشروع جديد:",
      `• الاسم / النشاط: ${form.name.trim()}`,
      `• رقم التواصل: ${form.phone.trim()}`,
      `• نوع الخدمة: ${form.service}`,
      `• حالة المشروع: ${form.stage}`,
      form.details.trim() ? `• التفاصيل: ${form.details.trim()}` : "",
    ].filter(Boolean);
    const url = `https://wa.me/${SITE_INFO.whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setOpen(false);
  };

  return (
    <OrderContext.Provider value={{ openOrderModal }}>
      {children}
      <OrderModal
        open={open}
        onClose={() => setOpen(false)}
        form={form}
        setForm={setForm}
        onSubmit={handleSubmit}
      />
    </OrderContext.Provider>
  );
}
