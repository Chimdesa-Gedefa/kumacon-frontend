import { Button } from "./ui/button";
import { ArrowRight, HardHat, Construction, Trophy, Radio } from "lucide-react";
import { Link } from "react-router-dom";

// ✅ IMAGE IMPORTS
import heroImg from "@/assets/hero-construction.jpg";
import bridgeImg from "@/assets/project-bridge.jpg";
import buildingImg from "@/assets/project-building.jpg";
import drainageImg from "@/assets/project-drainage.jpg";
import roadImg from "@/assets/project-road.jpg";
import waterImg from "@/assets/project-water.jpg";
import teamImg from "@/assets/team-engineers.jpg";

const Hero = () => {

  const rawImages = [
    heroImg,
    bridgeImg,
    buildingImg,
    drainageImg,
    roadImg,
    waterImg,
    teamImg,
  ];

  const marqueeImages = [...rawImages, ...rawImages];

  return (
    <div className="relative flex flex-col font-sans">

      {/* ================= HERO SECTION ================= */}
      <section className="relative min-h-[500px] lg:min-h-[600px] flex items-center justify-center overflow-hidden hero-section bg-slate-900">

        {/* ✅ CSS ANIMATIONS */}
        <style>{`
          @keyframes scroll {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .animate-scroll {
            animation: scroll 80s linear infinite;
          }
          .hero-section:hover .animate-scroll {
            animation-play-state: paused;
          }
          @keyframes ticker {
            0% { transform: translateX(100%); }
            100% { transform: translateX(-100%); }
          }
          .animate-ticker {
            animation: ticker 40s linear infinite;
            white-space: nowrap;
          }
        `}</style>

        {/* ✅ MARQUEE BACKGROUND */}
        <div className="absolute inset-0 z-0 select-none pointer-events-none">
          <div className="flex h-full w-max animate-scroll">
            {marqueeImages.map((img, index) => (
              <div
                key={index}
                className="relative h-full w-[600px] md:w-[800px] flex-shrink-0 border-r border-slate-900/50"
              >
                <img
                  src={img}
                  alt={`KumaCon Project ${index}`}
                  className="w-full h-full object-cover opacity-80"
                  loading="eager"
                />
              </div>
            ))}
          </div>
        </div>

        {/* ✅ OVERLAYS */}
        <div className="absolute inset-0 z-10 bg-slate-900/40 mix-blend-multiply" />
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-slate-950 via-slate-900/60 to-slate-900/30" />
        <div className="absolute inset-0 z-10 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />

        {/* ✅ HERO CONTENT */}
        <div className="container mx-auto px-4 relative z-30 py-10 flex flex-col items-center justify-center text-center">
          
          {/* BADGE */}
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 bg-yellow-500/10 backdrop-blur-md rounded-full border border-yellow-500/30 shadow-2xl">
            <Trophy className="w-4 h-4 text-yellow-500" />
            <span className="text-yellow-500 font-bold tracking-widest uppercase text-xs md:text-sm">
              Trusted Construction Experts
            </span>
          </div>

          {/* TITLE */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold mb-5 text-white leading-tight">
            Constructing the Future <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600">
              Securing Water for All
            </span>
          </h1>

          {/* DESCRIPTION */}
          <p className="text-lg md:text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed mb-8">
            KUMACON provides specialized world-class services in Building Construction,
            Roads & Bridges, and Water Infrastructure.
          </p>

          {/* BUTTONS */}
          <div className="flex flex-col sm:flex-row gap-4">
            
            {/* Link to about Section on Home Page */}
            <a href="about">
              <Button
                size="lg"
                className="bg-yellow-500 hover:bg-yellow-400 text-slate-900 font-bold text-lg px-8 py-6 h-auto shadow-xl transition-transform hover:scale-105"
              >
                Who We Are
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </a>

            {/* Link to Featured Projects Section on Home Page */}
            <a href="Projects">
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-slate-900 font-bold text-lg px-8 py-6 h-auto bg-white/5 backdrop-blur-sm"
              >
                View Projects
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* ================= LIVE TICKER ================= */}
      <div className="bg-slate-950 text-white relative z-20 overflow-hidden border-t border-slate-800 shadow-2xl">
        <div className="flex items-center h-14">

          {/* ✅ LABEL */}
          <div className="bg-yellow-500 text-slate-900 h-full px-4 md:px-8 flex items-center font-black text-sm uppercase tracking-widest z-10 shadow-lg skew-x-[-10deg] ml-[-10px]">
            <div className="skew-x-[10deg] flex items-center gap-2">
              <Radio className="w-5 h-5 animate-pulse" />
              <span className="hidden md:inline">Live KumaCon</span>
              <span className="md:hidden">Updates</span>
            </div>
          </div>

          {/* ✅ TICKER TEXT */}
          <div className="relative flex-1 overflow-hidden h-full flex items-center bg-slate-900">
            <div className="animate-ticker absolute w-full font-medium text-sm md:text-base flex gap-20 text-gray-300">

              <span className="flex items-center gap-2">
                <HardHat className="text-yellow-500 w-4 h-4" />
                General Construction:
                <b className="text-white"> Building the Future with Precision</b>
              </span>

              <span className="flex items-center gap-2">
                <Construction className="text-yellow-500 w-4 h-4" />
                Road & Bridge Projects:
                <b className="text-white"> New Infrastructure Development Underway</b>
              </span>

              <span className="flex items-center gap-2">
                <Construction className="text-yellow-500 w-4 h-4" />
                Urban Drainage & Flood Control:
                <b className="text-white"> Modern Drainage Systems in Progress</b>
              </span>

              <span className="flex items-center gap-2">
                <HardHat className="text-yellow-500 w-4 h-4" />
                Water Works:
                <b className="text-white"> Reliable Water Infrastructure Solutions</b>
              </span>

              <span className="flex items-center gap-2">
                <Construction className="text-yellow-500 w-4 h-4" />
                Electrical & Utility Works:
                <b className="text-white"> Powering Smart Infrastructure</b>
              </span>

            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default Hero;