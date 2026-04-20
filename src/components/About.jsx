import { motion } from "framer-motion";
import { Star, ShieldCheck, Heart, BadgeCheck, Phone, MapPin, Mail } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-24 px-6 bg-white overflow-hidden relative">
      {/* Background Accent */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[400px] h-[400px] bg-primary-100/30 rounded-full blur-[120px]" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Left: Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="inline-block px-4 py-1.5 rounded-full bg-primary-50 border border-primary-100 mb-6 font-sans">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-primary-600">Established Excellence</span>
            </div>
            
            <h2 className="text-4xl md:text-6xl font-serif font-black text-slate-900 mb-8 leading-tight tracking-tight">
              Premium Living <br />
              <span className="text-primary-500 italic">Redefined.</span>
            </h2>

            <div className="w-20 h-2 bg-primary-500 mb-10 rounded-full" />

            <p className="text-lg text-slate-600 font-medium leading-relaxed mb-10">
              Welcome to ZamZam Boys Hostel, the premier destination for students and working 
              professionals in Rawalpindi. Located on Stadium Road, we offer an unmatched 
              blend of security, luxury, and home-like atmosphere. 
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-12">
              <div className="flex items-center gap-5">
                <div className="w-14 h-14 rounded-2xl bg-primary-50 flex items-center justify-center border border-primary-100">
                  <Star className="w-7 h-7 text-primary-500 fill-primary-500" />
                </div>
                <div>
                  <p className="text-slate-900 font-black text-xl leading-none">3.9/5</p>
                  <p className="text-slate-400 text-[10px] uppercase font-bold tracking-widest mt-1.5">Google Rating</p>
                </div>
              </div>
              <div className="flex items-center gap-5">
                <div className="w-14 h-14 rounded-2xl bg-primary-50 flex items-center justify-center border border-primary-100">
                  <ShieldCheck className="w-7 h-7 text-primary-500" />
                </div>
                <div>
                  <p className="text-slate-900 font-black text-xl leading-none">24/7 Security</p>
                  <p className="text-slate-400 text-[10px] uppercase font-bold tracking-widest mt-1.5">Verified Safe</p>
                </div>
              </div>
            </div>

            {/* Warden Badge */}
            <div className="p-8 rounded-[2rem] bg-slate-900 text-white flex items-center gap-6 shadow-2xl shadow-slate-900/20">
              <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center text-primary-400 border border-white/10">
                <BadgeCheck size={36} />
              </div>
              <div>
                <p className="text-white/50 text-[10px] uppercase font-bold tracking-[0.3em] mb-1">Our Warden</p>
                <p className="text-white font-serif font-bold text-2xl tracking-wide italic">Adnan Abbasi</p>
              </div>
            </div>
          </motion.div>

          {/* Right: Info Layout */}
          <div className="space-y-6">
             {[
               { icon: <MapPin />, title: "Address", text: "Rawalpindi Stadium Rd, Pindora, Rawalpindi" },
               { icon: <Phone />, title: "Support", text: "0300-5188423 | 0311-5436878" },
               { icon: <Mail />, title: "Email", text: "adnanabbasi8432@gmail.com" }
             ].map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="p-8 rounded-[1.5rem] bg-surface-50 border border-slate-100 flex items-start gap-6 hover:bg-white hover:shadow-xl transition-all group"
                >
                  <div className="w-12 h-12 rounded-xl bg-white border border-slate-100 flex items-center justify-center text-primary-500 shadow-sm group-hover:scale-110 transition-transform">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="text-[11px] uppercase tracking-[0.2em] font-bold text-slate-400 mb-1">{item.title}</h4>
                    <p className="text-slate-900 font-bold text-lg">{item.text}</p>
                  </div>
                </motion.div>
             ))}

             <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                className="mt-10 p-12 rounded-[2.5rem] bg-primary-500 text-white text-center shadow-2xl shadow-primary-500/20"
             >
               <Heart className="w-12 h-12 text-white mx-auto mb-6 animate-pulse fill-white/20" />
               <h3 className="text-3xl font-serif font-black italic mb-2 tracking-wide">14 Marla of Luxury</h3>
               <p className="text-white/80 font-bold text-sm tracking-[0.2em] uppercase">Built for Comfort</p>
             </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
