import { motion } from "framer-motion";
import { MessageCircle, CheckCircle, Star } from "lucide-react";

const rooms = [
  {
    type: "1-Seater Room",
    price: "30,000",
    image: "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?w=800&q=80",
    tag: "Premium",
    isPopular: false,
    features: ["Private Privacy", "Work Desk", "AC Available", "Attached Bath"],
  },
  {
    type: "2-Seater Room",
    price: "16,000",
    image: "https://images.unsplash.com/photo-1629140727571-9b5c6f6267b4?w=800&q=80",
    tag: "Most Popular",
    isPopular: true,
    features: ["Spacious Living", "Balcony View", "Attached Bath", "Double Bed"],
  },
  {
    type: "3-Seater Room",
    price: "15,000",
    image: "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=800&q=80",
    tag: "Economical",
    isPopular: false,
    features: ["Social Vibe", "Ventilated", "Hygienic", "Study Space"],
  },
  {
    type: "4-Seater Room",
    price: "14,500",
    image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800&q=80",
    tag: "Shared",
    isPopular: false,
    features: ["Affordable", "High Ceiling", "Standard Fans", "Common Bath"],
  },
  {
    type: "5-Seater Room",
    price: "14,000",
    image: "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=800&q=80",
    tag: "Budget",
    isPopular: false,
    features: ["Value Pack", "Weekly Cleaning", "Fast Wi-Fi", "Daily Mess"],
  },
];

export default function Rooms() {
  return (
    <section id="rooms" className="py-24 px-6 bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-6"
          >
            Find Your Perfect <span className="text-primary-500 italic">Living Space</span>
          </motion.h2>
          <div className="w-20 h-1.5 bg-primary-500 mx-auto mb-8 rounded-full" />
          <p className="text-slate-500 max-w-2xl mx-auto font-sans text-sm md:text-base leading-relaxed">
            From private suites to comfortable shared halls, we offer the best 
            valuable living options in Rawalpindi.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {rooms.map((room, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              viewport={{ once: true }}
              className={`relative group bg-white rounded-[2rem] overflow-hidden border transition-all duration-500 ${
                room.isPopular
                  ? "border-primary-200 shadow-2xl scale-[1.03] z-10"
                  : "border-slate-100 hover:border-primary-100 shadow-xl shadow-slate-200/50"
              }`}
            >
              {/* Room Image */}
              <div className="aspect-[4/3] w-full overflow-hidden relative">
                <img
                  src={room.image}
                  alt={room.type}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-slate-900/10 transition-all duration-300" />
                
                {/* Tag Badge */}
                <div className="absolute top-6 right-6">
                  <span className={`px-5 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest shadow-xl flex items-center gap-2 ${
                    room.isPopular ? "bg-primary-500 text-white" : "bg-white/90 backdrop-blur-md text-slate-900"
                  }`}>
                    {room.isPopular && <Star size={12} className="fill-white" />}
                    {room.tag}
                  </span>
                </div>
              </div>

              {/* Room Details */}
              <div className="p-10">
                <div className="flex justify-between items-start mb-8">
                  <h3 className="text-2xl font-serif font-bold text-slate-900 leading-tight">
                    {room.type}
                  </h3>
                  <div className="text-right">
                    <p className="text-primary-600 text-2xl font-black">Rs {room.price}</p>
                    <p className="text-slate-400 text-[10px] uppercase font-bold tracking-widest">Monthly Rent</p>
                  </div>
                </div>

                <div className="space-y-4 mb-10">
                  {room.features.map((feature, j) => (
                    <div key={j} className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full bg-emerald-50 flex items-center justify-center">
                        <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
                      </div>
                      <span className="text-slate-600 text-sm font-medium">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* WhatsApp Button */}
                <a
                  href={`https://wa.me/923005188423?text=Salam! I'm interested in booking the ${room.type}. Please share details.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center justify-center gap-3 w-full py-5 rounded-[1.25rem] font-bold text-sm uppercase tracking-widest transition-all duration-300 active:scale-95 ${
                    room.isPopular
                    ? "bg-slate-900 text-white hover:bg-slate-800 shadow-xl shadow-slate-900/20"
                    : "bg-surface-100 text-slate-900 hover:bg-primary-500 hover:text-white"
                  }`}
                >
                  <MessageCircle className="w-5 h-5" />
                  Reserve via WhatsApp
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
