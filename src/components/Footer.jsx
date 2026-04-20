import { Link } from "react-scroll";
import { Heart } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white pt-24 pb-12 px-6 border-t border-slate-100 relative overflow-hidden">
      {/* Decorative Gradient */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1000px] h-[300px] bg-primary-100/20 rounded-full blur-[120px] opacity-50" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link to="home" spy smooth className="flex items-center gap-3 cursor-pointer mb-8">
              <div className="w-12 h-12 rounded-2xl bg-slate-900 flex items-center justify-center text-white font-serif font-bold text-xl shadow-xl">
                ZZ
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-serif font-bold text-slate-900 tracking-tight leading-none">
                  ZamZam
                </span>
                <span className="text-[10px] font-sans font-bold text-primary-600 tracking-[0.3em] uppercase opacity-80 font-black">
                  Boys Hostel
                </span>
              </div>
            </Link>
            <p className="text-slate-500 text-sm leading-relaxed mb-8 font-medium">
              We provide executive living experiences for students and working 
              professionals in rawalpindi.
            </p>
            <div className="flex gap-4">
              <a 
                href="https://facebook.com/zamzamboyshostel" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-2xl bg-surface-50 border border-slate-100 flex items-center justify-center text-slate-900 hover:bg-primary-500 hover:text-white hover:border-primary-500 transition-all shadow-md group"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 group-hover:scale-110 transition-transform"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>
              </a>
            </div>
          </div>

          {/* Quick Nav */}
          <div>
            <h4 className="text-[11px] uppercase tracking-[0.3em] font-black text-slate-900 mb-8 border-b border-slate-100 pb-2">Explore</h4>
            <ul className="space-y-4">
              {["home", "about", "rooms", "menu", "facilities", "contact"].map((target) => (
                <li key={target}>
                  <Link
                    to={target}
                    spy
                    smooth
                    className="text-slate-500 text-[13px] font-bold uppercase tracking-widest transition-all hover:text-primary-600 hover:translate-x-1 inline-block cursor-pointer"
                  >
                    {target.replace("menu", "Mess Menu")}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-[11px] uppercase tracking-[0.3em] font-black text-slate-900 mb-8 border-b border-slate-100 pb-2">Contact</h4>
            <div className="space-y-6">
              <FooterContactItem label="Phone 1 (Adnan)" value="0300-5188423" />
              <FooterContactItem label="Phone 2 (Admin)" value="0311-5436878" />
              <FooterContactItem label="Email" value="adnanabbasi8432@gmail.com" />
            </div>
          </div>

          {/* Proximity */}
          <div>
            <h4 className="text-[11px] uppercase tracking-[0.3em] font-black text-slate-900 mb-8 border-b border-slate-100 pb-2">Location</h4>
            <div className="p-8 rounded-[2rem] bg-surface-50 border border-slate-100 shadow-sm">
              <p className="text-slate-900 text-[13px] leading-relaxed font-bold font-serif mb-4">
                Stadium Road, Pindora, <br /> 
                Rawalpindi 46000
              </p>
              <div className="flex items-center gap-2 text-[10px] uppercase font-black text-primary-600 tracking-widest">
                <span className="w-2 h-2 rounded-full bg-primary-500 animate-pulse" />
                Open 24/7
              </div>
            </div>
          </div>
        </div>

        {/* Real Bottom Bar */}
        <div className="pt-10 mt-10 border-t border-slate-50 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] uppercase tracking-[0.2em] font-black text-slate-400">
            © {currentYear} ZamZam Boys Hostel. Premium Accommodations.
          </p>
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] font-black text-slate-400">
            Made with <Heart className="text-primary-500 fill-primary-500" size={14} /> in Rawalpindi
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterContactItem({ label, value }) {
  return (
    <div>
      <p className="text-[10px] uppercase font-black text-slate-400 tracking-[0.2em] mb-1">{label}</p>
      <p className="text-slate-900 font-bold text-sm tracking-tight">{value}</p>
    </div>
  );
}
