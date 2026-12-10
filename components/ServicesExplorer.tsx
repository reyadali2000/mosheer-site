"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SERVICE_PILLARS, SERVICES, type ServicePillarId } from "@/data/services";
import { ServiceIcon } from "./ServiceIcon";

export function ServicesExplorer() {
  const [active, setActive] = useState<"all" | ServicePillarId>("all");

  const visiblePillars =
    active === "all" ? SERVICE_PILLARS : SERVICE_PILLARS.filter((p) => p.id === active);

  return (
    <div>
      {/* Filter Tabs */}
      <div className="flex flex-wrap justify-center gap-2.5 sm:gap-3 mb-12">
        <button
          type="button"
          onClick={() => setActive("all")}
          className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer ${
            active === "all"
              ? "bg-[#D4AF37] text-[#070D1F] shadow-[0_0_15px_rgba(212,175,55,.4)]"
              : "border border-white/10 text-gray-400 hover:border-[#D4AF37] hover:text-[#D4AF37]"
          }`}
        >
          جميع المجالات
        </button>
        {SERVICE_PILLARS.map((pillar) => (
          <button
            key={pillar.id}
            type="button"
            onClick={() => setActive(pillar.id)}
            className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer ${
              active === pillar.id
                ? "bg-[#D4AF37] text-[#070D1F] shadow-[0_0_15px_rgba(212,175,55,.4)]"
                : "border border-white/10 text-gray-400 hover:border-[#D4AF37] hover:text-[#D4AF37]"
            }`}
          >
            {pillar.title}
          </button>
        ))}
      </div>

      {/* Pillars & Cards */}
      <div className="space-y-16">
        {visiblePillars.map((pillar) => {
          const items = SERVICES.filter((s) => s.pillar === pillar.id);
          return (
            <section key={pillar.id} id={pillar.id} className="scroll-mt-28">
              <div className="mb-8 border-b border-white/10 pb-4">
                <span className="text-xs font-mono text-[#00F0FF] block mb-1">{pillar.subtitle}</span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-2">{pillar.title}</h2>
                <p className="text-gray-400 text-sm sm:text-base">{pillar.desc}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {items.map((srv) => (
                  <Link
                    key={srv.slug}
                    href={`/services/${srv.slug}`}
                    className="grad-border rounded-3xl bg-[#0B132B]/80 border border-white/5 p-6 sm:p-7 hover:border-[#D4AF37]/40 transition-all group flex flex-col justify-between"
                  >
                    <div>
                      <div className="w-12 h-12 rounded-xl bg-[#1A2235] border border-white/5 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                        <ServiceIcon name={srv.icon} size={20} className="text-[#D4AF37]" />
                      </div>
                      <h3 className="text-lg sm:text-xl font-bold text-white mb-2.5 group-hover:text-[#D4AF37] transition-colors">
                        {srv.title}
                      </h3>
                      <p className="text-gray-400 text-sm leading-relaxed mb-5">{srv.shortDesc}</p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-[#00F0FF] font-medium">
                      <span>عرض التفاصيل وآلية التنفيذ</span>
                      <ArrowLeft size={14} />
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
