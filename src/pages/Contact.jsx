import { useState } from "react";
import { motion } from "framer-motion";
import { Icon } from "@iconify/react";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from "lucide-react";

const contactInfo = [
  { icon: MapPin, title: "العنوان", value: "دمشق، المالكي، شارع عبد المنعم رياض", color: "bg-sky-50 text-sky-500" },
  { icon: Phone, title: "الهاتف", value: "011-3719281", en: true, color: "bg-emerald-50 text-emerald-500" },
  { icon: Mail, title: "البريد الإلكتروني", value: "info@malkigym.sy", en: true, color: "bg-violet-50 text-violet-500" },
  { icon: Clock, title: "أوقات العمل", value: "يومياً — 6 صباحاً حتى 11 مساءً", color: "bg-amber-50 text-amber-500" },
];

const programs = ["صالة اللياقة البدنية", "يوغا وبيلاتيس", "MMA وكيك بوكسينج", "سبينينج", "TRX وكروسفت", "أكاديمية الأطفال", "بوكس", "تايكواندو"];

export default function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", program: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setSuccess(true); }, 1800);
  };

  return (
    <main className="min-h-screen bg-white pt-24">

      {/* Header */}
      <section className="sky-gradient-soft py-16 px-6 text-center relative overflow-hidden">
        <div className="absolute inset-0 hero-pattern" />
        <div className="relative max-w-3xl mx-auto">
          <div className="section-pill mx-auto mb-5"><span>📬 تواصل معنا</span></div>
          <h1 className="font-ar font-black text-5xl text-slate-900 mb-4">
            نحن هنا{" "}
            <span className="sky-gradient-text">لمساعدتك</span>
          </h1>
          <p className="font-ar text-slate-500 text-base leading-relaxed">
            لديك سؤال؟ تريد التسجيل؟ أو تحتاج مزيداً من المعلومات؟ تواصل معنا الآن.
          </p>
        </div>
      </section>

      {/* Info Cards */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
          {contactInfo.map((c, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card rounded-3xl p-6 text-right shadow-card hover:shadow-card-hover transition-shadow"
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${c.color.split(" ")[0]}`}>
                <c.icon className={`w-5 h-5 ${c.color.split(" ")[1]}`} />
              </div>
              <h3 className="font-ar font-bold text-slate-900 text-sm mb-1">{c.title}</h3>
              <p className={`font-semibold text-sm text-slate-600 ${c.en ? "font-en dir-ltr text-right" : "font-ar"}`}>{c.value}</p>
            </motion.div>
          ))}
        </div>

        {/* Form + Map */}
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-10">

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl shadow-card p-8 border border-slate-100"
          >
            {success ? (
              <div className="flex flex-col items-center justify-center h-full py-12 text-center gap-4">
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 200 }}>
                  <CheckCircle className="w-16 h-16 text-emerald-500" />
                </motion.div>
                <h3 className="font-ar font-bold text-slate-900 text-2xl">تم إرسال رسالتك!</h3>
                <p className="font-ar text-slate-500 text-sm">سنتواصل معك في أقرب وقت ممكن. شكراً لتواصلك مع نادي المالكي.</p>
              </div>
            ) : (
              <>
                <h2 className="font-ar font-black text-2xl text-slate-900 mb-6 text-right">أرسل رسالة</h2>
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5 text-right">
                      <label className="font-ar text-xs text-slate-500 font-medium">الاسم الكامل</label>
                      <input
                        type="text"
                        required
                        placeholder="محمد أحمد"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="font-ar text-sm border border-slate-200 rounded-xl px-4 py-3 text-right focus:outline-none focus:border-sky-400 transition-colors bg-slate-50"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5 text-right">
                      <label className="font-ar text-xs text-slate-500 font-medium">رقم الهاتف</label>
                      <input
                        type="tel"
                        placeholder="09xxxxxxxx"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="font-en text-sm border border-slate-200 rounded-xl px-4 py-3 text-right focus:outline-none focus:border-sky-400 transition-colors bg-slate-50"
                      />
                    </div>
                  </div>
                  <div className="flex flex-col gap-1.5 text-right">
                    <label className="font-ar text-xs text-slate-500 font-medium">البرنامج المطلوب</label>
                    <select
                      value={form.program}
                      onChange={(e) => setForm({ ...form, program: e.target.value })}
                      className="font-ar text-sm border border-slate-200 rounded-xl px-4 py-3 text-right focus:outline-none focus:border-sky-400 transition-colors bg-slate-50"
                    >
                      <option value="">اختر البرنامج...</option>
                      {programs.map((p) => (
                        <option key={p} value={p}>{p}</option>
                      ))}
                    </select>
                  </div>
                  <div className="flex flex-col gap-1.5 text-right">
                    <label className="font-ar text-xs text-slate-500 font-medium">رسالتك</label>
                    <textarea
                      rows={4}
                      placeholder="اكتب رسالتك هنا..."
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="font-ar text-sm border border-slate-200 rounded-xl px-4 py-3 text-right resize-none focus:outline-none focus:border-sky-400 transition-colors bg-slate-50"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-primary w-full py-3.5 rounded-xl font-ar font-semibold text-sm flex items-center justify-center gap-2 mt-2"
                  >
                    {loading ? (
                      <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                    ) : (
                      <>
                        <Send size={16} />
                        <span>إرسال الرسالة</span>
                      </>
                    )}
                  </button>
                </form>
              </>
            )}
          </motion.div>

          {/* Map + Socials */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-6"
          >
            <div className="rounded-3xl overflow-hidden shadow-card h-64 bg-sky-100 flex items-center justify-center">
              <iframe
                title="Malki Gym Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3328.63!2d36.279!3d33.5138!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sDamascus+Al+Malki!5e0!3m2!1sen!2ssy!4v1680000000000"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                className="rounded-3xl"
              />
            </div>

            <div className="glass-card rounded-3xl p-6 shadow-card">
              <h3 className="font-ar font-bold text-slate-900 mb-4 text-right">تابعونا على وسائل التواصل</h3>
              <div className="flex gap-3 justify-end">
                {[
                  { icon: "mdi:instagram", href: "#", label: "Instagram", color: "hover:text-pink-500" },
                  { icon: "mdi:facebook", href: "#", label: "Facebook", color: "hover:text-blue-500" },
                  { icon: "mdi:youtube", href: "#", label: "YouTube", color: "hover:text-red-500" },
                  { icon: "mdi:whatsapp", href: "#", label: "WhatsApp", color: "hover:text-green-500" },
                  { icon: "mdi:tiktok", href: "#", label: "TikTok", color: "hover:text-slate-900" },
                ].map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    className={`w-11 h-11 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 transition-colors ${s.color}`}
                    title={s.label}
                  >
                    <Icon icon={s.icon} width={22} />
                  </a>
                ))}
              </div>
            </div>

            <div className="glass-card rounded-3xl p-6 shadow-card text-right">
              <h3 className="font-ar font-bold text-slate-900 mb-3">اتصل بنا مباشرة</h3>
              <a
                href="tel:0113719281"
                className="font-en text-2xl font-black sky-gradient-text hover:opacity-80 transition-opacity"
              >
                011-3719281
              </a>
              <p className="font-ar text-slate-400 text-xs mt-2">يومياً من 6 صباحاً حتى 11 مساءً</p>
            </div>
          </motion.div>
        </div>
      </section>

    </main>
  );
}