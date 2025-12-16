import React, { useState, useEffect } from "react";
import axios from "axios";
import RevealOnScroll from "@/components/RevealOnScroll"; 
import { User, Linkedin, Facebook, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import heroImage from "@/assets/project2.jpg"; 

const OurTeam = () => {
  const [teamMembers, setTeamMembers] = useState([]);

  // Fetch Team Data from API
  useEffect(() => {
    const fetchTeam = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/team");
        setTeamMembers(res.data);
      } catch (err) {
        console.error("Failed to load team data", err);
      }
    };
    fetchTeam();
  }, []);

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 transition-colors duration-300 font-sans">
      
      {/* HERO SECTION */}
      <section className="relative h-[40vh] min-h-[400px] flex items-center justify-center overflow-hidden bg-slate-900">
        <div className="absolute inset-0 z-0">
          <img src={heroImage} alt="KUMACON Team" className="w-full h-full object-cover opacity-100" />
          <div className="absolute inset-0 bg-black/60"></div>
        </div>

        <div className="container mx-auto px-4 lg:px-8 relative z-10 text-center">
          <RevealOnScroll>
            <h1 className="font-serif text-4xl md:text-6xl font-extrabold text-white mb-4 tracking-tight leading-tight drop-shadow-xl">
              Our Team
            </h1>
            <p className="text-lg text-slate-200 max-w-2xl mx-auto font-light">
              Meet the dedicated professionals driving excellence at KUMACON.
            </p>
          </RevealOnScroll>
        </div>
      </section>

      {/* TEAM GRID SECTION */}
      <section className="py-24 bg-white dark:bg-slate-950 relative overflow-hidden">
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-10 place-items-center">
            
            {/* Map through the database data */}
            {teamMembers.map((m, i) => (
              <RevealOnScroll key={m.id} delay={i * 100} className="w-full">
                <div className="group w-full max-w-[350px] mx-auto bg-white dark:bg-slate-900 rounded-2xl shadow-sm overflow-hidden border border-slate-200 dark:border-slate-800 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 ease-out">
                  
                  {/* Image Container */}
                  <div className="h-[300px] flex justify-center items-center relative overflow-hidden bg-slate-100 dark:bg-slate-800">
                    {m.image ? (
                      <img
                        src={`http://localhost:5000${m.image}`} // URL from DB
                        alt={m.name}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                        onError={(e) => { e.target.style.display='none'; }} // Fallback if image fails
                      />
                    ) : (
                      <div className="flex flex-col items-center opacity-30 text-slate-400 group-hover:scale-110 transition-transform duration-500">
                        <User size={80} strokeWidth={1} />
                        <span className="text-xs mt-2 uppercase tracking-widest font-semibold">No Image</span>
                      </div>
                    )}
                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-500 to-amber-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 z-20 origin-left"></div>
                  </div>

                  {/* Info Section */}
                  <div className="p-6 flex justify-between items-start">
                    <div className="text-left">
                      <h4 className="font-serif font-bold text-xl text-slate-900 dark:text-white mb-1 group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors duration-300">
                        {m.name}
                      </h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider">
                        {m.role}
                      </p>
                    </div>

                    {/* Simple Social Placeholder */}
                    <div className="flex flex-col gap-2 pt-1">
                      <div className="flex items-center gap-2">
                        <User size={18} className="text-slate-400" />
                      </div>
                    </div>
                  </div>
                </div>
              </RevealOnScroll>
            ))}

            {/* If no members found */}
            {teamMembers.length === 0 && (
                <p className="col-span-3 text-slate-500">No team members found.</p>
            )}

          </div>
        </div>
      </section>

    </div>
  );
};

export default OurTeam;