import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
// ✅ FIXED: Must use "../../" to go up two folders to reach components
import RevealOnScroll from "../../components/RevealOnScroll"; 
import { 
  ArrowRight, 
  MapPin, 
  Building2, 
  Truck,     
  Droplets,  
  Zap,       
  Waves,
  Pickaxe
} from "lucide-react";

// --- Configuration ---
const CATEGORY_MAP: Record<string, string> = {
  "All": "All",
  "Buildings": "Building Construction",
  "Roads & Bridges": "Road & Bridge",
  "Water Works": "Water Projects & Ponds",
  "Drainage": "Urban Drainage & Flood Protection",
  "Electromechanical": "Sanitary & Electrical"
};

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/projects");
        setProjects(res.data);
      } catch (err) {
        console.error("Error fetching projects:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, []);

  const filteredProjects = activeCategory === "All" 
    ? projects 
    : projects.filter((p) => p.category === CATEGORY_MAP[activeCategory]);

  const getIcon = (cat: string) => {
    switch (cat) {
      case "Building Construction": return <Building2 className="w-8 h-8" />;
      case "Road & Bridge": return <Truck className="w-8 h-8" />;
      case "Water Projects & Ponds": return <Droplets className="w-8 h-8" />;
      case "Sanitary & Electrical": return <Zap className="w-8 h-8" />;
      case "Urban Drainage & Flood Protection": return <Waves className="w-8 h-8" />;
      default: return <Pickaxe className="w-8 h-8" />;
    }
  };

  // ✅ FIXED: These paths match exactly with the routes in App.tsx below
  const getPath = (cat: string) => {
    switch (cat) {
      case "Building Construction": return "/projects/buildings";
      case "Road & Bridge": return "/projects/road-bridge";
      case "Water Projects & Ponds": return "/projects/water-works";
      case "Urban Drainage & Flood Protection": return "/projects/drainage";
      case "Sanitary & Electrical": return "/projects/electromechanical";
      default: return "/projects";
    }
  };

  return (
    <section id="projects" className="relative py-16 bg-white dark:bg-slate-950 transition-colors duration-300 overflow-hidden min-h-screen">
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

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <RevealOnScroll>
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-4xl md:text-5xl font-serif text-blue-900 dark:text-white mb-6">
              Featured <span className="text-amber-500">Projects</span>
            </h2>
            <p className="text-slate-600 dark:text-slate-300 text-lg leading-relaxed font-light">
              Explore our portfolio managed directly from our HQ, showcasing excellence across all sectors.
            </p>
          </div>
        </RevealOnScroll>

        <RevealOnScroll delay={100}>
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {Object.keys(CATEGORY_MAP).map((label) => (
              <button
                key={label}
                onClick={() => setActiveCategory(label)}
                className={`
                  px-6 py-2.5 rounded-full font-medium text-sm transition-all duration-300 border
                  ${activeCategory === label
                    ? "bg-amber-500 border-amber-500 text-white shadow-md transform scale-105"
                    : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-amber-400 hover:text-amber-500"
                  }
                `}
              >
                {label}
              </button>
            ))}
          </div>
        </RevealOnScroll>

        {loading ? (
            <div className="text-center py-20"><div className="animate-spin w-10 h-10 border-4 border-amber-500 border-t-transparent rounded-full mx-auto"></div></div>
        ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.length === 0 ? (
                <div className="col-span-full text-center text-slate-500 py-10 bg-slate-50 dark:bg-slate-900 rounded-xl border border-dashed border-slate-300 dark:border-slate-700">
                    <p>No projects found in this category.</p>
                </div>
            ) : filteredProjects.map((project, index) => (
                <RevealOnScroll key={project.id} delay={index * 100}>
                <Link 
                    to={getPath(project.category)} 
                    className="group relative flex flex-col h-full bg-white dark:bg-slate-900 rounded-xl p-8 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-2xl hover:-translate-y-1 overflow-hidden transition-all duration-300"
                >
                    <div className="absolute inset-0 bg-blue-900 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out origin-bottom z-0"></div>
                    
                    {React.cloneElement(getIcon(project.category), { 
                      className: "absolute -bottom-6 -right-6 w-32 h-32 text-slate-100 dark:text-slate-800 group-hover:text-blue-800 opacity-20 transform rotate-12 scale-50 group-hover:scale-110 transition-all duration-500 z-0" 
                    })}
                    
                    <div className="relative z-10 flex flex-col h-full">
                      <div className="flex justify-between items-start mb-6">
                          <div className="p-3 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 group-hover:bg-white group-hover:text-amber-500 shadow-sm transition-colors duration-300">
                            {getIcon(project.category)}
                          </div>
                          <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 group-hover:bg-white/10 group-hover:text-blue-100 transition-colors duration-300">
                            {project.category === "Urban Drainage & Flood Protection" ? "Drainage" : project.category}
                          </span>
                      </div>

                      <div className="flex-grow">
                          <h3 className="text-xl font-heading font-bold text-slate-900 dark:text-white mb-3 group-hover:text-white transition-colors">
                            {project.title}
                          </h3>
                          {project.image_url && (
                             <div className="mb-4 h-40 w-full overflow-hidden rounded-lg">
                                <img 
                                  src={`http://localhost:5000${project.image_url}`} 
                                  alt={project.title} 
                                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                             </div>
                          )}
                          <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed font-light mb-6 group-hover:text-blue-100 transition-colors text-justify line-clamp-3">
                            {project.description}
                          </p>
                      </div>

                      <div className="pt-6 border-t border-slate-100 dark:border-slate-800 group-hover:border-white/10 flex items-center justify-between transition-colors">
                          <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-xs font-medium group-hover:text-blue-200 transition-colors">
                            <MapPin className="w-4 h-4 text-slate-400 group-hover:text-amber-400" />
                            {project.location || "Ethiopia"}
                          </div>
                          <div className="flex items-center gap-1 text-sm font-bold text-blue-600 dark:text-blue-400 group-hover:text-amber-400 transition-colors">
                            Details <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                          </div>
                      </div>
                    </div>
                </Link>
                </RevealOnScroll>
            ))}
            </div>
        )}
      </div>
    </section>
  );
};

export default Projects;