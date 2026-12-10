"use client";
import { useOrderModal } from "./OrderContext";

export function OrderButton({
  label = "اطلب الخدمة الآن",
  defaultService,
  className = "bg-gradient-to-r from-[#D4AF37] to-[#b5952f] text-[#070D1F] px-8 py-3.5 rounded-xl font-bold text-sm sm:text-base hover:shadow-[0_0_25px_rgba(212,175,55,0.45)] transition-shadow cursor-pointer",
}: {
  label?: string;
  defaultService?: string;
  className?: string;
}) {
  const { openOrderModal } = useOrderModal();
  return (
    <button type="button" onClick={() => openOrderModal(defaultService)} className={className}>
      {label}
    </button>
  );
}
