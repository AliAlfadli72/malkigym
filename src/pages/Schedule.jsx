import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// البيانات المستخرجة بدقة من وثيقة الهوية الرقمية 
const scheduleData = {
  "الأحد - الثلاثاء - الخميس": [
    { time: "02:00 PM - 03:00 PM", class: "TRX", coach: "نايرة" },
    { time: "03:00 PM - 04:00 PM", class: "Spinning", coach: "نايرة" },
    { time: "03:00 PM - 04:00 PM", class: "TRX", coach: "غصون" },
    { time: "04:00 PM - 05:00 PM", class: "Aerobics", coach: "نايرة" },
    { time: "04:00 PM - 05:00 PM", class: "Stretching", coach: "أيهم مؤمنة" },
    { time: "04:00 PM - 05:00 PM", class: "Taekwondo", coach: "محمد سلامة" },
    { time: "05:00 PM - 06:00 PM", class: "Pilates", coach: "نايرة" },
    { time: "08:00 PM - 09:00 PM", class: "Muay Thai", coach: "محمد شيخاني" },
    { time: "09:00 PM - 10:00 PM", class: "Mix Class", coach: "هديل" },
  ],
  "السبت - الاثنين - الأربعاء": [
    { time: "01:00 PM - 02:00 PM", class: "Mix Class", coach: "هديل" },
    { time: "03:00 PM - 04:00 PM", class: "Pilates", coach: "نايرة" },
    { time: "04:00 PM - 05:00 PM", class: "Glutes", coach: "دانا" },
    { time: "04:00 PM - 05:00 PM", class: "Spinning", coach: "نايرة" },
    { time: "04:00 PM - 05:00 PM", class: "Kick Boxing", coach: "حمزة غضبان" },
    { time: "05:00 PM - 06:00 PM", class: "Spinning", coach: "أسامة" },
    { time: "05:00 PM - 06:00 PM", class: "Body Combat", coach: "غيث ناصر" },
    { time: "05:00 PM - 06:00 PM", class: "Pilates", coach: "نايرة" },
    { time: "08:00 PM - 09:00 PM", class: "Boxing", coach: "كنان" },
  ],
};

export default function Schedule() {
  const [activeTab, setActiveTab] = useState("الأحد - الثلاثاء - الخميس");

  return (
    <div className="min-h-screen bg-white text-[#001f3f] font-sans pb-20">
      
      {/* HEADER - الهوية البصرية الرسمية */}
      <header className="bg-gradient-to-r from-[#87CEEB] to-[#003366] py-16 px-6 text-center text-white">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-bold mb-4"
        >
          جدول الحصص الأسبوعي
        </motion.h1>
        <p className="text-sky-100 max-w-xl mx-auto">
          تابع حصصك المفضلة مع نخبة من المدربين المحترفين في دمشق [cite: 6, 16]
        </p>
      </header>

      {/* TABS FILTER */}
      <div className="max-w-4xl mx-auto -mt-8 px-4">
        <div className="bg-white p-2 rounded-2xl shadow-xl flex gap-2">
          {Object.keys(scheduleData).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-4 rounded-xl font-bold transition-all ${
                activeTab === tab
                  ? "bg-[#003366] text-white shadow-lg"
                  : "bg-gray-50 text-gray-500 hover:bg-gray-100"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* SCHEDULE GRID */}
      <main className="max-w-6xl mx-auto mt-16 px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="wait">
            {scheduleData[activeTab].map((item, index) => (
              <motion.div
                key={`${activeTab}-${index}`}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.2, delay: index * 0.05 }}
                className="bg-white border-l-4 border-[#87CEEB] p-6 rounded-2xl shadow-md hover:shadow-xl transition-shadow"
              >
                <div className="flex justify-between items-start mb-4">
                  <span className="bg-sky-50 text-[#003366] text-xs font-bold px-3 py-1 rounded-full uppercase">
                    {item.class}
                  </span>
                  <span className="text-gray-400 text-sm font-medium">
                    {item.time}
                  </span>
                </div>
                
                <h3 className="text-xl font-bold text-[#001f3f] mb-2">
                  {item.class}
                </h3>
                
                <div className="flex items-center gap-2 text-gray-600">
                  <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-[10px]">
                    👤
                  </div>
                  <p className="text-sm">المدربة: <span className="font-semibold">{item.coach}</span></p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </main>

      {/* FOOTER NOTE */}
      <footer className="mt-20 text-center text-gray-400 text-sm">
        <p>جميع المواعيد تخضع للتحديث الدوري بناءً على إدارة النادي [cite: 24]</p>
      </footer>
    </div>
  );
}