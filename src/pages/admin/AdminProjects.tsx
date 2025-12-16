import { useState, useEffect, useRef } from "react";
import axios from "axios";
import { Trash2, Edit, X, PlusCircle, Save, MapPin, Calendar } from "lucide-react";

interface Project {
  id: number;
  title: string;
  category: string;
  location: string;
  date_text: string;
  description: string;
  image_url: string;
}

// Categories matched to your Project Pages
const PROJECT_CATEGORIES = [
  "Building Construction",
  "Road & Bridge",
  "Water Projects & Ponds",
  "Urban Drainage & Flood Protection",
  "Sanitary & Electrical"
];

const AdminProjects = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [formData, setFormData] = useState({ 
    title: "", 
    category: PROJECT_CATEGORIES[0], 
    location: "", 
    date_text: "", 
    description: "" 
  });
  const [file, setFile] = useState<File | null>(null);
  const [editingId, setEditingId] = useState<number | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Fetch Data
  const fetchProjects = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/projects");
      setProjects(res.data);
    } catch (err) { console.error("Error fetching projects:", err); }
  };

  useEffect(() => { fetchProjects(); }, []);

  // Handle Edit Click
  const handleEdit = (p: Project) => {
    setFormData({ 
      title: p.title, 
      category: p.category,
      location: p.location || "",
      date_text: p.date_text || "",
      description: p.description 
    });
    setEditingId(p.id);
    setFile(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handle Cancel
  const handleCancel = () => {
    setFormData({ title: "", category: PROJECT_CATEGORIES[0], location: "", date_text: "", description: "" });
    setEditingId(null);
    setFile(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  // Handle Submit
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const data = new FormData();
    data.append("title", formData.title);
    data.append("category", formData.category);
    data.append("location", formData.location);
    data.append("date_text", formData.date_text);
    data.append("description", formData.description);
    if (file) data.append("image", file); // Must match backend upload.single('image')

    try {
      if (editingId) {
        await axios.put(`http://localhost:5000/api/projects/${editingId}`, data, {
            headers: { "Content-Type": "multipart/form-data" }
        });
        alert("Project Updated!");
      } else {
        await axios.post("http://localhost:5000/api/projects", data, {
            headers: { "Content-Type": "multipart/form-data" }
        });
        alert("Project Created!");
      }
      fetchProjects();
      handleCancel();
    } catch (err) {
      console.error(err);
      alert("Operation failed.");
    }
  };

  // Handle Delete
  const handleDelete = async (id: number) => {
    if(!confirm("Delete this project?")) return;
    try {
        await axios.delete(`http://localhost:5000/api/projects/${id}`);
        fetchProjects();
    } catch (err) { alert("Delete failed."); }
  };

  return (
    <div className="p-6 font-sans max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-slate-800">Manage Projects</h1>
        <span className="bg-amber-100 text-amber-800 text-xs font-semibold px-2.5 py-0.5 rounded">
            {projects.length} Projects
        </span>
      </div>
      
      {/* FORM SECTION */}
      <div className={`p-6 rounded-xl shadow-sm border mb-8 transition-colors duration-300 ${editingId ? 'bg-amber-50 border-amber-200' : 'bg-white border-slate-200'}`}>
        <div className="flex justify-between items-center mb-4">
            <h2 className={`text-xl font-bold flex items-center gap-2 ${editingId ? 'text-amber-700' : 'text-slate-700'}`}>
                {editingId ? <Edit className="w-5 h-5"/> : <PlusCircle className="w-5 h-5"/>}
                {editingId ? "Edit Project" : "Add New Project"}
            </h2>
            {editingId && (
                <button onClick={handleCancel} className="text-slate-500 hover:text-slate-700 flex items-center gap-1 text-sm font-medium">
                    <X className="w-4 h-4" /> Cancel
                </button>
            )}
        </div>

        <form onSubmit={handleSubmit} className="grid gap-5">
          <div className="grid md:grid-cols-2 gap-5">
              <input 
                  className="border border-slate-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" 
                  placeholder="Project Title"
                  value={formData.title} 
                  onChange={e => setFormData({...formData, title: e.target.value})}
                  required
              />
              <select 
                  className="border border-slate-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white" 
                  value={formData.category} 
                  onChange={e => setFormData({...formData, category: e.target.value})}
              >
                  {PROJECT_CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              
              <div className="flex items-center gap-2 border border-slate-300 p-3 rounded-lg bg-white">
                 <MapPin className="text-slate-400 w-5 h-5" />
                 <input 
                    className="w-full outline-none"
                    placeholder="Location (e.g. Addis Ababa)"
                    value={formData.location}
                    onChange={e => setFormData({...formData, location: e.target.value})}
                 />
              </div>

              <div className="flex items-center gap-2 border border-slate-300 p-3 rounded-lg bg-white">
                 <Calendar className="text-slate-400 w-5 h-5" />
                 <input 
                    className="w-full outline-none"
                    placeholder="Status / Date (e.g. Completed 2024)"
                    value={formData.date_text}
                    onChange={e => setFormData({...formData, date_text: e.target.value})}
                 />
              </div>

              <div className="md:col-span-2">
                <input 
                  type="file" 
                  ref={fileInputRef}
                  className="w-full border border-slate-300 p-2 rounded-lg bg-white"
                  onChange={e => setFile(e.target.files ? e.target.files[0] : null)} 
                />
              </div>
          </div>

          <textarea 
              className="border border-slate-300 p-3 rounded-lg h-28 focus:ring-2 focus:ring-blue-500 outline-none resize-none" 
              placeholder="Detailed Description..." 
              value={formData.description} 
              onChange={e => setFormData({...formData, description: e.target.value})}
              required 
          />

          <button className={`p-3 rounded-lg font-bold text-white shadow-md transition-all flex justify-center items-center gap-2 ${editingId ? 'bg-amber-600 hover:bg-amber-700' : 'bg-blue-900 hover:bg-blue-800'}`}>
            <Save className="w-5 h-5" />
            {editingId ? "Update Project" : "Save Project"}
          </button>
        </form>
      </div>

      {/* LIST SECTION */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {projects.map(p => (
          <div key={p.id} className={`bg-white p-4 rounded-xl shadow-sm border flex flex-col justify-between transition-all hover:shadow-md ${editingId === p.id ? 'ring-2 ring-amber-400 border-amber-400' : 'border-slate-200'}`}>
            <div className="flex gap-4 mb-4">
              {p.image_url ? (
                <img src={`http://localhost:5000${p.image_url}`} className="w-20 h-20 object-cover rounded-lg bg-slate-100 border border-slate-100 shadow-sm shrink-0"/>
              ) : (
                <div className="w-20 h-20 bg-slate-100 rounded-lg flex items-center justify-center text-xs text-slate-400 shrink-0">No Img</div>
              )}
              <div className="overflow-hidden">
                <span className="text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 rounded-full mb-1 inline-block bg-blue-50 text-blue-700">
                  {p.category}
                </span>
                <h3 className="font-bold text-slate-900 text-sm leading-tight mb-1">{p.title}</h3>
                <span className="text-xs text-slate-400 flex items-center gap-1"><MapPin size={10}/> {p.location}</span>
              </div>
            </div>
            
            <div className="flex gap-2 mt-auto pt-3 border-t border-slate-100">
                <button onClick={() => handleEdit(p)} className="flex-1 flex items-center justify-center gap-1 text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 py-2 rounded-lg"><Edit className="w-3 h-3" /> Edit</button>
                <button onClick={() => handleDelete(p.id)} className="flex-1 flex items-center justify-center gap-1 text-xs font-bold bg-red-50 hover:bg-red-100 text-red-600 py-2 rounded-lg"><Trash2 className="w-3 h-3" /> Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminProjects;