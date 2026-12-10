"use client";
import { motion, useScroll, useSpring, useTransform, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { Globe, Smartphone, TrendingUp, ExternalLink, ChevronDown, Phone, MapPin, Menu, X, Star, Zap, Shield, Code, Settings, Megaphone, CheckCircle, MessageCircle } from "lucide-react";
import { useTypewriter, useCounter, useTilt } from "./hooks";

/* ── data ── */
const WORDS = ["تطبيقات الويب", "تطبيقات الموبايل", "الحلول الرقمية", "تجارب المستخدم"];
type WorkItem = {
  id: number;
  title: string;
  cat: string;
  desc: string;
  img: string;
  tag: string;
  isLogo?: boolean;
};

const WORKS: WorkItem[] = [
  { id: 1, title: "متجر مكة للأثاث والمفروشات", cat: "متجر إلكتروني", desc: "متجر إلكتروني متكامل لعرض وبيع الأثاث والمفروشات بتجربة تسوق عصرية وسلسة.", img: "/works/makkah-furniture.png", tag: "ويب", isLogo: true },
  { id: 2, title: "متجر عالم العسل", cat: "متجر إلكتروني", desc: "منصة تجارة إلكترونية متكاملة بتصميم عصري.", img: "/works/honey-world.png", tag: "ويب", isLogo: true },
  { id: 3, title: "نظام إدارة الجودة وسلامة الغذاء - سلسال العين", cat: "نظام إدارة جودة", desc: "نظام متكامل لإدارة الجودة ومراقبة معايير سلامة الغذاء وتتبع الفحوصات والتقارير لشركة سلسال العين.", img: "/works/selsal-quality.png", tag: "ويب", isLogo: true },
  { id: 4, title: "تطبيق حضور", cat: "تطبيق موبايل", desc: "تطبيق إدارة حضور ذكي مرتبط بالموارد البشرية.", img: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&q=80", tag: "موبايل" },
  { id: 5, title: "منصة مشير", cat: "موقع تعريفي", desc: "صفحة هبوط احترافية تعزز التحويل والمبيعات.", img: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&q=80", tag: "ويب" },
  { id: 6, title: "نظام مبيعات", cat: "تطبيق موبايل", desc: "نظام متكامل لإدارة المخزون ونقاط البيع.", img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80", tag: "موبايل" },
];
const SERVICES_DATA = {
  "التقنية": [
    { id: "tech-1", icon: Code, title: "تصميم وتطوير المواقع", desc: "نبني مواقع وتجارب رقمية سريعة، جذابة، ومتجاوبة تعكس احترافية عملك وتحقق أهدافك.", cols: "col-span-1 md:col-span-2", rows: "row-span-1" },
    { id: "tech-3", icon: Settings, title: "أنظمة برمجية مخصصة", desc: "نصمم لك أنظمة ERP و CRM خاصة بإدارة مواردك وعملائك، لتمنحك السيطرة الكاملة على عملياتك وتتخذ قراراتك بناء على بيانات دقيقة.", cols: "col-span-1 md:col-span-1", rows: "md:row-span-2" },
    { id: "tech-2", icon: Smartphone, title: "تطوير تطبيقات الهواتف", desc: "نطور تطبيقات ذكية (iOS و Android) تكون بمثابة سفيرك الدائم في هاتف عميلك، مصممة لتقديم قيمة حقيقية وسهولة استخدام.", cols: "col-span-1 md:col-span-2", rows: "row-span-1" }
  ],
  "التسويق": [
    { id: "mark-1", icon: Megaphone, title: "إدارة الحملات الإعلانية", desc: "نطلق حملات تسويقية مستهدفة ومدروسة لزيادة مبيعاتك وتعزيز تواجدك.", cols: "col-span-1 md:col-span-2", rows: "row-span-1" },
    { id: "mark-3", icon: TrendingUp, title: "تحسين محركات البحث", desc: "استراتيجيات SEO متقدمة تضمن تصدر موقعك نتائج البحث الأولى.", cols: "col-span-1 md:col-span-1", rows: "md:row-span-2" },
    { id: "mark-2", icon: Globe, title: "إدارة المنصات", desc: "صناعة محتوى إبداعي وإدارة قنوات التواصل الاجتماعي بفاعلية.", cols: "col-span-1 md:col-span-2", rows: "row-span-1" }
  ],
  "المتاجر": [
    { id: "store-1", icon: Shield, title: "تطوير المتاجر", desc: "بناء متاجر إلكترونية متكاملة وآمنة لتوسيع نطاق أعمالك.", cols: "col-span-1 md:col-span-2", rows: "row-span-1" },
    { id: "store-3", icon: CheckCircle, title: "ربط الخدمات", desc: "ربط بوابات الدفع وخدمات الشحن وأنظمة المحاسبة بسلاسة.", cols: "col-span-1 md:col-span-1", rows: "md:row-span-2" },
    { id: "store-2", icon: Zap, title: "إدارة المنتجات", desc: "تنظيم وعرض منتجاتك بطرق جذابة ترفع معدلات التحويل.", cols: "col-span-1 md:col-span-2", rows: "row-span-1" }
  ],
  "الاستراتيجية": [
    { id: "strat-1", icon: Star, title: "بناء الهوية الرقمية", desc: "تأسيس هوية تجارية قوية ورسالة واضحة تميزك عن منافسيك.", cols: "col-span-1 md:col-span-2", rows: "row-span-1" },
    { id: "strat-3", icon: TrendingUp, title: "تحليل البيانات", desc: "قراءة وتحليل مسار المستخدم لفهم سلوكه وتحسين تجربته.", cols: "col-span-1 md:col-span-1", rows: "md:row-span-2" },
    { id: "strat-2", icon: Globe, title: "تخطيط المشاريع", desc: "دراسات جدوى وخطط عمل دقيقة لضمان نجاح مشروعك التقني.", cols: "col-span-1 md:col-span-2", rows: "row-span-1" }
  ]
};
const STATS = [
  { target: 50, suffix: "+", label: "مشروع منجز" },
  { target: 30, suffix: "+", label: "عميل سعيد" },
  { target: 5, suffix: "+", label: "سنوات خبرة" },
  { target: 100, suffix: "%", label: "رضا العملاء" },
];
const WHY_US = [
  { id: "01", title: "استراتيجيات مبتكرة", desc: "لا نتبع الطرق التقليدية، بل نخترع ساحات معارك جديدة تناسب علامتك التجارية فقط.", img: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&q=80" },
  { id: "02", title: "تركيز على النتائج", desc: "النجاح يساوي زيادة (المبيعات والانتشار). نحلل البيانات ونحسن الأداء باستمرار.", img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80" },
  { id: "03", title: "شريكك الموثوق", desc: "نعتبر أنفسنا جزءاً من كيانك. نعمل بشفافية كاملة وتواصل مستمر لنجاح مشترك.", img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600&q=80" }
];

/* ── Particle component ── */
const PARTICLES = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  size: 2 + (i * 1.3) % 4,
  left: (i * 17 + 7) % 100,
  delay: (i * 0.7) % 8,
  duration: 8 + (i * 0.9) % 10,
  color: i % 3 === 0 ? "#D4AF37" : i % 3 === 1 ? "#00F0FF" : "#a855f7"
}));
function Particles() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {PARTICLES.map(p => (
        <motion.div key={p.id}
          style={{ position: "absolute", bottom: "-10px", left: `${p.left}%`, width: p.size, height: p.size, borderRadius: "50%", background: p.color, boxShadow: `0 0 ${p.size * 2}px ${p.color}` }}
          animate={{ y: [0, -1200], opacity: [0, 1, 1, 0] }}
          transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: "linear" }}
        />
      ))}
    </div>
  );
}

/* ── Scroll Progress ── */
function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  return <motion.div className="scroll-bar" style={{ scaleX, width: "100%" }} />;
}

/* ── StatCard ── */
function StatCard({ target, suffix, label }: { target: number, suffix: string, label: string }) {
  const { count, ref } = useCounter(target);
  return (
    <div ref={ref} className="text-center">
      <div className="text-4xl md:text-5xl font-extrabold gold-text stat-num mb-1">{count}{suffix}</div>
      <div className="text-gray-400 text-sm">{label}</div>
    </div>
  );
}

/* ── WorkCard with tilt ── */
function WorkCard({ w, i }: { w: typeof WORKS[0], i: number }) {
  const ref = useTilt();
  return (
    <motion.div ref={ref}
      className="tilt-card work-card grad-border rounded-2xl overflow-hidden bg-[#0F1A3A] cursor-pointer"
      initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }} transition={{ duration: .6, delay: i * .12 }}
      style={{ transition: "transform 0.05s linear", transformStyle: "preserve-3d" }}
    >
      <div className={`overflow-hidden h-44 sm:h-52 relative ${w.isLogo ? "bg-white p-4 flex items-center justify-center" : ""}`}>
        <img src={w.img} alt={w.title} className={`work-img ${w.isLogo ? "max-h-full max-w-full object-contain" : "w-full h-full object-cover"}`} />
        {!w.isLogo && <div className="absolute inset-0 bg-gradient-to-t from-[#070D1F] via-[#070D1F]/30 to-transparent" />}
        <div className="absolute top-3 right-3 z-10 bg-[#D4AF37] text-[#070D1F] text-xs font-bold px-3 py-1 rounded-full">{w.cat}</div>
      </div>
      <div className="p-5 sm:p-6">
        <h3 className="text-lg font-bold mb-2 hover:text-[#D4AF37] transition-colors">{w.title}</h3>
        <p className="text-gray-400 text-sm mb-4 leading-relaxed">{w.desc}</p>
        <a href="#" className="inline-flex items-center gap-2 text-[#00F0FF] text-sm font-medium group">
          <span>عرض المشروع</span>
          <ExternalLink size={13} className="group-hover:translate-x-1 transition-transform" />
        </a>
      </div>
    </motion.div>
  );
}

/* ── Main ── */
export default function Home() {
  const typed = useTypewriter(WORDS);
  const [menu, setMenu] = useState(false);
  const [filter, setFilter] = useState("الكل");
  const [serviceCat, setServiceCat] = useState("التقنية");
  const [orderOpen, setOrderOpen] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: "تصميم وتطوير موقع إلكتروني",
    stage: "فكرة جديدة",
    details: "",
  });

  const handleOrderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = [
      "مرحباً فريق مشير، لدي طلب مشروع جديد:",
      `• الاسم / النشاط: ${form.name.trim()}`,
      `• رقم التواصل: ${form.phone.trim()}`,
      `• نوع الخدمة: ${form.service}`,
      `• حالة المشروع: ${form.stage}`,
      form.details.trim() ? `• التفاصيل: ${form.details.trim()}` : "",
    ].filter(Boolean);
    const url = `https://wa.me/967777306393?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setOrderOpen(false);
  };
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const heroOp = useTransform(scrollYProgress, [0, .6], [1, 0]);
  const filtered = filter === "الكل" ? WORKS : WORKS.filter(w => w.tag === filter);

  return (
    <main className="min-h-screen bg-[#070D1F] text-white overflow-x-hidden" dir="rtl">
      <ScrollProgress />

      {/* NAV */}
      <motion.nav initial={{ y: -80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: .7, type: "spring", stiffness: 80 }}
        className="fixed top-3 sm:top-4 left-1/2 -translate-x-1/2 z-50 w-[94%] sm:w-[95%] max-w-6xl">
        <div className="px-4 sm:px-6 py-2.5 sm:py-3 flex justify-between items-center rounded-2xl bg-white/5 backdrop-blur-2xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,.4)]" style={{ background: "rgba(7,13,31,0.7)", backdropFilter: "blur(24px)", WebkitBackdropFilter: "blur(24px)", boxShadow: "0 4px 30px rgba(0,0,0,.4),0 0 0 1px rgba(212,175,55,.08),inset 0 1px 0 rgba(255,255,255,.06)" }}>
          <motion.a href="#الرئيسية" whileHover={{ scale: 1.05 }} className="flex items-center gap-2 sm:gap-3">
            <img src="/logo.png" alt="شعار مشير" className="h-7 sm:h-9 w-auto object-contain drop-shadow-[0_0_10px_rgba(212,175,55,0.4)]" />
            <span className="text-xl sm:text-2xl font-extrabold gold-text tracking-widest glitch" data-text="مُشيـر">مُشيـر</span>
          </motion.a>
          <div className="hidden md:flex gap-6 lg:gap-8 text-sm">
            {["الرئيسية", "خدماتنا", "أعمالنا", "تواصل معنا"].map(n => (
              <a key={n} href={`#${n}`} className="text-gray-400 hover:text-[#D4AF37] transition-colors relative group">
                {n}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#D4AF37] group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </div>
          <motion.button type="button" onClick={() => setOrderOpen(true)} whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(212,175,55,.5)" }} whileTap={{ scale: .97 }}
            className="btn-neon hidden md:block bg-gradient-to-r from-[#D4AF37] to-[#b5952f] text-[#070D1F] px-6 py-2 rounded-lg text-sm font-bold cursor-pointer">
            ابدأ معنا
          </motion.button>
          <button onClick={() => setMenu(!menu)} aria-label={menu ? "إغلاق القائمة" : "فتح القائمة"} className="md:hidden text-[#D4AF37] p-1.5 rounded-lg hover:bg-white/5 transition-colors">{menu ? <X size={22} /> : <Menu size={22} />}</button>
        </div>
        <AnimatePresence>
          {menu && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
              className="md:hidden overflow-hidden mt-2 rounded-2xl bg-[#0B132B]/95 backdrop-blur-2xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,.5)] px-5 flex flex-col gap-3 py-4 text-sm">
              {["الرئيسية", "خدماتنا", "أعمالنا", "تواصل معنا"].map(n => (
                <a key={n} href={`#${n}`} onClick={() => setMenu(false)} className="text-gray-300 hover:text-[#D4AF37] transition-colors py-1.5 border-b border-white/5 last:border-b-0">{n}</a>
              ))}
              <button type="button" onClick={() => { setMenu(false); setOrderOpen(true); }}
                className="mt-1 bg-gradient-to-r from-[#D4AF37] to-[#b5952f] text-[#070D1F] px-5 py-2.5 rounded-xl text-sm font-bold text-center cursor-pointer">
                ابدأ معنا
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* HERO */}
      <section id="الرئيسية" ref={heroRef} className="relative min-h-screen flex items-center px-4 sm:px-6 lg:px-8 overflow-hidden pt-24 sm:pt-28 pb-16 sm:pb-20">
        <div className="absolute inset-0 pointer-events-none">
          <motion.div className="absolute top-1/3 left-1/3 w-64 sm:w-96 h-64 sm:h-96 rounded-full"
            style={{ background: "#D4AF37", filter: "blur(130px)", opacity: .07 }}
            animate={{ scale: [1, 1.2, 1], x: [0, 40, 0] }} transition={{ duration: 9, repeat: Infinity }} />
          <motion.div className="absolute bottom-1/4 right-1/4 w-56 sm:w-80 h-56 sm:h-80 rounded-full"
            style={{ background: "#00F0FF", filter: "blur(120px)", opacity: .06 }}
            animate={{ scale: [1.2, 1, 1.2], x: [0, -30, 0] }} transition={{ duration: 11, repeat: Infinity }} />
        </div>
        <Particles />

        <div className="relative z-10 w-full max-w-7xl mx-auto">
          <div className="flex flex-col-reverse lg:flex-row items-center gap-10 sm:gap-12 lg:gap-20">

            {/* RIGHT: Text */}
            <motion.div style={{ y: heroY }} className="flex-1 text-center lg:text-right mt-0">
              <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: .3 }}
                className="inline-flex items-center gap-2 bg-white/5 border border-[#D4AF37]/30 rounded-full px-4 sm:px-5 py-2 text-xs sm:text-sm text-[#D4AF37] mb-5 sm:mb-6">
                <Star size={13} fill="#D4AF37" /> نصنع التميز الرقمي بكل احترافية
              </motion.div>

              <motion.h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-snug mb-5 sm:mb-6"
                initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .5 }}>
                لا نكتفي بكتابة الأكواد..<br />
                <span className="gold-text">بل نبني لك مستقبلاً رقمياً.</span>
              </motion.h1>

              <motion.p className="text-gray-400 text-sm sm:text-base md:text-lg leading-relaxed mb-7 sm:mb-8 max-w-2xl mx-auto lg:mx-0"
                initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .5 }}>
                في <span className="text-white font-semibold">مشير (Mosheer)</span>، لا نبني مجرد أكواد، بل نصنع حلولاً برمجية متكاملة تضمن لعملك الاستمرارية والنمو. من برمجة التطبيقات الذكية إلى بناء الأنظمة السحابية المتينة.
              </motion.p>

              <motion.div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start"
                initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, duration: .6 }}>
                <motion.a href="#أعمالنا"
                  whileHover={{ scale: 1.05, boxShadow: "0 0 28px rgba(212,175,55,.6)" }} whileTap={{ scale: .97 }}
                  className="w-full sm:w-auto inline-block bg-gradient-to-r from-[#D4AF37] to-[#b5952f] text-[#070D1F] px-8 sm:px-10 py-3.5 sm:py-4 rounded-xl font-bold text-sm sm:text-base text-center">
                  شاهد أعمالنا
                </motion.a>
                <motion.button type="button" onClick={() => setOrderOpen(true)}
                  whileHover={{ scale: 1.05, boxShadow: "0 0 28px rgba(0,240,255,.35)" }} whileTap={{ scale: .97 }}
                  className="w-full sm:w-auto inline-block border border-[#00F0FF] text-[#00F0FF] px-8 sm:px-10 py-3.5 sm:py-4 rounded-xl font-bold text-sm sm:text-base text-center cursor-pointer">
                  ابدأ مشروعك
                </motion.button>
              </motion.div>
            </motion.div>

            {/* LEFT: Logo */}
            <motion.div className="flex-shrink-0 flex items-center justify-center"
              initial={{ opacity: 0, scale: .7, rotate: -8 }} animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 80, delay: .2 }}>
              <div className="relative flex items-center justify-center">
                <motion.div className="absolute w-48 h-48 sm:w-64 sm:h-64 md:w-72 md:h-72 rounded-full border border-[#D4AF37]/20"
                  animate={{ rotate: 360 }} transition={{ duration: 18, repeat: Infinity, ease: "linear" }} />
                <motion.div className="absolute w-40 h-40 sm:w-52 sm:h-52 md:w-60 md:h-60 rounded-full border border-[#00F0FF]/15"
                  animate={{ rotate: -360 }} transition={{ duration: 13, repeat: Infinity, ease: "linear" }} />
                <motion.div className="absolute w-56 h-56 sm:w-72 sm:h-72 md:w-80 md:h-80 rounded-full"
                  style={{ background: "radial-gradient(circle,rgba(212,175,55,.12),transparent 70%)" }}
                  animate={{ scale: [1, 1.1, 1] }} transition={{ duration: 4, repeat: Infinity }} />
                <img src="/logo.png" alt="شعار مشير"
                  className="w-40 sm:w-52 md:w-64 lg:w-72 relative z-10 drop-shadow-[0_0_28px_rgba(212,175,55,.45)]"
                  onError={(e) => { (e.target as HTMLImageElement).style.display = "none" }} />
              </div>
            </motion.div>

          </div>
        </div>

        <motion.div className="absolute bottom-4 sm:bottom-8 left-1/2 -translate-x-1/2 text-[#D4AF37]/50"
          animate={{ y: [0, 12, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
          <ChevronDown size={30} />
        </motion.div>
      </section>


      {/* STATS */}
      <section className="py-12 md:py-20 relative overflow-hidden">
        <div className="divider mb-0" />
        <div className="bg-[#0B132B]/60 py-10 md:py-16 backdrop-blur-sm">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-10">
            {STATS.map((s, i) => (
              <motion.div key={i} initial={{ opacity: 0, scale: .8 }} whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }} transition={{ delay: i * .1, type: "spring" }}>
                <StatCard {...s} />
              </motion.div>
            ))}
          </div>
        </div>
        <div className="divider mt-0" />
      </section>

      {/* WHY US */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div className="text-center mb-14 md:mb-20" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-4 relative inline-block">
            لماذا مُشيـر؟
            <svg className="absolute w-full h-3 -bottom-4 left-0 text-gray-500/50" viewBox="0 0 100 10" preserveAspectRatio="none">
              <path d="M0 5 Q 50 15 100 5" stroke="currentColor" strokeWidth="2" fill="transparent" />
            </svg>
          </h2>
          <p className="text-gray-400 mt-6 text-base sm:text-lg font-medium">نحن لا ننافس.. وصلنا لرتبة مشير بالفعل</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 md:gap-8 lg:gap-10">
          {WHY_US.map((w, i) => (
            <motion.div key={w.id}
              initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.2, duration: 0.6 }}
              className="relative h-[410px] sm:h-[440px] lg:h-[480px] w-full group"
            >
              {/* Image box on the left */}
              <div className="absolute top-0 left-0 w-[85%] h-[260px] sm:h-[290px] lg:h-[320px] rounded-[2rem] overflow-hidden border border-white/5">
                <img src={w.img} alt={w.title} className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#070D1F] via-transparent to-transparent opacity-90" />
              </div>

              {/* Text box on the right */}
              <div className="absolute bottom-6 right-0 w-[90%] bg-[#0B132B]/95 backdrop-blur-md border border-white/10 rounded-[2rem] p-5 sm:p-8 shadow-2xl transition-all duration-500 group-hover:border-[#D4AF37]/40 group-hover:-translate-y-2">
                <h3 className="text-lg sm:text-xl font-bold mb-2 sm:mb-3 text-white group-hover:text-[#D4AF37] transition-colors">{w.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{w.desc}</p>

                {/* Number Badge */}
                <div className="absolute -bottom-5 sm:-bottom-6 left-5 sm:left-8 w-12 h-12 sm:w-14 sm:h-14 bg-[#070D1F] border border-white/10 rounded-2xl flex items-center justify-center font-black text-lg sm:text-xl text-white shadow-lg group-hover:border-[#D4AF37]/50 group-hover:text-[#D4AF37] transition-colors duration-500">
                  {w.id}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section id="خدماتنا" className="py-16 md:py-24 max-w-5xl mx-auto px-4 sm:px-6 relative">
        <motion.div className="text-center mb-12 md:mb-16" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-6 relative inline-block">
            خدماتنا
            <svg className="absolute w-full h-3 -bottom-4 left-0 text-gray-500/50" viewBox="0 0 100 10" preserveAspectRatio="none">
              <path d="M0 5 Q 50 15 100 5" stroke="currentColor" strokeWidth="2" fill="transparent" />
            </svg>
          </h2>
          <h3 className="text-lg sm:text-xl md:text-2xl font-bold mt-8 mb-4">حلول متكاملة لنموك الرقمي</h3>
          <p className="text-gray-400 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
            من بناء الهوية إلى السيطرة على المحركات، ومن إدارة المنصات إلى نجاح الحملات وارتفاع المبيعات، نغطي كل جوانب معركتك الرقمية
          </p>
        </motion.div>

        {/* TABS */}
        <div className="flex flex-wrap justify-center gap-4 sm:gap-8 md:gap-14 mb-10 md:mb-14 border-b border-white/5 pb-4 sm:pb-5">
          {Object.keys(SERVICES_DATA).map(cat => (
            <button key={cat} onClick={() => setServiceCat(cat)}
              className={`text-base sm:text-lg md:text-xl font-bold transition-all relative pb-2.5 sm:pb-3 ${serviceCat === cat ? "text-white" : "text-[#4A5568] hover:text-gray-300"}`}>
              {cat}
              {serviceCat === cat && (
                <motion.div layoutId="serviceTab" className="absolute bottom-0 left-0 right-0 h-1 bg-white rounded-t-full" />
              )}
            </button>
          ))}
        </div>

        {/* CARDS GRID */}
        <div className="relative min-h-[340px] md:min-h-[400px]">
          <AnimatePresence mode="wait">
            <motion.div key={serviceCat} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6"
            >
              {SERVICES_DATA[serviceCat as keyof typeof SERVICES_DATA].map((s, i) => (
                <div key={s.id} className={`${s.cols} ${s.rows} bg-[#0A1020]/80 border border-white/5 rounded-3xl p-6 sm:p-8 relative group overflow-hidden hover:border-white/10 transition-colors backdrop-blur-sm`}>

                  {/* Subtle diagonal striped background for card */}
                  <div className="absolute inset-0 opacity-[0.03] bg-[repeating-linear-gradient(45deg,transparent,transparent_10px,#fff_10px,#fff_11px)] pointer-events-none" />

                  <div className="relative z-10 h-full flex flex-col justify-center">
                    <div className="absolute top-0 left-0 w-11 h-11 sm:w-12 sm:h-12 bg-[#1A2235] rounded-xl flex items-center justify-center border border-white/5 group-hover:scale-110 transition-transform">
                      <s.icon size={20} className="text-gray-300" />
                    </div>

                    <div className="mt-14 sm:mt-16 text-right">
                      <h4 className="text-lg sm:text-xl md:text-2xl font-bold text-white mb-2.5 sm:mb-3 group-hover:text-white transition-colors">{s.title}</h4>
                      <p className="text-gray-400 text-sm leading-relaxed">{s.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* WORKS */}
      <section id="أعمالنا" className="py-16 md:py-24 bg-[#0B132B]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div className="text-center mb-10 md:mb-12" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <span className="text-[#00F0FF] text-xs font-bold tracking-[.3em] uppercase block mb-3">ما أنجزناه</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold gold-text mb-4">أعمالنا</h2>
            <p className="text-gray-400 text-sm sm:text-base max-w-xl mx-auto">نماذج حقيقية تعكس خبرتنا وشغفنا بالتميز الرقمي.</p>
          </motion.div>
          <div className="flex justify-center gap-3 mb-8 md:mb-10 flex-wrap">
            {["الكل", "ويب", "موبايل"].map(f => (
              <motion.button key={f} onClick={() => setFilter(f)}
                whileHover={{ scale: 1.05 }} whileTap={{ scale: .97 }}
                className={`px-5 sm:px-6 py-2 rounded-full text-sm font-medium transition-all ${filter === f ? "bg-[#D4AF37] text-[#070D1F] shadow-[0_0_15px_rgba(212,175,55,.4)]" : "border border-white/10 text-gray-400 hover:border-[#D4AF37] hover:text-[#D4AF37]"}`}>
                {f}
              </motion.button>
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={filter} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: .3 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
              {filtered.map((w, i) => <WorkCard key={w.id} w={w} i={i} />)}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-24 md:py-28 px-4 sm:px-6 text-center relative overflow-hidden">
        <motion.div className="absolute inset-0 pointer-events-none"
          animate={{ background: ["radial-gradient(circle at 30% 50%,rgba(212,175,55,.06),transparent 60%)", "radial-gradient(circle at 70% 50%,rgba(0,240,255,.06),transparent 60%)", "radial-gradient(circle at 30% 50%,rgba(212,175,55,.06),transparent 60%)"] }}
          transition={{ duration: 6, repeat: Infinity }} />
        <motion.div className="max-w-2xl mx-auto relative z-10"
          initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold mb-5 sm:mb-6 leading-tight">
            جاهز لتحويل فكرتك إلى<br /><span className="gold-text">واقع رقمي؟</span>
          </h2>
          <p className="text-gray-400 text-base sm:text-lg mb-8 sm:mb-10">تواصل معنا الآن وسنبني معاً منتجاً يجذب العالم.</p>
          <motion.button type="button" onClick={() => setOrderOpen(true)}
            whileHover={{ scale: 1.06, boxShadow: "0 0 40px rgba(212,175,55,.6)" }} whileTap={{ scale: .97 }}
            className="btn-neon w-full sm:w-auto inline-block bg-gradient-to-r from-[#D4AF37] to-[#b5952f] text-[#070D1F] px-8 sm:px-14 py-4 sm:py-5 rounded-xl font-bold text-lg sm:text-xl cursor-pointer">
            ابدأ الآن 🚀
          </motion.button>
        </motion.div>
      </section>

      {/* CONTACT */}
      <section id="تواصل معنا" className="py-16 md:py-24 bg-[#0B132B]/60 border-t border-white/5">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <motion.div className="text-center mb-10 md:mb-16" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <span className="text-[#00F0FF] text-xs font-bold tracking-[.3em] uppercase block mb-3">نحن هنا لك</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold gold-text">تواصل معنا</h2>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mb-6 sm:mb-10">
            {[
              { icon: Phone, label: "الهاتف", val: "+967 777306393", ltr: true, href: "tel:+967777306393" },
              { icon: Phone, label: "الهاتف", val: "+967 775938852", ltr: true, href: "tel:+967775938852" },
              { icon: Phone, label: "الهاتف", val: "+967 777512656", ltr: true, href: "tel:+967777512656" },
              { icon: MapPin, label: "الموقع", val: "اليمن - صنعاء", ltr: false },
            ].map((c, i) => (
              <motion.a key={i} href={c.href} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .12 }}
                whileHover={{ y: -4, borderColor: "rgba(212,175,55,.4)" }}
                className="grad-border p-4 sm:p-5 bg-[#0F1A3A] rounded-2xl flex gap-4 items-center border border-white/5">
                <div className="w-11 h-11 bg-[#D4AF37]/10 rounded-xl flex items-center justify-center shrink-0">
                  <c.icon size={18} className="text-[#D4AF37]" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs text-gray-500 mb-1">{c.label}</div>
                  <div className="text-sm font-medium truncate" dir={c.ltr ? "ltr" : undefined}>{c.val}</div>
                </div>
              </motion.a>
            ))}
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-8 px-4 border-t border-white/5 text-center">
        <motion.div whileHover={{ scale: 1.05 }} className="inline-flex flex-col items-center mb-3">
          <img src="/logo.png" alt="شعار مشير" className="h-10 sm:h-12 w-auto object-contain mb-2 drop-shadow-[0_0_14px_rgba(212,175,55,0.35)]" />
          <div className="text-xl sm:text-2xl font-extrabold gold-text glitch" data-text="مُشيـر">مُشيـر</div>
        </motion.div>
        <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">جميع الحقوق محفوظة © {new Date().getFullYear()} شركة مشير | قيادة • استراتيجية • ريادة</p>
      </footer>

      {/* ORDER / SURVEY MODAL */}
      <AnimatePresence>
        {orderOpen && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setOrderOpen(false)}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg max-h-[90vh] overflow-y-auto bg-[#0B132B] border border-[#D4AF37]/30 rounded-3xl p-5 sm:p-8 shadow-2xl relative"
            >
              <button
                type="button"
                onClick={() => setOrderOpen(false)}
                aria-label="إغلاق النافذة"
                className="absolute top-4 left-4 text-gray-400 hover:text-white p-1.5 rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
              >
                <X size={20} />
              </button>

              <div className="text-right mb-6">
                <span className="text-[#00F0FF] text-xs font-bold tracking-[.2em] block mb-1">ابدأ مشروعك</span>
                <h3 className="text-xl sm:text-2xl font-extrabold gold-text">استبيان طلب مشروع جديد</h3>
                <p className="text-gray-400 text-xs sm:text-sm mt-1">أكمل البيانات التالية وسيتم تحويل طلبك مباشرة إلى واتساب فريقنا.</p>
              </div>

              <form onSubmit={handleOrderSubmit} className="space-y-4 text-right">
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-300 mb-1.5">الاسم أو اسم النشاط التجاري *</label>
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
                    <label className="block text-xs sm:text-sm font-medium text-gray-300 mb-1.5">نوع الخدمة المطلوبة</label>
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
                      <option value="أخرى">أخرى</option>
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
                  <label className="block text-xs sm:text-sm font-medium text-gray-300 mb-1.5">تفاصيل المشروع أو الملاحظات</label>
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
    </main>
  );
}