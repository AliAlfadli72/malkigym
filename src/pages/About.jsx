import { motion } from "framer-motion";

export default function About() {
  return (
    <div className="min-h-screen bg-white text-[#001f3f] font-sans">

      {/* HERO SECTION - الهوية الرسمية */}
      <section className="relative py-24 text-center bg-gradient-to-b from-[#87CEEB] to-white px-6">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-bold text-[#001f3f]"
        >
          عن نادي المالكي الرياضي
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-6 text-[#003366] max-w-3xl mx-auto text-lg leading-relaxed"
        >
          يعتبر نادي المالكي الرياضي وجهة رائدة للياقة البدنية في دمشق، حيث يجمع بين الفخامة والاحترافية. 
          نحن نركز على بناء مجتمع صحي وإيجابي يقدم تجربة رياضية متكاملة تناسب الجميع[cite: 7, 8].
        </motion.p>
      </section>

      {/* VISION & MISSION - الرؤية والرسالة */}
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-[#f0f8ff] p-10 rounded-3xl border-r-8 border-[#87CEEB] shadow-sm"
          >
            <h2 className="text-2xl font-bold text-[#003366] mb-4">رؤيتنا</h2>
            <p className="text-gray-700 leading-relaxed">
              أن نكون المركز الرياضي الأول الذي يجمع بين التدريب الاحترافي والرفاهية، 
              مع التركيز على الابتكار في برامج اللياقة وفنون القتال لجميع الفئات العمرية[cite: 6, 12].
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-[#f0f8ff] p-10 rounded-3xl border-r-8 border-[#003366] shadow-sm"
          >
            <h2 className="text-2xl font-bold text-[#003366] mb-4">رسالتنا</h2>
            <p className="text-gray-700 leading-relaxed">
              تحت إدارة "ناديا سكاتية"، نسعى لتقديم تجربة رياضية متكاملة تناسب المحترفين والهواة والأطفال، 
              من خلال بيئة محفزة تساعد على تحقيق الأهداف الصحية البدنية[cite: 7, 8].
            </p>
          </motion.div>
        </div>
      </section>

      {/* LEADERSHIP - الإدارة */}
      <section className="py-16 bg-white text-center px-6">
        <div className="max-w-4xl mx-auto border-y border-gray-100 py-12">
          <h2 className="text-3xl font-bold text-[#003366] mb-6">فريق العمل والإدارة</h2>
          <p className="text-xl text-gray-600">
            تدار المنشأة باحترافية عالية تحت إشراف <span className="text-[#003366] font-bold">ناديا سكاتية</span> ، 
            بمساعدة نخبة من المدربين المتخصصين في اللياقة وفنون القتال[cite: 16, 19].
          </p>
        </div>
      </section>

      {/* STATS - إحصائيات مستمدة من الوثيقة */}
      <section className="py-20 bg-[#001f3f] text-white">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 px-6 text-center">
          <div>
            <h3 className="text-4xl font-bold text-[#87CEEB]">+21K</h3>
            <p className="mt-2 text-gray-300">متابع على إنستغرام [cite: 29]</p>
          </div>
          <div>
            <h3 className="text-4xl font-bold text-[#87CEEB]">10+</h3>
            <p className="mt-2 text-gray-300">أنواع حصص تدريبية [cite: 11, 12]</p>
          </div>
          <div>
            <h3 className="text-4xl font-bold text-[#87CEEB]">011</h3>
            <p className="mt-2 text-gray-300">خدمة عملاء دمشق [cite: 28]</p>
          </div>
          <div>
            <h3 className="text-4xl font-bold text-[#87CEEB]">Malki</h3>
            <p className="mt-2 text-gray-300">أكاديمية للأطفال [cite: 13]</p>
          </div>
        </div>
      </section>

      {/* FOOTER CTA */}
      <section className="py-24 text-center px-6">
        <h2 className="text-3xl font-bold mb-8">هل أنت مستعد للانضمام إلينا؟</h2>
        <button className="bg-[#003366] text-white px-10 py-4 rounded-full font-bold hover:bg-[#87CEEB] hover:text-[#001f3f] transition-all shadow-lg">
          تواصل معنا الآن
        </button>
      </section>

    </div>
  );
}