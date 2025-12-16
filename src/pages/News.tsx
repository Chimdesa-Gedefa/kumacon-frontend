import React, { useEffect, useState, useMemo, useCallback } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom'; 
import { 
  User, 
  MessageSquare, 
  Search, 
  ArrowRight,
  Facebook,
  Twitter,
  Linkedin,
  Share2,
  Maximize2,
  X,
  ChevronLeft,  // ✅ New Import
  ChevronRight  // ✅ New Import
} from 'lucide-react';

import RevealOnScroll from "@/components/RevealOnScroll"; 
import heroImage from "@/assets/news.jpg"; 

// --- TYPES ---
interface NewsItem {
  id: number;
  title: string;
  category: string;
  date: string;
  excerpt: string;
  content: string; 
  image_url: string;
  client?: string;
}

interface ProjectItem {
  id: number;
  title: string;
  category: string;
  image_url: string;
  location?: string;
}

const News = () => {
  // --- STATE ---
  const [news, setNews] = useState<NewsItem[]>([]);
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  // ✅ NEW STATE: Track the INDEX of the selected image, not just the URL
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // --- API FETCHING ---
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const newsRes = await axios.get('http://localhost:5000/api/news');
        const sortedNews = newsRes.data.sort((a: any, b: any) => new Date(b.date).getTime() - new Date(a.date).getTime());
        setNews(sortedNews);

        const projectsRes = await axios.get('http://localhost:5000/api/projects');
        setProjects(projectsRes.data);
      } catch (err) {
        console.error("Error fetching data:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // --- HELPER DATA ---
  const projectCategories = useMemo(() => {
    const cats = projects.map(p => p.category);
    return [...new Set(cats)].sort();
  }, [projects]);

  const projectGallery = useMemo(() => {
    return projects.filter(p => p.image_url).slice(0, 9);
  }, [projects]);

  const filteredNews = news.filter(item => {
    return item.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
           item.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
  });

  // --- LIGHTBOX NAVIGATION LOGIC ---
  const nextImage = useCallback((e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((prev) => (prev! + 1) % projectGallery.length);
    }
  }, [lightboxIndex, projectGallery.length]);

  const prevImage = useCallback((e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((prev) => (prev! - 1 + projectGallery.length) % projectGallery.length);
    }
  }, [lightboxIndex, projectGallery.length]);

  // Handle Keyboard Arrow Keys
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === 'ArrowRight') nextImage();
      if (e.key === 'ArrowLeft') prevImage();
      if (e.key === 'Escape') setLightboxIndex(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, nextImage, prevImage]);

  return (
    <div className="min-h-screen bg-white text-slate-700 font-sans">
      
      {/* ================== HERO SECTION ================== */}
      <section className="relative h-[250px] flex items-center justify-center overflow-hidden bg-slate-900">
        <div className="absolute inset-0 z-0">
          <img src={heroImage} alt="News" className="w-full h-full object-cover opacity-60" />
        </div>
        <div className="relative z-10 text-center text-white">
          <h1 className="text-4xl font-bold tracking-wide uppercase">News & Events</h1>
          <p className="text-sm mt-2 opacity-90">Home &gt; News & Events</p>
        </div>
      </section>

      {/* ================== MAIN CONTENT ================== */}
      <section className="py-16">
        <div className="container mx-auto px-4 lg:px-12">
          <div className="flex flex-col lg:flex-row gap-12">

            {/* ---------------- LEFT COLUMN: NEWS FEED (70%) ---------------- */}
            <div className="w-full lg:w-[70%] space-y-16">
              
              {loading && (
                <div className="text-center py-20">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                    <p>Loading Content...</p>
                </div>
              )}

              {filteredNews.map((item, index) => (
                <RevealOnScroll key={item.id} delay={index * 50}>
                  <article className="flex flex-col md:flex-row gap-8 group border-b border-slate-200 pb-12 last:border-0">
                    
                    {/* Small 1:1 Image */}
                    <div className="w-full md:w-[240px] md:h-[240px] aspect-square shrink-0 overflow-hidden rounded-md bg-slate-100 relative">
                      {item.image_url ? (
                        <img 
                          src={`http://localhost:5000${item.image_url}`} 
                          alt={item.title} 
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex items-center justify-center w-full h-full text-slate-300">No Image</div>
                      )}
                      
                      <div className="absolute top-0 left-0 bg-blue-600 text-white px-3 py-1.5 text-center">
                          <span className="block text-lg font-bold leading-none">{new Date(item.date).getDate()}</span>
                          <span className="block text-[10px] uppercase">{new Date(item.date).toLocaleString('default', { month: 'short' })}</span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 flex flex-col justify-start">
                      <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 font-semibold uppercase tracking-wider mb-3">
                         <span className="flex items-center gap-1">
                            <User size={12} className="text-blue-500"/> {item.client || "Admin"}
                         </span>
                         <span className="flex items-center gap-1">
                            <MessageSquare size={12} className="text-blue-500"/> No Comments
                         </span>
                         <span className="flex items-center gap-1 text-blue-600">
                            {item.category}
                         </span>
                      </div>

                      <h2 className="text-xl md:text-2xl font-bold text-slate-800 mb-4 leading-tight group-hover:text-blue-600 transition-colors cursor-pointer"
                          onClick={() => setExpandedId(expandedId === item.id ? null : item.id)}>
                        {item.title}
                      </h2>

                      <div className="text-slate-600 leading-relaxed text-justify text-sm">
                        {expandedId === item.id ? (
                          <div className="animate-fadeIn">
                            <div className="whitespace-pre-wrap mb-6">{item.content}</div>
                            
                            {/* Comment Form */}
                            <div className="mt-6 bg-slate-50 p-6 rounded-lg border border-slate-100">
                              <h3 className="text-lg font-bold text-slate-800 mb-4">Leave A Reply</h3>
                              <form className="space-y-3">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                  <input type="text" placeholder="Name *" className="w-full bg-white border border-slate-300 p-2 text-sm focus:outline-none focus:border-blue-500 rounded" />
                                  <input type="email" placeholder="Email *" className="w-full bg-white border border-slate-300 p-2 text-sm focus:outline-none focus:border-blue-500 rounded" />
                                </div>
                                <textarea rows={3} placeholder="Comment" className="w-full bg-white border border-slate-300 p-2 text-sm focus:outline-none focus:border-blue-500 rounded"></textarea>
                                <button type="button" className="bg-blue-600 text-white font-bold py-2 px-6 rounded hover:bg-slate-800 transition-all text-xs uppercase tracking-widest">
                                  Post Comment
                                </button>
                              </form>
                            </div>

                            <button onClick={() => setExpandedId(null)} className="mt-4 text-slate-400 text-sm font-bold hover:text-blue-600">
                              Hide Details
                            </button>
                          </div>
                        ) : (
                          <>
                            <p className="mb-4 line-clamp-3">{item.excerpt || item.content.substring(0, 150)}...</p>
                            <button onClick={() => setExpandedId(item.id)} className="text-blue-600 font-bold text-xs uppercase tracking-widest flex items-center w-fit gap-2 hover:gap-3 transition-all">
                              Read More <ArrowRight size={14} />
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  </article>
                </RevealOnScroll>
              ))}
            </div>

            {/* ---------------- RIGHT COLUMN: SIDEBAR (30%) ---------------- */}
            <aside className="w-full lg:w-[30%] space-y-10">
              
              {/* Search */}
              <div className="bg-white p-1">
                <div className="relative">
                  <input 
                    type="text" 
                    placeholder="Search news..." 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 p-4 pr-12 text-sm text-slate-600 focus:ring-1 focus:ring-blue-500 outline-none rounded"
                  />
                  <Search className="absolute right-4 top-4 text-slate-400" size={18} />
                </div>
              </div>

              {/* Categories */}
              <div>
                <h3 className="font-bold text-slate-800 mb-5 text-sm uppercase tracking-wider border-l-4 border-blue-600 pl-3">
                  Project Categories
                </h3>
                <ul className="space-y-1">
                  {projectCategories.length > 0 ? projectCategories.map((cat, idx) => (
                    <li key={idx}>
                      <Link 
                        to={`/projects?category=${encodeURIComponent(cat)}`}
                        className="flex justify-between items-center py-2.5 border-b border-dashed border-slate-200 text-slate-500 hover:text-blue-600 hover:pl-2 transition-all text-sm group"
                      >
                        <span>{cat}</span>
                        <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                      </Link>
                    </li>
                  )) : (
                    <li className="text-sm text-slate-400 italic">No categories found.</li>
                  )}
                </ul>
              </div>

              {/* GALLERY WIDGET (With Lightbox Index) */}
              <div>
                <h3 className="font-bold text-slate-800 mb-5 text-sm uppercase tracking-wider border-l-4 border-blue-600 pl-3">
                  Project Gallery
                </h3>
                <div className="grid grid-cols-3 gap-2">
                  {projectGallery.length > 0 ? (
                    projectGallery.map((proj, idx) => (
                      <div 
                        key={idx} 
                        /* ✅ Set Index on Click */
                        onClick={() => setLightboxIndex(idx)}
                        className="aspect-square bg-slate-200 overflow-hidden group relative block cursor-pointer"
                        title="Click to expand"
                      >
                        <img 
                          src={`http://localhost:5000${proj.image_url}`} 
                          alt={proj.title} 
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                        />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                            <Maximize2 className="text-white w-5 h-5 drop-shadow-md" />
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="col-span-3 text-sm text-slate-400 italic">No images available.</div>
                  )}
                </div>
              </div>

            </aside>

          </div>
        </div>
      </section>

      {/* 
         ✅ LIGHTBOX MODAL WITH NAVIGATION 
      */}
      {lightboxIndex !== null && (
        <div 
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 backdrop-blur-sm animate-fadeIn select-none"
          onClick={() => setLightboxIndex(null)}
        >
            {/* Close Button */}
            <button 
                className="absolute top-6 right-6 text-white/70 hover:text-white bg-white/10 hover:bg-red-500/80 p-2 rounded-full transition-all z-50"
                onClick={() => setLightboxIndex(null)}
            >
                <X size={28} />
            </button>

            {/* Left Arrow (Prev) */}
            <button 
                className="absolute left-4 md:left-8 text-white/50 hover:text-white bg-black/20 hover:bg-blue-600 p-3 rounded-full transition-all z-50 hidden md:block"
                onClick={prevImage}
            >
                <ChevronLeft size={40} />
            </button>

            {/* Main Image */}
            <div className="relative max-w-5xl w-full max-h-[85vh] flex flex-col items-center">
                <img 
                    src={`http://localhost:5000${projectGallery[lightboxIndex].image_url}`} 
                    alt="Full View" 
                    className="max-w-full max-h-[80vh] rounded shadow-2xl object-contain border border-white/10"
                    onClick={(e) => e.stopPropagation()} 
                />
                
                {/* Caption / Title */}
                <div className="mt-4 text-white text-center" onClick={(e) => e.stopPropagation()}>
                    <h3 className="text-lg font-bold">{projectGallery[lightboxIndex].title}</h3>
                    <p className="text-sm text-white/60">
                        {lightboxIndex + 1} / {projectGallery.length}
                    </p>
                </div>
            </div>

            {/* Right Arrow (Next) */}
            <button 
                className="absolute right-4 md:right-8 text-white/50 hover:text-white bg-black/20 hover:bg-blue-600 p-3 rounded-full transition-all z-50 hidden md:block"
                onClick={nextImage}
            >
                <ChevronRight size={40} />
            </button>
        </div>
      )}

    </div>
  );
};

export default News;