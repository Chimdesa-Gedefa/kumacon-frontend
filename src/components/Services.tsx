import React from "react";
import RevealOnScroll from "./RevealOnScroll"; 
import { 
  Building2, 
  Truck, 
  Droplets, 
  Zap, 
  ArrowRight,
  Waves // Added for Drainage
} from "lucide-react";
import { Link } from "react-router-dom"; 
import "@/index.css";

const services = [
  {
    title: "Building Construction",
    desc: "We deliver high-quality residential, commercial, and institutional buildings—constructed with strong engineering standards, modern methods, and durable materials.",
    icon: <Building2 className="w-8 h-8" />, 
    hoverColor: "group-hover:text-blue-600", 
    bgColor: "bg-blue-600",
    path: "/services/general-construction" 
  },
  {
    title: "Road & Bridge Construction",
    desc: "KumaCon specializes in constructing roads, bridges, and related civil works with precision, safety, and long-lasting performance.",
    icon: <Truck className="w-8 h-8" />,
    hoverColor: "group-hover:text-amber-500",
    bgColor: "bg-amber-500",
    path: "/services/general-construction" 
  },
  {
    title: "Water Works",
    desc: "We develop water-related infrastructure including water ponds, water supply systems, and water resource structures, ensuring reliable and efficient water management.",
    icon: <Droplets className="w-8 h-8" />,
    hoverColor: "group-hover:text-cyan-500",
    bgColor: "bg-cyan-500",
    path: "/services/water-works" 
  },
  {
    title: "Urban Drainage & Flood Protection",
    desc: "We design and build drainage systems that manage stormwater, prevent flooding, and improve urban resilience.",
    icon: <Waves className="w-8 h-8" />,
    hoverColor: "group-hover:text-teal-500",
    bgColor: "bg-teal-500",
    path: "/services/water-works" 
  },
  {
    title: "Sanitary & Electrical Works",
    desc: "KumaCon provides complete sanitary, plumbing, and electrical system installations for buildings, infrastructure, and community facilities.",
    icon: <Zap className="w-8 h-8" />,
    hoverColor: "group-hover:text-purple-500",
    bgColor: "bg-purple-500",
    path: "/services/general-construction" 
  }
];

const Services = () => {
  return (
    <section 
      id="services" 
      className="py-24 bg-slate-50 dark:bg-slate-900 transition-colors duration-300 overflow-hidden"
    >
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

      <div className="container mx-auto px-4 lg:px-8">
        
        {/* --- HEADER --- */}
        <RevealOnScroll>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-block relative group mb-6">
              <div className="absolute -inset-1 bg-gradient-to-r from-orange-400 to-amber-400 rounded-full blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
              <div className="relative px-6 py-2 bg-white dark:bg-slate-900 backdrop-blur-md rounded-full border border-slate-200 dark:border-slate-700 shadow-sm">
                <span className="
                  font-heading font-bold text-xs md:text-sm uppercase tracking-[0.2em]
                  bg-gradient-to-r from-orange-600 via-amber-400 to-orange-600
                  dark:from-orange-400 dark:via-yellow-200 dark:to-orange-400
                  bg-clip-text text-transparent
                  premium-shimmer
                ">
                  Our Services
                </span>
              </div>
            </div>

            <h2 className="text-4xl md:text-5xl font-serif text-blue-900 dark:text-white mb-6">
              Excellence in <span className="text-amber-500">Infrastructure</span>
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-lg font-light leading-relaxed">
              Delivering comprehensive engineering solutions across Ethiopia with a focus on quality, safety, and sustainable development.
            </p>
          </div>
        </RevealOnScroll>

        {/* --- GRID --- */}
        {/* Changed to lg:grid-cols-3 so the 5 items balance better (3 on top, 2 on bottom centered) */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
          {services.map((service, index) => (
            <RevealOnScroll key={index} delay={index * 150}>
              <div className="group relative bg-white dark:bg-slate-950 p-8 rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-2xl overflow-hidden transition-all duration-300 hover:-translate-y-2 h-full flex flex-col">
                
                {/* Blue Overlay Animation */}
                <div className="absolute inset-0 bg-blue-900 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out origin-bottom z-0"></div>
                
                {/* Background Watermark Icon */}
                <div className="absolute -bottom-4 -right-4 text-slate-200 dark:text-slate-800 group-hover:text-blue-800 transition-colors duration-500 opacity-0 group-hover:opacity-20 z-0 scale-50 group-hover:scale-100 origin-bottom-right">
                  {React.cloneElement(service.icon, { className: "w-32 h-32" })}
                </div>

                <div className="relative z-10 flex flex-col h-full">
                  {/* Icon Box */}
                  <div className={`
                    w-14 h-14 rounded-lg flex items-center justify-center mb-6 
                    shadow-lg transform group-hover:scale-110 transition-all duration-300 
                    text-white ${service.bgColor} group-hover:bg-white 
                    ${service.hoverColor}
                  `}>
                    {service.icon}
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-white transition-colors duration-300">
                    {service.title}
                  </h3>
                  
                  {/* Added text-justify */}
                  <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-6 group-hover:text-blue-100 transition-colors duration-300 text-justify flex-grow">
                    {service.desc}
                  </p>
                  
                  <Link to={service.path} className="inline-flex items-center gap-2 text-sm font-semibold text-blue-900 dark:text-blue-300 group-hover:text-amber-400 transition-colors duration-300 mt-auto">
                    Learn more <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;