import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-[#001f3f] font-sans">
      
      {/* HERO SECTION - Using the Sky Blue to White Gradient */}
      <section className="relative h-screen flex flex-col justify-center items-center text-center px-6 bg-gradient-to-b from-[#87CEEB] to-white">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="z-10"
        >
          <h1 className="text-5xl md:text-7xl font-bold text-[#001f3f] mb-4">
            نادي المالكي الرياضي
          </h1>
          <h2 className="text-2xl md:text-3xl font-medium text-[#003366] mb-6">
            AL MALKI GYM
          </h2>
          <p className="text-lg md:text-xl text-[#003366] max-w-2xl mx-auto leading-relaxed">
            "لياقة تتخطى الحدود.. في قلب دمشق"
          </p>
          
          {/* Action Buttons */}
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <button className="bg-[#003366] text-white hover:bg-[#001f3f] px-8 py-4 rounded-full font-bold transition-all shadow-lg">
              اشترك الآن
            </button>
            <button className="border-2 border-[#003366] text-[#003366] hover:bg-[#003366] hover:text-white px-8 py-4 rounded-full font-bold transition-all">
              جدول الحصص الأسبوعي
            </button>
          </div>
        </motion.div>

        {/* Decorative Element */}
        <div className="absolute bottom-10 animate-bounce">
          <span className="text-[#003366] text-sm">اكتشف خدماتنا</span>
          <div className="w-1 h-10 bg-[#003366] mx-auto mt-2 rounded-full"></div>
        </div>
      </section>

      {/* SERVICES SECTION - Organized by Document Categories */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#003366] mb-4">خدماتنا الاحترافية</h2>
          <div className="h-1 w-20 bg-[#87CEEB] mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { 
              title: "لياقة ورشاقة", 
              desc: "TRX, Spinning, Aerobics & Mix Class", 
              tag: "Fitness" 
            },
            { 
              title: "قوة ومرونة", 
              desc: "Pilates, Glutes & Stretching", 
              tag: "Strength" 
            },
            { 
              title: "فنون قتالية", 
              desc: "Kick Boxing, Muay Thai, Boxing & Taekwondo", 
              tag: "Combat" 
            },
            { 
              title: "أكاديمية الأطفال", 
              desc: "Malki Kids - برامج مخصصة للأعمار الصغيرة", 
              tag: "Kids" 
            },
          ].map((service, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -10 }}
              className="bg-white border border-gray-100 p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all text-right border-t-4 border-t-[#87CEEB]"
            >
              <span className="text-xs font-bold uppercase tracking-widest text-sky-500">{service.tag}</span>
              <h3 className="text-2xl font-bold mt-2 mb-4">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* INFO SECTION - Location & Management */}
      <section className="bg-[#f8fbff] py-20 px-6">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 text-right">
            <h2 className="text-3xl font-bold mb-6">عن النادي</h2>
            <p className="text-gray-700 text-lg mb-4">
              تحت إدارة <span className="font-bold text-[#003366]">ناديا سكاتية</span>، نقدم تجربة رياضية متكاملة تناسب المحترفين والهواة. [cite: 7]
            </p>
            <p className="text-gray-600">
              الموقع: دمشق - المالكي، شارع عبد المنعم رياض. [cite: 27]
            </p>
          </div>
          <div className="flex-1 bg-[#87CEEB] h-64 w-full rounded-3xl flex items-center justify-center text-white font-bold text-2xl shadow-inner">
            [خريطة الموقع]
          </div>
        </div>
      </section>

      {/* FOOTER / CONTACT */}
      <footer className="bg-[#001f3f] text-white py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div>
            <h3 className="text-2xl font-bold">نادي المالكي الرياضي</h3>
            <p className="text-sky-300 mt-2">انضم لمجتمعنا الرياضي (21k+ متابع) [cite: 29]</p>
          </div>
          <div className="flex gap-6">
             <div className="text-right">
                <p className="font-bold">تواصل معنا</p>
                <p>011-3719281 [cite: 28]</p>
             </div>
          </div>
        </div>
      </footer>
    </div>
  );
}