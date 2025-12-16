import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Calendar, Tag, AlertCircle } from "lucide-react";

// ✅ Configuration
const API_URL = "http://localhost:5000/api/news";

const NewsDetail = () => {
  const { id } = useParams(); // Get the ID from the URL (e.g., "1")
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchArticle = async () => {
      try {
        const response = await fetch(`${API_URL}/${id}`);
        if (!response.ok) throw new Error("Article not found");
        const data = await response.json();
        setArticle(data);
      } catch (err) {
        console.error("Error fetching article:", err);
        setError("Unable to load this article.");
      } finally {
        setLoading(false);
      }
    };

    fetchArticle();
  }, [id]);

  // --- Helper Date Formatter ---
  const formatDate = (dateString) => {
    if (!dateString) return "";
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric', month: 'long', day: 'numeric'
    });
  };

  // --- Loading State ---
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white dark:bg-slate-950">
        <div className="w-12 h-12 border-4 border-amber-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  // --- Error State ---
  if (error || !article) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-white dark:bg-slate-950 px-4">
        <div className="text-red-500 mb-4"><AlertCircle size={48} /></div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Article Not Found</h2>
        <Link to="/news" className="text-blue-600 hover:underline flex items-center gap-2">
          <ArrowLeft size={16} /> Back to News
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 pt-28 pb-16 transition-colors duration-300">
      
      {/* --- HERO / HEADER SECTION --- */}
      <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
        
        {/* Back Button */}
        <Link to="/" className="inline-flex items-center gap-2 text-slate-500 dark:text-slate-400 hover:text-amber-500 transition-colors mb-8 font-medium text-sm uppercase tracking-wide">
          <ArrowLeft size={16} /> Back to Home
        </Link>

        {/* Meta Data */}
        <div className="flex flex-wrap gap-4 items-center mb-6 text-sm font-medium text-slate-500 dark:text-slate-400">
          <span className="flex items-center gap-2 text-amber-500">
            <Calendar size={18} /> {formatDate(article.date)}
          </span>
          <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
          <span className="flex items-center gap-2 uppercase tracking-wider text-xs font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20 px-3 py-1 rounded-full">
            <Tag size={14} /> {article.category || "Update"}
          </span>
        </div>

        {/* Title */}
        <h1 className="text-3xl md:text-5xl font-serif font-bold text-blue-900 dark:text-white mb-8 leading-tight">
          {article.title}
        </h1>

        {/* Image (Optional - If your DB has images) */}
        {article.image_url && (
          <div className="mb-12 rounded-2xl overflow-hidden shadow-lg border border-slate-100 dark:border-slate-800">
            <img 
              src={`http://localhost:5000${article.image_url}`} 
              alt={article.title} 
              className="w-full h-auto object-cover max-h-[500px]"
            />
          </div>
        )}

        {/* --- CONTENT --- */}
        <div className="prose prose-lg prose-slate dark:prose-invert max-w-none">
          {/* Using your requested branding font styles */}
          <div className="text-slate-600 dark:text-slate-300 space-y-6 text-lg leading-relaxed font-light text-justify whitespace-pre-line">
            {article.content || article.description || article.excerpt}
          </div>
        </div>

      </div>
    </div>
  );
};

export default NewsDetail;