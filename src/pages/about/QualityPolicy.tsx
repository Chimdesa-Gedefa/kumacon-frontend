import React from "react";
import RevealOnScroll from "@/components/RevealOnScroll"; // ✅ Import Wrapper
import { CheckCircle, Shield, Award, Leaf, Users, Zap, FileText, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

// ✅ IMPORT IMAGE
import heroImage from "@/assets/project-bridge.jpg"; 

const qualityPrinciples = [
  {
    icon: Award,
    title: "Standards Compliance",
    description: "All our projects strictly adhere to Ethiopian construction codes, regulations, and technical specifications set by relevant authorities.",
  },
  {
    icon: Shield,
    title: "Safety-First Approach",
    description: "We implement comprehensive safety protocols, provide equipment, conduct training, and maintain zero-tolerance for safety violations.",
  },
  {
    icon: CheckCircle,
    title: "Certified Materials",
    description: "We source only high-quality, certified construction materials from reputable suppliers. All materials undergo rigorous testing before use.",
  },
  {
    icon: FileText,
    title: "Continuous Inspections",
    description: "Our dedicated quality control team conducts regular inspections at every project phase, from foundation to finishing.",
  },
  {
    icon: Leaf,
    title: "Environmental Responsibility",
    description: "We follow sustainable construction practices, minimize environmental impact, manage waste properly, and comply with regulations.",
  },
  {
    icon: Users,
    title: "Skilled Workforce",
    description: "Our team consists of certified engineers and experienced workers who receive ongoing professional development.",
  },
  {
    icon: Zap,
    title: "Modern Technology",
    description: "We invest in state-of-the-art construction equipment and embrace modern building technologies to enhance precision.",
  },
  {
    icon: FileText,
    title: "Documentation & Traceability",
    description: "We maintain comprehensive documentation of all project activities, materials used, tests conducted, and quality checks performed.",
  },
];

const QualityPolicy = () => {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 transition-colors duration-300 font-sans">
      
      {/* CSS FOR SHIMMER */}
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

      {/* ================== HERO SECTION (Static & Clean) ================== */}
      <section className="relative h-[40vh] min-h-[400px] flex items-center justify-center overflow-hidden bg-slate-900">
        
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src={heroImage} 
            alt="Quality Standards" 
            className="w-full h-full object-cover opacity-100" 
          />
          <div className="absolute inset-0 bg-black/60"></div>
        </div>

        {/* Content */}
        <div className="container mx-auto px-4 lg:px-8 relative z-10 text-center">
          <RevealOnScroll>
            {/* Badge */}
            <div className="inline-block relative group mb-6">
              <div className="relative px-6 py-2 bg-black/40 backdrop-blur-md rounded-full border border-white/20 shadow-lg">
                <span className="font-heading font-bold text-xs md:text-sm uppercase tracking-[0.2em] text-white">
                  Our Commitment
                </span>
              </div>
            </div>

            <h1 className="font-serif text-4xl md:text-6xl font-extrabold text-white mb-4 tracking-tight leading-tight drop-shadow-xl">
              Quality <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-400">Policy</span>
            </h1>

            <p className="text-lg text-slate-200 max-w-2xl mx-auto font-light leading-relaxed drop-shadow-md">
              Excellence isn't just a goal; it's the foundation of every structure we build.
            </p>
          </RevealOnScroll>
        </div>
      </section>

      {/* ================== MAIN CONTENT ================== */}
      <section className="py-24 bg-white dark:bg-slate-950 overflow-hidden">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-7xl mx-auto">

            {/* Intro text */}
            <RevealOnScroll>
              <div className="text-center mb-16 max-w-3xl mx-auto">
                <h2 className="text-4xl md:text-5xl font-serif text-blue-900 dark:text-white mb-6">
                  Standards of <span className="text-amber-500">Excellence</span>
                </h2>
                <p className="text-slate-600 dark:text-slate-300 text-lg leading-relaxed font-light">
                  At KUMACON, quality is the foundation of everything we do. Our comprehensive policy ensures that every project meets the highest standards of excellence, safety, and durability.
                </p>
              </div>
            </RevealOnScroll>

            {/* Quality Cards (Animated Grid) */}
            <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6 mb-20">
              {qualityPrinciples.map((principle, index) => (
                <RevealOnScroll key={index} delay={index * 100}>
                  <div
                    className="
                      group relative 
                      bg-white dark:bg-slate-900 
                      rounded-2xl p-8 
                      border border-slate-200 dark:border-slate-800
                      shadow-sm hover:shadow-2xl hover:-translate-y-2
                      overflow-hidden
                      transition-all duration-300
                    "
                  >
                    {/* 1. BLUE SLIDE UP ANIMATION */}
                    <div className="absolute inset-0 bg-blue-900 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out origin-bottom z-0"></div>

                    {/* 2. WATERMARK ICON */}
                    {React.cloneElement(<principle.icon />, { className: "absolute -bottom-6 -right-6 w-32 h-32 text-slate-100 dark:text-slate-800 group-hover:text-blue-800 opacity-20 transform rotate-12 scale-50 group-hover:scale-110 transition-all duration-500 z-0" })}

                    {/* 3. CONTENT */}
                    <div className="relative z-10 flex items-start gap-6">
                      
                      {/* Icon Box */}
                      <div className="w-14 h-14 rounded-xl flex items-center justify-center shrink-0 bg-slate-50 dark:bg-slate-800 group-hover:bg-white transition-colors duration-300 shadow-sm text-amber-500 group-hover:text-amber-500">
                        {React.cloneElement(<principle.icon />, { size: 28 })}
                      </div>

                      <div>
                        <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-white transition-colors">
                          {principle.title}
                        </h3>
                        <p className="text-slate-600 dark:text-slate-400 leading-relaxed font-light group-hover:text-blue-100 transition-colors">
                          {principle.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </RevealOnScroll>
              ))}
            </div>

            {/* CTA Card */}
            <RevealOnScroll delay={300}>
              <div className="relative bg-slate-50 dark:bg-slate-900/50 rounded-2xl p-12 border border-slate-200 dark:border-slate-800 text-center shadow-lg overflow-hidden group max-w-4xl mx-auto">
                
                {/* Background Hover Effect */}
                <div className="absolute inset-0 bg-blue-900 translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-in-out origin-bottom z-0"></div>

                <div className="relative z-10">
                  <h3 className="font-serif text-3xl font-bold text-slate-900 dark:text-white mb-4 group-hover:text-white transition-colors">
                    Our Quality Commitment
                  </h3>

                  <p className="text-slate-600 dark:text-slate-400 text-lg mb-8 max-w-2xl mx-auto group-hover:text-blue-100 transition-colors leading-relaxed font-light">
                    KUMACON guarantees meticulous execution, adherence to all specifications, and long-lasting results. We take pride in delivering infrastructure that stands the test of time.
                  </p>

                  <Link to="/contact">
                    <button className="
                      relative overflow-hidden group/btn inline-flex items-center px-10 py-4 
                      bg-slate-900 dark:bg-white text-white dark:text-slate-900 
                      font-bold rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-1
                      transition-all duration-300 border border-transparent group-hover:border-white/20
                    ">
                      <span className="relative z-10 flex items-center">
                        Discuss Your Project
                        <ArrowRight className="ml-2 w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
                      </span>
                    </button>
                  </Link>
                </div>
              </div>
            </RevealOnScroll>

          </div>
        </div>
      </section>

    </div>
  );
};

export default QualityPolicy;