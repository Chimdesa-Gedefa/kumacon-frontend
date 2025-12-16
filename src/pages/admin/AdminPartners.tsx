import { useState, useEffect } from "react";
import axios from "axios";
import { Trash2, Plus, Globe, Handshake, Upload, Pencil, X } from "lucide-react";

interface Partner { id: number; name: string; category: string; website: string; logo: string; }

const CATEGORIES = [
  "Government Agencies",
  "Private Developers",
  "International NGOs",
  "Equipment Suppliers"
];

const AdminPartners = () => {
  const [partners, setPartners] = useState<Partner[]>([]);
  
  // State for Form
  const [formData, setFormData] = useState({ name: "", category: CATEGORIES[0], website: "" });
  const [file, setFile] = useState<File | null>(null);
  
  // State for Editing Mode (null = Add Mode, Number = Edit Mode)
  const [editingId, setEditingId] = useState<number | null>(null);

  const API_URL = "http://localhost:5000"; 

  const fetchPartners = async () => {
    try {
      const res = await axios.get(`${API_URL}/api/partners`);
      setPartners(res.data);
    } catch (err) { console.error("Error fetching partners:", err); }
  };

  useEffect(() => { fetchPartners(); }, []);

  // ✅ FIXED: Handle Edit with safe value checks
  const handleEdit = (partner: Partner) => {
    setEditingId(partner.id);
    
    // We use ( || "") to ensure we don't pass null to the input, which keeps it controlled
    setFormData({
        name: partner.name || "",
        category: partner.category || CATEGORIES[0],
        website: partner.website || ""
    });
    setFile(null); 
    
    // Clear file input visually
    const fileInput = document.getElementById("partner-file") as HTMLInputElement;
    if(fileInput) fileInput.value = "";

    // Scroll to form
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Cancel Edit
  const handleCancel = () => {
    setEditingId(null);
    setFormData({ name: "", category: CATEGORIES[0], website: "" });
    setFile(null);
    const fileInput = document.getElementById("partner-file") as HTMLInputElement;
    if(fileInput) fileInput.value = "";
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const data = new FormData();
    data.append("name", formData.name);
    data.append("category", formData.category);
    data.append("website", formData.website);
    if (file) data.append("logo", file);

    try {
      if (editingId) {
        // UPDATE
        await axios.put(`${API_URL}/api/partners/${editingId}`, data, {
            headers: { "Content-Type": "multipart/form-data" }
        });
        alert("✅ Partner Updated Successfully");
      } else {
        // CREATE
        await axios.post(`${API_URL}/api/partners`, data, {
            headers: { "Content-Type": "multipart/form-data" }
        });
        alert("✅ Partner Added Successfully");
      }

      fetchPartners();
      handleCancel(); // Reset form
    } catch (err) { 
        console.error(err);
        alert("Failed to save partner."); 
    }
  };

  const handleDelete = async (id: number) => {
    if(confirm("Are you sure you want to delete this partner?")) {
      try {
        await axios.delete(`${API_URL}/api/partners/${id}`);
        fetchPartners();
      } catch (err) { alert("Error deleting partner"); }
    }
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 flex items-center gap-2 text-slate-800">
        <Handshake className="text-blue-600" /> Manage Partners
      </h1>
      
      {/* Form Section */}
      <div className={`p-6 rounded-xl shadow-sm border mb-8 transition-colors duration-300 ${editingId ? 'bg-amber-50 border-amber-200' : 'bg-white border-slate-200'}`}>
        <div className="flex justify-between items-center mb-4">
            <h2 className={`text-lg font-bold ${editingId ? 'text-amber-700' : 'text-slate-700'}`}>
                {editingId ? "Edit Partner" : "Add New Partner"}
            </h2>
            {editingId && (
                <button onClick={handleCancel} className="text-sm text-slate-500 hover:text-red-500 flex items-center gap-1">
                    <X size={16} /> Cancel
                </button>
            )}
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-4">
          
          <div className="md:col-span-1">
            <label className="text-xs font-bold text-slate-500 uppercase">Name</label>
            {/* ✅ ADDED: text-slate-900 bg-white to ensure visibility */}
            <input className="w-full border p-2 rounded focus:ring-2 ring-blue-500 outline-none text-slate-900 bg-white" 
              placeholder="Company Name" 
              value={formData.name} 
              onChange={e => setFormData({...formData, name: e.target.value})} required 
            />
          </div>

          <div className="md:col-span-1">
            <label className="text-xs font-bold text-slate-500 uppercase">Category</label>
            {/* ✅ ADDED: text-slate-900 bg-white */}
            <select className="w-full border p-2 rounded focus:ring-2 ring-blue-500 outline-none text-slate-900 bg-white" 
              value={formData.category} 
              onChange={e => setFormData({...formData, category: e.target.value})}>
                {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
            </select>
          </div>

          <div className="md:col-span-1">
            <label className="text-xs font-bold text-slate-500 uppercase">Website</label>
            {/* ✅ ADDED: text-slate-900 bg-white */}
            <input className="w-full border p-2 rounded focus:ring-2 ring-blue-500 outline-none text-slate-900 bg-white" 
              placeholder="https://..." 
              value={formData.website} 
              onChange={e => setFormData({...formData, website: e.target.value})} 
            />
          </div>

          <div className="md:col-span-1">
            <label className="text-xs font-bold text-slate-500 uppercase">
                {editingId ? "Update Logo (Optional)" : "Logo"}
            </label>
            <div className="relative">
              <input id="partner-file" type="file" className="hidden" 
                onChange={e => setFile(e.target.files ? e.target.files[0] : null)} 
              />
              <label htmlFor="partner-file" className="flex items-center justify-center gap-2 w-full border border-dashed border-blue-300 bg-blue-50 text-blue-600 p-2 rounded cursor-pointer hover:bg-blue-100 transition truncate">
                <Upload size={16} /> {file ? "File Selected" : (editingId ? "Change Logo" : "Upload Logo")}
              </label>
            </div>
          </div>

          <button className={`md:col-span-4 text-white py-3 rounded-lg font-bold flex justify-center items-center gap-2 mt-2 shadow-md transition-all ${editingId ? 'bg-amber-600 hover:bg-amber-700' : 'bg-blue-600 hover:bg-blue-700'}`}>
            {editingId ? <Pencil size={18} /> : <Plus size={18} />} 
            {editingId ? "Update Partner" : "Add Partner"}
          </button>
        </form>
      </div>

      {/* List Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {partners.map(p => (
          <div key={p.id} className={`p-4 rounded-lg shadow-sm border flex items-center justify-between transition-colors ${editingId === p.id ? 'bg-amber-50 border-amber-300 ring-1 ring-amber-300' : 'bg-white border-slate-200'}`}>
            <div className="flex items-center gap-3">
              {p.logo ? (
                <img src={`${API_URL}${p.logo}`} alt={p.name} className="w-12 h-12 object-contain border rounded p-1 bg-white" />
              ) : (
                <div className="w-12 h-12 bg-slate-100 rounded flex items-center justify-center text-slate-400 font-bold">{p.name[0]}</div>
              )}
              <div className="overflow-hidden">
                <h4 className="font-bold text-slate-800 leading-tight truncate">{p.name}</h4>
                <p className="text-xs text-slate-500 truncate">{p.category}</p>
                {p.website && <a href={p.website} target="_blank" rel="noreferrer" className="text-xs text-blue-500 hover:underline flex items-center gap-1"><Globe size={10} /> Visit</a>}
              </div>
            </div>
            
            <div className="flex gap-2">
                {/* EDIT BUTTON */}
                <button onClick={() => handleEdit(p)} className="p-2 text-slate-400 hover:text-amber-600 hover:bg-amber-50 rounded-full transition">
                    <Pencil size={18} />
                </button>
                {/* DELETE BUTTON */}
                <button onClick={() => handleDelete(p.id)} className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-full transition">
                    <Trash2 size={18} />
                </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminPartners;