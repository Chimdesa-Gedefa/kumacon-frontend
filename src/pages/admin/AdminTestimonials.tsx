import { useState, useEffect } from "react";
import axios from "axios";
import { Trash2, Plus, MessageSquare, User } from "lucide-react";

interface Testimonial {
  id: number;
  author: string;
  role: string;
  company: string;
  text: string;
}

const AdminTestimonials = () => {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [formData, setFormData] = useState({ author: "", role: "", company: "", text: "" });

  const API_URL = "http://localhost:5000";

  const fetchTestimonials = async () => {
    try {
      const res = await axios.get(`${API_URL}/api/testimonials`);
      setTestimonials(res.data);
    } catch (err) { console.error(err); }
  };

  useEffect(() => { fetchTestimonials(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await axios.post(`${API_URL}/api/testimonials`, formData);
      alert("✅ Testimonial Added");
      fetchTestimonials();
      setFormData({ author: "", role: "", company: "", text: "" });
    } catch (err) { alert("Error adding testimonial"); }
  };

  const handleDelete = async (id: number) => {
    if (confirm("Delete this testimonial?")) {
      await axios.delete(`${API_URL}/api/testimonials/${id}`);
      fetchTestimonials();
    }
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 flex items-center gap-2 text-slate-800">
        <MessageSquare className="text-blue-600" /> Manage Testimonials
      </h1>

      {/* Add Form */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 mb-8">
        <h2 className="text-lg font-bold mb-4 text-slate-700">Add New Review</h2>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input className="border p-2 rounded" placeholder="Author Name (e.g. Samuel T.)" value={formData.author} onChange={e => setFormData({ ...formData, author: e.target.value })} required />
          <input className="border p-2 rounded" placeholder="Job Role (e.g. CEO)" value={formData.role} onChange={e => setFormData({ ...formData, role: e.target.value })} />
          <input className="border p-2 rounded" placeholder="Company (e.g. Hafa Trading)" value={formData.company} onChange={e => setFormData({ ...formData, company: e.target.value })} />
          <textarea className="md:col-span-3 border p-2 rounded h-24" placeholder="Client feedback message..." value={formData.text} onChange={e => setFormData({ ...formData, text: e.target.value })} required />
          <button className="md:col-span-3 bg-blue-600 text-white py-2 rounded font-bold hover:bg-blue-700 flex justify-center gap-2"><Plus size={18} /> Add Testimonial</button>
        </form>
      </div>

      {/* List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {testimonials.map(t => (
          <div key={t.id} className="bg-white p-5 rounded-lg shadow-sm border border-slate-200 relative">
            <button onClick={() => handleDelete(t.id)} className="absolute top-4 right-4 text-slate-300 hover:text-red-500"><Trash2 size={18} /></button>
            <p className="text-slate-600 italic mb-4">"{t.text}"</p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center font-bold text-blue-600">{t.author[0]}</div>
              <div>
                <h4 className="font-bold text-slate-800 text-sm">{t.author}</h4>
                <p className="text-xs text-slate-500">{t.role} {t.company && `at ${t.company}`}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminTestimonials;