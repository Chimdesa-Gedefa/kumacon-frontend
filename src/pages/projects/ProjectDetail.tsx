import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { 
  MapPin, 
  User, 
  CheckCircle,
  Briefcase,
  Clock,
  Tag,
  ArrowLeft
} from 'lucide-react';
import RevealOnScroll from "@/components/RevealOnScroll";

interface Project {
  id: number;
  title: string;
  category: string;
  image_url: string;
  description: string;
  client?: string;
  location?: string;
  status?: string;     // API field
  date_text?: string;  // API field
}

const ProjectDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProject = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`http://localhost:5000/api/projects/${id}`);
        setProject(res.data);
      } catch (err) {
        console.error("Error fetching project:", err);
        setError("Project not found.");
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchProject();
  }, [id]);

  if (loading) return <div className="flex justify-center py-20"><div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600"></div></div>;
  if (!project) return <div className="text-center py-20">Project not found.</div>;

  // --- Helper for Status Color ---
  // If API status is missing, we default to "Ongoing"
  const statusText = project.status || "Ongoing"; 
  const isCompleted = statusText.toLowerCase().includes('complete');
  const isOngoing = statusText.toLowerCase().includes('going');

  // Determine color class
  let statusColorClass = "bg-slate-100 text-slate-700"; // Default Gray
  if (isCompleted) statusColorClass = "bg-green-100 text-green-700";
  if (isOngoing) statusColorClass = "bg-amber-100 text-amber-700";

  return (
    <div className="min-h-screen bg-slate-50 font-sans pb-20">
      
      {/* HEADER */}
      <div className="bg-slate-900 text-white pt-24 pb-32 relative">
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
           <Link to="/projects" className="text-blue-400 hover:text-white text-sm font-bold uppercase tracking-wider mb-6 inline-flex items-center gap-2 transition-colors">
              <ArrowLeft size={16} /> Back to Projects
           </Link>
           <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6 leading-tight">
             {project.title}
           </h1>
           <div className="flex flex-wrap gap-4 text-sm font-medium text-slate-300">
              <span className="bg-white/10 px-3 py-1 rounded flex items-center gap-2 border border-white/10">
                <Tag size={14} className="text-blue-400"/> {project.category}
              </span>
              {project.location && (
                  <span className="bg-white/10 px-3 py-1 rounded flex items-center gap-2 border border-white/10">
                    <MapPin size={14} className="text-blue-400"/> {project.location}
                  </span>
              )}
           </div>
        </div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 -mt-20 relative z-20">
        <RevealOnScroll>
          <div className="bg-white rounded-xl shadow-2xl overflow-hidden border border-slate-100">
            
            {/* IMAGE */}
            <div className="w-full h-[300px] md:h-[550px] bg-slate-200 relative">
              {project.image_url ? (
                <img src={`http://localhost:5000${project.image_url}`} alt={project.title} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-slate-400">No Image</div>
              )}
            </div>

            {/* CONTENT */}
            <div className="flex flex-col lg:flex-row">
              
              {/* SIDEBAR INFO */}
              <div className="w-full lg:w-[350px] bg-slate-50/80 p-8 border-b lg:border-r border-slate-100 shrink-0">
                 <h3 className="text-lg font-bold text-slate-900 mb-6 uppercase tracking-wider flex items-center gap-2">
                    <span className="w-1 h-6 bg-blue-600 rounded-full block"></span> Project Info
                 </h3>
                 
                 <div className="space-y-6">
                    {/* Client */}
                    <div className="flex items-start gap-4">
                        <User className="text-blue-600 mt-1" size={20} />
                        <div>
                            <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider mb-0.5">Client</p>
                            <p className="font-semibold text-slate-700">{project.client || "Kuma Construction"}</p>
                        </div>
                    </div>

                    {/* Location */}
                    <div className="flex items-start gap-4">
                        <MapPin className="text-blue-600 mt-1" size={20} />
                        <div>
                            <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider mb-0.5">Location</p>
                            <p className="font-semibold text-slate-700">{project.location || "Ethiopia"}</p>
                        </div>
                    </div>

                    {/* ✅ STATUS FIX */}
                    <div className="flex items-start gap-4">
                        <CheckCircle className="text-blue-600 mt-1" size={20} />
                        <div>
                            <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider mb-0.5">Status</p>
                            <span className={`inline-block px-3 py-1 rounded text-xs font-bold uppercase ${statusColorClass}`}>
                                {statusText}
                            </span>
                        </div>
                    </div>

                    {/* Date/Timeline */}
                    {project.date_text && (
                        <div className="flex items-start gap-4">
                            <Clock className="text-blue-600 mt-1" size={20} />
                            <div>
                                <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider mb-0.5">Date</p>
                                <p className="font-semibold text-slate-700 text-sm">{project.date_text}</p>
                            </div>
                        </div>
                    )}
                 </div>
              </div>

              {/* DESCRIPTION */}
              <div className="w-full p-8 md:p-12 lg:p-16">
                 <h3 className="text-2xl font-bold text-slate-900 mb-6 border-b border-slate-100 pb-4">Project Description</h3>
                 <div className="prose prose-slate max-w-none text-slate-600 leading-loose text-justify whitespace-pre-line">
                    {project.description || "No description provided."}
                 </div>
              </div>

            </div>
          </div>
        </RevealOnScroll>
      </div>
    </div>
  );
};

export default ProjectDetail;