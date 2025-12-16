import { useState, useEffect } from "react";
import axios from "axios";
import { Save, Settings } from "lucide-react";

const AdminSettings = () => {
  const [formData, setFormData] = useState({
    description: "",
    address: "",
    phone1: "",
    phone2: "",
    email1: "",
    email2: "",
    facebook: "",
    twitter: "",
    linkedin: "",
    instagram: ""
  });

  // Fetch current data
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/settings");
        if (res.data) {
          setFormData(prev => ({
            ...prev,
            ...res.data // Merge API data with defaults
          }));
        }
      } catch (err) { console.error(err); }
    };
    fetchData();
  }, []);

  // Save data
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/settings", formData);
      alert("✅ Settings Updated Successfully!");
    } catch (err) {
      alert("❌ Error updating settings");
      console.error(err);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 flex items-center gap-2 text-slate-800">
        <Settings className="text-blue-600" /> Website Settings (Footer)
      </h1>

      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 space-y-6">
        
        {/* Company Info */}
        <div>
          <h3 className="text-lg font-bold text-slate-700 mb-3 border-b pb-2">Company Details</h3>
          <div className="grid gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Footer Description</label>
              {/* FIX: Added || "" */}
              <textarea name="description" value={formData.description || ""} onChange={handleChange} className="w-full border p-2 rounded h-20" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Address</label>
              {/* FIX: Added || "" */}
              <input type="text" name="address" value={formData.address || ""} onChange={handleChange} className="w-full border p-2 rounded" />
            </div>
          </div>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-bold text-slate-700 mb-3 border-b pb-2">Contact Info</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Phone 1</label>
              <input type="text" name="phone1" value={formData.phone1 || ""} onChange={handleChange} className="w-full border p-2 rounded" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Phone 2</label>
              <input type="text" name="phone2" value={formData.phone2 || ""} onChange={handleChange} className="w-full border p-2 rounded" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Email 1</label>
              <input type="text" name="email1" value={formData.email1 || ""} onChange={handleChange} className="w-full border p-2 rounded" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Email 2</label>
              <input type="text" name="email2" value={formData.email2 || ""} onChange={handleChange} className="w-full border p-2 rounded" />
            </div>
          </div>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-lg font-bold text-slate-700 mb-3 border-b pb-2">Social Media Links</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Facebook URL</label>
              <input type="text" name="facebook" value={formData.facebook || ""} onChange={handleChange} className="w-full border p-2 rounded" placeholder="https://..." />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Twitter/X URL</label>
              <input type="text" name="twitter" value={formData.twitter || ""} onChange={handleChange} className="w-full border p-2 rounded" placeholder="https://..." />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">LinkedIn URL</label>
              <input type="text" name="linkedin" value={formData.linkedin || ""} onChange={handleChange} className="w-full border p-2 rounded" placeholder="https://..." />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Instagram URL</label>
              <input type="text" name="instagram" value={formData.instagram || ""} onChange={handleChange} className="w-full border p-2 rounded" placeholder="https://..." />
            </div>
          </div>
        </div>

        <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-bold flex items-center gap-2 transition-colors">
          <Save size={18} /> Save Settings
        </button>
      </form>
    </div>
  );
};

export default AdminSettings;