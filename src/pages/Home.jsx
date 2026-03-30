import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Icon } from "@iconify/react";
import { ArrowLeft, ChevronLeft, Flame, Zap, ShieldCheck, Users, Star } from "lucide-react";

/* ─── Animation helpers ─────────────────────── */
const rise = (delay = 0) => ({
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] } },
});
const fadeIn = (delay = 0) => ({
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.7, delay } },
});

/* ─── Data ──────────────────────────────────── */
const services = [
  { icon: "mdi:dumbbell", title: "صالة اللياقة", sub: "FITNESS GYM", desc: "1200م² من أحدث الأجهزة في دمشق، مع إشراف فردي من مدربين معتمدين.", accent: "#00AEEF", bg: "from-sky-500/10 to-sky-600/5" },
  { icon: "mdi:karate", title: "فنون القتال", sub: "MMA & COMBAT", desc: "بوكس، كيك بوكسينج، ومصارعة MMA بإشراف أبطال محليين ودوليين.", accent: "#f97316", bg: "from-orange-500/10 to-orange-600/5" },
  { icon: "mdi:yoga", title: "يوغا وبيلاتيس", sub: "YOGA & PILATES", desc: "جلسات استرخاء وتوازن يومية مع مدربات معتمدات بشهادة دولية.", accent: "#10b981", bg: "from-emerald-500/10 to-emerald-600/5" },
  { icon: "mdi:bike-fast", title: "سبينينج كلاس", sub: "CYCLING", desc: "+20 دراجة احترافية وجلسات موسيقية مكثفة كل يوم بلا انقطاع.", accent: "#8b5cf6", bg: "from-violet-500/10 to-violet-600/5" },
  { icon: "mdi:weight-lifter", title: "TRX وكروسفت", sub: "CROSSFIT", desc: "تدريبات وظيفية عالية الكثافة تبني القوة والتحمّل الحقيقي.", accent: "#ef4444", bg: "from-red-500/10 to-red-600/5" },
  { icon: "mdi:human-child", title: "أكاديمية الأطفال", sub: "KIDS 4-16", desc: "بيئة آمنة وممتعة للأطفال — كاراتيه، سباحة، كرة قدم وأكثر.", accent: "#f59e0b", bg: "from-amber-500/10 to-amber-600/5" },
];

const coaches = [
  { name: "أحمد الخطيب", role: "لياقة بدنية", cert: "ACSM", yrs: 8 },
  { name: "سارة الزعبي", role: "يوغا وبيلاتيس", cert: "RYT-200", yrs: 6 },
  { name: "محمد العلي", role: "MMA وكيك بوكسينج", cert: "WBC", yrs: 12 },
  { name: "لينا حداد", role: "سبينينج وإيروبيك", cert: "Schwinn", yrs: 5 },
  { name: "كريم نصار", role: "كروسفت وTRX", cert: "CF-L2", yrs: 7 },
];

const scheduleItems = [
  { time: "07:00", name: "سبينينج الصباح", coach: "لينا", color: "border-violet-400 bg-violet-50", dot: "bg-violet-400" },
  { time: "09:00", name: "يوغا وتمدد", coach: "سارة", color: "border-emerald-400 bg-emerald-50", dot: "bg-emerald-400" },
  { time: "18:00", name: "كيك بوكسينج", coach: "محمد", color: "border-orange-400 bg-orange-50", dot: "bg-orange-400" },
];

export default function Home() {
  return (
    <main className="overflow-x-hidden">

      {/* ════════════════════════════════════════
          HERO — Cinematic Full-Screen
      ════════════════════════════════════════ */}
      <section className="relative min-h-screen flex items-end pb-16 md:items-center md:pb-0 overflow-hidden bg-slate-950">

        {/* Background image with lazy loading & performance */}
        <img
          src="/gym_hero.png"
          alt=""
          fetchpriority="high"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover opacity-40"
          style={{ objectPosition: "center 30%" }}
        />

        {/* Multi-layer gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/70 to-slate-950/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />

        {/* Accent glow */}
        <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full py-32 grid md:grid-cols-2 gap-12 items-center">

          {/* ── Text Side ── */}
          <motion.div
            className="text-right"
            initial="hidden"
            animate="show"
            variants={{ show: { transition: { staggerChildren: 0.12 } } }}
          >
            {/* Pill badge */}
            <motion.div variants={rise(0)} className="inline-flex items-center gap-2 bg-sky-500/15 border border-sky-500/30 text-sky-400 px-4 py-1.5 rounded-full text-xs font-ar font-semibold mb-6 tracking-wide">
              <span className="w-1.5 h-1.5 bg-sky-400 rounded-full animate-pulse" />
              دمشق · المالكي · مفتوح الآن
            </motion.div>

            {/* Headline */}
            <motion.h1 variants={rise(0.1)} className="font-ar font-black leading-tight mb-5">
              <span className="block text-white text-5xl md:text-7xl">لياقة</span>
              <span className="block text-4xl md:text-6xl sky-gradient-text mt-1">تتخطى الحدود</span>
              <span className="block text-white/60 text-2xl md:text-3xl font-light mt-3">في قلب دمشق</span>
            </motion.h1>

            <motion.p variants={rise(0.2)} className="font-ar text-slate-400 text-base leading-loose mb-8 max-w-lg">
              أكثر من <strong className="text-white">2000 عضو</strong> يثقون بنا منذ <strong className="text-white">10 سنوات</strong>. مركز رياضي متكامل بأحدث التقنيات وأفضل المدربين في منطقة المالكي.
            </motion.p>

            {/* CTAs */}
            <motion.div variants={rise(0.3)} className="flex gap-3 justify-end flex-wrap mb-10">
              <Link to="/schedule" className="btn-primary flex items-center gap-2 px-7 py-3.5 rounded-2xl font-ar font-semibold text-sm">
                <span>استكشف الجدول</span>
                <ArrowLeft size={15} />
              </Link>
              <Link to="/contact" className="flex items-center gap-2 px-7 py-3.5 rounded-2xl border border-white/20 text-white hover:bg-white/10 transition-colors font-ar font-semibold text-sm">
                <span>انضم الآن</span>
              </Link>
            </motion.div>

            {/* Stats row */}
            <motion.div variants={rise(0.4)} className="flex gap-8 justify-end">
              {[["10+", "سنوات خبرة"], ["2000+", "عضو نشط"], ["30+", "مدرب"]].map(([n, l]) => (
                <div key={l} className="text-right">
                  <div className="font-en font-black text-2xl text-white">{n}</div>
                  <div className="font-ar text-slate-500 text-xs">{l}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* ── Cards Side ── */}
          <motion.div
            className="hidden md:flex flex-col gap-4"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Floating class card */}
            <div className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl p-5 text-right">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-en font-bold text-sky-400 bg-sky-400/10 px-3 py-1 rounded-full">LIVE NOW</span>
                <span className="font-ar text-white font-semibold text-sm">كلاسات اليوم</span>
              </div>
              <div className="space-y-3">
                {scheduleItems.map((s) => (
                  <div key={s.name} className={`flex items-center justify-between ${s.color} border rounded-xl px-4 py-2.5`}>
                    <span className="font-en text-xs font-bold text-slate-600">{s.time}</span>
                    <div className="flex items-center gap-2 text-right">
                      <div>
                        <p className="font-ar font-semibold text-slate-900 text-sm">{s.name}</p>
                        <p className="font-ar text-slate-500 text-xs">{s.coach}</p>
                      </div>
                      <div className={`w-2 h-2 rounded-full ${s.dot}`} />
                    </div>
                  </div>
                ))}
              </div>
              <Link to="/schedule" className="mt-4 block text-center font-ar text-sky-400 text-xs hover:text-sky-300 transition-colors">
                عرض الجدول كامل ←
              </Link>
            </div>

            {/* Members online badge */}
            <div className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl p-4 flex items-center gap-4">
              <div className="flex-1 text-right">
                <p className="font-ar text-white font-bold">يتمرن الآن</p>
                <p className="font-ar text-slate-400 text-xs">+120 عضو اليوم</p>
              </div>
              <div className="w-12 h-12 sky-gradient-bg rounded-xl flex items-center justify-center flex-shrink-0">
                <Flame className="w-6 h-6 text-white" />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/30 flex flex-col items-center gap-1.5"
        >
          <span className="font-en text-[10px] tracking-widest uppercase">Scroll</span>
          <Icon icon="mdi:chevron-double-down" width={20} />
        </motion.div>
      </section>

      {/* ════════════════════════════════════════
          STATS BAR
      ════════════════════════════════════════ */}
      <section className="bg-slate-900 border-y border-slate-800 py-10">
        <div className="max-w-6xl mx-auto px-6 flex flex-wrap justify-center gap-10 md:gap-0 md:justify-around items-center">
          {[
            { icon: "mdi:account-group", num: "+2000", label: "عضو نشط" },
            { icon: "mdi:medal", num: "+30", label: "مدرب معتمد" },
            { icon: "mdi:calendar-check", num: "+20", label: "نشاط أسبوعي" },
            { icon: "mdi:trophy", num: "+10", label: "سنوات تميز" },
          ].map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex items-center gap-4 md:border-r border-slate-700 md:pl-10 last:border-0"
            >
              <div className="w-12 h-12 sky-gradient-bg rounded-xl flex items-center justify-center flex-shrink-0">
                <Icon icon={s.icon} width={24} className="text-white" />
              </div>
              <div className="text-right">
                <div className="font-en font-black text-2xl text-white">{s.num}</div>
                <div className="font-ar text-slate-400 text-xs">{s.label}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ════════════════════════════════════════
          SERVICES — Image + Grid Hybrid
      ════════════════════════════════════════ */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">

          {/* Section header */}
          <div className="flex items-end justify-between mb-14 flex-wrap gap-4">
            <div className="text-right">
              <p className="font-en text-xs font-bold text-sky-500 tracking-widest uppercase mb-2">OUR SERVICES</p>
              <h2 className="font-ar font-black text-4xl md:text-5xl text-slate-900 leading-tight">
                كل ما تحتاجه<br />
                <span className="sky-gradient-text">في مكان واحد</span>
              </h2>
            </div>
            <Link to="/contact" className="btn-primary px-6 py-3 rounded-2xl font-ar text-sm font-semibold flex items-center gap-2">
              <span>ابدأ اليوم</span>
              <ArrowLeft size={14} />
            </Link>
          </div>

          {/* Main image + services grid */}
          <div className="grid lg:grid-cols-5 gap-6">

            {/* Big image - generated */}
            <motion.div
              className="lg:col-span-2 relative rounded-3xl overflow-hidden min-h-[400px]"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <img
                src="/gym_services.png"
                alt="خدمات نادي المالكي الرياضي"
                loading="lazy"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent" />
              <div className="absolute bottom-0 right-0 p-6 text-right">
                <p className="font-ar font-black text-white text-2xl">6 برامج رياضية</p>
                <p className="font-ar text-white/70 text-sm">لجميع المستويات والأعمار</p>
              </div>
            </motion.div>

            {/* Services grid */}
            <div className="lg:col-span-3 grid sm:grid-cols-2 gap-4">
              {services.map((s, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07 }}
                  className={`bg-gradient-to-br ${s.bg} border border-slate-100 rounded-2xl p-5 text-right group hover:border-sky-200 hover:shadow-md transition-all cursor-pointer`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <ChevronLeft size={14} className="text-slate-300 group-hover:text-sky-400 transition-colors mt-1" />
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center"
                      style={{ backgroundColor: s.accent + "20" }}
                    >
                      <Icon icon={s.icon} width={22} style={{ color: s.accent }} />
                    </div>
                  </div>
                  <p className="font-en text-[10px] font-bold tracking-widest mb-1" style={{ color: s.accent }}>{s.sub}</p>
                  <h3 className="font-ar font-bold text-slate-900 text-base mb-2">{s.title}</h3>
                  <p className="font-ar text-slate-500 text-xs leading-relaxed">{s.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════
          WHY US — Dark Premium Section
      ════════════════════════════════════════ */}
      <section className="py-24 bg-slate-950 relative overflow-hidden">
        <div className="absolute top-0 left-1/4 w-80 h-80 bg-sky-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-sky-600/5 rounded-full blur-3xl" />

        <div className="relative max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="font-en text-xs font-bold text-sky-400 tracking-widest uppercase mb-3">WHY MALKI GYM</p>
            <h2 className="font-ar font-black text-4xl md:text-5xl text-white">
              لماذا تختار <span className="sky-gradient-text">المالكي؟</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon: Zap, title: "أعلى جودة", desc: "أحدث الأجهزة والمعدات الاحترافية بصيانة يومية.", color: "bg-sky-500" },
              { icon: ShieldCheck, title: "بيئة آمنة", desc: "كاميرات مراقبة وطواقم طبارئ على مدار الساعة.", color: "bg-emerald-500" },
              { icon: Users, title: "مجتمع حقيقي", desc: "أكثر من 2000 عضو يشكّلون عائلة رياضية متوحّدة.", color: "bg-violet-500" },
              { icon: Star, title: "نتائج مضمونة", desc: "برامج مخصصة بإشراف شخصي لتحقيق هدفك.", color: "bg-amber-500" },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white/5 border border-white/10 rounded-3xl p-7 text-center hover:bg-white/8 hover:border-white/20 transition-all"
              >
                <div className={`${item.color} w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-5`}>
                  <item.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-ar font-bold text-white text-lg mb-3">{item.title}</h3>
                <p className="font-ar text-slate-400 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════
          COACHES — With real generated image
      ════════════════════════════════════════ */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* Image */}
            <motion.div
              className="relative rounded-3xl overflow-hidden h-[420px]"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <img
                src="/coaches.png"
                alt="مدربو نادي المالكي الرياضي"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
              <div className="absolute bottom-6 right-6 bg-white/15 backdrop-blur-sm border border-white/20 rounded-2xl px-5 py-3 text-right">
                <p className="font-ar font-black text-white text-xl">+30 مدرب</p>
                <p className="font-ar text-white/70 text-xs">بشهادات دولية معتمدة</p>
              </div>
            </motion.div>

            {/* Coaches list */}
            <motion.div
              className="text-right"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <p className="font-en text-xs font-bold text-sky-500 tracking-widest uppercase mb-3">OUR TRAINERS</p>
              <h2 className="font-ar font-black text-4xl text-slate-900 mb-3 leading-tight">
                فريق من<br />
                <span className="sky-gradient-text">المحترفين</span>
              </h2>
              <p className="font-ar text-slate-500 text-sm leading-relaxed mb-8">
                كل مدرب لدينا يحمل شهادة دولية ومرت على يديه أجيال من الأبطال والمتسابقين.
              </p>

              <div className="space-y-3">
                {coaches.map((c, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    className="flex items-center gap-4 p-4 rounded-2xl border border-slate-100 hover:border-sky-200 hover:shadow-sm transition-all group"
                  >
                    <span className="font-en text-xs font-bold text-sky-500 bg-sky-50 px-2.5 py-1 rounded-lg whitespace-nowrap">{c.cert}</span>
                    <div className="flex-1 text-right">
                      <p className="font-ar font-bold text-slate-900 text-sm">{c.name}</p>
                      <p className="font-ar text-slate-500 text-xs">{c.role}</p>
                    </div>
                    <div className="w-10 h-10 sky-gradient-bg rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                      <Icon icon="mdi:account" width={20} className="text-white" />
                    </div>
                  </motion.div>
                ))}
              </div>

              <Link to="/about" className="mt-6 inline-flex items-center gap-2 text-sky-500 hover:text-sky-600 font-ar text-sm font-semibold transition-colors">
                <ArrowLeft size={14} />
                تعرف على الفريق كاملاً
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════
          KIDS ACADEMY — Split with real image
      ════════════════════════════════════════ */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-amber-500 to-orange-600 min-h-[480px] flex items-center">

            {/* Background children photo */}
            <img
              src="/kids_academy.png"
              alt="أكاديمية أطفال المالكي"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover opacity-25"
            />

            {/* Content */}
            <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center p-10 md:p-16 w-full">
              <div className="text-right">
                <span className="inline-flex items-center gap-2 bg-white/20 text-white px-4 py-1.5 rounded-full text-sm font-ar font-semibold mb-6">
                  🧒 أكاديمية الأطفال
                </span>
                <h2 className="font-ar font-black text-4xl md:text-5xl text-white mb-4 leading-tight">
                  الرياضة تبدأ<br />من الصغر
                </h2>
                <p className="font-ar text-white/80 text-base leading-relaxed mb-8">
                  Malki Kids Academy — مكان آمن وممتع للأطفال من سن 4 إلى 16 سنة. برامج كاراتيه وسباحة وكرة قدم وجمباز بإشراف مدربين متخصصين.
                </p>
                <Link
                  to="/kids"
                  className="inline-flex items-center gap-2 bg-white text-amber-600 hover:bg-amber-50 px-7 py-3.5 rounded-2xl font-ar font-bold text-sm transition-all hover:-translate-y-1 shadow-xl"
                >
                  <span>سجّل طفلك الآن</span>
                  <ArrowLeft size={16} />
                </Link>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  ["6", "برامج رياضية"],
                  ["4-16", "سنة — الأعمار"],
                  ["+200", "طفل مسجّل"],
                  ["100%", "آمان وإشراف"],
                ].map(([n, l], i) => (
                  <div
                    key={i}
                    className="bg-white/15 backdrop-blur-sm border border-white/20 rounded-2xl p-5 text-center"
                  >
                    <div className="font-en font-black text-3xl text-white">{n}</div>
                    <div className="font-ar text-white/70 text-xs mt-1">{l}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════
          CTA — Final
      ════════════════════════════════════════ */}
      <section className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="w-20 h-20 sky-gradient-bg rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-sky-lg">
              <Icon icon="mdi:dumbbell" width={40} className="text-white" />
            </div>
            <h2 className="font-ar font-black text-4xl md:text-5xl text-slate-900 mb-4 leading-tight">
              ابدأ رحلتك<br />
              <span className="sky-gradient-text">الرياضية اليوم</span>
            </h2>
            <p className="font-ar text-slate-500 text-base leading-relaxed mb-10">
              لا تؤجل قرارك — أكثر من 2000 عضو وثقوا بنا. انضم لعائلة المالكي الرياضية الآن.
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Link to="/contact" className="btn-primary px-10 py-4 rounded-2xl font-ar font-bold text-base">
                انضم الآن
              </Link>
              <a href="tel:0113719281" className="btn-outline px-10 py-4 rounded-2xl font-en font-bold text-base">
                011-3719281
              </a>
            </div>
          </motion.div>
        </div>
      </section>

    </main>
  );
}