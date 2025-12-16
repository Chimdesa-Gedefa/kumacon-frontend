import { useState, useEffect } from "react";
import axios from "axios";
import { Save, Image as ImageIcon, Type } from "lucide-react";

const AdminCompanyInfo = () => {
  const [formData, setFormData] = useState({ title: "", subtitle: "", description: "" });
  const [currentImage, setCurrentImage] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  // Fetch current data
  const fetchAbout = async () => {
    try {
      // Calls the backend route we just created (company_about.js)
      const res = await axios.get("http://localhost:5000/api/about");
      if (res.data && (res.data.title || res.data.description)) {
        setFormData({
          title: res.data.title || "",
          subtitle: res.data.subtitle || "",
          description: res.data.description || ""
        });
        setCurrentImage(res.data.image);
      }
    } catch (err) {
      console.error("Error loading data", err);
    }
  };

  useEffect(() => { fetchAbout(); }, []);

  // Submit Handler
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const data = new FormData();
    data.append("title", formData.title);
    data.append("subtitle", formData.subtitle);
    data.append("description", formData.description);
    if (file) data.append("image", file);

    try {
      await axios.post("http://localhost:5000/api/about", data, {
        headers: { "Content-Type": "multipart/form-data" }
      });
      alert("✅ Company Info Updated!");
      fetchAbout(); 
      setFile(null); 
    } catch (err) {
      console.error(err);
      alert("❌ Error updating content");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-8 text-slate-800 flex items-center gap-2">
        <Type className="text-blue-600" /> Manage "Who We Are"
      </h1>

      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
        <form onSubmit={handleSubmit} className="grid gap-6">
          
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Badge Title</label>
            <input 
              className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" 
              value={formData.title} 
              onChange={e => setFormData({...formData, title: e.target.value})} 
              placeholder="e.g. KumaCon Construction" 
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Subtitle</label>
            <input 
              className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" 
              value={formData.subtitle} 
              onChange={e => setFormData({...formData, subtitle: e.target.value})} 
              placeholder="e.g. Established 2015 — Excellence in Engineering." 
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Description</label>
            <textarea 
              className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none h-60 leading-relaxed" 
              value={formData.description} 
              onChange={e => setFormData({...formData, description: e.target.value})} 
              placeholder="Enter company bio..." 
            />
          </div>

          <div className="border-t pt-6">
            <label className="block text-sm font-bold text-slate-700 mb-4 flex items-center gap-2">
              <ImageIcon size={18} /> Section Image
            </label>
            
            <div className="flex items-start gap-6">
              {currentImage && (
                <div className="w-40 h-40 rounded-lg overflow-hidden border shadow-sm shrink-0">
                  <img src={`http://localhost:5000${currentImage}`} className="w-full h-full object-cover" alt="Current" />
                </div>
              )}
              <input 
                type="file" 
                className="block w-full text-sm text-slate-500 file:mr-4 file:py-2.5 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 cursor-pointer"
                onChange={e => setFile(e.target.files ? e.target.files[0] : null)} 
              />
            </div>
          </div>

          <button 
            disabled={loading}
            className="mt-4 bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-lg font-bold flex items-center justify-center gap-2 transition-all shadow-md disabled:opacity-50"
          >
            {loading ? "Saving..." : <><Save size={18} /> Update Content</>}
          </button>

        </form>
      </div>
    </div>
  );
};

export default AdminCompanyInfo;