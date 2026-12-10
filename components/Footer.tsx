import Link from "next/link";
import Image from "next/image";
import { Phone, MapPin } from "lucide-react";
import { NAV_LINKS, LEGAL_LINKS } from "@/data/navigation";
import { SITE_INFO } from "@/data/company";
import { SERVICES } from "@/data/services";

export function Footer() {
  const featuredServices = SERVICES.slice(0, 5);

  return (
    <footer className="bg-[#060B1A] border-t border-white/5 text-right">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-flex items-center gap-3 mb-4">
              <Image
                src="/logo.png"
                alt={`شعار ${SITE_INFO.name}`}
                width={54}
                height={40}
                className="h-10 w-auto object-contain drop-shadow-[0_0_12px_rgba(212,175,55,0.35)]"
              />
              <span className="text-2xl font-extrabold gold-text">{SITE_INFO.name}</span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-3">
              {SITE_INFO.fullName}. نساعد الشركات والمؤسسات على التحول الرقمي والنمو عبر البرمجيات والتسويق والاستشارات.
            </p>
            <p className="text-xs text-[#D4AF37]/80 font-medium">{SITE_INFO.tagline}</p>
          </div>

          {/* Pages */}
          <div>
            <h3 className="text-sm font-bold text-white mb-4">روابط سريعة</h3>
            <ul className="space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-gray-400 hover:text-[#D4AF37] transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/faq" className="text-gray-400 hover:text-[#D4AF37] transition-colors">
                  الأسئلة الشائعة
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-bold text-white mb-4">أبرز الخدمات</h3>
            <ul className="space-y-2.5 text-sm">
              {featuredServices.map((srv) => (
                <li key={srv.slug}>
                  <Link
                    href={`/services/${srv.slug}`}
                    className="text-gray-400 hover:text-[#D4AF37] transition-colors"
                  >
                    {srv.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-bold text-white mb-4">تواصل معنا</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              {SITE_INFO.phones.map((p) => (
                <li key={p.value}>
                  <a
                    href={p.href}
                    className="inline-flex items-center gap-2 hover:text-[#D4AF37] transition-colors"
                  >
                    <Phone size={14} className="text-[#D4AF37] shrink-0" />
                    <span dir="ltr">{p.value}</span>
                  </a>
                </li>
              ))}
              <li className="inline-flex items-center gap-2">
                <MapPin size={14} className="text-[#D4AF37] shrink-0" />
                <span>{SITE_INFO.location}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-right">
          <p className="text-gray-500 text-xs sm:text-sm">
            جميع الحقوق محفوظة © {new Date().getFullYear()} {SITE_INFO.fullName} | {SITE_INFO.tagline}
          </p>
          <div className="flex items-center gap-4 text-xs sm:text-sm text-gray-400">
            {LEGAL_LINKS.map((link, idx) => (
              <span key={link.href} className="inline-flex items-center gap-4">
                <Link href={link.href} className="hover:text-[#D4AF37] transition-colors">
                  {link.label}
                </Link>
                {idx < LEGAL_LINKS.length - 1 && <span className="text-gray-600">•</span>}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
