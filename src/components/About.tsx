import React, { useEffect, useState } from "react";
import { supabase } from "../supabaseClient"; // ✅ Import Supabase Client
import { CheckCircle2, Award, Eye, Target, Briefcase } from "lucide-react";
import RevealOnScroll from "./RevealOnScroll"; 
import defaultImg from "@/assets/team-engineers.jpg"; 
import "@/index.css";
// import SectionTitle from "./SectionTitle"; 

const About = () => {
  const [data, setData] = useState({
    title: "KumaCon Construction", 
    subtitle: "Established 2015 — Excellence in Engineering.", 
    description: "", 
    image: ""
  });

  // ✅ 1. Get your Project URL from environment variables for Images
  const PROJECT_URL = import.meta.env.VITE_SUPABASE_URL || process.env.REACT_APP_SUPABASE_URL;

  useEffect(() => {
    const fetchAboutData = async () => {
      try {
        // ✅ 2. Fetch from Supabase instead of localhost
        // We order by 'id' descending to get the most recent entry
        const { data: aboutData, error } = await supabase
          .from('company_about')
          .select('*')
          .order('id', { ascending: false })
          .limit(1)
          .single();

        if (error) {
          console.error("Error fetching data:", error);
        }

        if (aboutData) {
            setData(prev => ({
                ...prev, 
                ...aboutData
            }));
        }
      } catch (err) {
        console.error("Unexpected error:", err);
      }
    };

    fetchAboutData();
  }, []);

  // ✅ 3. Helper to construct the Image URL
  const getImageUrl = (imagePath) => {
    if (!imagePath) return defaultImg;
    
    // If the path already contains http (external link), use it
    if (imagePath.startsWith('http')) return imagePath;

    // Supabase Storage Logic:
    // Your DB says: "/uploads/image.jpg"
    // We need: "https://[PROJECT_ID].supabase.co/storage/v1/object/public/uploads/image.jpg"
    
    // Clean the path (remove leading slash or '/uploads/' if your bucket structure differs)
    const cleanPath = imagePath.replace('/uploads/', ''); 
    
    // Construct full URL
    return `${PROJECT_URL}/storage/v1/object/public/uploads/${cleanPath}`;
  };

  const renderDescription = () => {
    if (!data.description) return (
      <p className="text-justify">
        KUMACON Construction One Member PLC is a premier engineering and construction firm based in Addis Ababa...
      </p>
    );

    return data.description.split('\n').map((paragraph, index) => (
      <p key={index} className="min-h-[1rem] text-justify">
        {paragraph}
      </p>
    ));
  };

  return (
    <section id="about" className="py-24 bg-white dark:bg-slate-950 transition-colors duration-300">
      <style>{`
        @keyframes shine { 0% { background-position: 200% center; } 100% { background-position: -200% center; } }
        .premium-shimmer { background-size: 200% auto; animation: shine 3s linear infinite; }
      `}</style>

      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          
          <RevealOnScroll>
            <div className="space-y-8">
              <div className="inline-block relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-orange-400 to-amber-400 rounded-full blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
                <div className="relative px-6 py-2 bg-white dark:bg-slate-900 backdrop-blur-md rounded-full border border-slate-200 dark:border-slate-700 shadow-sm">
                  <span className="font-heading font-bold text-xs md:text-sm uppercase tracking-[0.2em] bg-gradient-to-r from-orange-600 via-amber-400 to-orange-600 dark:from-orange-400 dark:via-yellow-200 dark:to-orange-400 bg-clip-text text-transparent premium-shimmer">
                    {data.title}
                  </span>
                </div>
              </div>
              
              <div className="text-slate-600 dark:text-slate-300 space-y-6 text-lg leading-relaxed font-light">
                {renderDescription()}
              </div>

              <div className="pt-6 mt-6 border-t border-slate-200 dark:border-slate-800">
                <p className="text-amber-600 dark:text-amber-500 font-medium flex items-center gap-2">
                  <Award className="w-5 h-5" />
                  {data.subtitle}
                </p>
              </div>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delay={200}>
            <div className="relative h-full min-h-[500px]">
              {/* ✅ 4. Use the new Image Helper */}
              <img 
                src={getImageUrl(data.image)} 
                alt="About KUMACON" 
                className="w-full h-full object-cover rounded-sm shadow-2xl"
                onError={(e) => { e.target.src = defaultImg; }} // Fallback if link is broken
              />
              <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-blue-900 dark:bg-blue-700 z-[-1]"></div>
              <div className="absolute -top-6 -right-6 w-24 h-24 border-2 border-amber-500 z-[-1]"></div>
            </div>
          </RevealOnScroll>

        </div>

        {/* Static Grid Section (Vision/Mission) */}
        {/* Note: If you want these dynamic later, you can fetch from the 'about_info' table */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 mt-12 border-t border-slate-100 dark:border-slate-800 pt-16">
          <RevealOnScroll delay={0}>
            <div className="group relative bg-slate-50 dark:bg-slate-900 p-8 rounded-xl overflow-hidden border border-slate-100 dark:border-slate-800 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 h-full">
              <div className="absolute inset-0 bg-blue-900 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out origin-bottom z-0"></div>
              <Eye className="absolute -bottom-4 -right-4 w-32 h-32 text-slate-200 dark:text-slate-800 group-hover:text-blue-800 transition-colors duration-500 opacity-20 z-0 group-hover:scale-110" />
              <div className="relative z-10">
                <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center mb-6 shadow-sm group-hover:bg-amber-500 transition-colors duration-300">
                  <Eye className="w-6 h-6 text-blue-900 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="text-2xl font-serif text-blue-900 dark:text-blue-100 mb-4 group-hover:text-white transition-colors duration-300">Our Vision</h3>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed group-hover:text-blue-100 transition-colors duration-300 text-justify">
                  To become a leading, internationally competitive construction company delivering excellence in road, bridge, and water infrastructure across Ethiopia and beyond.
                </p>
              </div>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delay={200}>
            <div className="group relative bg-slate-50 dark:bg-slate-900 p-8 rounded-xl overflow-hidden border border-slate-100 dark:border-slate-800 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 h-full">
              <div className="absolute inset-0 bg-blue-900 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out origin-bottom z-0"></div>
              <Target className="absolute -bottom-4 -right-4 w-32 h-32 text-slate-200 dark:text-slate-800 group-hover:text-blue-800 transition-colors duration-500 opacity-20 z-0 group-hover:scale-110" />
              <div className="relative z-10">
                <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center mb-6 shadow-sm group-hover:bg-amber-500 transition-colors duration-300">
                  <Target className="w-6 h-6 text-blue-900 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="text-2xl font-serif text-blue-900 dark:text-blue-100 mb-4 group-hover:text-white transition-colors duration-300">Our Mission</h3>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed group-hover:text-blue-100 transition-colors duration-300 text-justify">
                  To contribute to development by creating professional environments, delivering high-quality projects, and ensuring long-term value for our clients and partners.
                </p>
              </div>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delay={400}>
            <div className="group relative bg-slate-50 dark:bg-slate-900 p-8 rounded-xl overflow-hidden border border-slate-100 dark:border-slate-800 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 h-full">
              <div className="absolute inset-0 bg-blue-900 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out origin-bottom z-0"></div>
              <Briefcase className="absolute -bottom-4 -right-4 w-32 h-32 text-slate-200 dark:text-slate-800 group-hover:text-blue-800 transition-colors duration-500 opacity-20 z-0 group-hover:scale-110" />
              <div className="relative z-10">
                <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center mb-6 shadow-sm group-hover:bg-amber-500 transition-colors duration-300">
                  <Briefcase className="w-6 h-6 text-blue-900 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="text-2xl font-serif text-blue-900 dark:text-blue-100 mb-4 group-hover:text-white transition-colors duration-300">Our Expertise</h3>
                <ul className="space-y-3">
                  {["Building Construction", "Roads & Bridges", "Water Infrastructure", "Electromechanical Works"].map((item, index) => (
                    <li key={index} className="flex items-center gap-3 text-slate-600 dark:text-slate-400 group-hover:text-blue-50 transition-colors duration-300">
                      <span className="p-1 rounded-full bg-amber-100 dark:bg-blue-900/50 group-hover:bg-white/20 transition-colors">
                        <CheckCircle2 className="w-3 h-3 text-amber-600 group-hover:text-amber-400" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
};

export default About;
