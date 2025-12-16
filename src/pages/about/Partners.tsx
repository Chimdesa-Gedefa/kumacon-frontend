import React, { useEffect, useState } from "react";
import axios from "axios";
import RevealOnScroll from "@/components/RevealOnScroll";
import { Quote, CheckCircle2 } from "lucide-react";
import heroImage from "@/assets/project2.jpg";

const Partners = () => {
  const [partners, setPartners] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  
  const API_URL = "http://localhost:5000"; 

  // 1. FETCH DATA
  useEffect(() => {
    const fetchAll = async () => {
      try {
        const pRes = await axios.get(`${API_URL}/api/partners`);
        setPartners(pRes.data);
        
        const tRes = await axios.get(`${API_URL}/api/testimonials`);
        setTestimonials(tRes.data);
      } catch (err) { console.error(err); }
    };
    fetchAll();
  }, []);

  // 2. AUTO-ROTATE TESTIMONIALS
  useEffect(() => {
    if (testimonials.length === 0) return;
    const interval = setInterval(() => {
      handleNextTestimonial();
    }, 6000);
    return () => clearInterval(interval);
  }, [currentTestimonial, testimonials]);

  const handleNextTestimonial = () => {
    if (testimonials.length > 0) {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 font-['Astronomus'] transition-colors duration-300">
      
      {/* CSS FOR ANIMATIONS */}
      <style>{`
        /* 
           RIGHT TO LEFT ANIMATION 
        */
        @keyframes scrollRightToLeft { 
            0% { transform: translateX(100%); } 
            100% { transform: translateX(-100%); } 
        }
        
        .animate-scroll { 
            /* Adjust '25s' to change speed (lower = faster) */
            animation: scrollRightToLeft 25s linear infinite; 
            width: max-content; 
            display: flex;
        }
        
        .animate-scroll:hover { 
            animation-play-state: paused; 
        }

        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
            animation: fadeIn 0.8s ease-out forwards;
        }
      `}</style>

      {/* ================= HERO SECTION ================= */}
      <section className="relative h-[300px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={heroImage} alt="Partners" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-blue-900/80 dark:bg-slate-900/80 mix-blend-multiply"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10 text-center">
          <RevealOnScroll>
            <h2 className="text-4xl md:text-5xl font-serif text-white mb-6 drop-shadow-md">
              Trusted Partners in <span className="text-amber-500">Development</span>
            </h2>
            <p className="text-slate-100 max-w-2xl mx-auto space-y-6 text-lg leading-relaxed font-light opacity-90">
              Collaborating with industry leaders to build the future of infrastructure.
            </p>
          </RevealOnScroll>
        </div>
      </section>

      {/* ================= TESTIMONIALS SECTION ================= */}
      <section className="py-20 bg-white dark:bg-slate-950 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-gradient-to-b from-slate-50 to-transparent dark:from-slate-900 dark:to-slate-950 pointer-events-none"></div>
        
        <div className="text-center mb-12 relative z-10">
             <h3 className="text-2xl text-slate-800 dark:text-white font-serif">Testimonials</h3>
             <div className="w-12 h-1 bg-amber-500 mx-auto mt-3"></div>
        </div>

        <div className="max-w-4xl mx-auto px-6 relative z-10">
          {testimonials.length > 0 ? (
             <RevealOnScroll delay={200}>
              <div className="text-center">
                <div key={currentTestimonial} className="animate-fade-in min-h-[200px] flex flex-col items-center">
                   <Quote className="text-blue-500/20 w-16 h-16 mb-6" />
                   <p className="text-slate-600 dark:text-slate-300 space-y-6 text-lg md:text-xl leading-relaxed font-light italic mb-8">
                     "{testimonials[currentTestimonial].text}"
                   </p>
                   <div className="flex flex-col items-center gap-1">
                     <h4 className="text-blue-900 dark:text-white font-bold text-lg flex items-center gap-2">
                       {testimonials[currentTestimonial].author}
                       <CheckCircle2 size={16} className="text-amber-500" />
                     </h4>
                     <p className="text-slate-500 dark:text-slate-400 text-sm tracking-wider uppercase">
                       {testimonials[currentTestimonial].role}
                       {testimonials[currentTestimonial].company && ` | ${testimonials[currentTestimonial].company}`}
                     </p>
                   </div>
                </div>
                <div className="flex justify-center gap-2 mt-10">
                    {testimonials.map((_, idx) => (
                      <button 
                        key={idx} 
                        onClick={() => setCurrentTestimonial(idx)} 
                        className={`h-1.5 rounded-full transition-all duration-300 ${idx === currentTestimonial ? 'bg-amber-500 w-8' : 'bg-slate-300 dark:bg-slate-700 w-2'}`} 
                      />
                    ))}
                </div>
              </div>
             </RevealOnScroll>
          ) : (
            <div className="text-center py-10">
                <p className="text-slate-600 dark:text-slate-300 font-light">Loading testimonials...</p>
            </div>
          )}
        </div>
      </section>

      {/* ================= PARTNERS CAROUSEL (Right to Left) ================= */}
      <section className="py-16 bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-full overflow-hidden px-4">
          
          <div className="text-center mb-12">
             <h3 className="text-2xl text-slate-800 dark:text-white font-serif">Our Partnersh</h3>
             <div className="w-12 h-1 bg-amber-500 mx-auto mt-3"></div>
          </div>

          {partners.length > 0 ? (
            <div className="relative w-full overflow-hidden py-4">
               {/* Side Gradients for smooth fade effect */}
               <div className="absolute top-0 left-0 h-full w-20 bg-gradient-to-r from-slate-50 dark:from-slate-900 to-transparent z-10 pointer-events-none"></div>
               <div className="absolute top-0 right-0 h-full w-20 bg-gradient-to-l from-slate-50 dark:from-slate-900 to-transparent z-10 pointer-events-none"></div>
               
               {/* 
                  ANIMATION CONTAINER 
               */}
               <div className="flex animate-scroll gap-16 items-center">
                {/* 
                   Using 'partners.map' directly.
                   Duplication removed as requested.
                */}
                {partners.map((p, i) => (
                  <div key={`${p.id}-${i}`} className="flex flex-col items-center gap-4 group cursor-pointer transition-transform duration-300 hover:scale-105 min-w-[120px]">
                    
                    <a href={p.website || "#"} target={p.website ? "_blank" : "_self"} rel="noreferrer"
                      className="
                        w-28 h-28 md:w-36 md:h-36 
                        bg-white 
                        rounded-none 
                        flex items-center justify-center p-2
                        shadow-md hover:shadow-xl border border-slate-200
                        transition-all duration-300
                      ">
                      {p.logo ? (
                        <img 
                            src={`${API_URL}${p.logo}`} 
                            alt={p.name} 
                            className="w-full h-full object-contain" 
                        />
                      ) : (
                        <span className="text-2xl font-bold text-slate-400">{p.name.charAt(0)}</span>
                      )}
                    </a>
                    
                    <p className="text-slate-500 dark:text-slate-400 text-sm font-medium tracking-wide group-hover:text-blue-500 transition-colors">
                        {p.name}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ) : (
             <p className="text-center text-slate-500">Connecting to partners...</p>
          )}
        </div>
      </section>
    </div>
  );
};

export default Partners;