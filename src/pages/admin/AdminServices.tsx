import { useState, useEffect, useRef } from "react";
import axios from "axios";
import { Trash2, Edit, X, PlusCircle, Save } from "lucide-react"; // Make sure to install lucide-react if needed

interface Service {
  id: number;
  title: string;
  category: string;
  description: string;
  image_url: string;
}

const SERVICE_OPTIONS = [
  {
    label: "General Construction",
    options: [
      "Building Construction",
      "Road & Bridge Construction",
      "Urban Drainage & Flood Protection",
      "Sanitary & Electrical Works"
    ]
  },
  {
    label: "Water Works",
    options: [
      "Water Projects",
      "Water Supply Projects",
      "Urban Drainage Systems & Flood Protection",
      "Irrigation Systems"
    ]
  }
];

const AdminServices = () => {
  const [services, setServices] = useState<Service[]>([]);
  const [formData, setFormData] = useState({ title: "", description: "" });
  const [file, setFile] = useState<File | null>(null);
  const [editingId, setEditingId] = useState<number | null>(null); // ✅ Tracks Edit Mode

  // Ref to clear file input manually
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Fetch Data
  const fetchServices = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/services");
      setServices(res.data);
    } catch (err) { console.error("Error fetching services:", err); }
  };

  useEffect(() => { fetchServices(); }, []);

  // Handle Edit Click
  const handleEdit = (service: Service) => {
    setFormData({ 
      title: service.title, 
      description: service.description 
    });
    setEditingId(service.id);
    setFile(null); // Reset file (optional to change)
    window.scrollTo({ top: 0, behavior: 'smooth' }); // Scroll to form
  };

  // Handle Cancel Edit
  const handleCancel = () => {
    setFormData({ title: "", description: "" });
    setEditingId(null);
    setFile(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  // Handle Submit (Create OR Update)
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Determine Category
    let selectedCategory = "General Construction";
    SERVICE_OPTIONS.forEach(group => {
      if (group.options.includes(formData.title)) {
        selectedCategory = group.label;
      }
    });

    const data = new FormData();
    data.append("title", formData.title);
    data.append("category", selectedCategory);
    data.append("description", formData.description);
    if (file) {
        data.append("icon", file);
    }

    try {
      if (editingId) {
        // ✅ UPDATE (PUT)
        await axios.put(`http://localhost:5000/api/services/${editingId}`, data, {
            headers: { "Content-Type": "multipart/form-data" }
        });
        alert("Service Updated Successfully!");
      } else {
        // ✅ CREATE (POST)
        await axios.post("http://localhost:5000/api/services", data, {
            headers: { "Content-Type": "multipart/form-data" }
        });
        alert("Service Added Successfully!");
      }

      fetchServices();
      handleCancel(); // Reset form
    } catch (err) {
      console.error(err);
      alert("Operation failed. Check console.");
    }
  };

  // Handle Delete
  const handleDelete = async (id: number) => {
    if(!confirm("Are you sure you want to delete this service?")) return;
    try {
        await axios.delete(`http://localhost:5000/api/services/${id}`);
        fetchServices();
    } catch (err) {
        alert("Failed to delete service.");
    }
  };

  return (
    <div className="p-6 font-sans max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-slate-800">Manage Services</h1>
        <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded">
            {services.length} Services Found
        </span>
      </div>
      
      {/* FORM SECTION */}
      <div className={`p-6 rounded-xl shadow-sm border mb-8 transition-colors duration-300 ${editingId ? 'bg-amber-50 border-amber-200' : 'bg-white border-slate-200'}`}>
        <div className="flex justify-between items-center mb-4">
            <h2 className={`text-xl font-bold flex items-center gap-2 ${editingId ? 'text-amber-700' : 'text-slate-700'}`}>
                {editingId ? <Edit className="w-5 h-5"/> : <PlusCircle className="w-5 h-5"/>}
                {editingId ? "Edit Service" : "Add New Service"}
            </h2>
            {editingId && (
                <button onClick={handleCancel} className="text-slate-500 hover:text-slate-700 flex items-center gap-1 text-sm font-medium">
                    <X className="w-4 h-4" /> Cancel
                </button>
            )}
        </div>

        <form onSubmit={handleSubmit} className="grid gap-5">
          <div className="grid md:grid-cols-2 gap-5">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-bold text-slate-700">Service Title</label>
                <select 
                  className="border border-slate-300 p-2.5 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white" 
                  value={formData.title} 
                  onChange={e => setFormData({...formData, title: e.target.value})}
                  required
                >
                  <option value="">-- Select Service Type --</option>
                  {SERVICE_OPTIONS.map((group) => (
                    <optgroup key={group.label} label={group.label}>
                      {group.options.map((option) => (
                        <option key={option} value={option}>{option}</option>
                      ))}
                    </optgroup>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm font-bold text-slate-700">
                    {editingId ? "Update Image (Optional)" : "Upload Image"}
                </label>
                <input 
                  type="file" 
                  ref={fileInputRef}
                  className="border border-slate-300 p-2 rounded-lg bg-white file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                  onChange={e => setFile(e.target.files ? e.target.files[0] : null)} 
                />
              </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-bold text-slate-700">Description</label>
            <textarea 
              className="border border-slate-300 p-3 rounded-lg h-28 focus:ring-2 focus:ring-blue-500 outline-none resize-none" 
              placeholder="Enter service details..." 
              value={formData.description} 
              onChange={e => setFormData({...formData, description: e.target.value})}
              required 
            />
          </div>

          <button className={`p-3 rounded-lg font-bold text-white shadow-md transition-all flex justify-center items-center gap-2 ${editingId ? 'bg-amber-600 hover:bg-amber-700' : 'bg-blue-900 hover:bg-blue-800'}`}>
            <Save className="w-5 h-5" />
            {editingId ? "Update Service" : "Save Service"}
          </button>
        </form>
      </div>

      {/* LIST SECTION */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {services.map(s => (
          <div key={s.id} className={`bg-white p-4 rounded-xl shadow-sm border flex flex-col justify-between transition-all hover:shadow-md ${editingId === s.id ? 'ring-2 ring-amber-400 border-amber-400' : 'border-slate-200'}`}>
            
            <div className="flex gap-4 mb-4">
              {s.image_url ? (
                <img src={`http://localhost:5000${s.image_url}`} className="w-16 h-16 object-cover rounded-lg bg-slate-100 border border-slate-100 shadow-sm shrink-0"/>
              ) : (
                <div className="w-16 h-16 bg-slate-100 rounded-lg flex items-center justify-center text-xs text-slate-400 shrink-0">No Img</div>
              )}
              
              <div className="overflow-hidden">
                <span className={`text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 rounded-full mb-1 inline-block ${s.category === 'Water Works' ? 'bg-cyan-100 text-cyan-700' : 'bg-orange-100 text-orange-700'}`}>
                  {s.category}
                </span>
                <h3 className="font-bold text-slate-900 text-sm leading-tight">{s.title}</h3>
              </div>
            </div>

            <p className="text-xs text-slate-500 line-clamp-3 mb-4 h-10">{s.description}</p>

            <div className="flex gap-2 mt-auto pt-3 border-t border-slate-100">
                <button 
                  onClick={() => handleEdit(s)} 
                  className="flex-1 flex items-center justify-center gap-1 text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 py-2 rounded-lg transition-colors"
                >
                  <Edit className="w-3 h-3" /> Edit
                </button>
                <button 
                  onClick={() => handleDelete(s.id)} 
                  className="flex-1 flex items-center justify-center gap-1 text-xs font-bold bg-red-50 hover:bg-red-100 text-red-600 py-2 rounded-lg transition-colors"
                >
                  <Trash2 className="w-3 h-3" /> Delete
                </button>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminServices;