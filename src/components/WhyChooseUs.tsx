import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import RevealOnScroll from "./RevealOnScroll"; 
import { getIcon } from "@/utils/iconMap"; 

const WhyChooseUs = () => {
  // State for Features (Cards)
  const [features, setFeatures] = useState<any[]>([]);
  // State for Stats (Numbers)
  const [stats, setStats] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [featuresRes, statsRes] = await Promise.all([
          axios.get("http://localhost:5000/api/why-choose"),
          axios.get("http://localhost:5000/api/stats") 
        ]);

        setFeatures(featuresRes.data);
        setStats(statsRes.data);
      } catch (err) {
        console.error("Failed to load data:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    // Applied Global Font 'Astronomus'
    <section id="why-choose-us" className="relative py-24 bg-slate-50 dark:bg-slate-900 transition-colors duration-300 overflow-hidden font-['Astronomus']">
      
      {/* Static Color Overlay (Consistent with Home Page) */}
      <div className="absolute inset-0 bg-blue-900/5 dark:bg-slate-950/50 pointer-events-none"></div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="max-w-7xl mx-auto">
          
          {/* --- HEADER --- */}
          <RevealOnScroll>
            <div className="text-center mb-16">
               
               {/* Heading Style Matches your Brand Guidelines */}
               <h2 className="text-4xl md:text-5xl font-serif text-blue-900 dark:text-white mb-6">
                   Why Choose <span className="text-amber-500">Us</span>
                </h2>
                
                {/* Brand Text Style Applied */}
                <p className="max-w-3xl mx-auto text-slate-600 dark:text-slate-300 space-y-6 text-lg leading-relaxed font-light">
                   We deliver excellence through proven expertise, ensuring every project meets the highest standards of safety and sustainability.
                </p>
            </div>
          </RevealOnScroll>

          {/* --- FEATURES GRID --- */}
          {loading ? (
             <div className="text-center py-20 text-slate-500 font-light">Loading features...</div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
              {features.map((feature, index) => (
                <RevealOnScroll key={feature.id || index} delay={index * 100}>
                  <ReasonCard {...feature} iconName={feature.icon} />
                </RevealOnScroll>
              ))}
            </div>
          )}

          {/* --- STATS SECTION --- */}
          {/* Removed complex animations for static professional look */}
          <RevealOnScroll delay={300}>
            <div className="relative mb-12">
               
               {/* Clean Container */}
               <div className="relative bg-white dark:bg-slate-950 rounded-2xl p-12 border border-slate-200 dark:border-slate-800 shadow-sm">
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-slate-100 dark:divide-slate-800">
                  {stats.length > 0 ? (
                    stats.map((stat, index) => (
                       <StatItem 
                          key={stat.id || index}
                          value={stat.value} 
                          label={stat.label} 
                          color={`text-${stat.color}-500`} 
                       />
                    ))
                  ) : (
                    <div className="col-span-4 text-center text-slate-400 font-light py-4">
                      {!loading && "No stats configured."}
                    </div>
                  )}
                </div>

              </div>
            </div>
          </RevealOnScroll>

          {/* --- CTA SECTION --- */}
           <div className="text-center mb-12">
            <Link to="/about/partners" className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 font-bold hover:text-amber-500 transition-colors">
              See More Details <ArrowRight size={18} />
            </Link>
          </div>
          
        </div>
      </div>
    </section>
  );
};

// --- SUB-COMPONENTS ---

const StatItem = ({ value, label, color }: { value: string, label: string, color: string }) => (
  <div className="text-center px-4">
    <div className={`text-4xl md:text-5xl font-heading font-bold mb-2 ${color} drop-shadow-sm`}>{value}</div>
    {/* Applied Brand Text Style to Label */}
    <div className="text-sm md:text-base font-light text-slate-600 dark:text-slate-300 uppercase tracking-widest">{label}</div>
  </div>
);

const ReasonCard = ({ iconName, color, title, description }: any) => {
  const Icon = getIcon(iconName);
  
  const themes: any = {
    amber:  { bg: "bg-amber-50 dark:bg-amber-900/10", text: "text-amber-600 dark:text-amber-400", hoverIcon: "text-amber-600" },
    blue:   { bg: "bg-blue-50 dark:bg-blue-900/10",   text: "text-blue-600 dark:text-blue-400",   hoverIcon: "text-blue-600" },
    orange: { bg: "bg-orange-50 dark:bg-orange-900/10", text: "text-orange-600 dark:text-orange-400", hoverIcon: "text-orange-600" },
    cyan:   { bg: "bg-cyan-50 dark:bg-cyan-900/10",   text: "text-cyan-600 dark:text-cyan-400",   hoverIcon: "text-cyan-600" },
    green:  { bg: "bg-emerald-50 dark:bg-emerald-900/10", text: "text-emerald-600 dark:text-emerald-400", hoverIcon: "text-emerald-600" },
    slate:  { bg: "bg-slate-100 dark:bg-slate-800",   text: "text-slate-600 dark:text-slate-400",   hoverIcon: "text-slate-600" },
  };
  const theme = themes[color] || themes.slate;

  return (
    <div className="group relative bg-white dark:bg-slate-950 rounded-2xl p-8 border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-xl overflow-hidden h-full flex flex-col">
      
      {/* 1. BLUE OVERLAY ANIMATION (From Services Component) */}
      <div className="absolute inset-0 bg-blue-900 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out origin-bottom z-0"></div>
      
      {/* 2. Background Icon (Faint) */}
      <Icon className={`absolute -bottom-6 -right-6 w-32 h-32 text-slate-100 dark:text-slate-900 group-hover:text-white/10 opacity-50 transform rotate-0 scale-75 group-hover:scale-100 transition-all duration-500 z-0`} />
      
      <div className="relative z-10 flex flex-col h-full">
        {/* Icon Box */}
        <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 ${theme.bg} ${theme.text} group-hover:bg-white group-hover:${theme.hoverIcon} transition-colors duration-300 shadow-sm`}>
          <Icon size={28} />
        </div>
        
        {/* Title */}
        <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 group-hover:text-white transition-colors duration-300">{title}</h3>
        
        {/* Description - Brand Text Style Applied */}
        <p className="text-slate-600 dark:text-slate-300 space-y-6 text-lg leading-relaxed font-light text-justify group-hover:text-blue-100 transition-colors duration-300">
          {description}
        </p>
      </div>
    </div>
  );
};

export default WhyChooseUs;