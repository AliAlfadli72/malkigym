import { motion } from "framer-motion";

export default function Kids() {
  return (
    <div className="min-h-screen bg-white text-[#001f3f] font-sans">

      {/* HERO SECTION - Malki Kids Identity */}
      <section className="relative py-24 text-center bg-gradient-to-b from-[#87CEEB] to-white px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          <span className="bg-[#003366] text-white px-4 py-1 rounded-full text-sm font-bold tracking-widest uppercase">
            Malki Kids Academy
          </span>
          <h1 className="mt-6 text-4xl md:text-6xl font-bold text-[#001f3f]">
            أكاديمية المالكي للأطفال
          </h1>
          <p className="mt-6 text-[#003366] max-w-2xl mx-auto text-lg md:text-xl leading-relaxed">
            برامج رياضية وقتالية مخصصة للأعمار الصغيرة تهدف إلى بناء مجتمع صحي وإيجابي منذ الصغر. [cite: 8, 13]
          </p>
        </motion.div>
      </section>

      {/* PROGRAMS - Based on Document Services */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-[#003366]">البرامج التخصصية</h2>
          <div className="h-1 w-16 bg-[#87CEEB] mx-auto mt-4"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            { title: "Taekwondo", desc: "تعلم الانضباط والدفاع عن النفس بأعلى المعايير الاحترافية.", icon: "🥋" },
            { title: "Kick Boxing", desc: "تنمية القوة والسرعة والتركيز في بيئة آمنة تماماً.", icon: "🥊" },
            { title: "Dance & Zumba", desc: "دمج المتعة بالرياضة من خلال حصص الرقص والزومبا المخصصة.", icon: "💃" }, // Added from 
          ].map((prog, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -10 }}
              className="bg-white p-8 rounded-3xl shadow-lg border-b-4 border-[#87CEEB] text-center"
            >
              <div className="text-5xl mb-4">{prog.icon}</div>
              <h3 className="text-2xl font-bold text-[#003366] mb-4">{prog.title}</h3>
              <p className="text-gray-600">
                {prog.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* VALUES - Building a healthy community */}
      <section className="py-20 bg-[#f8fbff] px-6">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 order-2 md:order-1">
            <div className="grid grid-cols-1 gap-6">
              {[
                { title: "بيئة آمنة", text: "نركز على توفير أعلى معايير الأمان للأطفال أثناء التدريب." },
                { title: "مدربون محترفون", text: "تحت إدارة ناديا سكاتية ونخبة من المختصين بالأعمار الصغيرة." }, // Added from 
                { title: "تطوير شامل", text: "تنمية جسدية وعقلية من خلال الرياضات القتالية واللياقة." }
              ].map((val, i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-6 h-6 rounded-full bg-[#87CEEB] mt-1 shrink-0" />
                  <div>
                    <h4 className="font-bold text-lg">{val.title}</h4>
                    <p className="text-gray-600">{val.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="flex-1 order-1 md:order-2 text-right">
            <h2 className="text-3xl font-bold text-[#003366] mb-6">لماذا أكاديمية المالكي؟</h2>
            <p className="text-gray-700 text-lg leading-relaxed">
              نحن لا نقدم مجرد دروس رياضية، بل نبني شخصية الطفل. نجمع بين الفخامة والاحترافية لنقدم تجربة رياضية متكاملة تناسب طموح أطفالكم. [cite: 6, 7]
            </p>
          </div>
        </div>
      </section>

      {/* CALL TO ACTION - Location & Contact */}
      <section className="py-20 px-6 text-center">
        <div className="bg-[#001f3f] text-white p-12 rounded-[3rem] max-w-4xl mx-auto shadow-2xl relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-3xl font-bold mb-6">ابدأ رحلة طفلك الرياضية اليوم</h2>
            <p className="text-sky-300 mb-8 text-lg">
              زورونا في دمشق - المالكي، شارع عبد المنعم رياض [cite: 27]
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button className="bg-[#87CEEB] text-[#001f3f] px-8 py-3 rounded-full font-bold hover:bg-white transition-colors">
                اتصل بنا: 011-3719281
              </button>
              <button className="bg-transparent border border-white px-8 py-3 rounded-full font-bold hover:bg-white hover:text-[#001f3f] transition-colors">
                تابعونا على إنستغرام
              </button>
            </div>
          </div>
          {/* Decorative Circle */}
          <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-[#003366] rounded-full opacity-50" />
        </div>
      </section>

    </div>
  );
}