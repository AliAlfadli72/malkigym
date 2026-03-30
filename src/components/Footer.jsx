import { Link } from "react-router-dom";
import { Icon } from "@iconify/react";
import { Dumbbell, MapPin, Phone, Mail, Clock, Heart } from "lucide-react";

const quickLinks = [
  { label: "الرئيسية", href: "/" },
  { label: "الجدول الأسبوعي", href: "/schedule" },
  { label: "أكاديمية الأطفال", href: "/kids" },
  { label: "من نحن", href: "/about" },
  { label: "تواصل معنا", href: "/contact" },
];

const services = [
  "صالة اللياقة البدنية",
  "يوغا والتمدد",
  "فنون القتال المختلطة",
  "سبينينج",
  "TRX وكروسفت",
  "برامج الأطفال",
];

const socials = [
  { icon: "mdi:instagram", href: "#", color: "hover:text-pink-400" },
  { icon: "mdi:facebook", href: "#", color: "hover:text-blue-400" },
  { icon: "mdi:youtube", href: "#", color: "hover:text-red-400" },
  { icon: "mdi:whatsapp", href: "#", color: "hover:text-green-400" },
];

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">

          {/* Brand Column */}
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-5">
              <div className="w-11 h-11 sky-gradient-bg rounded-xl flex items-center justify-center">
                <Dumbbell className="w-5 h-5 text-white" strokeWidth={2.5} />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-ar font-bold text-white text-lg leading-tight">المالكي</span>
                <span className="font-en text-[10px] text-sky-400 tracking-widest uppercase">GYM &amp; SPORTS</span>
              </div>
            </Link>
            <p className="font-ar text-sm leading-relaxed text-slate-400 mb-6">
              مركز رياضي متكامل في قلب دمشق المالكي. أكثر من 10 سنوات من التميز والاحتراف.
            </p>
            <div className="flex gap-3">
              {socials.map((s, i) => (
                <a
                  key={i}
                  href={s.href}
                  className={`w-9 h-9 rounded-xl bg-slate-800 flex items-center justify-center text-slate-400 transition-colors ${s.color}`}
                >
                  <Icon icon={s.icon} width={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-ar font-bold text-white text-sm mb-5 pb-2 border-b border-slate-700">روابط سريعة</h4>
            <ul className="space-y-2.5">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    to={l.href}
                    className="font-ar text-sm text-slate-400 hover:text-sky-400 transition-colors flex items-center gap-2"
                  >
                    <span className="text-sky-500 text-xs">›</span>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-ar font-bold text-white text-sm mb-5 pb-2 border-b border-slate-700">خدماتنا</h4>
            <ul className="space-y-2.5">
              {services.map((s, i) => (
                <li key={i} className="font-ar text-sm text-slate-400 flex items-center gap-2">
                  <span className="text-sky-500 text-xs">›</span>
                  {s}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-ar font-bold text-white text-sm mb-5 pb-2 border-b border-slate-700">معلومات التواصل</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-sky-400 flex-shrink-0 mt-0.5" />
                <span className="font-ar text-sm text-slate-400 leading-relaxed">دمشق، المالكي، شارع عبد المنعم رياض</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-sky-400 flex-shrink-0" />
                <span className="font-en text-sm text-slate-400 dir-ltr">011-3719281</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-sky-400 flex-shrink-0" />
                <span className="font-en text-sm text-slate-400">info@malkigym.sy</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-sky-400 flex-shrink-0 mt-0.5" />
                <span className="font-ar text-sm text-slate-400 leading-relaxed">
                  يومياً من 6 صباحاً حتى 11 مساءً
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="sky-divider mb-6" />

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-ar text-xs text-slate-500 flex items-center gap-1.5">
            صُنع بـ <Heart className="w-3 h-3 text-sky-500" /> لنادي المالكي الرياضي، دمشق
          </p>
          <p className="font-en text-xs text-slate-600">
            © {new Date().getFullYear()} Malki Gym &amp; Sports Center. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}