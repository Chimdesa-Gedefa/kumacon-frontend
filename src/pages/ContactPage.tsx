import React from "react";
import Footer from "@/components/Footer";
import Contact from "@/components/Contact"; // Assuming this is your form component
import RevealOnScroll from "@/components/RevealOnScroll"; // ✅ Import Wrapper
import { MapPin, Phone, Mail, Clock, ArrowRight } from "lucide-react";

// ✅ IMPORT IMAGE
import heroImage from "@/assets/project2.jpg"; 

const contactInfo = [
  {
    icon: MapPin,
    title: "Office Location",
    lines: ["Addis Ababa, Ethiopia", "Bole Sub-City, Woreda 03"],
    color: "text-orange-500",
    hoverIcon: "group-hover:text-orange-500"
  },
  {
    icon: Phone,
    title: "Phone",
    lines: ["+251 91 107 9215", "+251 91 123 4567"],
    color: "text-blue-500",
    hoverIcon: "group-hover:text-blue-500"
  },
  {
    icon: Mail,
    title: "Email",
    lines: ["info@kumacon.com", "projects@kumacon.com"],
    color: "text-cyan-500",
    hoverIcon: "group-hover:text-cyan-500"
  },
];

const ContactPage = () => {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 transition-colors duration-300 font-sans">
      
      {/* CSS FOR SHIMMER ANIMATION */}
      <style>{`
        @keyframes shine {
          0% { background-position: 200% center; }
          100% { background-position: -200% center; }
        }
        .premium-shimmer {
          background-size: 200% auto;
          animation: shine 3s linear infinite;
        }
      `}</style>

      {/* ================= HERO SECTION (Static & Clean) ================= */}
      <section className="relative h-[40vh] min-h-[400px] flex items-center justify-center overflow-hidden bg-slate-900">
        
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src={heroImage} 
            alt="Contact Us" 
            className="w-full h-full object-cover opacity-100" 
          />
          {/* Professional Dark Overlay */}
          <div className="absolute inset-0 bg-black/60"></div>
        </div>

        {/* Content */}
        <div className="container mx-auto px-4 lg:px-8 relative z-10 text-center">
          <RevealOnScroll>
            {/* Badge */}
            <div className="inline-block relative group mb-6">
              <div className="relative px-6 py-2 bg-black/40 backdrop-blur-md rounded-full border border-white/20 shadow-lg">
                <span className="font-heading font-bold text-xs md:text-sm uppercase tracking-[0.2em] text-white">
                  24/7 Support
                </span>
              </div>
            </div>

            <h1 className="font-serif text-4xl md:text-6xl font-extrabold text-white mb-4 tracking-tight leading-tight drop-shadow-xl">
              Get In <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Touch</span>
            </h1>

            <p className="text-lg text-slate-200 max-w-2xl mx-auto font-light leading-relaxed drop-shadow-md">
              We're here to answer your questions and discuss your project needs.
            </p>
          </RevealOnScroll>
        </div>
      </section>

      {/* ================= MAIN CONTENT ================= */}
      <section className="relative py-24 bg-white dark:bg-slate-950 transition-colors duration-300 overflow-hidden">
        
        {/* ❌ Background Grid Pattern REMOVED */}

        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="max-w-7xl mx-auto">
            
            {/* INFO CARDS GRID */}
            <div className="grid lg:grid-cols-3 gap-8 mb-12">
              {contactInfo.map((info, index) => (
                <PremiumInfoCard 
                  key={index} 
                  {...info} 
                  index={index} 
                />
              ))}
            </div>

            {/* WORKING HOURS CARD (Wide) */}
            <RevealOnScroll delay={300}>
              <div className="mb-20 group relative bg-white dark:bg-slate-900 rounded-2xl p-8 md:p-10 border border-slate-100 dark:border-slate-800 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden">
                
                {/* BLUE SLIDE UP ANIMATION */}
                <div className="absolute inset-0 bg-blue-900 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out origin-bottom z-0"></div>
                
                {/* Watermark */}
                <Clock className="absolute -bottom-8 -right-8 w-40 h-40 text-slate-100 dark:text-slate-800 opacity-60 transform rotate-12 group-hover:rotate-0 transition-transform duration-700 pointer-events-none group-hover:text-blue-800" />

                <div className="relative z-10 flex flex-col md:flex-row items-center gap-8 justify-center">
                  <div className="w-16 h-16 rounded-2xl bg-amber-50 dark:bg-amber-900/10 text-amber-600 dark:text-amber-400 flex items-center justify-center shadow-sm group-hover:bg-white group-hover:text-amber-500 transition-colors duration-300">
                    <Clock size={32} className="transform group-hover:rotate-12 transition-transform duration-300" />
                  </div>
                  <div className="text-center md:text-left">
                    <h3 className="font-serif text-2xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-white transition-colors">
                      Working Hours
                    </h3>
                    <p className="text-slate-600 dark:text-slate-400 text-lg group-hover:text-blue-100 transition-colors">
                      <span className="font-semibold text-slate-900 dark:text-white group-hover:text-white">Monday - Saturday:</span> 8:00 AM - 5:00 PM <br />
                      <span className="font-semibold text-slate-900 dark:text-white group-hover:text-white">Sunday:</span> Closed
                    </p>
                  </div>
                </div>
              </div>
            </RevealOnScroll>

            {/* CONTACT FORM COMPONENT (Assuming it handles its own styles, just wrapping it) */}
            <div className="relative">
              {/* Optional background for form area if needed, currently transparent to blend */}
              <Contact />
            </div>

          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

// --- PREMIUM INFO CARD COMPONENT ---
const PremiumInfoCard = ({ icon: Icon, title, lines, color, hoverIcon, index }: any) => {
  return (
    <RevealOnScroll key={index} delay={index * 100}>
      <div 
        className="
          group relative 
          bg-white dark:bg-slate-900 
          rounded-2xl p-8 
          border border-slate-100 dark:border-slate-800 
          shadow-md hover:shadow-xl hover:-translate-y-1 
          transition-all duration-300 ease-out 
          overflow-hidden 
          text-center
        "
      >
        {/* 1. BLUE SLIDE UP ANIMATION */}
        <div className="absolute inset-0 bg-blue-900 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out origin-bottom z-0"></div>
        
        {/* 2. WATERMARK ICON */}
        <Icon className="absolute -bottom-6 -right-6 w-24 h-24 text-slate-100 dark:text-slate-800 opacity-60 transform rotate-12 group-hover:rotate-0 transition-transform duration-700 ease-in-out pointer-events-none group-hover:text-blue-800" />

        {/* 3. CONTENT */}
        <div className="relative z-10 flex flex-col items-center">
          <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 bg-slate-50 dark:bg-slate-800 group-hover:bg-white transition-colors duration-300 shadow-sm ${color} ${hoverIcon}`}>
            <Icon size={32} className="transform group-hover:scale-110 transition-transform duration-300" />
          </div>

          <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white mb-4 group-hover:text-white transition-colors">
            {title}
          </h3>
          
          <div className="space-y-1">
            {lines.map((line: string, idx: number) => (
              <p key={idx} className="text-slate-600 dark:text-slate-400 leading-relaxed font-light group-hover:text-blue-100 transition-colors">
                {line}
              </p>
            ))}
          </div>
        </div>
      </div>
    </RevealOnScroll>
  );
};

export default ContactPage;