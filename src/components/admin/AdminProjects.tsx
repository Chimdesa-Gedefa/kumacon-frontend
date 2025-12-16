import { useState, useEffect } from "react";
import axios from "axios";

interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
}

const AdminProjects = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "Infrastructure",
  });
  const [file, setFile] = useState<File | null>(null);

  // FETCH PROJECTS
  const fetchProjects = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/projects");
      setProjects(res.data);
    } catch (err) {
      console.error("Error fetching projects", err);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  // SUBMIT FORM
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const data = new FormData();
    data.append("title", formData.title);
    data.append("description", formData.description);
    data.append("category", formData.category);
    if (file) data.append("image", file);

    try {
      await axios.post("http://localhost:5000/api/projects", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      alert("Project Added!");
      fetchProjects();
      setFormData({ title: "", description: "", category: "Infrastructure" });
      setFile(null);
    } catch (err) {
      alert("Failed to add project. Ensure Backend is running.");
      console.error(err);
    }
  };

  // DELETE PROJECT
  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/projects/${id}`);
      fetchProjects();
    } catch (err) {
      alert("Error deleting");
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Manage Projects</h1>

      {/* ADD FORM */}
      <div className="bg-white p-6 rounded shadow mb-8 border">
        <h2 className="text-xl font-semibold mb-4">Add New Project</h2>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Project Title"
            className="border p-2 rounded"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            required
          />
          <select
            className="border p-2 rounded"
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
          >
            <option>Infrastructure</option>
            <option>Buildings</option>
            <option>Roads</option>
            <option>Water Works</option>
            <option>Bridges</option>
          </select>
          <textarea
            placeholder="Description"
            className="border p-2 rounded md:col-span-2"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          ></textarea>
          
          <input 
            type="file" 
            className="border p-2 rounded" 
            onChange={(e) => setFile(e.target.files ? e.target.files[0] : null)}
          />

          <button className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700 md:col-span-2">
            Save Project
          </button>
        </form>
      </div>

      {/* LIST VIEW */}
      <div className="bg-white p-6 rounded shadow border">
        <h2 className="text-xl font-semibold mb-4">Existing Projects</h2>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b bg-gray-50">
              <th className="p-3">Image</th>
              <th className="p-3">Title</th>
              <th className="p-3">Category</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {projects.map((p) => (
              <tr key={p.id} className="border-b hover:bg-gray-50">
                <td className="p-3">
                  {p.image ? (
                    <img 
                      src={`http://localhost:5000${p.image}`} 
                      alt="Thumb" 
                      className="w-12 h-12 object-cover rounded" 
                    />
                  ) : <span className="text-gray-400">No Img</span>}
                </td>
                <td className="p-3 font-medium">{p.title}</td>
                <td className="p-3 text-sm text-gray-600">{p.category}</td>
                <td className="p-3">
                  <button 
                    onClick={() => handleDelete(p.id)}
                    className="bg-red-500 text-white px-3 py-1 rounded text-xs hover:bg-red-600"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {projects.length === 0 && (
                <tr><td colSpan={4} className="p-4 text-center text-gray-500">No projects found.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminProjects;