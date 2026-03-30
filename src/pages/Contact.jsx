import { motion } from "framer-motion";

export default function Contact() {
  return (
    <div className="min-h-screen bg-white text-[#001f3f] font-sans">

      {/* HEADER - Visual Identity: Sky Blue to White Gradient */}
      <section className="py-24 text-center bg-gradient-to-b from-[#87CEEB] to-white px-6">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-bold text-[#001f3f]"
        >
          تواصل مع نادي المالكي الرياضي
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mt-4 text-[#003366] text-lg font-medium"
        >
          نحن هنا لخدمتكم وتوجيهكم نحو تجربة رياضية متكاملة 
        </motion.p>
      </section>

      {/* CONTACT INFO CARDS - Official Details */}
      <section className="px-6 max-w-6xl mx-auto -mt-12 grid md:grid-cols-3 gap-6">

        <motion.div 
          whileHover={{ y: -5 }}
          className="bg-white p-8 rounded-3xl shadow-xl text-center border-t-4 border-[#87CEEB]"
        >
          <div className="text-3xl mb-4">📍</div>
          <h3 className="text-xl font-bold text-[#001f3f] mb-2">الموقع الرسمي</h3>
          <p className="text-gray-600">
            دمشق - المالكي  <br /> 
            شارع عبد المنعم رياض 
          </p>
        </motion.div>

        <motion.div 
          whileHover={{ y: -5 }}
          className="bg-white p-8 rounded-3xl shadow-xl text-center border-t-4 border-[#003366]"
        >
          <div className="text-3xl mb-4">📞</div>
          <h3 className="text-xl font-bold text-[#001f3f] mb-2">الهاتف الأرضي</h3>
          <p className="text-gray-600 text-lg dir-ltr">
            011-3719281 
          </p>
        </motion.div>

        <motion.div 
          whileHover={{ y: -5 }}
          className="bg-white p-8 rounded-3xl shadow-xl text-center border-t-4 border-[#87CEEB]"
        >
          <div className="text-3xl mb-4">📱</div>
          <h3 className="text-xl font-bold text-[#001f3f] mb-2">التواصل الاجتماعي</h3>
          <p className="text-gray-600">
            إنستغرام: @malki_gym  <br />
            فيسبوك: Malki Gym [cite: 30]
          </p>
        </motion.div>

      </section>

      {/* MAP & FORM SECTION */}
      <section className="py-24 px-6 max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-start">
        
        {/* Contact Form */}
        <div className="bg-[#f0f8ff] p-10 rounded-[2.5rem]">
          <h2 className="text-2xl font-bold text-[#003366] mb-8 text-right">أرسل لنا استفسارك</h2>
          <form className="flex flex-col gap-5">
            <input
              type="text"
              placeholder="الاسم الكامل"
              className="p-4 rounded-xl border border-sky-100 focus:outline-none focus:border-[#003366] transition-colors"
            />
            <input
              type="tel"
              placeholder="رقم الهاتف"
              className="p-4 rounded-xl border border-sky-100 focus:outline-none focus:border-[#003366] transition-colors text-right"
            />
            <textarea
              placeholder="كيف يمكننا مساعدتك؟"
              className="p-4 rounded-xl border border-sky-100 focus:outline-none focus:border-[#003366] transition-colors h-32 resize-none text-right"
            />
            <button className="bg-[#003366] text-white py-4 rounded-xl font-bold hover:bg-[#001f3f] transition-all shadow-lg text-lg">
              إرسال الرسالة
            </button>
          </form>
        </div>

        {/* Map Placeholder */}
        <div className="h-full min-h-[400px] bg-gray-100 rounded-[2.5rem] flex flex-col items-center justify-center text-center p-8 border-2 border-dashed border-sky-200">
          <div className="text-5xl mb-4">🗺️</div>
          <h3 className="text-xl font-bold text-[#003366]">خريطة المالكي</h3>
          <p className="text-gray-500 mt-2">شارع عبد المنعم رياض </p>
          <p className="text-sm text-gray-400 mt-4 italic"> (يمكنك دمج Google Maps هنا) </p>
        </div>

      </section>

      {/* OFFICIAL SLOGAN FOOTER */}
      <section className="py-16 text-center border-t border-gray-100">
        <p className="text-2xl font-bold italic text-[#003366]">
          "لياقة تتخطى الحدود.. في قلب دمشق" 
        </p>
        <div className="mt-6 text-gray-500">
          تحت إدارة ناديا سكاتية 
        </div>
      </section>

    </div>
  );
}