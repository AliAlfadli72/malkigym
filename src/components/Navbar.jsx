import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // دالة للتحقق من الرابط النشط لتلوينه
  const isActive = (path) => location.pathname === path;

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled 
          ? "bg-[#001f3f]/90 backdrop-blur-md py-3 shadow-xl" 
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 md:px-12">
        
        {/* LOGO - الهوية الرسمية */}
        <Link to="/" className="flex flex-col items-start">
          <span className={`text-2xl font-bold tracking-tighter transition-colors ${
            scrolled ? "text-white" : "text-[#001f3f]"
          }`}>
            MALKI <span className="text-[#87CEEB]">GYM</span>
          </span>
          <span className={`text-[10px] font-medium transition-colors ${
            scrolled ? "text-sky-300" : "text-[#003366]"
          }`}>
            AL MALKI SPORTS CENTER
          </span>
        </Link>

        {/* NAVIGATION LINKS */}
        <div className="hidden md:flex items-center space-x-8 space-x-reverse">
          {[
            { name: "الرئيسية", path: "/" },
            { name: "الجدول", path: "/schedule" },
            { name: "الأكاديمية", path: "/kids" },
            { name: "عن النادي", path: "/about" },
          ].map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm font-bold transition-all hover:text-[#87CEEB] ${
                isActive(link.path)
                  ? "text-[#87CEEB] border-b-2 border-[#87CEEB]"
                  : scrolled ? "text-white" : "text-[#001f3f]"
              }`}
            >
              {link.name}
            </Link>
          ))}
          
          {/* Contact Button - متميز */}
          <Link
            to="/contact"
            className={`px-6 py-2 rounded-full font-bold text-sm transition-all ${
              scrolled
                ? "bg-[#87CEEB] text-[#001f3f] hover:bg-white"
                : "bg-[#003366] text-white hover:bg-[#001f3f]"
            }`}
          >
            تواصل معنا
          </Link>
        </div>

        {/* Mobile Menu Icon (Placeholder for functionality) */}
        <div className="md:hidden">
           <button className={scrolled ? "text-white" : "text-[#001f3f]"}>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
              </svg>
           </button>
        </div>
      </div>
    </nav>
  );
}