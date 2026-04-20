import { motion } from "framer-motion";
import { MapPin, Navigation, Compass } from "lucide-react";

export default function Location() {
  return (
    <section id="location" className="py-24 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-black text-slate-900 mb-6 tracking-tight">
            Prime <span className="text-primary-500 italic">Location</span>
          </h2>
          <div className="w-16 h-1.5 bg-primary-500 mx-auto mb-8 rounded-full" />
          <p className="text-slate-500 max-w-2xl mx-auto text-sm tracking-wide uppercase font-bold">
            Pindora, Stadium Road — Unmatched Connectivity
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          {/* Info Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="p-12 rounded-[2.5rem] bg-surface-50 border border-slate-100 relative overflow-hidden shadow-sm"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary-500/5 rounded-bl-full" />
            
            <div className="mb-12">
              <div className="flex items-center gap-4 mb-6">
                <Compass className="w-10 h-10 text-primary-500" />
                <h3 className="text-3xl font-serif font-bold text-slate-900">Seamless Access</h3>
              </div>
              <p className="text-slate-600 text-lg leading-relaxed font-medium">
                We are located in Pindora, Rawalpindi, precisely 1 minute 
                from the Rawalpindi Cricket Stadium and Metro Bus station. 
                Everything is within your reach.
              </p>
            </div>

            <div className="space-y-10">
              <div className="flex items-start gap-5">
                <MapPin className="text-primary-500 w-8 h-8 mt-1" />
                <div>
                  <p className="text-primary-600 text-[11px] uppercase font-bold tracking-widest mb-1.5">Official Address</p>
                  <p className="text-slate-900 text-xl font-bold font-serif leading-tight">Rawalpindi Stadium Rd, Pindora, Rawalpindi</p>
                </div>
              </div>

              <a
                href="https://www.google.com/maps/search/ZamZam+Boys+Hostel+Stadium+Road+Pindora"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 w-full sm:w-auto px-10 py-5 rounded-2xl bg-slate-900 text-white font-bold uppercase tracking-widest text-xs hover:bg-slate-800 transition-all shadow-xl shadow-slate-900/10 active:scale-95"
              >
                <Navigation className="w-4 h-4" />
                Explore on Google Maps
              </a>
            </div>
          </motion.div>

          {/* Map Frame */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="rounded-[2.5rem] overflow-hidden border border-slate-100 h-[500px] shadow-2xl relative"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3322.7!2d73.0479!3d33.5959!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzPCsDM1JzQ1LjIiTiA3M8KwMDInNTIuNCJF!5e0!3m2!1sen!2spk!4v1700000000000"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              className="hover:scale-[1.02] transition-transform duration-1000"
            />
            {/* Soft Overlay */}
            <div className="absolute inset-0 pointer-events-none ring-1 ring-slate-100 inset-2 rounded-[2.5rem]" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
