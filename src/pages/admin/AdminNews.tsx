import { useState, useEffect } from "react";
import axios from "axios";
import { Trash2, Plus, FileText, Pencil, X, Save } from "lucide-react";

interface NewsItem {
  id: number;
  title: string;
  category: string;
  date: string;
  excerpt: string;
  content: string;
  image_url: string;
}

const AdminNews = () => {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [editingId, setEditingId] = useState<number | null>(null); // Track if we are editing
  
  // FORM STATE
  const [formData, setFormData] = useState({
    title: "",
    category: "General",
    excerpt: "",
    content: "",
    date: new Date().toISOString().split('T')[0],
  });
  const [file, setFile] = useState<File | null>(null);

  const API_URL = "http://localhost:5000/api/news";

  const fetchNews = async () => {
    try {
      const res = await axios.get(API_URL);
      setNews(res.data);
    } catch (err) {
      console.error("Error fetching news:", err);
    }
  };

  useEffect(() => { fetchNews(); }, []);

  // --- HANDLE SUBMIT (ADD OR UPDATE) ---
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Create FormData object for file upload
    const data = new FormData();
    data.append("title", formData.title);
    data.append("category", formData.category);
    data.append("date", formData.date);
    data.append("excerpt", formData.excerpt);
    data.append("content", formData.content);
    if (file) data.append("image", file);

    try {
      if (editingId) {
        // --- UPDATE EXISTING (PUT) ---
        await axios.put(`${API_URL}/${editingId}`, data, {
            headers: { "Content-Type": "multipart/form-data" }
        });
        alert("✅ News Updated Successfully!");
      } else {
        // --- ADD NEW (POST) ---
        await axios.post(API_URL, data, {
            headers: { "Content-Type": "multipart/form-data" }
        });
        alert("✅ News Published Successfully!");
      }

      // Reset Form
      resetForm();
      fetchNews();
    } catch (err: any) {
      console.error(err);
      alert(err.response?.data?.error || "Error saving news.");
    }
  };

  // --- HANDLE DELETE ---
  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this news item?")) return;
    try {
      await axios.delete(`${API_URL}/${id}`);
      fetchNews();
    } catch (err) { 
      console.error(err);
      alert("Error deleting news."); 
    }
  };

  // --- HANDLE EDIT CLICK ---
  const handleEditClick = (item: NewsItem) => {
    setEditingId(item.id);
    setFormData({
        title: item.title,
        category: item.category,
        date: item.date.split('T')[0], // Ensure date format YYYY-MM-DD
        excerpt: item.excerpt,
        content: item.content
    });
    setFile(null); // Reset file input (optional to upload new one)
    window.scrollTo({ top: 0, behavior: 'smooth' }); // Scroll to form
  };

  // --- RESET FORM ---
  const resetForm = () => {
    setEditingId(null);
    setFormData({ 
        title: "", 
        category: "General", 
        excerpt: "", 
        content: "", 
        date: new Date().toISOString().split('T')[0] 
    });
    setFile(null);
  };

  return (
    <div className="p-6 max-w-6xl mx-auto bg-slate-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 flex items-center gap-2 text-slate-900">
        <FileText className="text-blue-600" /> Manage News
      </h1>

      {/* --- FORM SECTION --- */}
      <div className="bg-white p-6 rounded-xl shadow-md border border-slate-300 mb-8">
        <div className="flex justify-between items-center mb-4">
            <h2 className={`text-xl font-bold ${editingId ? "text-amber-600" : "text-slate-800"}`}>
                {editingId ? "✏️ Edit News Item" : "📝 Post New News"}
            </h2>
            {editingId && (
                <button onClick={resetForm} className="text-sm text-slate-500 flex items-center gap-1 hover:text-red-500">
                    <X size={16} /> Cancel Edit
                </button>
            )}
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-5">
          
          <div className="md:col-span-1">
            <label className="text-xs font-bold text-slate-600 uppercase mb-1 block">Headline</label>
            <input className="w-full border border-slate-300 p-3 rounded-lg outline-none focus:ring-2 ring-blue-500 text-slate-900 bg-white placeholder-slate-400"
              value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} required 
              placeholder="Enter news title..."
            />
          </div>

          <div className="md:col-span-1">
             <label className="text-xs font-bold text-slate-600 uppercase mb-1 block">Category</label>
             <input className="w-full border border-slate-300 p-3 rounded-lg outline-none focus:ring-2 ring-blue-500 text-slate-900 bg-white placeholder-slate-400"
              placeholder="e.g. Construction, Updates"
              value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })} required 
            />
          </div>

          <div className="md:col-span-1">
            <label className="text-xs font-bold text-slate-600 uppercase mb-1 block">Date</label>
            <input type="date" className="w-full border border-slate-300 p-3 rounded-lg outline-none focus:ring-2 ring-blue-500 text-slate-900 bg-white"
              value={formData.date} onChange={(e) => setFormData({ ...formData, date: e.target.value })} required 
            />
          </div>

          <div className="md:col-span-1">
             <label className="text-xs font-bold text-slate-600 uppercase mb-1 block">Image (Optional)</label>
             <input type="file" className="w-full border border-slate-300 p-2 rounded-lg bg-slate-50 text-slate-700 text-sm"
               onChange={(e) => setFile(e.target.files ? e.target.files[0] : null)}
             />
          </div>

          <div className="md:col-span-2">
             <label className="text-xs font-bold text-slate-600 uppercase mb-1 block">Short Excerpt</label>
             <textarea className="w-full border border-slate-300 p-3 rounded-lg outline-none focus:ring-2 ring-blue-500 h-24 text-slate-900 bg-white placeholder-slate-400"
               value={formData.excerpt} onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })} required 
               placeholder="Brief summary shown on card..."
             ></textarea>
          </div>

          <div className="md:col-span-2">
             <label className="text-xs font-bold text-slate-600 uppercase mb-1 block">Full Content</label>
             <textarea className="w-full border border-slate-300 p-3 rounded-lg outline-none focus:ring-2 ring-blue-500 h-48 text-slate-900 bg-white placeholder-slate-400"
               value={formData.content} onChange={(e) => setFormData({ ...formData, content: e.target.value })} required 
               placeholder="Write the full article here..."
             ></textarea>
          </div>

          <button className={`md:col-span-2 py-3 rounded-lg font-bold text-white flex justify-center items-center gap-2 transition-colors ${editingId ? "bg-amber-600 hover:bg-amber-700" : "bg-blue-600 hover:bg-blue-700"}`}>
            {editingId ? <Save size={18} /> : <Plus size={18} />}
            {editingId ? "Update News" : "Publish News"}
          </button>
        </form>
      </div>

      {/* --- LIST SECTION --- */}
      <div className="grid gap-4">
        {news.map((n) => (
          <div key={n.id} className="bg-white p-4 rounded-lg shadow-sm border border-slate-300 flex items-center justify-between hover:shadow-md transition-shadow">
            <div className="flex items-center gap-4">
                {/* Thumbnail */}
                <div className="w-16 h-16 bg-slate-100 rounded overflow-hidden flex-shrink-0 border border-slate-200">
                    {n.image_url ? (
                        <img src={`http://localhost:5000${n.image_url}`} className="w-full h-full object-cover" alt="thumb"/>
                    ) : (
                        <div className="w-full h-full flex items-center justify-center text-slate-300"><FileText size={24}/></div>
                    )}
                </div>
                
                {/* Text Info */}
                <div>
                    <h4 className="font-bold text-slate-900 text-lg">{n.title}</h4>
                    <div className="flex gap-2 text-xs text-slate-500 font-medium mt-1">
                        <span className="bg-blue-50 text-blue-700 px-2 py-0.5 rounded border border-blue-100">{n.category}</span>
                        <span className="flex items-center">{new Date(n.date).toLocaleDateString()}</span>
                    </div>
                </div>
            </div>

            {/* Actions */}
            <div className="flex gap-2">
                <button 
                    onClick={() => handleEditClick(n)} 
                    className="p-2 text-amber-600 hover:bg-amber-50 rounded border border-transparent hover:border-amber-200 transition-all"
                    title="Edit"
                >
                    <Pencil size={20} />
                </button>
                <button 
                    onClick={() => handleDelete(n.id)} 
                    className="p-2 text-red-600 hover:bg-red-50 rounded border border-transparent hover:border-red-200 transition-all"
                    title="Delete"
                >
                    <Trash2 size={20} />
                </button>
            </div>
          </div>
        ))}

        {news.length === 0 && (
            <p className="text-center text-slate-500 py-10">No news items found. Create one above!</p>
        )}
      </div>
    </div>
  );
};

export default AdminNews;