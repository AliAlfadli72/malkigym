import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-[#001f3f] text-white pt-16 pb-8 border-t border-[#003366]">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        
        {/* القسم الأول: عن النادي والشعار */}
        <div className="space-y-4 text-right">
          <h2 className="text-2xl font-bold tracking-tighter">
            MALKI <span className="text-[#87CEEB]">GYM</span>
          </h2>
          <p className="text-gray-400 text-sm leading-relaxed">
            لياقة تتخطى الحدود.. في قلب دمشق. وجهتكم الرائدة للتميز الرياضي وبناء مجتمع صحي وإيجابي تحت إدارة ناديا سكاتية.
          </p>
        </div>

        {/* القسم الثاني: روابط سريعة */}
        <div className="text-right">
          <h3 className="text-[#87CEEB] font-bold mb-6">روابط سريعة</h3>
          <ul className="space-y-3 text-sm text-gray-300">
            <li><Link to="/" className="hover:text-white transition">الرئيسية</Link></li>
            <li><Link to="/schedule" className="hover:text-white transition">جدول الحصص</Link></li>
            <li><Link to="/kids" className="hover:text-white transition">أكاديمية الأطفال</Link></li>
            <li><Link to="/about" className="hover:text-white transition">عن النادي</Link></li>
          </ul>
        </div>

        {/* القسم الثالث: الخدمات */}
        <div className="text-right">
          <h3 className="text-[#87CEEB] font-bold mb-6">برامجنا</h3>
          <ul className="space-y-3 text-sm text-gray-300">
            <li>TRX & Spinning</li>
            <li>Kick Boxing & Muay Thai</li>
            <li>Pilates & Stretching</li>
            <li>Malki Kids Academy</li>
          </ul>
        </div>

        {/* القسم الرابع: التواصل والموقع */}
        <div className="text-right">
          <h3 className="text-[#87CEEB] font-bold mb-6">اتصل بنا</h3>
          <ul className="space-y-3 text-sm text-gray-300">
            <li className="flex justify-end gap-2">
              <span>دمشق، المالكي، شارع عبد المنعم رياض</span>
              <span>📍</span>
            </li>
            <li className="flex justify-end gap-2">
              <span className="dir-ltr">011-3719281</span>
              <span>📞</span>
            </li>
            <li className="flex justify-end gap-2">
              <span>@malki_gym</span>
              <span>📸</span>
            </li>
          </ul>
        </div>
      </div>

      {/* خط الحقوق السفلي */}
      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 gap-4">
        <p>© 2026 نادي المالكي الرياضي - جميع الحقوق محفوظة</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-white transition">سياسة الخصوصية</a>
          <a href="#" className="hover:text-white transition">شروط الخدمة</a>
        </div>
      </div>
    </footer>
  );
}