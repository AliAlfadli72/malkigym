import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Icon } from "@iconify/react";
import { ArrowLeft, Shield, Star, Heart } from "lucide-react";

const fadeUp = (i = 0) => ({
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] } },
});

const programs = [
  { icon: "mdi:karate", name: "كاراتيه للأطفال", ages: "6-14 سنة", sessions: "3 أيام/أسبوع", color: "bg-red-50 border-red-100", iconBg: "bg-red-500", desc: "تعليم فنون الدفاع عن النفس بأسلوب ممتع وآمن." },
  { icon: "mdi:swim", name: "سباحة", ages: "4-16 سنة", sessions: "يومياً", color: "bg-blue-50 border-blue-100", iconBg: "bg-blue-500", desc: "تعليم السباحة من الصفر بإشراف مدربين متخصصين." },
  { icon: "mdi:soccer", name: "كرة القدم", ages: "7-15 سنة", sessions: "4 أيام/أسبوع", color: "bg-green-50 border-green-100", iconBg: "bg-green-500", desc: "تطوير المهارات الكروية مع أساليب تدريب حديثة." },
  { icon: "mdi:gymnastics", name: "الجمباز", ages: "4-12 سنة", sessions: "3 أيام/أسبوع", color: "bg-purple-50 border-purple-100", iconBg: "bg-purple-500", desc: "تنمية المرونة والتوازن بطريقة ممنهجة ومرحة." },
  { icon: "mdi:tennis", name: "التنس", ages: "8-16 سنة", sessions: "3 أيام/أسبوع", color: "bg-yellow-50 border-yellow-100", iconBg: "bg-yellow-500", desc: "تعليم التنس من المبادئ الأساسية حتى الاحتراف." },
  { icon: "mdi:yoga", name: "يوغا الأطفال", ages: "5-12 سنة", sessions: "يومين/أسبوع", color: "bg-teal-50 border-teal-100", iconBg: "bg-teal-500", desc: "تمارين تنفس واسترخاء تناسب الأطفال وتحسن تركيزهم." },
];

const benefits = [
  { icon: Shield, title: "بيئة آمنة 100%", desc: "كل الأنشطة تحت إشراف مباشر وكاميرات مراقبة على مدار الساعة." },
  { icon: Star, title: "مدربون معتمدون", desc: "مدربون متخصصون في رياضة الأطفال بشهادات دولية." },
  { icon: Heart, title: "تطوير شامل", desc: "برامج مصممة لتطوير الجسم والانضباط والثقة بالنفس." },
  { icon: "mdi:account-group", title: "مجموعات صغيرة", desc: "لا تتجاوز 12 طفلاً لضمان اهتمام شخصي بكل طفل.", isIconify: true },
];

const ageGroups = ["4-6 سنوات", "7-10 سنوات", "11-14 سنة", "15-16 سنة"];

export default function Kids() {
  return (
    <main className="min-h-screen bg-white pt-20">

      {/* Hero */}
      <section className="relative min-h-[520px] flex items-center justify-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1576678927484-cc907957088c?w=1400&q=80"
          alt="Kids Sports Academy"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/60 via-slate-900/40 to-slate-900/70" />
        <div className="relative z-10 text-center text-white max-w-3xl px-6">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 bg-amber-500/90 text-white px-4 py-1.5 rounded-full text-sm font-ar font-semibold mb-6"
          >
            ✦ أكاديمية الأطفال
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="font-ar font-black text-5xl md:text-6xl leading-tight mb-4"
          >
            أُشعل شغف <span className="text-amber-400">الرياضة</span>
            <br />منذ الصغر
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="font-ar text-white/80 text-base leading-relaxed mb-8 max-w-xl mx-auto"
          >
            بيئة رياضية آمنة وممتعة خصيصاً لأطفالكم من سن 4 إلى 16 سنة، بإشراف أفضل المدربين المتخصصين في رياضة الأطفال.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
            className="flex gap-4 justify-center flex-wrap"
          >
            <Link
              to="/contact"
              className="bg-amber-500 hover:bg-amber-400 text-white px-8 py-3.5 rounded-2xl font-ar font-bold text-sm flex items-center gap-2 transition-all hover:-translate-y-1 shadow-lg"
            >
              <span>سجّل طفلك الآن</span>
              <ArrowLeft size={16} />
            </Link>
            <a
              href="tel:0113719281"
              className="border-2 border-white/60 text-white hover:bg-white/10 px-8 py-3.5 rounded-2xl font-ar font-bold text-sm flex items-center gap-2 transition-all"
            >
              <Icon icon="mdi:phone" width={16} />
              <span>تواصل معنا</span>
            </a>
          </motion.div>
        </div>
      </section>

      {/* Age Groups Bar */}
      <div className="sky-gradient-bg py-6 px-6">
        <div className="max-w-4xl mx-auto flex flex-wrap justify-center items-center gap-4">
          <span className="font-ar text-white/80 text-sm flex items-center gap-2">
            <Icon icon="mdi:information-outline" width={16} />
            قبول للتسجيل للأعمار:
          </span>
          {ageGroups.map((ag) => (
            <span key={ag} className="bg-white/20 text-white font-ar text-sm font-semibold px-4 py-1.5 rounded-full border border-white/30">
              {ag}
            </span>
          ))}
        </div>
      </div>

      {/* Programs */}
      <section className="py-24 px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <div className="section-pill mx-auto mb-4"><span>🎯 برامجنا</span></div>
            <h2 className="font-ar font-black text-4xl text-slate-900 mb-3">
              برامج مصممة بعناية{" "}
              <span className="sky-gradient-text">لكل عمر</span>
            </h2>
            <p className="font-ar text-slate-500 text-sm max-w-lg mx-auto leading-relaxed">
              6 برامج رياضية متخصصة يشرف عليها مدربون معتمدون في رياضة الأطفال.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {programs.map((p, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className={`${p.color} border rounded-3xl p-6 text-right service-card`}
              >
                <div className={`${p.iconBg} w-12 h-12 rounded-2xl flex items-center justify-center mb-5`}>
                  <Icon icon={p.icon} width={24} className="text-white" />
                </div>
                <h3 className="font-ar font-bold text-slate-900 text-xl mb-1">{p.name}</h3>
                <p className="font-ar text-slate-500 text-sm mb-4">{p.desc}</p>
                <div className="flex flex-col gap-1.5 text-xs font-ar text-slate-600">
                  <span>👦 الأعمار: {p.ages}</span>
                  <span>📅 الجلسات: {p.sessions}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-ar font-black text-4xl text-slate-900 mb-3">
              لماذا تختار{" "}
              <span className="text-amber-500">أكاديمية المالكي</span>؟
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((b, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-amber-50 rounded-3xl p-6 text-center border border-amber-100"
              >
                <div className="w-12 h-12 bg-amber-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  {b.isIconify
                    ? <Icon icon={b.icon} width={24} className="text-white" />
                    : <b.icon className="w-6 h-6 text-white" />
                  }
                </div>
                <h3 className="font-ar font-bold text-slate-900 mb-2">{b.title}</h3>
                <p className="font-ar text-slate-500 text-sm leading-relaxed">{b.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-16 overflow-hidden">
        <div className="flex gap-4 overflow-x-auto coaches-scroll px-6 pb-4 max-w-7xl mx-auto">
          {[
            "https://images.unsplash.com/photo-1576678927484-cc907957088c?w=500&q=70",
            "https://images.unsplash.com/photo-1530549387789-4c1017266635?w=500&q=70",
            "https://images.unsplash.com/photo-1592478411213-6153e4ebc07d?w=500&q=70",
            "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=500&q=70",
            "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=500&q=70",
          ].map((src, i) => (
            <div key={i} className="flex-shrink-0 w-64 h-44 rounded-2xl overflow-hidden shadow-card">
              <img src={src} alt="" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 bg-gradient-to-br from-amber-500 to-amber-600">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-ar font-black text-4xl text-white mb-4">
            سجّل طفلك اليوم
          </h2>
          <p className="font-ar text-amber-100 text-base mb-8 leading-relaxed">
            أماكن محدودة — تواصل معنا الآن لحجز مقعد طفلك في برنامجه المفضل
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link
              to="/contact"
              className="bg-white text-amber-600 hover:bg-amber-50 px-8 py-3.5 rounded-2xl font-ar font-bold text-sm transition-all hover:-translate-y-1 shadow-lg"
            >
              تواصل معنا
            </Link>
            <a
              href="tel:0113719281"
              className="border-2 border-white/60 text-white hover:bg-white/10 px-8 py-3.5 rounded-2xl font-en font-bold text-sm transition-all"
            >
              011-3719281
            </a>
          </div>
        </div>
      </section>

    </main>
  );
}