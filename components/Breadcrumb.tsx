import Link from "next/link";
import { ChevronLeft } from "lucide-react";

export type BreadcrumbItem = {
  label: string;
  href?: string;
};

export function Breadcrumb({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="مسار التنقل" className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-gray-400 mb-8">
      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        return (
          <span key={item.label} className="inline-flex items-center gap-1.5">
            {item.href && !isLast ? (
              <Link href={item.href} className="hover:text-[#D4AF37] transition-colors">
                {item.label}
              </Link>
            ) : (
              <span className={isLast ? "text-[#D4AF37] font-medium" : ""}>{item.label}</span>
            )}
            {!isLast && <ChevronLeft size={14} className="text-gray-600" />}
          </span>
        );
      })}
    </nav>
  );
}
