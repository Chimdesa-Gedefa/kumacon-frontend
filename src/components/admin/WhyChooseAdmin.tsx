import React, { useState, useEffect } from "react";
import axios from "axios";
import { Trash2, Edit, Plus, Save, X, Search } from "lucide-react";
import { iconMap, getIcon } from "@/utils/iconMap"; // ✅ Import shared helper

const API_URL = "http://localhost:5000/api/why-choose";

export default function WhyChooseAdmin() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [currentId, setCurrentId] = useState<string | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    color: "slate",
    icon: "CheckCircle",
  });

  // --- 1. Fetch Data ---
  const fetchItems = async () => {
    try {
      const res = await axios.get(API_URL);
      setItems(res.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  // --- 2. Create / Update ---
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (isEditing && currentId) {
        await axios.put(`${API_URL}/${currentId}`, formData);
      } else {
        await axios.post(API_URL, formData);
      }
      resetForm();
      fetchItems();
    } catch (error) {
      alert("Failed to save item.");
      console.error(error);
    }
  };

  // --- 3. Delete ---
  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this feature?")) return;
    try {
      await axios.delete(`${API_URL}/${id}`);
      fetchItems();
    } catch (error) {
      console.error("Error deleting:", error);
    }
  };

  // --- Helper Functions ---
  const handleEdit = (item: any) => {
    setFormData({
      title: item.title,
      description: item.description,
      color: item.color,
      icon: item.icon,
    });
    setCurrentId(item._id || item.id);
    setIsEditing(true);
  };

  const resetForm = () => {
    setFormData({ title: "", description: "", color: "slate", icon: "CheckCircle" });
    setIsEditing(false);
    setCurrentId(null);
  };

  const colors = ["amber", "blue", "orange", "cyan", "green", "slate"];

  return (
    <div className="p-6 bg-slate-50 dark:bg-slate-950 min-h-screen">
      <div className="max-w-7xl mx-auto">
        
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-slate-800 dark:text-white">Why Choose Us - Manager</h2>
          <span className="text-sm text-slate-500 bg-white dark:bg-slate-800 px-3 py-1 rounded-full border shadow-sm">
            {items.length} Active Features
          </span>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* --- LEFT COLUMN: FORM --- */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-lg sticky top-6">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-slate-900 dark:text-white">
                {isEditing ? <Edit size={20} className="text-blue-500"/> : <Plus size={20} className="text-green-500"/>}
                {isEditing ? "Edit Feature" : "Add New Feature"}
              </h3>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Title */}
                <div>
                  <label className="block text-sm font-bold mb-1 text-slate-700 dark:text-slate-300">Title</label>
                  <input
                    type="text"
                    required
                    className="w-full p-2.5 rounded-lg border border-slate-300 dark:bg-slate-950 dark:border-slate-700 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                    placeholder="e.g. Quality Assurance"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  />
                </div>

                {/* Description */}
                <div>
                  <label className="block text-sm font-bold mb-1 text-slate-700 dark:text-slate-300">Description</label>
                  <textarea
                    required
                    rows={3}
                    className="w-full p-2.5 rounded-lg border border-slate-300 dark:bg-slate-950 dark:border-slate-700 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none resize-none"
                    placeholder="Short description of the feature..."
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  />
                </div>

                {/* Color Theme */}
                <div>
                  <label className="block text-sm font-bold mb-1 text-slate-700 dark:text-slate-300">Color Theme</label>
                  <select
                    className="w-full p-2.5 rounded-lg border border-slate-300 dark:bg-slate-950 dark:border-slate-700 dark:text-white capitalize focus:ring-2 focus:ring-blue-500 outline-none"
                    value={formData.color}
                    onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                  >
                    {colors.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>

                {/* Icon Picker */}
                <div>
                  <label className="block text-sm font-bold mb-2 text-slate-700 dark:text-slate-300">Select Icon</label>
                  <div className="grid grid-cols-5 gap-2 max-h-48 overflow-y-auto p-2 border rounded-lg border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950">
                    {Object.keys(iconMap).map((iconKey) => {
                      const IconComp = iconMap[iconKey];
                      const isSelected = formData.icon === iconKey;
                      return (
                        <button
                          key={iconKey}
                          type="button"
                          onClick={() => setFormData({ ...formData, icon: iconKey })}
                          className={`p-2 flex items-center justify-center rounded-lg transition-all ${isSelected ? 'bg-blue-600 text-white ring-2 ring-blue-300 shadow-md transform scale-105' : 'hover:bg-white dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400'}`}
                          title={iconKey}
                        >
                          <IconComp size={20} />
                        </button>
                      );
                    })}
                  </div>
                  <p className="text-xs text-slate-500 mt-2 text-right">Selected: <span className="font-mono font-bold">{formData.icon}</span></p>
                </div>

                {/* Buttons */}
                <div className="flex gap-2 pt-4">
                  <button
                    type="submit"
                    className={`flex-1 py-3 rounded-lg font-bold flex items-center justify-center gap-2 transition-transform hover:scale-[1.02] shadow-lg ${isEditing ? 'bg-amber-500 hover:bg-amber-600 text-white' : 'bg-blue-600 hover:bg-blue-700 text-white'}`}
                  >
                    <Save size={18} /> {isEditing ? "Update Item" : "Save Item"}
                  </button>
                  
                  {isEditing && (
                    <button
                      type="button"
                      onClick={resetForm}
                      className="px-4 bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 text-slate-700 dark:text-slate-300 rounded-lg transition-colors"
                      title="Cancel Edit"
                    >
                      <X size={20} />
                    </button>
                  )}
                </div>
              </form>
            </div>
          </div>

          {/* --- RIGHT COLUMN: LIST --- */}
          <div className="lg:col-span-2 space-y-4">
            {loading ? (
              <div className="text-center py-20 text-slate-500">Loading features...</div>
            ) : (
              <>
                {items.map((item) => {
                  const Icon = getIcon(item.icon);
                  
                  // Color classes map for preview
                  const colorMap: any = {
                    amber: "bg-amber-100 text-amber-600",
                    blue: "bg-blue-100 text-blue-600",
                    orange: "bg-orange-100 text-orange-600",
                    cyan: "bg-cyan-100 text-cyan-600",
                    green: "bg-emerald-100 text-emerald-600",
                    slate: "bg-slate-100 text-slate-600",
                  };
                  const colorClass = colorMap[item.color] || colorMap.slate;

                  return (
                    <div key={item._id || item.id} className="group flex flex-col sm:flex-row items-start justify-between p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm hover:shadow-md hover:border-blue-300 dark:hover:border-blue-800 transition-all">
                      
                      <div className="flex gap-5 items-start">
                        {/* Icon Preview */}
                        <div className={`w-14 h-14 rounded-xl flex items-center justify-center shrink-0 ${colorClass} shadow-sm`}>
                           <Icon size={28} />
                        </div>
                        
                        <div>
                          <h4 className="font-bold text-lg text-slate-900 dark:text-white mb-1">{item.title}</h4>
                          <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed max-w-xl">{item.description}</p>
                          <div className="flex gap-3 mt-3">
                            <span className="text-xs font-mono px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded text-slate-500 border border-slate-200 dark:border-slate-700">
                                Icon: {item.icon}
                            </span>
                            <span className="text-xs font-mono px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded text-slate-500 border border-slate-200 dark:border-slate-700 capitalize">
                                Color: {item.color}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex sm:flex-col gap-2 shrink-0 mt-4 sm:mt-0 sm:ml-4 opacity-100 sm:opacity-0 group-hover:opacity-100 transition-opacity">
                        <button 
                          onClick={() => handleEdit(item)}
                          className="p-2 text-blue-600 bg-blue-50 hover:bg-blue-100 dark:bg-blue-900/20 dark:hover:bg-blue-900/40 rounded-lg transition-colors"
                          title="Edit"
                        >
                          <Edit size={18} />
                        </button>
                        <button 
                          onClick={() => handleDelete(item._id || item.id)}
                          className="p-2 text-red-600 bg-red-50 hover:bg-red-100 dark:bg-red-900/20 dark:hover:bg-red-900/40 rounded-lg transition-colors"
                          title="Delete"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </>
            )}

            {!loading && items.length === 0 && (
              <div className="flex flex-col items-center justify-center py-20 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-dashed border-slate-300 dark:border-slate-700">
                <Search size={40} className="text-slate-300 mb-4" />
                <p className="text-slate-500 font-medium">No features found.</p>
                <p className="text-slate-400 text-sm">Use the form on the left to add your first reason.</p>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}