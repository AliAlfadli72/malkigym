import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Icon } from "@iconify/react";
import { Clock, User, ChevronLeft } from "lucide-react";

const groups = [
  {
    id: "sun",
    label: "الأحد · الثلاثاء · الخميس",
    sub: "Sun · Tue · Thu",
    sessions: [
      { time: "07:00", name: "سبينينج الصباح", coach: "لينا حداد", duration: "45 دقيقة", level: "متوسط", icon: "mdi:bike-fast", color: "bg-violet-100 text-violet-700 border-violet-200" },
      { time: "08:00", name: "يوغا وتمدد", coach: "سارة الزعبي", duration: "60 دقيقة", level: "مبتدئ", icon: "mdi:yoga", color: "bg-emerald-100 text-emerald-700 border-emerald-200" },
      { time: "09:30", name: "TRX وكروسفت", coach: "كريم نصار", duration: "50 دقيقة", level: "متقدم", icon: "mdi:weight-lifter", color: "bg-sky-100 text-sky-700 border-sky-200" },
      { time: "11:00", name: "كاراتيه أطفال", coach: "عمر حسين", duration: "45 دقيقة", level: "مبتدئ", icon: "mdi:karate", color: "bg-amber-100 text-amber-700 border-amber-200" },
      { time: "17:00", name: "لياقة عامة", coach: "أحمد الخطيب", duration: "60 دقيقة", level: "جميع المستويات", icon: "mdi:dumbbell", color: "bg-rose-100 text-rose-700 border-rose-200" },
      { time: "18:30", name: "كيك بوكسينج", coach: "محمد العلي", duration: "60 دقيقة", level: "متقدم", icon: "mdi:boxing-glove", color: "bg-orange-100 text-orange-700 border-orange-200" },
      { time: "19:30", name: "إيروبيك", coach: "لينا حداد", duration: "45 دقيقة", level: "متوسط", icon: "mdi:run-fast", color: "bg-pink-100 text-pink-700 border-pink-200" },
      { time: "20:30", name: "مصارعة MMA", coach: "محمد العلي", duration: "90 دقيقة", level: "متقدم", icon: "mdi:martial-arts", color: "bg-red-100 text-red-700 border-red-200" },
      { time: "21:00", name: "بيلاتيس المساء", coach: "سارة الزعبي", duration: "50 دقيقة", level: "متوسط", icon: "mdi:human-handsup", color: "bg-teal-100 text-teal-700 border-teal-200" },
    ],
  },
  {
    id: "sat",
    label: "السبت · الاثنين · الأربعاء",
    sub: "Sat · Mon · Wed",
    sessions: [
      { time: "06:30", name: "يوغا الفجر", coach: "سارة الزعبي", duration: "45 دقيقة", level: "مبتدئ", icon: "mdi:yoga", color: "bg-emerald-100 text-emerald-700 border-emerald-200" },
      { time: "08:30", name: "تمارين القوة", coach: "أحمد الخطيب", duration: "60 دقيقة", level: "متوسط", icon: "mdi:dumbbell", color: "bg-sky-100 text-sky-700 border-sky-200" },
      { time: "10:00", name: "سبينينج متقدم", coach: "لينا حداد", duration: "50 دقيقة", level: "متقدم", icon: "mdi:bike-fast", color: "bg-violet-100 text-violet-700 border-violet-200" },
      { time: "11:30", name: "تايكواندو أطفال", coach: "عمر حسين", duration: "45 دقيقة", level: "جميع المستويات", icon: "mdi:karate", color: "bg-amber-100 text-amber-700 border-amber-200" },
      { time: "16:00", name: "كروسفت تيم", coach: "كريم نصار", duration: "60 دقيقة", level: "متقدم", icon: "mdi:weight-lifter", color: "bg-rose-100 text-rose-700 border-rose-200" },
      { time: "17:30", name: "بوكس للجميع", coach: "محمد العلي", duration: "60 دقيقة", level: "جميع المستويات", icon: "mdi:boxing-glove", color: "bg-orange-100 text-orange-700 border-orange-200" },
      { time: "19:00", name: "HIIT تحريق", coach: "أحمد الخطيب", duration: "40 دقيقة", level: "متقدم", icon: "mdi:fire", color: "bg-red-100 text-red-700 border-red-200" },
      { time: "20:00", name: "بيلاتيس", coach: "سارة الزعبي", duration: "50 دقيقة", level: "متوسط", icon: "mdi:human-handsup", color: "bg-teal-100 text-teal-700 border-teal-200" },
      { time: "21:00", name: "ميكس كلاس", coach: "لينا حداد", duration: "45 دقيقة", level: "جميع المستويات", icon: "mdi:run-fast", color: "bg-pink-100 text-pink-700 border-pink-200" },
    ],
  },
];

const levelColor = {
  "مبتدئ": "bg-green-100 text-green-700",
  "متوسط": "bg-blue-100 text-blue-700",
  "متقدم": "bg-red-100 text-red-700",
  "جميع المستويات": "bg-slate-100 text-slate-700",
};

export default function Schedule() {
  const [active, setActive] = useState("sun");
  const current = groups.find((g) => g.id === active);

  return (
    <main className="min-h-screen bg-white pt-24">

      {/* Hero */}
      <section className="relative sky-gradient-soft py-16 px-6 text-center overflow-hidden">
        <div className="absolute inset-0 hero-pattern" />
        <div className="relative max-w-3xl mx-auto">
          <div className="section-pill mx-auto mb-5"><span>📅 الجدول الأسبوعي</span></div>
          <h1 className="font-ar font-black text-5xl text-slate-900 mb-4">
            جدول <span className="sky-gradient-text">الأنشطة الأسبوعي</span>
          </h1>
          <p className="font-ar text-slate-500 text-base leading-relaxed">
            تصفّح جميع الأنشطة والبرامج المتاحة لدينا. جميع البرامج يديرها مدربون معتمدون دولياً.
          </p>
        </div>
      </section>

      {/* Photo strip */}
      <div className="h-48 overflow-hidden relative">
        <div className="flex h-full">
          {[
            "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&q=70",
            "https://images.unsplash.com/photo-1549476464-37392f717541?w=400&q=70",
            "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400&q=70",
            "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&q=70",
          ].map((src, i) => (
            <img key={i} src={src} alt="" className="flex-1 object-cover grayscale opacity-50" />
          ))}
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/20 to-white" />
      </div>

      {/* Tabs */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex gap-3 justify-center mb-10 flex-wrap">
          {groups.map((g) => (
            <button
              key={g.id}
              onClick={() => setActive(g.id)}
              className={`relative px-8 py-3 rounded-2xl font-ar font-semibold text-sm transition-all ${
                active === g.id
                  ? "sky-gradient-bg text-white shadow-sky-md"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              <div>{g.label}</div>
              <div className={`font-en text-xs mt-0.5 ${active === g.id ? "text-sky-100" : "text-slate-400"}`}>{g.sub}</div>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35 }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {current.sessions.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
                className={`${s.color} border rounded-2xl p-5 text-right hover:shadow-md transition-shadow`}
              >
                <div className="flex items-start justify-between mb-4">
                  <span className={`text-xs px-2.5 py-1 rounded-full font-ar ${levelColor[s.level] || "bg-slate-100 text-slate-600"}`}>
                    {s.level}
                  </span>
                  <div className="flex items-center gap-2">
                    <Icon icon={s.icon} width={20} />
                    <span className="font-en font-black text-xl">{s.time}</span>
                  </div>
                </div>
                <h3 className="font-ar font-bold text-slate-900 text-lg mb-2">{s.name}</h3>
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center gap-2 justify-end">
                    <span className="font-ar text-xs text-slate-600">{s.coach}</span>
                    <User size={13} className="text-slate-400" />
                  </div>
                  <div className="flex items-center gap-2 justify-end">
                    <span className="font-ar text-xs text-slate-500">{s.duration}</span>
                    <Clock size={13} className="text-slate-400" />
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </section>

      {/* Note */}
      <section className="bg-sky-50 py-10 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <p className="font-ar text-slate-600 text-sm leading-relaxed mb-3">
            للاستفسار عن الجدول أو التسجيل في الكلاسات، يرجى التواصل معنا مباشرةً
          </p>
          <a href="tel:0113719281" className="font-en font-bold text-sky-600 text-lg hover:underline">011-3719281</a>
        </div>
      </section>

    </main>
  );
}