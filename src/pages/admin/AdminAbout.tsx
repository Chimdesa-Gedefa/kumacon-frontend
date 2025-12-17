import React, { useState, useEffect } from "react";
import { supabase } from "../supabaseClient"; // Ensure this path is correct

const AdminAbout = () => {
  const [formData, setFormData] = useState({ title: "", subtitle: "", description: "" });
  const [currentImage, setCurrentImage] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  // 1. Fetch the current "About" data
  const fetchAbout = async () => {
    try {
      const { data, error } = await supabase
        .from('company_about')
        .select('*')
        .order('id', { ascending: false })
        .limit(1)
        .single();

      if (error && error.code !== 'PGRST116') { // Ignore "no rows" error
        console.error("Error fetching data:", error);
      }

      if (data) {
        setFormData({
          title: data.title || "",
          subtitle: data.subtitle || "",
          description: data.description || ""
        });
        setCurrentImage(data.image);
      }
    } catch (err) {
      console.error("Unexpected error:", err);
    }
  };

  useEffect(() => {
    fetchAbout();
  }, []);

  // 2. Helper to display the image URL
  const getImageUrl = (path: string) => {
    if (!path) return "";
    if (path.startsWith("http")) return path;
    const projectUrl = import.meta.env.VITE_SUPABASE_URL || process.env.REACT_APP_SUPABASE_URL;
    const cleanPath = path.replace('/uploads/', '');
    return `${projectUrl}/storage/v1/object/public/uploads/${cleanPath}`;
  };

  // 3. Handle Form Submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      let imagePath = currentImage;

      // A. Upload Image if a new file is selected
      if (file) {
        const fileExt = file.name.split('.').pop();
        const fileName = `company-${Date.now()}.${fileExt}`;
        const { error: uploadError } = await supabase.storage
          .from('uploads')
          .upload(fileName, file);

        if (uploadError) throw uploadError;

        // Save path consistent with your frontend logic (e.g. /uploads/filename.jpg)
        imagePath = `/uploads/${fileName}`;
      }

      // B. Insert new record into Database
      const { error: insertError } = await supabase
        .from('company_about')
        .insert([
          {
            title: formData.title,
            subtitle: formData.subtitle,
            description: formData.description,
            image: imagePath,
            // 'created_at' is handled automatically by DB
          }
        ]);

      if (insertError) throw insertError;

      alert("✅ About Us Content Updated Successfully!");
      setFile(null); // Clear file input
      fetchAbout();  // Refresh view
    } catch (err: any) {
      console.error("Error updating info:", err);
      alert(`Error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Manage "Who We Are"</h1>
      <div className="bg-white p-6 rounded shadow border max-w-3xl">
        <form onSubmit={handleSubmit} className="grid gap-4">
          
          {/* Title */}
          <div>
            <label className="block text-sm font-bold mb-1">Title</label>
            <input 
              className="border p-2 rounded w-full" 
              value={formData.title} 
              onChange={e => setFormData({...formData, title: e.target.value})} 
              placeholder="e.g. Trusted Partners in Development" 
            />
          </div>

          {/* Subtitle */}
          <div>
            <label className="block text-sm font-bold mb-1">Subtitle / Badge</label>
            <input 
              className="border p-2 rounded w-full" 
              value={formData.subtitle} 
              onChange={e => setFormData({...formData, subtitle: e.target.value})} 
              placeholder="e.g. Who We Are" 
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-bold mb-1">Description</label>
            <textarea 
              className="border p-2 rounded w-full h-40" 
              value={formData.description} 
              onChange={e => setFormData({...formData, description: e.target.value})} 
              placeholder="Main content text..." 
            />
          </div>

          {/* Image Upload */}
          <div>
            <label className="block text-sm font-bold mb-1">Current Image</label>
            {currentImage && (
              <img 
                src={getImageUrl(currentImage)} 
                className="w-40 h-auto rounded mb-2 border" 
                alt="Current" 
              />
            )}
            <input 
              type="file" 
              accept="image/*"
              onChange={e => setFile(e.target.files ? e.target.files[0] : null)} 
              className="block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
            />
          </div>

          {/* Submit Button */}
          <button 
            disabled={loading}
            className={`p-2 rounded font-bold text-white transition-colors ${loading ? 'bg-gray-400' : 'bg-blue-600 hover:bg-blue-700'}`}
          >
            {loading ? "Uploading..." : "Update Content"}
          </button>

        </form>
      </div>
    </div>
  );
};

export default AdminAbout;
