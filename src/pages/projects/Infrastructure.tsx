import React from "react";
import RevealOnScroll from "../../components/RevealOnScroll"; 
import { MapPin, Calendar, Coins } from "lucide-react";
import heroImage from "@/assets/project-tower.jpg";

// Project Data
const projects = [
  {
    title: "Addis Ababa Light Rail Support",
    location: "Addis Ababa",
    description: "Support infrastructure for light rail including stations, power systems, and access roads.",
    duration: "16 months",
    value: "75M ETB",
    status: "Completed",
    color: "text-cyan-500",
    hoverIcon: "group-hover:text-cyan-500"
  },
  {
    title: "Telecoms Network Infrastructure",
    location: "Multiple Regions",
    description: "Fiber optic network infrastructure and telecommunications support facilities.",
    duration: "14 months",
    value: "42M ETB",
    status: "Completed",
    color: "text-blue-500",
    hoverIcon: "group-hover:text-blue-500"
  },
  {
    title: "Power Distribution Network",
    location: "Oromia Region",
    description: "Electrical infrastructure and power distribution network expansion for rural areas.",
    duration: "18 months",
    value: "58M ETB",
    status: "Completed",
    color: "text-amber-500",
    hoverIcon: "group-hover:text-amber-500"
  },
];

const Infrastructure = () => {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 transition-colors duration-300 font-sans">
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

      <section className="relative h-[40vh] min-h-[400px] flex items-center justify-center overflow-hidden bg-slate-900">
        <div className="absolute inset-0 z-0">
          <img 
            src={heroImage} 
            alt="Infrastructure Projects" 
            className="w-full h-full object-cover opacity-100" 
          />
          <div className="absolute inset-0 bg-black/60"></div>
        </div>

        <div className="container mx-auto px-4 lg:px-8 relative z-10 text-center">
          <RevealOnScroll>
            <div className="inline-block relative group mb-6">
              <div className="relative px-6 py-2 bg-black/40 backdrop-blur-md rounded-full border border-white/20 shadow-lg">
                <span className="font-heading font-bold text-xs md:text-sm uppercase tracking-[0.2em] text-white">
                  Development
                </span>
              </div>
            </div>

            <h1 className="font-serif text-4xl md:text-6xl font-extrabold text-white mb-4 tracking-tight leading-tight drop-shadow-xl">
              Critical <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-blue-400">Infrastructure</span>
            </h1>

            <p className="text-lg text-slate-200 max-w-2xl mx-auto font-light leading-relaxed drop-shadow-md">
              Essential infrastructure development powering modern Ethiopia.
            </p>
          </RevealOnScroll>
        </div>
      </section>

      <section className="relative py-24 bg-white dark:bg-slate-950 transition-colors duration-300 overflow-hidden">
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="max-w-7xl mx-auto">
            <RevealOnScroll>
              <div className="mb-20 text-center">
                <h2 className="text-4xl md:text-5xl font-serif text-blue-900 dark:text-white mb-6">
                  Powering <span className="text-amber-500">Progress</span>
                </h2>
                <p className="text-slate-600 dark:text-slate-300 space-y-6 text-lg leading-relaxed font-light max-w-3xl mx-auto">
                  From telecom towers to power grids, our infrastructure projects are the backbone of modern development.
                </p>
              </div>
            </RevealOnScroll>

            <div className="grid gap-12">
              {projects.map((project, index) => (
                <PremiumProjectCard key={index} project={project} index={index} />
              ))}
            </div>
          </div>
        </div>
      </section>

  
    </div>
  );
};

const PremiumProjectCard = ({ project, index }: any) => {
  return (
    <RevealOnScroll key={index} delay={index * 100}>
      <div 
        className="
          group relative 
          bg-white dark:bg-slate-900 
          rounded-2xl p-8 md:p-10
          border border-slate-200 dark:border-slate-800
          shadow-sm hover:shadow-2xl hover:-translate-y-1
          overflow-hidden
          transition-all duration-300
        "
      >
        <div className="absolute inset-0 bg-blue-900 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out origin-bottom z-0"></div>

        <div className="relative z-10 grid md:grid-cols-[1fr_300px] gap-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 group-hover:bg-white/10 group-hover:text-blue-100 border border-slate-200 dark:border-slate-700 group-hover:border-white/20 transition-colors`}>
                {project.status}
              </span>
            </div>
            
            <h3 className="font-serif text-2xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-white transition-colors">
              {project.title}
            </h3>
            
            <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 mb-4 group-hover:text-blue-200 transition-colors">
              <MapPin size={16} className={`${project.color} group-hover:text-white`} />
              {project.location}
            </div>
            
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-lg font-light group-hover:text-blue-100 transition-colors">
              {project.description}
            </p>
          </div>

          <div className="flex flex-col gap-4 justify-center">
            
            <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl border border-slate-100 dark:border-slate-800 group-hover:bg-white/10 group-hover:border-white/10 transition-colors">
              <div className="text-xs text-slate-400 uppercase font-bold tracking-wider mb-1 flex items-center gap-2 group-hover:text-blue-200">
                <Calendar size={12} /> Duration
              </div>
              <div className="font-heading font-bold text-slate-700 dark:text-slate-200 text-lg group-hover:text-white">
                {project.duration}
              </div>
            </div>

            <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl border border-slate-100 dark:border-slate-800 group-hover:bg-white/10 group-hover:border-white/10 transition-colors">
              <div className="text-xs text-slate-400 uppercase font-bold tracking-wider mb-1 flex items-center gap-2 group-hover:text-blue-200">
                <Coins size={12} /> Project Value
              </div>
              <div className={`font-heading font-bold text-lg ${project.color} group-hover:text-white`}>
                {project.value}
              </div>
            </div>

          </div>
        </div>
      </div>
    </RevealOnScroll>
  );
};

export default Infrastructure;