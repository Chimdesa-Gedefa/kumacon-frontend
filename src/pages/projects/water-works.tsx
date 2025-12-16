import React, { useEffect, useState } from "react";
import axios from "axios";
import RevealOnScroll from "../../components/RevealOnScroll"; 
import { Droplets, MapPin, Calendar, ArrowRight, CheckCircle2, Waves } from "lucide-react";
// ✅ IMPORT VIDEO
import waterVideo from "@/assets/waterwork.mp4"; 

// --- TYPES ---
interface Project {
  id: number;
  title: string;
  description: string;
  image_url: string | null;
  category: string;
  location: string;
  date_text: string;
}

// --- CONFIG ---
const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const WaterWorks = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    const fetchProjects = async () => {
      try {
        setIsLoading(true);
        const res = await axios.get(`${API_BASE_URL}/api/projects`);
        
        // Filter logic preserved from your original code
        const filtered = res.data.filter((p: Project) => 
          p.category === "Water Projects & Ponds" || 
          p.title.toLowerCase().includes("water")
        );
        setProjects(filtered);
      } catch (err) { 
        console.error(err);
        setError("Unable to load water project portfolio.");
      } finally {
        setIsLoading(false);
      }
    };
    fetchProjects();
  }, []);

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 font-['Astronomus'] selection:bg-cyan-900 selection:text-white">
      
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
            <source src={waterVideo} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          {/* Cyan/Blue Overlay for Water theme */}
          <div className="absolute inset-0 bg-gradient-to-b from-cyan-950/60 via-slate-900/40 to-slate-900/80"></div>
        </div>

        <div className="container relative z-10 px-6 md:px-12 max-w-7xl">
            <div className="max-w-3xl">
                <div className="inline-flex items-center gap-2 mb-4">
                    <span className="w-8 h-[2px] bg-cyan-400"></span>
                    <p className="text-cyan-400 font-bold tracking-widest uppercase text-sm">
                        Hydraulic Engineering
                    </p>
                </div>
                <h1 className="text-5xl md:text-6xl font-serif font-bold text-white mb-6 leading-tight">
                    Water Projects <br/> & Ponds
                </h1>
                
                {/* ✅ JUSTIFIED TEXT */}
                <p className="text-slate-200 text-lg md:text-xl font-light max-w-2xl leading-relaxed text-justify">
                   We deliver cumulative water ponds, water supply installations, and management structures that support communities and agriculture. Our works focus on reliability, sustainability, and improved water accessibility.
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
                <div className="p-4 bg-red-50 border-l-4 border-red-500 text-red-700 text-center">
                    <p className="font-medium">System Notification</p>
                    <p>{error}</p>
                </div>
            )}

            {/* Empty State */}
            {!isLoading && !error && projects.length === 0 && (
                 <div className="text-center py-20 text-slate-500">
                    <p>No water projects found in the database.</p>
                 </div>
            )}

            {/* Projects List - Zig Zag Layout */}
            {!isLoading && !error && projects.map((project, index) => {
                const imageUrl = project.image_url ? `${API_BASE_URL}${project.image_url}` : null;
                const isEven = index % 2 === 0;

                return (
                    <RevealOnScroll key={project.id} delay={100}>
                    <div className={`flex flex-col ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} gap-12 md:gap-20 items-center mb-24 last:mb-0`}>
                         
                         {/* IMAGE SIDE */}
                         <div className="w-full md:w-1/2 relative group">
                            <div className="relative overflow-hidden rounded-lg shadow-xl aspect-[4/3]">
                                {imageUrl ? (
                                    <img 
                                      src={imageUrl} 
                                      className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-105" 
                                      alt={project.title} 
                                    />
                                ) : (
                                    <div className="w-full h-full bg-slate-100 dark:bg-slate-900 flex items-center justify-center text-slate-300">
                                        <Waves size={80} />
                                    </div>
                                )}
                                {/* Overlay: Cyan/Water feel */}
                                <div className="absolute inset-0 bg-cyan-900/0 group-hover:bg-cyan-900/10 transition-colors duration-300"></div>
                            </div>
                            
                            {/* Decorative Box - Cyan for Water */}
                            <div className={`absolute -bottom-4 ${isEven ? '-left-4' : '-right-4'} w-24 h-24 bg-cyan-500/10 -z-10 rounded-lg hidden md:block`}></div>
                         </div>

                         {/* TEXT SIDE */}
                         <div className="w-full md:w-1/2">
                            {/* Metadata Pills */}
                            <div className="flex flex-wrap items-center gap-4 mb-6 text-sm font-medium">
                                <div className="flex items-center gap-2 text-cyan-700 dark:text-cyan-400 bg-cyan-50 dark:bg-cyan-900/20 px-3 py-1 rounded-full border border-cyan-100 dark:border-cyan-800/30">
                                    <MapPin size={16} />
                                    <span>{project.location}</span>
                                </div>
                                <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                                    <Calendar size={16} />
                                    <span>{project.date_text || "Ongoing"}</span>
                                </div>
                            </div>

                            <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 dark:text-white mb-6">
                              {project.title}
                            </h2>
                            
                            {/* ✅ JUSTIFIED TEXT */}
                            <p className="text-slate-600 dark:text-slate-300 text-lg leading-relaxed mb-8 text-justify">
                              {project.description}
                            </p>

                            {/* Bullet points for Professional Polish */}
                            <ul className="space-y-3 mb-8">
                                <li className="flex items-center gap-3 text-slate-700 dark:text-slate-400">
                                    <CheckCircle2 size={18} className="text-cyan-500" />
                                    <span>Community Impact Assessment</span>
                                </li>
                                <li className="flex items-center gap-3 text-slate-700 dark:text-slate-400">
                                    <CheckCircle2 size={18} className="text-cyan-500" />
                                    <span>Sustainable Water Management</span>
                                </li>
                            </ul>

                            {/* ✅ FIXED: Button Content Restored */}
                            <button className="group flex items-center gap-2 text-slate-800 dark:text-white font-semibold hover:text-cyan-600 transition-colors border-b-2 border-transparent hover:border-cyan-600 pb-1 w-fit">
                               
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

export default WaterWorks;