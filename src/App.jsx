import { useState, useEffect } from "react";
import { Toaster } from "react-hot-toast";
import { MessageCircle, ArrowUp } from "lucide-react";
import { animateScroll as scroll } from "react-scroll";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Rooms from "./components/Rooms";
import MessMenu from "./components/MessMenu";
import Facilities from "./components/Facilities";
import Location from "./components/Location";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  const [showScroll, setShowScroll] = useState(false);

  useEffect(() => {
    const checkScroll = () => {
      if (!showScroll && window.scrollY > 400) {
        setShowScroll(true);
      } else if (showScroll && window.scrollY <= 400) {
        setShowScroll(false);
      }
    };
    window.addEventListener("scroll", checkScroll);
    return () => window.removeEventListener("scroll", checkScroll);
  }, [showScroll]);

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-primary-500/30 selection:text-primary-700 overflow-x-hidden transition-colors duration-500">
      {/* Dynamic Toast Notifications */}
      <Toaster
        position="top-center"
        toastOptions={{
          duration: 4000,
          style: {
            background: "#fff",
            color: "#0f172a",
            border: "1px solid #e2e8f0",
            borderRadius: "1.25rem",
            fontSize: "14px",
            fontWeight: "600",
            fontFamily: "Montserrat, sans-serif",
            boxShadow: "0 20px 40px -10px rgba(0,0,0,0.1)",
          },
        }}
      />

      {/* Main Layout Elements */}
      <Navbar />

      <main>
        <Hero />
        <About />
        <Rooms />
        <MessMenu />
        <Facilities />
        <Location />
        <Contact />
      </main>
      
      <Footer />

      {/* Conversion Floating UI */}
      <div className="fixed bottom-6 right-6 z-[60] flex flex-col items-center gap-4">
        {/* Clean Scroll to Top */}
        <button
          onClick={() => scroll.scrollToTop()}
          className={`w-12 h-12 rounded-2xl border border-slate-200 bg-white/80 backdrop-blur-md text-slate-900 flex items-center justify-center transition-all duration-500 hover:bg-slate-900 hover:text-white hover:scale-110 shadow-xl ${
            showScroll ? "translate-y-0 opacity-100" : "translate-y-20 opacity-0 pointer-events-none"
          }`}
          aria-label="Scroll to top"
        >
          <ArrowUp size={20} strokeWidth={3} />
        </button>

        {/* Action-Oriented WhatsApp Button */}
        <a
          href="https://wa.me/923005188423"
          target="_blank"
          rel="noopener noreferrer"
          className="relative group w-16 h-16 bg-whatsapp rounded-2xl flex items-center justify-center text-white shadow-2xl shadow-whatsapp/30 hover:scale-110 active:scale-95 transition-all duration-300"
          aria-label="Book via WhatsApp"
        >
          <span className="absolute inset-0 rounded-2xl bg-whatsapp animate-ping opacity-25 group-hover:opacity-40" />
          <MessageCircle className="w-8 h-8 relative z-10" />
          
          {/* Conversational Tooltip */}
          <span className="absolute right-full mr-4 px-5 py-2.5 bg-slate-900 text-white text-[11px] font-bold uppercase tracking-widest whitespace-nowrap rounded-xl shadow-2xl opacity-0 group-hover:opacity-100 translate-x-4 group-hover:translate-x-0 transition-all duration-300 pointer-events-none">
            Chat with Warden
          </span>
        </a>
      </div>
    </div>
  );
}

export default App;
