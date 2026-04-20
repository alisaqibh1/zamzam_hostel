import { motion } from "framer-motion";
import { 
  Zap, UtensilsCrossed, Wifi, Shield, 
  Camera, Droplets, Car, WashingMachine, 
  ChefHat, Refrigerator, Train, Clock 
} from "lucide-react";

const facilities = [
  { icon: Zap, title: "24/7 Solar Power", desc: "Always powered, no load shedding." },
  { icon: UtensilsCrossed, title: "Healthy Mess", desc: "Fresh 3-time meals daily." },
  { icon: Wifi, title: "Speedy Wi-Fi", desc: "Optimized for study and gaming." },
  { icon: Shield, title: "Elite Security", desc: "On-site guards & verified checks." },
  { icon: Camera, title: "CCTV Matrix", desc: "24/7 live monitoring system." },
  { icon: Droplets, title: "RO Fresh Water", desc: "Clean filtered drinking water." },
  { icon: Car, title: "Secure Parking", desc: "Dedicated area for bikes & cars." },
  { icon: WashingMachine, title: "Laundry Hub", desc: "Modern machines & washing space." },
  { icon: ChefHat, title: "Resident Kitchen", desc: "Self-cooking option available." },
  { icon: Refrigerator, title: "Cool Storage", desc: "Shared fridges for your food." },
  { icon: Train, title: "Metro Access", desc: "Only 1-min walk from station." },
  { icon: Clock, title: "Flexible Entry", desc: "Secure 24-hour access." },
];

export default function Facilities() {
  return (
    <section id="facilities" className="py-24 px-6 bg-surface-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-primary-600 text-[11px] uppercase font-bold tracking-[0.4em] mb-4 block"
          >
            All Inclusive
          </motion.span>
          <h2 className="text-4xl md:text-5xl font-serif font-black text-slate-900 mb-6 tracking-tight">
            World-Class <span className="text-primary-500 italic">Amenities</span>
          </h2>
          <div className="w-16 h-1.5 bg-primary-500 mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {facilities.map((fac, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              viewport={{ once: true }}
              className="p-8 rounded-[2rem] bg-white border border-slate-100 shadow-sm hover:shadow-xl hover:border-primary-100 transition-all duration-300 group"
            >
              <div className="w-14 h-14 rounded-2xl bg-primary-50 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-primary-500 group-hover:text-white transition-all duration-300">
                <fac.icon className="w-7 h-7 text-primary-600 group-hover:text-white" />
              </div>
              <h3 className="text-slate-900 font-bold text-lg mb-2 font-serif group-hover:text-primary-600 transition-colors">{fac.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{fac.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
