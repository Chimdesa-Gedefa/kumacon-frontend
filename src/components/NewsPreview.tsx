import React, { useState, useEffect } from "react";
import RevealOnScroll from "./RevealOnScroll"; 
import { Calendar, ArrowRight, Newspaper, AlertCircle } from "lucide-react";
import { Link } from "react-router-dom"; // ✅ 1. Import Link from react-router-dom

const API_URL = "http://localhost:5000/api/news"; 

const NewsPreview = () => {
  const [newsItems, setNewsItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // --- Fetch Data ---
  useEffect(() => {
    const fetchNews = async () => {
      try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error("Failed to fetch news");
        const data = await response.json();
        
        // Sort by newest and take top 3
        const recentNews = data
          .sort((a: any, b: any) => new Date(b.date).getTime() - new Date(a.date).getTime())
          .slice(0, 3);

        setNewsItems(recentNews);
      } catch (err: any) {
        console.error("Error loading news:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, []);

  const formatDate = (dateString: string) => {
    if (!dateString) return "";
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric', month: 'long', day: 'numeric'
    });
  };

  return (
    <section id="news" className="relative py-16 bg-white dark:bg-slate-950 transition-colors duration-300 overflow-hidden">
      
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
        
        {/* --- HEADER --- */}
        <RevealOnScroll>
            <div className="text-center mb-16">
              <div className="inline-block relative group mb-6">
                <div className="absolute -inset-1 bg-gradient-to-r from-orange-400 to-amber-400 rounded-full blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
                <div className="relative px-6 py-2 bg-white dark:bg-slate-900 backdrop-blur-md rounded-full border border-slate-200 dark:border-slate-700 shadow-sm">
                  <span className="font-heading font-bold text-xs md:text-sm uppercase tracking-[0.2em] bg-gradient-to-r from-orange-600 via-amber-400 to-orange-600 dark:from-orange-400 dark:via-yellow-200 dark:to-orange-400 bg-clip-text text-transparent premium-shimmer">
                    Latest Updates
                  </span>
                </div>
              </div>

              <h2 className="text-4xl md:text-5xl font-serif text-blue-900 dark:text-white mb-6">
                 News & <span className="text-amber-500">Events</span>
              </h2>

              <p className="max-w-3xl mx-auto text-slate-600 dark:text-slate-300 text-lg leading-relaxed font-light">
                Stay informed about our latest projects, achievements, and company updates.
              </p>
            </div>
          </RevealOnScroll>

          {/* --- LOADING / ERROR STATES --- */}
          {loading && (
            <div className="flex justify-center py-12">
              <div className="w-10 h-10 border-4 border-amber-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
          )}

          {error && (
            <div className="text-center mb-12 p-4 bg-red-50 text-red-600 rounded-lg max-w-md mx-auto flex items-center justify-center gap-2">
              <AlertCircle size={20} /> Could not load news.
            </div>
          )}

          {/* --- NEWS GRID --- */}
          {!loading && !error && (
            <div className="grid md:grid-cols-3 gap-8">
              {newsItems.map((item, index) => (
                <RevealOnScroll key={item.id || index} delay={index * 150}>
                  <div className="group relative flex flex-col h-full bg-white dark:bg-slate-900 rounded-2xl p-8 border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 ease-out overflow-hidden">
                    
                    <div className="absolute inset-0 bg-blue-900 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out origin-bottom z-0"></div>
                    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 z-20"></div>
                    <Newspaper className="absolute -bottom-6 -right-6 w-32 h-32 text-slate-100 dark:text-slate-800 group-hover:text-blue-800/20 opacity-20 transform rotate-12 transition-all duration-500 z-0" />
                    
                    <div className="relative z-10 flex flex-col h-full">
                      <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-sm font-medium group-hover:text-blue-200 transition-colors duration-300">
                          <Calendar size={16} className="text-orange-500 group-hover:text-orange-300" />
                          <span>{formatDate(item.date)}</span>
                        </div>
                        <span className="px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 group-hover:bg-white/10 group-hover:text-white text-xs font-bold uppercase tracking-wider rounded-full transition-colors duration-300">
                          {item.category || "General"}
                        </span>
                      </div>

                      <h3 className="font-heading text-xl font-bold text-slate-900 dark:text-white mb-4 group-hover:text-white transition-colors duration-300">
                        {item.title}
                      </h3>
                      
                      <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed font-light mb-6 flex-grow group-hover:text-blue-100 transition-colors duration-300 line-clamp-3">
                        {item.excerpt || item.content?.substring(0, 100) + "..."}
                      </p>
                      
                      <div className="pt-6 border-t border-slate-100 dark:border-slate-800 group-hover:border-blue-500/30 mt-auto transition-colors duration-300">
                        
                        {/* ✅ 2. Link to Single News Detail */}
                        <Link to={`/news/${item.id}`} className="flex items-center text-sm font-bold text-slate-900 dark:text-white group-hover:text-amber-400 transition-colors duration-300">
                          Read Full Story <ArrowRight className="ml-2 w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                        </Link>

                      </div>
                    </div>
                  </div>
                </RevealOnScroll>
              ))}
            </div>
          )}

          {/* --- VIEW ALL BUTTON --- */}
          {!loading && (
            <RevealOnScroll delay={300}>
              <div className="mt-16 text-center">
                
                {/* ✅ 3. THIS IS THE REDIRECT TO /news */}
                <Link to="/news">
                  <button className="relative overflow-hidden group inline-flex items-center px-10 py-5 bg-white dark:bg-slate-900 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 font-bold rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                    <span className="relative z-10 flex items-center">
                      View All News
                      <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </span>
                    <div className="absolute inset-0 bg-slate-50 dark:bg-slate-800 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-0"></div>
                  </button>
                </Link>

              </div>
            </RevealOnScroll>
          )}

      </div>
    </section>
  );
};

export default NewsPreview;