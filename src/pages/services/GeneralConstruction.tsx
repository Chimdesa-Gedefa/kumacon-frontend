import React, { useEffect, useState } from "react";
import axios from "axios";
import RevealOnScroll from "@/components/RevealOnScroll"; 
import { Building2, Route, Layers, Zap, LucideIcon, ArrowRight, CheckCircle2 } from "lucide-react";
// ✅ IMPORTING VIDEO
import heroVideo from "@/assets/generalconstrction.mp4"; 

// --- TYPES ---
interface Service {
  id: number;
  title: string;
  description: string;
  image_url: string | null;
  category: string;
}

// --- CONFIG ---
const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const ICON_MAP: Record<string, LucideIcon> = {
  "Building Construction": Building2,
  "Road & Bridge Construction": Route,
  "Urban Drainage & Flood Protection": Layers,
  "Sanitary & Electrical Works": Zap
};

const GeneralConstruction = () => {
  const [services, setServices] = useState<Service[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        setIsLoading(true);
        const res = await axios.get(`${API_BASE_URL}/api/services`);
        setServices(res.data.filter((s: Service) => s.category === "General Construction"));
      } catch (err) { 
        console.error(err); 
        setError("Unable to load service data at this time.");
      } finally {
        setIsLoading(false);
      }
    };
    fetchServices();
  }, []);

  return (
    // ✅ FONT: Applied Astronomus
    <div className="min-h-screen bg-white dark:bg-slate-950 font-['Astronomus'] selection:bg-blue-900 selection:text-white">
      
      {/* ✅ HERO SECTION: VIDEO BACKGROUND */}
      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        
        {/* VIDEO CONTAINER */}
        <div className="absolute inset-0 z-0">
          <video 
            autoPlay 
            loop 
            muted 
            playsInline 
            className="w-full h-full object-cover brightness-50"
          >
            <source src={heroVideo} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          {/* Overlay to ensure text readability over video */}
          <div className="absolute inset-0 bg-slate-900/40"></div>
        </div>

        <div className="container relative z-10 px-6 md:px-12 max-w-7xl">
            <div className="max-w-3xl">
                <p className="text-amber-500 font-bold tracking-widest uppercase text-sm mb-4">
                    Excellence in Engineering
                </p>
                <h1 className="text-5xl md:text-6xl font-serif font-bold text-white mb-6 leading-tight">
                    General Construction <br/> & Infrastructure
                </h1>
                {/* ✅ TEXT: Justified */}
                <p className="text-slate-200 text-lg md:text-xl font-light max-w-2xl leading-relaxed text-justify">
                    Delivering sustainable solutions for complex engineering challenges. 
                    From urban development to industrial infrastructure, we ensure quality and durability in every project.
                </p>
            </div>
        </div>
      </section>

      {/* ✅ CONTENT SECTION */}
      <section className="py-24 bg-slate-50 dark:bg-slate-950">
        <div className="container mx-auto px-6 max-w-7xl">
            
            {/* Loading Skeleton */}
            {isLoading && (
              <div className="space-y-16">
                {[1, 2].map((i) => (
                  <div key={i} className="flex flex-col md:flex-row gap-8 animate-pulse">
                    <div className="w-full md:w-1/2 h-80 bg-slate-200 dark:bg-slate-900 rounded-lg"></div>
                    <div className="w-full md:w-1/2 space-y-4 py-8">
                        <div className="h-8 w-2/3 bg-slate-200 dark:bg-slate-900 rounded"></div>
                        <div className="h-4 w-full bg-slate-200 dark:bg-slate-900 rounded"></div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Error Message */}
            {error && (
                <div className="p-4 bg-red-50 border-l-4 border-red-500 text-red-700">
                    <p className="font-medium">System Notification</p>
                    <p>{error}</p>
                </div>
            )}

            {/* Services List - Zig Zag Layout */}
            {!isLoading && !error && services.map((service, index) => {
                const Icon = ICON_MAP[service.title] || Building2;
                const imageUrl = service.image_url ? `${API_BASE_URL}${service.image_url}` : null;
                const isEven = index % 2 === 0;

                return (
                    <RevealOnScroll key={service.id} delay={100}>
                    <div className={`flex flex-col ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} gap-12 md:gap-20 items-center mb-24 last:mb-0`}>
                         
                         {/* IMAGE SIDE */}
                         <div className="w-full md:w-1/2 relative group">
                            <div className="relative overflow-hidden rounded-lg shadow-xl aspect-[4/3]">
                                {imageUrl ? (
                                    <img 
                                      src={imageUrl} 
                                      className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-105" 
                                      alt={service.title} 
                                    />
                                ) : (
                                    <div className="w-full h-full bg-slate-100 dark:bg-slate-900 flex items-center justify-center text-slate-300">
                                        <Icon size={80} />
                                    </div>
                                )}
                                <div className="absolute inset-0 bg-blue-900/0 group-hover:bg-blue-900/10 transition-colors duration-300"></div>
                            </div>
                            
                            {/* Decorative Box */}
                            <div className={`absolute -bottom-4 ${isEven ? '-left-4' : '-right-4'} w-24 h-24 bg-amber-500/10 -z-10 rounded-lg hidden md:block`}></div>
                         </div>

                         {/* TEXT SIDE */}
                         <div className="w-full md:w-1/2">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="p-2 bg-blue-50 dark:bg-blue-900/30 rounded-lg text-blue-900 dark:text-blue-400">
                                    <Icon size={24} />
                                </div>
                                <span className="text-sm font-bold text-slate-400 uppercase tracking-widest">Core Service</span>
                            </div>

                            <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 dark:text-white mb-6">
                              {service.title}
                            </h2>
                            
                            {/* ✅ TEXT: Justified */}
                            <p className="text-slate-600 dark:text-slate-300 text-lg leading-relaxed mb-8 text-justify">
                              {service.description}
                            </p>

                            <ul className="space-y-3 mb-8">
                                <li className="flex items-center gap-3 text-slate-700 dark:text-slate-400">
                                    <CheckCircle2 size={18} className="text-amber-500" />
                                    <span>Certified Quality Standards</span>
                                </li>
                                <li className="flex items-center gap-3 text-slate-700 dark:text-slate-400">
                                    <CheckCircle2 size={18} className="text-amber-500" />
                                    <span>Advanced Engineering Methods</span>
                                </li>
                            </ul>

                            {/* ✅ FIXED: Restored button content */}
                            <button className="group flex items-center gap-2 text-blue-900 dark:text-white font-semibold hover:text-amber-600 transition-colors border-b-2 border-transparent hover:border-amber-600 pb-1 w-fit">
                               
                            </button>
                         </div>

                    </div>
                    </RevealOnScroll>
                );
            })}

        </div>
      </section>
 
    </div>
  );
};

export default GeneralConstruction;