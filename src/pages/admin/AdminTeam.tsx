import { useState, useEffect, useRef } from "react";
import axios from "axios";
import { Trash2, UserPlus, Users, Pencil, X, Save } from "lucide-react";

const AdminTeam = () => {
  const [members, setMembers] = useState([]);
  const [formData, setFormData] = useState({ name: "", role: "", bio: "" });
  const [file, setFile] = useState(null);
  const [editingId, setEditingId] = useState(null); // ✅ Track Edit Mode
  
  const fileInputRef = useRef(null);

  // FETCH MEMBERS
  const fetchMembers = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/team");
      setMembers(res.data);
    } catch (err) { console.error("Error fetching team:", err); }
  };

  useEffect(() => { fetchMembers(); }, []);

  // HANDLE SUBMIT (Create OR Update)
  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append("name", formData.name);
    data.append("role", formData.role);
    data.append("bio", formData.bio);
    if (file) data.append("image", file);

    try {
      if (editingId) {
        // ✅ UPDATE REQUEST
        await axios.put(`http://localhost:5000/api/team/${editingId}`, data, {
            headers: { "Content-Type": "multipart/form-data" }
        });
        alert("✅ Member Updated Successfully");
      } else {
        // ✅ CREATE REQUEST
        await axios.post("http://localhost:5000/api/team", data, {
            headers: { "Content-Type": "multipart/form-data" }
        });
        alert("✅ Member Added Successfully");
      }
      
      handleCancel(); // Reset form
      fetchMembers(); // Refresh list
    } catch (err) { 
        console.error(err);
        alert("Operation failed."); 
    }
  };

  // HANDLE EDIT CLICK
  const handleEdit = (member) => {
    setEditingId(member.id);
    setFormData({
        name: member.name,
        role: member.role,
        bio: member.bio || ""
    });
    setFile(null); // Clear file input (optional to update)
    window.scrollTo({ top: 0, behavior: 'smooth' }); // Scroll to top
  };

  // HANDLE CANCEL / RESET
  const handleCancel = () => {
    setEditingId(null);
    setFormData({ name: "", role: "", bio: "" });
    setFile(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  // HANDLE DELETE
  const handleDelete = async (id) => {
    if(confirm("Are you sure you want to delete this member?")) {
      try {
        await axios.delete(`http://localhost:5000/api/team/${id}`);
        fetchMembers();
      } catch (err) { alert("Error deleting member"); }
    }
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 flex items-center gap-2 text-slate-800">
        <Users className="text-blue-600"/> Manage Team
      </h1>
      
      {/* FORM SECTION */}
      <div className={`p-6 rounded-xl shadow-md border mb-10 transition-colors ${editingId ? 'bg-amber-50 border-amber-200' : 'bg-white border-slate-200'}`}>
        <div className="flex justify-between items-center mb-4">
            <h2 className={`text-xl font-bold flex items-center gap-2 ${editingId ? 'text-amber-700' : 'text-slate-700'}`}>
                {editingId ? <Pencil size={20}/> : <UserPlus size={20}/>} 
                {editingId ? "Edit Team Member" : "Add Team Member"}
            </h2>
            {editingId && (
                <button onClick={handleCancel} className="text-slate-500 hover:text-slate-700 text-sm font-medium flex items-center gap-1">
                    <X size={16}/> Cancel
                </button>
            )}
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input 
            className="border border-slate-300 p-3 rounded-lg outline-none focus:ring-2 ring-blue-500 bg-white" 
            placeholder="Full Name" 
            value={formData.name} 
            onChange={e => setFormData({...formData, name: e.target.value})} 
            required 
          />
          <input 
            className="border border-slate-300 p-3 rounded-lg outline-none focus:ring-2 ring-blue-500 bg-white" 
            placeholder="Role / Position" 
            value={formData.role} 
            onChange={e => setFormData({...formData, role: e.target.value})} 
            required 
          />
          <textarea 
            className="border border-slate-300 p-3 rounded-lg outline-none focus:ring-2 ring-blue-500 md:col-span-2 h-24 resize-none bg-white" 
            placeholder="Short Bio..." 
            value={formData.bio} 
            onChange={e => setFormData({...formData, bio: e.target.value})} 
          />
          
          {/* File Input */}
          <div className="md:col-span-2">
            <label className="block text-sm font-bold text-slate-500 mb-1">
                {editingId ? "Update Profile Picture (Optional)" : "Profile Picture"}
            </label>
            <input 
                type="file" 
                ref={fileInputRef}
                accept="image/*"
                onChange={e => setFile(e.target.files ? e.target.files[0] : null)} 
                className="block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
            />
          </div>
          
          <button type="submit" className={`p-3 rounded-lg md:col-span-2 font-bold transition-colors flex justify-center items-center gap-2 text-white ${editingId ? 'bg-amber-600 hover:bg-amber-700' : 'bg-blue-900 hover:bg-blue-800'}`}>
            <Save size={18} />
            {editingId ? "Update Member" : "Save Member"}
          </button>
        </form>
      </div>

      {/* DISPLAY LIST */}
      <h2 className="text-xl font-bold mb-4 text-slate-700">Current Team Members</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {members.map(m => (
          <div key={m.id} className={`bg-white p-6 rounded-xl shadow-sm border flex flex-col items-center hover:shadow-md transition-all ${editingId === m.id ? 'ring-2 ring-amber-400 border-amber-400' : 'border-slate-200'}`}>
            <div className="w-24 h-24 rounded-full overflow-hidden mb-4 border-2 border-slate-100 shadow-sm relative group">
                {m.image ? (
                    <img 
                        src={`http://localhost:5000${m.image}`} 
                        alt={m.name} 
                        className="w-full h-full object-cover"
                        onError={(e) => { e.target.src = 'https://via.placeholder.com/150?text=No+Img'; }}
                    />
                ) : (
                    <div className="w-full h-full bg-slate-100 flex items-center justify-center text-slate-400 font-bold">No Img</div>
                )}
            </div>
            
            <h3 className="font-bold text-lg text-slate-900 text-center">{m.name}</h3>
            <p className="text-amber-600 text-sm font-medium mb-2 uppercase tracking-wide text-center">{m.role}</p>
            <p className="text-slate-500 text-xs line-clamp-2 mb-4 text-center">{m.bio}</p>
            
            <div className="flex gap-2 mt-auto w-full">
                <button 
                    onClick={() => handleEdit(m)} 
                    className="flex-1 flex justify-center items-center gap-1 text-amber-600 hover:text-amber-800 text-xs font-bold bg-amber-50 hover:bg-amber-100 py-2 rounded-lg transition-colors"
                >
                    <Pencil size={14}/> Edit
                </button>
                <button 
                    onClick={() => handleDelete(m.id)} 
                    className="flex-1 flex justify-center items-center gap-1 text-red-500 hover:text-red-700 text-xs font-bold bg-red-50 hover:bg-red-100 py-2 rounded-lg transition-colors"
                >
                    <Trash2 size={14}/> Delete
                </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminTeam;