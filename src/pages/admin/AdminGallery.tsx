import { useState, useEffect } from "react";
import axios from "axios";

interface GalleryItem { id: number; title: string; category: string; image: string; }

const CATEGORIES = ["buildings", "bridges", "roads", "water", "drainage", "team"];

const AdminGallery = () => {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [formData, setFormData] = useState({ title: "", category: CATEGORIES[0] });
  const [file, setFile] = useState<File | null>(null);

  const fetchGallery = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/gallery");
      setItems(res.data);
    } catch (err) { console.error(err); }
  };

  useEffect(() => { fetchGallery(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const data = new FormData();
    data.append("title", formData.title);
    data.append("category", formData.category);
    if (file) data.append("image", file);

    try {
      await axios.post("http://localhost:5000/api/gallery", data, { headers: { "Content-Type": "multipart/form-data" } });
      alert("Image Added");
      fetchGallery();
      setFormData({ title: "", category: CATEGORIES[0] });
      setFile(null);
    } catch (err) { alert("Error adding image"); }
  };

  const handleDelete = async (id: number) => {
    if(confirm("Delete image?")) {
      await axios.delete(`http://localhost:5000/api/gallery/${id}`);
      fetchGallery();
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Manage Gallery</h1>
      <div className="bg-white p-6 rounded shadow mb-8 border">
        <h2 className="text-xl font-semibold mb-4">Add Image</h2>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input className="border p-2 rounded" placeholder="Title/Caption" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} required />
          <select className="border p-2 rounded" value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})}>
            {CATEGORIES.map(c => <option key={c} value={c}>{c.toUpperCase()}</option>)}
          </select>
          <input type="file" onChange={e => setFile(e.target.files ? e.target.files[0] : null)} required />
          <button className="bg-blue-600 text-white p-2 rounded md:col-span-3">Upload Image</button>
        </form>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {items.map(item => (
          <div key={item.id} className="relative group rounded overflow-hidden shadow">
            <img src={`http://localhost:5000${item.image}`} className="w-full h-40 object-cover" />
            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center text-white transition">
              <span className="font-bold">{item.category}</span>
              <button onClick={() => handleDelete(item.id)} className="bg-red-600 px-3 py-1 rounded mt-2 text-xs">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
export default AdminGallery;