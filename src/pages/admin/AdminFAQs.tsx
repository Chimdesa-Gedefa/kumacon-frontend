import { useState, useEffect } from "react";
import axios from "axios";

interface FAQ { id: number; question: string; answer: string; }

const AdminFAQs = () => {
  const [faqs, setFaqs] = useState<FAQ[]>([]);
  const [formData, setFormData] = useState({ question: "", answer: "" });

  const fetchFaqs = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/faqs");
      setFaqs(res.data);
    } catch (err) { console.error(err); }
  };

  useEffect(() => { fetchFaqs(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/faqs", formData);
      alert("FAQ Added");
      fetchFaqs();
      setFormData({ question: "", answer: "" });
    } catch (err) { alert("Error adding FAQ"); }
  };

  const handleDelete = async (id: number) => {
    if(confirm("Delete this FAQ?")) {
      await axios.delete(`http://localhost:5000/api/faqs/${id}`);
      fetchFaqs();
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Manage FAQs</h1>
      <div className="bg-white p-6 rounded shadow mb-8 border">
        <h2 className="text-xl font-semibold mb-4">Add New FAQ</h2>
        <form onSubmit={handleSubmit} className="grid gap-4">
          <input className="border p-2 rounded" placeholder="Question" value={formData.question} onChange={e => setFormData({...formData, question: e.target.value})} required />
          <textarea className="border p-2 rounded h-24" placeholder="Answer" value={formData.answer} onChange={e => setFormData({...formData, answer: e.target.value})} required />
          <button className="bg-blue-600 text-white p-2 rounded">Save FAQ</button>
        </form>
      </div>
      <div className="space-y-4">
        {faqs.map(f => (
          <div key={f.id} className="bg-white p-4 rounded shadow border">
            <h3 className="font-bold">{f.question}</h3>
            <p className="text-gray-600 text-sm mt-1">{f.answer}</p>
            <button onClick={() => handleDelete(f.id)} className="text-red-500 text-sm mt-2">Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
};
export default AdminFAQs;