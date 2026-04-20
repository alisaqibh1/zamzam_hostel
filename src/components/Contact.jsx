import { motion } from "framer-motion";
import { Send, Phone, MessageCircle, Mail } from "lucide-react";
import toast from "react-hot-toast";

export default function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success("شکریہ! We will contact you soon.");
    e.target.reset();
  };

  return (
    <section id="contact" className="py-24 px-6 bg-surface-50">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Left: Direct Contact */}
          <div>
            <h2 className="text-4xl md:text-5xl font-serif font-black text-slate-900 mb-6 tracking-tight">
              Talk to <span className="text-primary-500 italic">Us Directly</span>
            </h2>
            <div className="w-16 h-1.5 bg-primary-500 mb-10 rounded-full" />
            
            <p className="text-slate-600 text-lg leading-relaxed mb-12 font-medium">
              Have questions about pricing, facilities, or availability? 
              Reach out and we'll get back to you within record time.
            </p>

            <div className="space-y-6">
              <ContactLink 
                icon={<Phone className="text-primary-500" />}
                title="Direct Phone"
                value="0300-5188423"
                href="tel:03005188423"
              />
              <ContactLink 
                icon={<MessageCircle className="text-whatsapp" />}
                title="WhatsApp Support"
                value="0300-5188423"
                href="https://wa.me/923005188423"
              />
              <ContactLink 
                icon={<Mail className="text-primary-500" />}
                title="Email Support"
                value="adnanabbasi8432@gmail.com"
                href="mailto:adnanabbasi8432@gmail.com"
              />
              <ContactLink 
                icon={<svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 text-[#1877F2]"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>}
                title="Facebook Community"
                value="ZamZam Boys Hostel"
                href="https://facebook.com/zamzamboyshostel"
              />
            </div>
          </div>

          {/* Right: Quick Form */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="p-12 rounded-[2.5rem] bg-white border border-slate-100 shadow-2xl relative"
          >
            <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
              <div>
                <label className="text-[11px] font-bold uppercase tracking-[0.3em] text-slate-400 mb-3 block px-1">Full Name</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. Abdullah Khan"
                  className="w-full bg-surface-50 border border-slate-100 rounded-2xl px-6 py-4 text-slate-900 lg:text-lg placeholder:text-slate-400 focus:border-primary-500 focus:ring-4 focus:ring-primary-500/5 focus:outline-none transition-all"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold uppercase tracking-[0.3em] text-slate-400 mb-3 block px-1">Active WhatsApp Number</label>
                <input 
                  type="tel" 
                  required
                  placeholder="03XX XXXXXXX"
                  className="w-full bg-surface-50 border border-slate-100 rounded-2xl px-6 py-4 text-slate-900 lg:text-lg placeholder:text-slate-400 focus:border-primary-500 focus:ring-4 focus:ring-primary-500/5 focus:outline-none transition-all"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold uppercase tracking-[0.3em] text-slate-400 mb-3 block px-1">Requirement Details</label>
                <textarea 
                  rows="4" 
                  required
                  placeholder="Tell us what you're looking for..."
                  className="w-full bg-surface-50 border border-slate-100 rounded-2xl px-6 py-4 text-slate-900 lg:text-lg placeholder:text-slate-400 focus:border-primary-500 focus:ring-4 focus:ring-primary-500/5 focus:outline-none transition-all resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-5 rounded-2xl bg-slate-900 text-white font-bold uppercase tracking-widest text-sm hover:bg-slate-800 transition-all flex items-center justify-center gap-3 shadow-2xl shadow-slate-900/20 active:scale-[0.98]"
              >
                <Send size={18} />
                Send Request
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ContactLink({ icon, title, value, href }) {
  return (
    <a 
      href={href} 
      target="_blank" 
      rel="noopener noreferrer"
      className="flex items-center gap-6 p-7 rounded-[1.5rem] bg-white border border-slate-100 hover:border-primary-500/30 hover:shadow-xl transition-all group"
    >
      <div className="w-14 h-14 rounded-2xl bg-surface-50 border border-slate-100 flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm">
        {icon}
      </div>
      <div>
        <h4 className="text-[11px] uppercase tracking-[0.2em] font-bold text-slate-400 mb-1">{title}</h4>
        <p className="text-slate-900 font-bold text-lg font-serif">{value}</p>
      </div>
    </a>
  );
}
