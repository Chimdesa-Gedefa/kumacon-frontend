import React from "react";
import RevealOnScroll from "@/components/RevealOnScroll"; 
import {
  Award,
  Target,
  Heart,
  CheckCircle,
  Clock,
  Zap,
  Shield,
} from "lucide-react";

// ✅ IMPORT IMAGES
import teamImage from "@/assets/team-engineers.jpg";
import heroImage from "@/assets/project-bridge.jpg"; 

const AboutUs = () => {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 transition-colors duration-300 font-sans">
      
      {/* CSS FOR SHIMMER ANIMATION (Kept for Badges/Cards only) */}
      <style>{`
        @keyframes shine {
          0% { background-position: 200% center; }
          100% { background-position: -200% center; }
        }
        .premium-shimmer {
          background-size: 200% auto;
          animation: shine 3s linear infinite;
        }
        /* Removed float/parallax animations for the hero to keep it "zero overlay animation" */
      `}</style>

      {/* ================= HERO SECTION (Reduced Height & Static) ================= */}
      {/* Changed h-[70vh] to h-[40vh] (approx 1/2 size) */}
      <section className="relative h-[40vh] min-h-[400px] flex items-center justify-center overflow-hidden bg-slate-900">
        
        {/* BACKGROUND IMAGE (Static - No Animation) */}
        <div className="absolute inset-0 z-0">
          <img 
            src={heroImage} 
            alt="KUMACON Infrastructure" 
            className="w-full h-full object-cover opacity-100"
          />
          {/* Clear, Static Dark Overlay for Text Readability */}
          <div className="absolute inset-0 bg-slate-900/70 mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 to-transparent"></div>
        </div>

        {/* HERO CONTENT */}
        <div className="container mx-auto px-4 lg:px-8 relative z-10 text-center">
          <RevealOnScroll>
            
            {/* Badge */}
            <div className="inline-block relative group mb-4">
              <div className="relative px-6 py-2 bg-slate-900/60 backdrop-blur-md rounded-full border border-white/20 shadow-lg">
                <span className="
                  font-heading font-bold text-xs md:text-sm uppercase tracking-[0.2em]
                  bg-gradient-to-r from-orange-400 via-amber-200 to-orange-400
                  bg-clip-text text-transparent
                  premium-shimmer
                ">
                  Est. 2015 — Excellence in Engineering
                </span>
              </div>
            </div>

            {/* Main Title */}
            <h1 className="font-serif text-4xl md:text-6xl font-extrabold text-white mb-4 tracking-tight leading-tight drop-shadow-xl">
              Building Ethiopia's <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-400">
                Future Together
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg text-slate-200 max-w-2xl mx-auto font-light leading-relaxed drop-shadow-md">
              Excellence in Construction, Engineering, and Water Infrastructure.
            </p>
          </RevealOnScroll>
        </div>
      </section>

      

      {/* ================= WHO WE ARE ================= */}
      <section className="py-24 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            
            {/* LEFT TEXT */}
            <div className="space-y-8">
              <RevealOnScroll>
                <div className="inline-block relative group mb-4">
                  <div className="absolute -inset-1 bg-gradient-to-r from-orange-400 to-amber-400 rounded-full blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
                  <div className="relative px-6 py-2 bg-white dark:bg-slate-900 backdrop-blur-md rounded-full border border-slate-200 dark:border-slate-700 shadow-sm">
                    <span className="font-heading font-bold text-xs md:text-sm uppercase tracking-[0.2em] bg-gradient-to-r from-orange-600 via-amber-400 to-orange-600 dark:from-orange-400 dark:via-yellow-200 dark:to-orange-400 bg-clip-text text-transparent premium-shimmer">
                      Who We Are
                    </span>
                  </div>
                </div>

                <h2 className="text-4xl md:text-5xl font-serif text-blue-900 dark:text-white mb-6">
                  Trusted Partners in <span className="text-amber-500">Development</span>
                </h2>
              </RevealOnScroll>

              <RevealOnScroll delay={100}>
                <div className="text-slate-600 dark:text-slate-300 space-y-6 text-lg leading-relaxed font-light">
                  <p>
                    KUMACON Construction One Member PLC is a premier engineering and
                    construction firm based in Addis Ababa, committed to developing high-quality
                    infrastructure throughout Ethiopia. With a strong reputation for innovation,
                    integrity, and excellence, our experienced team delivers modern construction
                    solutions that meet the nation's growing needs.
                  </p>

                 

                  <div className="flex flex-wrap gap-3 pt-4">
                    {["Building Construction", "Roads & Bridges", "Water Infrastructure", "Urban Drainage"].map((tag, i) => (
                      <span key={i} className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-sm font-bold uppercase tracking-wider rounded-full border border-slate-200 dark:border-slate-700">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </RevealOnScroll>
            </div>

            {/* RIGHT IMAGE */}
            <RevealOnScroll delay={200}>
              <div className="relative group">
                <div className="absolute -inset-4 bg-gradient-to-r from-orange-500 to-amber-500 rounded-2xl opacity-20 group-hover:opacity-30 blur-lg transition-opacity" />
                <img
                  src={teamImage}
                  alt="KUMACON Team"
                  className="relative rounded-2xl shadow-2xl w-full h-[500px] object-cover border-4 border-white dark:border-slate-800 transform group-hover:scale-[1.02] transition-transform duration-500"
                />
                
                <div className="absolute -bottom-6 -left-6 bg-white dark:bg-slate-900 p-6 rounded-xl shadow-xl max-w-xs border-l-4 border-orange-500 hidden md:block">
                  <p className="italic text-slate-600 dark:text-slate-400 text-sm font-medium">
                    "Our strength lies in our people and our unwavering commitment to engineering precision."
                  </p>
                </div>
              </div>
            </RevealOnScroll>

          </div>
        </div>
      </section>

      {/* ================= VISION & MISSION ================= */}
      <section className="py-24 bg-slate-50 dark:bg-slate-900 overflow-hidden">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            
            <RevealOnScroll delay={0}>
              <div className="group relative bg-white dark:bg-slate-950 p-10 rounded-3xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 h-full">
                <div className="absolute inset-0 bg-blue-900 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out origin-bottom z-0"></div>
                <div className="relative z-10">
                  <div className="w-16 h-16 bg-blue-50 dark:bg-blue-900/20 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-white transition-colors duration-300">
                    <Target size={32} className="text-blue-600 dark:text-blue-400 group-hover:text-blue-900" />
                  </div>
                  <h3 className="font-serif text-3xl font-bold text-slate-900 dark:text-white mb-4 group-hover:text-white transition-colors">Our Vision</h3>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-lg group-hover:text-blue-100 transition-colors">
                    To be the leading construction firm recognized for engineering excellence and sustainable practices across Ethiopia and beyond.
                  </p>
                </div>
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={200}>
              <div className="group relative bg-white dark:bg-slate-900 p-10 rounded-3xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 h-full">
                <div className="absolute inset-0 bg-blue-900 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out origin-bottom z-0"></div>
                <div className="relative z-10">
                  <div className="w-16 h-16 bg-orange-50 dark:bg-orange-900/20 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-white transition-colors duration-300">
                    <Award size={32} className="text-orange-600 dark:text-orange-400 group-hover:text-blue-900" />
                  </div>
                  <h3 className="font-serif text-3xl font-bold text-slate-900 dark:text-white mb-4 group-hover:text-white transition-colors">Our Mission</h3>
                  <ul className="space-y-4 text-slate-600 dark:text-slate-400 group-hover:text-blue-100 transition-colors text-lg">
                    <li className="flex items-start gap-3">
                      <CheckCircle className="w-6 h-6 text-orange-500 group-hover:text-white mt-1 shrink-0 transition-colors" />
                      <span>Deliver world-class construction and engineering solutions.</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="w-6 h-6 text-orange-500 group-hover:text-white mt-1 shrink-0 transition-colors" />
                      <span>Exceed client expectations through innovation and quality.</span>
                    </li>
                  </ul>
                </div>
              </div>
            </RevealOnScroll>

          </div>
        </div>
      </section>

      {/* ================= CORE VALUES ================= */}
      <section className="py-24 bg-white dark:bg-slate-950 overflow-hidden">
        <div className="container mx-auto px-4 lg:px-8">
          
          <RevealOnScroll>
            <div className="text-center mb-20">
              <div className="inline-block relative group mb-6">
                <div className="absolute -inset-1 bg-gradient-to-r from-orange-400 to-amber-400 rounded-full blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
                <div className="relative px-6 py-2 bg-white dark:bg-slate-900 backdrop-blur-md rounded-full border border-slate-200 dark:border-slate-700 shadow-sm">
                  <span className="font-heading font-bold text-xs md:text-sm uppercase tracking-[0.2em] bg-gradient-to-r from-orange-600 via-amber-400 to-orange-600 dark:from-orange-400 dark:via-yellow-200 dark:to-orange-400 bg-clip-text text-transparent premium-shimmer">
                    Our Principles
                  </span>
                </div>
              </div>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mt-2 mb-6">
                Core <span className="text-amber-500">Values</span>
              </h2>
              <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                The principles that guide every decision we make at KUMACON.
              </p>
            </div>
          </RevealOnScroll>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Heart, title: "Integrity", desc: "Honest and transparent in all our dealings.", color: "text-red-500" },
              { icon: Shield, title: "Safety", desc: "Zero-compromise approach to worker and site safety.", color: "text-blue-500" },
              { icon: Award, title: "Professionalism", desc: "Excellence in every aspect of our work.", color: "text-amber-500" },
              { icon: Target, title: "Quality", desc: "Uncompromising standards in materials and execution.", color: "text-orange-500" },
              { icon: Zap, title: "Innovation", desc: "Embracing modern technology and methods.", color: "text-yellow-500" },
              { icon: Clock, title: "Timely Delivery", desc: "Commitment to project schedules and deadlines.", color: "text-green-500" }
            ].map((value, index) => (
              <RevealOnScroll key={index} delay={index * 100}>
                <div className="group relative bg-white dark:bg-slate-900 rounded-2xl p-8 shadow-sm border border-slate-100 dark:border-slate-800 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 overflow-hidden h-full">
                  <div className="absolute inset-0 bg-blue-900 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out origin-bottom z-0"></div>
                  {React.cloneElement(<value.icon />, { className: "absolute -bottom-6 -right-6 w-32 h-32 text-slate-100 dark:text-slate-800 group-hover:text-blue-800 opacity-20 transform rotate-12 scale-50 group-hover:scale-110 transition-all duration-500 z-0" })}
                  <div className="relative z-10">
                    <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 bg-slate-50 dark:bg-slate-800 group-hover:bg-white transition-colors duration-300 shadow-sm`}>
                      {React.cloneElement(<value.icon />, { size: 28, className: `${value.color} group-hover:scale-110 transition-transform duration-300` })}
                    </div>
                    <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-white transition-colors">
                      {value.title}
                    </h3>
                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed group-hover:text-blue-100 transition-colors">
                      {value.desc}
                    </p>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};

export default AboutUs;

// --- Helper Component ---
const StatItem = ({ number, label, color }) => (
  <div className="text-center group cursor-default">
    <div className={`text-4xl md:text-5xl font-extrabold ${color} mb-2 group-hover:scale-110 transition-transform duration-300 font-heading`}>
      {number}
    </div>
    <div className="text-sm font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wide">
      {label}
    </div>
  </div>
);