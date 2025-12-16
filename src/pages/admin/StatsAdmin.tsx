import React, { useState, useEffect } from "react";
import axios from "axios";
import { Trash2, Edit, Plus, Save, X, BarChart3 } from "lucide-react";

const API_URL = "http://localhost:5000/api/stats";

export default function StatsAdmin() {
  const [stats, setStats] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [currentId, setCurrentId] = useState<string | null>(null);

  const [formData, setFormData] = useState({ value: "", label: "", color: "blue" });

  const fetchStats = async () => {
    try {
      const res = await axios.get(API_URL);
      setStats(res.data);
    } catch (error) { console.error(error); } 
    finally { setLoading(false); }
  };

  useEffect(() => { fetchStats(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (isEditing && currentId) await axios.put(`${API_URL}/${currentId}`, formData);
      else await axios.post(API_URL, formData);
      
      setFormData({ value: "", label: "", color: "blue" });
      setIsEditing(false);
      fetchStats();
    } catch (error) { alert("Error saving stat"); }
  };

  const handleDelete = async (id: string) => {
    if(!window.confirm("Delete this stat?")) return;
    await axios.delete(`${API_URL}/${id}`);
    fetchStats();
  };

  const handleEdit = (item: any) => {
    setFormData({ value: item.value, label: item.label, color: item.color });
    setCurrentId(item.id);
    setIsEditing(true);
  };

  const colors = ["green", "blue", "amber", "orange", "red", "purple", "slate"];

  return (
    <div className="p-6 bg-slate-50 dark:bg-slate-950 min-h-screen">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-slate-800 dark:text-white mb-8">Manage Stats Numbers</h2>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Form */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-lg h-fit">
             <h3 className="font-bold mb-4 flex items-center gap-2 dark:text-white">
               {isEditing ? <Edit size={18}/> : <Plus size={18}/>} 
               {isEditing ? "Edit Stat" : "Add Stat"}
             </h3>
             <form onSubmit={handleSubmit} className="space-y-4">
               <div>
                 <label className="text-sm font-bold dark:text-slate-300">Value (e.g. 99%)</label>
                 <input type="text" required className="w-full p-2 border rounded dark:bg-slate-950 dark:border-slate-700 dark:text-white"
                   value={formData.value} onChange={e => setFormData({...formData, value: e.target.value})} />
               </div>
               <div>
                 <label className="text-sm font-bold dark:text-slate-300">Label (e.g. Happy Clients)</label>
                 <input type="text" required className="w-full p-2 border rounded dark:bg-slate-950 dark:border-slate-700 dark:text-white"
                   value={formData.label} onChange={e => setFormData({...formData, label: e.target.value})} />
               </div>
               <div>
                 <label className="text-sm font-bold dark:text-slate-300">Color</label>
                 <select className="w-full p-2 border rounded dark:bg-slate-950 dark:border-slate-700 dark:text-white capitalize"
                   value={formData.color} onChange={e => setFormData({...formData, color: e.target.value})}>
                    {colors.map(c => <option key={c} value={c}>{c}</option>)}
                 </select>
               </div>
               <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded font-bold hover:bg-blue-700">Save</button>
               {isEditing && <button onClick={() => {setIsEditing(false); setFormData({value:"", label:"", color:"blue"})}} type="button" className="w-full bg-gray-200 py-2 rounded">Cancel</button>}
             </form>
          </div>

          {/* List */}
          <div className="md:col-span-2 grid grid-cols-2 gap-4">
             {stats.map(stat => (
               <div key={stat.id} className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm relative group">
                  <div className={`text-4xl font-extrabold mb-1 text-${stat.color}-500`}>{stat.value}</div>
                  <div className="text-sm font-medium text-slate-500 uppercase tracking-wide">{stat.label}</div>
                  <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
                    <button onClick={() => handleEdit(stat)} className="p-1.5 bg-blue-50 text-blue-600 rounded"><Edit size={16}/></button>
                    <button onClick={() => handleDelete(stat.id)} className="p-1.5 bg-red-50 text-red-600 rounded"><Trash2 size={16}/></button>
                  </div>
               </div>
             ))}
          </div>
        </div>
      </div>
    </div>
  );
}