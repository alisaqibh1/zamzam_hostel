import { motion } from "framer-motion";
import { Link } from "react-scroll";
import { MessageCircle, MapPin, ChevronDown, Play } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-[90vh] md:min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1460317442991-0ec209397118?q=80&w=1000&auto=format&fit=crop" 
          alt="Premium Hostel Building"
          className="w-full h-full object-cover transition-transform duration-[20s] ease-linear group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-white/70 sm:bg-white/55 lg:bg-white/45 backdrop-blur-[0.5px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-white/30 via-transparent to-white" />
      </div>

      <div className="max-w-6xl mx-auto px-6 text-center relative z-10 py-20">
        {/* Animated Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-3 px-6 py-2.5 rounded-full bg-primary-100/80 backdrop-blur-md border border-primary-200 mb-10 shadow-lg shadow-primary-500/10"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary-500"></span>
          </span>
          <span className="text-sm font-bold text-primary-700 uppercase tracking-[0.2em] font-sans">
            Top Rated Hostel in Rawalpindi
          </span>
        </motion.div>

        {/* Main Heading */}
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif font-black text-slate-900 leading-none mb-8 tracking-tighter">
            ZamZam <br />
            <span className="text-primary-500 italic">Living.</span>
          </h1>
        </motion.div>

        {/* Taglines */}
        <div className="space-y-6 mb-14">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="urdu-text text-3xl md:text-5xl text-slate-700 leading-relaxed font-bold"
          >
            سکون، صفائی اور سہولت
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="text-lg md:text-2xl text-slate-600 font-sans max-w-3xl mx-auto font-medium leading-relaxed"
          >
            Premium executive accommodation for students & professionals 
            seeking a superior lifestyle.
          </motion.p>
        </div>

        {/* Premium CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-5"
        >
          <a
            href="https://wa.me/923005188423"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto flex items-center justify-center gap-3 px-10 py-5 rounded-2xl bg-slate-900 text-white font-bold text-lg hover:bg-slate-800 transition-all duration-300 shadow-2xl shadow-slate-900/20 active:scale-95"
          >
            <MessageCircle className="w-6 h-6 text-whatsapp" />
            Book Your Space
          </a>
          <Link
            to="rooms"
            spy
            smooth
            duration={600}
            offset={-80}
            className="w-full sm:w-auto flex items-center justify-center gap-3 px-10 py-5 rounded-2xl border-2 border-slate-200 bg-white/50 backdrop-blur-md text-slate-900 font-bold text-lg hover:bg-white hover:border-primary-300 transition-all duration-300 cursor-pointer active:scale-95 shadow-lg"
          >
            <Play className="w-5 h-5 fill-slate-900" />
            Browse Rooms
          </Link>
        </motion.div>
      </div>

      {/* Floating Elements (Subtle & Light) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-10 w-64 h-64 bg-primary-100 rounded-full blur-[100px] opacity-40 animate-pulse" />
        <div className="absolute bottom-1/4 right-10 w-80 h-80 bg-blue-100 rounded-full blur-[100px] opacity-40 animate-float" />
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden md:block"
      >
        <Link to="about" spy smooth className="cursor-pointer flex flex-col items-center gap-2">
          <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Discover</span>
          <ChevronDown className="w-6 h-6 text-primary-500" />
        </Link>
      </motion.div>
    </section>
  );
}
