import React, { useState, useEffect } from "react";
import axios from "axios";
import RevealOnScroll from "@/components/RevealOnScroll";
import { Award, Users, Shield, Clock, CheckCircle, TrendingUp, Heart, Target, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion"; // ✅ Ensure this is installed: npm install framer-motion

// ✅ IMPORT HERO IMAGE
import heroImage from "@/assets/project-bridge.jpg"; 

// --- STATIC REASONS DATA ---
const reasons = [
  { icon: Award, title: "Quality & Reliability", description: "Certified materials and strict quality controls.", color: "text-amber-500", hoverIcon: "group-hover:text-amber-500" },
  { icon: Users, title: "Expert Engineers", description: "5+ skilled engineers with decades of experience.", color: "text-blue-500", hoverIcon: "group-hover:text-blue-500" },
  { icon: TrendingUp, title: "Advanced Technology", description: "Modern equipment and advanced building tech.", color: "text-cyan-500", hoverIcon: "group-hover:text-cyan-500" },
  { icon: Clock, title: "Timely Delivery", description: "95% on-time completion rate.", color: "text-green-500", hoverIcon: "group-hover:text-green-500" },
  { icon: Shield, title: "Safety First", description: "Zero-compromise safety standards.", color: "text-orange-500", hoverIcon: "group-hover:text-orange-500" },
  { icon: Heart, title: "Client-Centered", description: "Collaborative and transparent approach.", color: "text-red-500", hoverIcon: "group-hover:text-red-500" },
  { icon: Target, title: "Long-Term Partners", description: "Building trust for repeat business.", color: "text-yellow-500", hoverIcon: "group-hover:text-yellow-500" },
  { icon: CheckCircle, title: "Proven Track Record", description: "3+ years of successful project delivery.", color: "text-teal-500", hoverIcon: "group-hover:text-teal-500" },
];

const WhyUs = () => {
  const [partners, setPartners] = useState<any[]>([]);

  useEffect(() => {
    const fetchPartners = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/partners");
        setPartners(res.data);
      } catch (err) {
        console.error("Error fetching partners:", err);
      }
    };
    fetchPartners();
  }, []);

  // ✅ LOGIC: If DB is empty, use Placeholders so you can SEE the animation
  const displayPartners = partners.length > 0 ? partners : [
    { id: 1, name: "Partner 1", logo_url: "" },
    { id: 2, name: "Partner 2", logo_url: "" },
    { id: 3, name: "Partner 3", logo_url: "" },
    { id: 4, name: "Partner 4", logo_url: "" },
    { id: 5, name: "Partner 5", logo_url: "" },
  ];

  // ✅ LOGIC: Duplicate exactly ONCE. 
  // We animate x from 0% to -50%. Since the array is doubled, -50% is exactly the end of the first set.
  // This creates a seamless loop.
  const carouselData = [...displayPartners, ...displayPartners];

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 transition-colors duration-300 font-sans">
      
      {/* SHIMMER CSS */}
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

      {/* HERO SECTION */}
      <section className="relative h-[40vh] min-h-[400px] flex items-center justify-center overflow-hidden bg-slate-900">
        <div className="absolute inset-0 z-0">
          <img src={heroImage} alt="Why Choose KUMACON" className="w-full h-full object-cover opacity-100" />
          <div className="absolute inset-0 bg-black/60"></div>
        </div>
        <div className="container mx-auto px-4 lg:px-8 relative z-10 text-center">
          <RevealOnScroll>
            <div className="inline-block relative group mb-6">
              <div className="relative px-6 py-2 bg-black/40 backdrop-blur-md rounded-full border border-white/20 shadow-lg">
                <span className="font-heading font-bold text-xs md:text-sm uppercase tracking-[0.2em] text-white">Our Advantage</span>
              </div>
            </div>
            <h1 className="font-serif text-4xl md:text-6xl font-extrabold text-white mb-4 tracking-tight leading-tight drop-shadow-xl">
              Why Choose <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-400">KUMACON?</span>
            </h1>
          </RevealOnScroll>
        </div>
      </section>

      {/* REASONS GRID */}
      <section className="py-24 bg-white dark:bg-slate-950 overflow-hidden">
        <div className="container mx-auto px-4 lg:px-8">
           <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8 mb-20">
              {reasons.map((reason, index) => (
                <RevealOnScroll key={index} delay={index * 100}>
                  <div className="group relative bg-white dark:bg-slate-900 rounded-2xl p-8 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-2xl hover:-translate-y-2 overflow-hidden transition-all duration-300">
                    <div className="absolute inset-0 bg-blue-900 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out origin-bottom z-0"></div>
                    {React.cloneElement(<reason.icon />, { className: "absolute -bottom-6 -right-6 w-32 h-32 text-slate-100 dark:text-slate-800 group-hover:text-blue-800 opacity-20 transform rotate-12 scale-50 group-hover:scale-110 transition-all duration-500 z-0" })}
                    <div className="relative z-10 flex items-start gap-5">
                      <div className={`w-14 h-14 rounded-xl flex items-center justify-center shrink-0 bg-slate-50 dark:bg-slate-800 group-hover:bg-white transition-colors duration-300 shadow-sm ${reason.color} ${reason.hoverIcon}`}>
                        {React.cloneElement(<reason.icon />, { size: 28 })}
                      </div>
                      <div>
                        <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-white transition-colors">{reason.title}</h3>
                        <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm group-hover:text-blue-100 transition-colors">{reason.description}</p>
                      </div>
                    </div>
                  </div>
                </RevealOnScroll>
              ))}
            </div>
        </div>
      </section>

      
      {/* CTA SECTION */}
      <section className="py-16 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4 text-center">
            <Link to="/contact">
               <button className="bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold px-10 py-4 rounded-xl shadow-lg hover:scale-105 transition-transform">
                  Start Your Project
               </button>
            </Link>
        </div>
      </section>

    </div>
  );
};

export default WhyUs;