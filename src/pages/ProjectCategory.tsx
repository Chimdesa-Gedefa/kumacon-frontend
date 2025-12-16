import React, { useEffect, useState } from "react";
import axios from "axios";
import Footer from "@/components/Footer";
import RevealOnScroll from "@/components/RevealOnScroll"; 
import { MapPin, Calendar, Building2 } from "lucide-react";
import heroImage from "@/assets/projects.jpg"; 

interface ProjectCategoryProps {
  category: string;
  title: string;
  description: string;
}

const ProjectCategory: React.FC<ProjectCategoryProps> = ({ category, title, description }) => {
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    const fetchProjects = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/projects");
        // Filter logic: Exact Category match OR Title keyword search
        const filtered = res.data.filter((p: any) => 
             p.category === category || p.title.toLowerCase().includes(title.split(' ')[0].toLowerCase())
        );
        setProjects(filtered);
      } catch (err) { console.error(err); } 
      finally { setLoading(false); }
    };
    fetchProjects();
  }, [category, title]);

  return (
    // ✅ BRANDING: Font Family
    <div className="min-h-screen bg-white dark:bg-slate-950 transition-colors duration-300 font-['Astronomus']">
      
      {/* ✅ BRANDING: Smaller Static Hero (350px) */}
      <section className="relative h-[350px] flex items-center justify-center overflow-hidden bg-slate-900">
        <div className="absolute inset-0 z-0">
          <img src={heroImage} alt={title} className="w-full h-full object-cover opacity-100" />
          <div className="absolute inset-0 bg-blue-950/70"></div>
        </div>
        <div className="container relative z-10 text-center">
            {/* ✅ BRANDING: Heading Style */}
            <h1 className="text-4xl md:text-5xl font-serif text-white mb-6">{title}</h1>
            <div className="w-24 h-1 bg-amber-500 mx-auto rounded-full"></div>
        </div>
      </section>

      {/* ✅ BRANDING: Intro Text (Justified, Light, Slate-600) */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-4xl text-center">
           <p className="text-slate-600 dark:text-slate-300 space-y-6 text-lg leading-relaxed font-light text-justify">
             {description}
           </p>
        </div>
      </section>

      {/* PROJECTS GRID */}
      <section className="pb-24 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
          <div className="grid gap-12">
            {loading ? <p className="text-center">Loading...</p> : projects.length === 0 ? (
                <div className="text-center py-20 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-dashed">
                    <h3 className="text-xl font-bold text-slate-400">No Projects Yet</h3>
                    <p className="text-slate-500 mt-2">Check back soon for updates.</p>
                </div>
            ) : (
              projects.map((p, i) => (
                <RevealOnScroll key={p.id} delay={i * 100}>
                  <div className="group relative bg-white dark:bg-slate-900 rounded-xl p-8 md:p-10 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden">
                    {/* ✅ BRANDING: Blue Overlay Animation */}
                    <div className="absolute inset-0 bg-blue-900 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out origin-bottom z-0"></div>
                    
                    <div className="relative z-10 grid md:grid-cols-[250px_1fr] gap-8 items-start">
                      <div className="shrink-0">
                         {p.image_url ? (
                            <img src={`http://localhost:5000${p.image_url}`} className="h-48 w-full object-cover rounded-xl shadow-sm bg-slate-100" />
                         ) : (
                            <div className="h-48 w-full rounded-xl bg-slate-100 flex items-center justify-center"><Building2 size={40} className="text-slate-300"/></div>
                         )}
                      </div>
                      <div className="flex flex-col h-full justify-center">
                        <span className="text-xs font-bold uppercase tracking-wider bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 w-fit px-3 py-1 rounded mb-4 group-hover:bg-white/20 group-hover:text-white transition-colors">{p.category}</span>
                        <h2 className="font-serif text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-4 group-hover:text-white transition-colors">{p.title}</h2>
                        
                        <div className="flex gap-6 text-sm text-slate-500 dark:text-slate-400 mb-6 group-hover:text-blue-200 transition-colors">
                            <span className="flex items-center gap-2"><MapPin size={16} className="text-amber-500 group-hover:text-white"/> {p.location}</span>
                            <span className="flex items-center gap-2"><Calendar size={16} className="text-amber-500 group-hover:text-white"/> {p.date_text}</span>
                        </div>
                        {/* ✅ BRANDING: Body Text */}
                        <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed font-light text-justify group-hover:text-blue-100 transition-colors">{p.description}</p>
                      </div>
                    </div>
                  </div>
                </RevealOnScroll>
              ))
            )}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default ProjectCategory;