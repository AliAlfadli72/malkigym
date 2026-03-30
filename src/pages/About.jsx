import { motion } from "framer-motion";
import { Icon } from "@iconify/react";
import { Target, Award, Users, TrendingUp } from "lucide-react";

const coaches = [
  { name: "أحمد الخطيب", role: "مدرب لياقة بدنية", specialty: "TRX · كروسفت · قوة عضلية", exp: "8 سنوات", cert: "ACSM Certified", icon: "mdi:account" },
  { name: "سارة الزعبي", role: "مدربة يوغا وبيلاتيس", specialty: "يوغا · بيلاتيس · تمدد", exp: "6 سنوات", cert: "RYT-200", icon: "mdi:account" },
  { name: "محمد العلي", role: "بطل MMA وكيك بوكسينج", specialty: "MMA · كيك بوكسينج · بوكس", exp: "12 سنة", cert: "WBC Champion", icon: "mdi:account" },
  { name: "لينا حداد", role: "مدربة سبينينج وإيروبيك", specialty: "سبينينج · إيروبيك · HIIT", exp: "5 سنوات", cert: "Schwinn Certified", icon: "mdi:account" },
  { name: "كريم نصار", role: "مدرب كروسفت وTRX", specialty: "TRX · كروسفت · HIIT", exp: "7 سنوات", cert: "CrossFit L2", icon: "mdi:account" },
  { name: "عمر حسين", role: "مدرب كاراتيه وتايكواندو", specialty: "كاراتيه · تايكواندو · أطفال", exp: "15 سنة", cert: "WKF Judge", icon: "mdi:account" },
];

const values = [
  { icon: Target, title: "هدفنا", text: "تمكين كل شخص من تحقيق أهدافه الرياضية في بيئة محترفة ومحفّزة.", color: "bg-sky-500" },
  { icon: Award, title: "تميّزنا", text: "10 سنوات من الاحتراف والتقدم بفضل فريق من المدربين المعتمدين دولياً.", color: "bg-amber-500" },
  { icon: Users, title: "مجتمعنا", text: "أكثر من 2000 عضو يثقون بنا ويشكّلون مجتمعاً رياضياً حقيقياً.", color: "bg-emerald-500" },
  { icon: TrendingUp, title: "نموّنا", text: "توسعنا المستمر وتطوير برامجنا دليلٌ على ثقة أعضائنا بنا.", color: "bg-violet-500" },
];

export default function About() {
  return (
    <main className="min-h-screen bg-white pt-20">

      {/* Hero */}
      <section className="relative h-72 md:h-96 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1600&q=80"
          alt="Malki Gym"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/40 to-transparent" />
        <div className="absolute inset-0 flex flex-col items-center justify-end pb-12 text-center px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="section-pill bg-white/20 text-white border-white/30 mx-auto mb-4">
              <span>🏆 عن نادي المالكي</span>
            </div>
            <h1 className="font-ar font-black text-4xl md:text-5xl text-white">
              أكثر من نادٍ — نحن{" "}
              <span className="text-sky-400">عائلة رياضية</span>
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div className="text-right order-2 md:order-1">
            <div className="section-pill mb-5"><span>📖 قصتنا</span></div>
            <h2 className="font-ar font-black text-4xl text-slate-900 mb-6 leading-tight">
              من شارع واحد إلى{" "}
              <span className="sky-gradient-text">أهم مركز رياضي في المالكي</span>
            </h2>
            <p className="font-ar text-slate-600 text-base leading-loose mb-4">
              تأسس نادي المالكي الرياضي منذ أكثر من عشر سنوات بهدف واحد: تقديم تجربة رياضية متكاملة واحترافية لأبناء منطقة المالكي ودمشق بأكملها.
            </p>
            <p className="font-ar text-slate-500 text-sm leading-loose mb-6">
              تحت إدارة ناديا سكاتية، نمت الأكاديمية لتصبح بيتاً لأكثر من 2000 عضو يمارسون أكثر من 20 نشاطاً رياضياً أسبوعياً، بإشراف أكثر من 30 مدرباً متخصصاً ومعتمداً دولياً.
            </p>
            <div className="grid grid-cols-3 gap-4">
              {[["10+", "سنة خبرة"], ["30+", "مدرب"], ["2000+", "عضو"]].map(([n, l]) => (
                <div key={l} className="bg-sky-50 rounded-2xl p-4 text-center">
                  <div className="font-en font-black text-2xl sky-gradient-text">{n}</div>
                  <div className="font-ar text-slate-500 text-xs mt-1">{l}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="order-1 md:order-2 grid grid-cols-2 gap-4">
            <img src="https://images.unsplash.com/photo-1549476464-37392f717541?w=400&q=80" alt="" className="rounded-3xl w-full h-48 object-cover" />
            <img src="https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400&q=80" alt="" className="rounded-3xl w-full h-48 object-cover mt-8" />
            <img src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&q=80" alt="" className="rounded-3xl w-full h-48 object-cover" />
            <img src="https://images.unsplash.com/photo-1530549387789-4c1017266635?w=400&q=80" alt="" className="rounded-3xl w-full h-48 object-cover mt-8" />
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-6 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <div className="section-pill mx-auto mb-4"><span>💎 قيمنا</span></div>
            <h2 className="font-ar font-black text-4xl text-slate-900">
              ما الذي يميّزنا{" "}
              <span className="sky-gradient-text">عن الآخرين</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card rounded-3xl p-7 text-center shadow-card hover:shadow-card-hover transition-shadow"
              >
                <div className={`${v.color} w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-5`}>
                  <v.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-ar font-bold text-slate-900 text-lg mb-3">{v.title}</h3>
                <p className="font-ar text-slate-500 text-sm leading-relaxed">{v.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Coaches */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <div className="section-pill mx-auto mb-4"><span>👥 فريقنا</span></div>
            <h2 className="font-ar font-black text-4xl text-slate-900 mb-3">
              مدربونا{" "}
              <span className="sky-gradient-text">المحترفون</span>
            </h2>
            <p className="font-ar text-slate-500 text-sm max-w-lg mx-auto">كل مدرب في نادي المالكي يحمل شهادات دولية ولديه خبرة ميدانية واسعة.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coaches.map((c, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card rounded-3xl p-6 text-right hover:shadow-card-hover transition-shadow coach-card"
              >
                <div className="flex items-start gap-4 mb-5">
                  <div className="flex-1">
                    <span className="font-en text-xs font-bold text-sky-500 uppercase tracking-wider">{c.cert}</span>
                    <h3 className="font-ar font-bold text-slate-900 text-lg mt-1">{c.name}</h3>
                    <p className="font-ar text-slate-500 text-sm">{c.role}</p>
                  </div>
                  <div className="w-14 h-14 sky-gradient-bg rounded-2xl flex items-center justify-center flex-shrink-0 relative">
                    <Icon icon={c.icon} width={28} className="text-white" />
                    <div className="absolute -bottom-1 -right-1 bg-sky-400 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full">
                      {c.exp}
                    </div>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5 justify-end">
                  {c.specialty.split(" · ").map((tag) => (
                    <span key={tag} className="bg-sky-50 text-sky-600 text-xs font-semibold font-ar px-2.5 py-1 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

    </main>
  );
}