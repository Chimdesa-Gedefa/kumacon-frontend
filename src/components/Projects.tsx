import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import RevealOnScroll from "./RevealOnScroll";
import { 
  ArrowRight, MapPin, Building2, Truck, Droplets, Zap, Pickaxe 
} from "lucide-react";

// Helper to categorize
const CATEGORY_TABS = ["All", "Buildings", "Roads", "Water Works", "Drainage", "Electro-Mech"];

const Projects = () => {
  const [projects, setProjects] = useState<any[]>([]);
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/projects");
        setProjects(res.data);
      } catch (err) { console.error(err); }
    };
    fetch();
  }, []);

  // Filter Logic matching Backend Category strings
  const filtered = activeCategory === "All" ? projects : projects.filter(p => {
    if(activeCategory === "Buildings") return p.category === "Building Construction";
    if(activeCategory === "Roads") return p.category === "Road & Bridge";
    if(activeCategory === "Water Works") return p.category === "Water Projects & Ponds";
    if(activeCategory === "Drainage") return p.category === "Urban Drainage & Flood Protection";
    if(activeCategory === "Electro-Mech") return p.category === "Sanitary & Electrical";
    return true;
  });

  return (
    <section className="py-16 bg-white dark:bg-slate-950 font-['Astronomus']">
      <div className="container mx-auto px-4 lg:px-8">
        
        {/* HEADER */}
        <RevealOnScroll>
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-4xl md:text-5xl font-serif text-blue-900 dark:text-white mb-6">
              Featured <span className="text-amber-500">Projects</span>
            </h2>
            <p className="text-slate-600 dark:text-slate-300 text-lg font-light">
              Explore our portfolio of successfully completed projects managed by our team.
            </p>
          </div>
        </RevealOnScroll>

        {/* FILTERS */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
            {CATEGORY_TABS.map(tab => (
                <button
                    key={tab}
                    onClick={() => setActiveCategory(tab)}
                    className={`px-6 py-2 rounded-full text-sm font-bold transition-all border ${
                        activeCategory === tab 
                        ? "bg-amber-500 text-white border-amber-500 shadow-lg" 
                        : "bg-white text-slate-600 border-slate-200 hover:border-amber-500 hover:text-amber-500"
                    }`}
                >
                    {tab}
                </button>
            ))}
        </div>

        {/* GRID */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((project, index) => (
                <RevealOnScroll key={project.id} delay={index * 100}>
                    <Link to="/projects" className="group relative flex flex-col h-full bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 overflow-hidden">
                        
                        {/* Image */}
                        <div className="h-56 overflow-hidden relative">
                             <div className="absolute inset-0 bg-blue-900/20 group-hover:bg-transparent transition-colors z-10"></div>
                             {project.image_url ? (
                                <img src={`http://localhost:5000${project.image_url}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={project.title} />
                             ) : (
                                <div className="w-full h-full bg-slate-100 flex items-center justify-center text-slate-400"><Building2 size={48}/></div>
                             )}
                             <span className="absolute top-4 right-4 z-20 px-3 py-1 bg-white/90 backdrop-blur text-blue-900 text-xs font-bold rounded-full shadow-sm">
                                {project.category}
                             </span>
                        </div>

                        {/* Content */}
                        <div className="p-6 flex flex-col flex-grow">
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{project.title}</h3>
                            <p className="text-slate-600 dark:text-slate-400 text-sm line-clamp-3 mb-4 flex-grow">{project.description}</p>
                            
                            <div className="pt-4 border-t border-slate-100 flex justify-between items-center mt-auto">
                                <div className="flex items-center gap-2 text-xs text-slate-500 font-bold">
                                    <MapPin size={14} className="text-amber-500"/> {project.location}
                                </div>
                                <span className="flex items-center gap-1 text-sm font-bold text-blue-600 group-hover:translate-x-1 transition-transform">
                                    View <ArrowRight size={14} />
                                </span>
                            </div>
                        </div>
                    </Link>
                </RevealOnScroll>
            ))}
        </div>

      </div>
    </section>
  );
};

export default Projects;