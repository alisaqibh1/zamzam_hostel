import { useState, useEffect } from "react";
import { Link } from "react-scroll";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, MessageCircle, Phone } from "lucide-react";

const navLinks = [
  { to: "home", label: "Home" },
  { to: "about", label: "About" },
  { to: "rooms", label: "Rooms" },
  { to: "menu", label: "Mess Menu" },
  { to: "facilities", label: "Facilities" },
  { to: "contact", label: "Contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 px-6 sm:px-10 ${
        isScrolled
          ? "py-4 bg-white/90 backdrop-blur-xl border-b border-slate-100 shadow-sm"
          : "py-6 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Brand */}
        <Link
          to="home"
          spy
          smooth
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center text-white font-serif font-bold group-hover:bg-primary-500 transition-colors">
            ZZ
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-serif font-bold text-slate-900 leading-none">
              ZamZam
            </span>
            <span className="text-[9px] font-sans font-bold text-primary-600 tracking-[0.3em] uppercase opacity-80">
              Boys Hostel
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              spy
              smooth
              activeClass="!text-primary-600 after:w-full"
              className="text-slate-600 text-[11px] font-bold uppercase tracking-widest hover:text-primary-600 transition-all cursor-pointer relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-0.5 after:bg-primary-500 after:transition-all"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-4">
          <a
            href="tel:03005188423"
            className="hidden sm:flex items-center gap-2 text-slate-900 font-bold text-xs"
          >
            <Phone size={14} className="text-primary-500" />
            0300-5188423
          </a>
          
          <a
            href="https://wa.me/923005188423"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-whatsapp text-white text-[11px] font-bold uppercase tracking-widest hover:bg-whatsapp/90 transition-all shadow-lg shadow-whatsapp/20"
          >
            <MessageCircle className="w-4 h-4" />
            Book Now
          </a>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden text-slate-900 p-2 rounded-lg bg-slate-50"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="absolute top-2 left-2 right-2 p-10 rounded-3xl bg-white shadow-2xl border border-slate-100 lg:hidden"
          >
            <div className="flex flex-col items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  spy
                  smooth
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-slate-900 text-xl font-bold uppercase tracking-[0.2em] hover:text-primary-600 transition-colors"
                >
                  {link.label}
                </Link>
              ))}
              <div className="h-px bg-slate-100 w-full" />
              <div className="flex flex-col gap-4 w-full">
                <a
                  href="tel:03005188423"
                  className="flex items-center justify-center gap-3 px-10 py-4 rounded-2xl bg-slate-50 text-slate-900 font-bold uppercase tracking-widest border border-slate-100"
                >
                  <Phone className="w-5 h-5 text-primary-500" />
                  Call Warden
                </a>
                <a
                  href="https://wa.me/923005188423"
                  className="flex items-center justify-center gap-3 px-10 py-4 rounded-2xl bg-whatsapp text-white font-bold uppercase tracking-widest shadow-xl"
                >
                  <MessageCircle className="w-5 h-5" />
                  Request Booking
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
