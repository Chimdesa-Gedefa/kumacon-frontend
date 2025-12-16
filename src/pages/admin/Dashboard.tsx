import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { 
  FolderKanban, Newspaper, Users, Wrench, Handshake, 
  ArrowRight, PlusCircle, Calendar, Bell, Camera, Loader2 
} from "lucide-react";

const Dashboard = () => {
  // 1. Stats State
  const [stats, setStats] = useState({
    projects: 0, news: 0, services: 0, team: 0, partners: 0
  });
  const [loading, setLoading] = useState(true);
  
  // 2. User & UI State
  const [user, setUser] = useState({ id: 0, email: "Admin", role: "Administrator", avatar: "" });
  const [greeting, setGreeting] = useState("");
  const [currentDate, setCurrentDate] = useState("");
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    // --- A. Load User ---
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      const parsed = JSON.parse(storedUser);
      setUser({
        id: parsed.id, // Ensure your Login logic saves the ID!
        email: parsed.email.split('@')[0], 
        role: "Administrator",
        avatar: parsed.avatar || "" // Load avatar from local storage if available
      });
    }

    // --- B. Time & Date ---
    const hour = new Date().getHours();
    setGreeting(hour < 12 ? "Good Morning" : hour < 18 ? "Good Afternoon" : "Good Evening");
    setCurrentDate(new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }));

    // --- C. Fetch Stats ---
    const fetchStats = async () => {
      try {
        const [projRes, newsRes, servRes, teamRes, partRes] = await Promise.all([
          axios.get("http://localhost:5000/api/projects"),
          axios.get("http://localhost:5000/api/news"),
          axios.get("http://localhost:5000/api/services"),
          axios.get("http://localhost:5000/api/team"),
          axios.get("http://localhost:5000/api/partners")
        ]);

        setStats({
          projects: projRes.data.length,
          news: newsRes.data.length,
          services: servRes.data.length,
          team: teamRes.data.length,
          partners: partRes.data.length
        });
      } catch (err) {
        console.error("Error loading stats", err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  // --- D. Handle Image Upload ---
  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || !e.target.files[0]) return;
    
    const file = e.target.files[0];
    const formData = new FormData();
    formData.append("avatar", file);
    formData.append("userId", String(user.id));

    setUploading(true);

    try {
      const res = await axios.post("http://localhost:5000/api/auth/update-avatar", formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });

      // Update State & LocalStorage
      const newAvatarUrl = res.data.avatar;
      const updatedUser = { ...user, avatar: newAvatarUrl };
      
      setUser(updatedUser);
      
      // Update the user object in localStorage so it persists on refresh
      const storedUser = JSON.parse(localStorage.getItem("user") || "{}");
      storedUser.avatar = newAvatarUrl;
      localStorage.setItem("user", JSON.stringify(storedUser));

      alert("Profile picture updated!");
    } catch (err) {
      console.error(err);
      alert("Failed to upload image.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="p-6 max-w-[1600px] mx-auto space-y-8">
      
      {/* ================= HEADER SECTION ================= */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        
        {/* Left: Greeting */}
        <div>
          <div className="flex items-center gap-2 text-slate-400 text-sm font-medium mb-1">
            <Calendar size={16} />
            {currentDate}
          </div>
          <h1 className="text-3xl font-bold text-slate-800 tracking-tight capitalize">
            {greeting}, <span className="text-blue-600">{user.email}</span> 👋
          </h1>
          <p className="text-slate-500 mt-1">Here is what's happening with your projects today.</p>
        </div>

        {/* Right: User Profile */}
        <div className="flex items-center gap-6 w-full md:w-auto">
          
          <div className="p-3 bg-slate-50 rounded-full text-slate-400 hover:text-blue-600 cursor-pointer transition">
            <Bell size={20} />
          </div>

          <div className="flex items-center gap-4 pl-4 border-l border-slate-200">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-bold text-slate-800 capitalize">{user.email}</p>
              <p className="text-xs text-slate-500">{user.role}</p>
            </div>
            
            {/* PROFILE IMAGE UPLOAD */}
            <div className="relative group cursor-pointer h-14 w-14">
              <div className="h-full w-full rounded-full bg-gradient-to-tr from-blue-600 to-cyan-400 p-[2px] overflow-hidden">
                <img 
                  src={user.avatar ? `http://localhost:5000${user.avatar}` : "https://github.com/shadcn.png"} 
                  alt="Profile" 
                  className={`h-full w-full rounded-full object-cover border-2 border-white ${uploading ? 'opacity-50' : ''}`}
                />
              </div>

              {/* Upload Overlay (Camera Icon) */}
              <label htmlFor="avatar-upload" className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                {uploading ? <Loader2 className="animate-spin text-white" size={20} /> : <Camera className="text-white" size={20} />}
              </label>
              <input 
                id="avatar-upload" 
                type="file" 
                accept="image/*" 
                className="hidden" 
                onChange={handleImageUpload}
                disabled={uploading}
              />
            </div>

          </div>
        </div>
      </div>

      {/* ================= STATS GRID ================= */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
        <StatCard title="Total Projects" count={stats.projects} icon={FolderKanban} color="bg-blue-500" link="/admin/projects" loading={loading} />
        <StatCard title="News Articles" count={stats.news} icon={Newspaper} color="bg-green-500" link="/admin/news" loading={loading} />
        <StatCard title="Services" count={stats.services} icon={Wrench} color="bg-amber-500" link="/admin/services" loading={loading} />
        <StatCard title="Team Members" count={stats.team} icon={Users} color="bg-purple-500" link="/admin/team" loading={loading} />
        <StatCard title="Partners" count={stats.partners} icon={Handshake} color="bg-cyan-500" link="/admin/partners" loading={loading} />
      </div>

      {/* ================= QUICK ACTIONS ================= */}
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
          <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2 mb-6">
            <PlusCircle className="text-blue-600" />
            Quick Actions
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <QuickAction title="Add New Project" desc="Post a new construction project" link="/admin/projects" />
            <QuickAction title="Post News" desc="Share an update or announcement" link="/admin/news" />
            <QuickAction title="Add Team Member" desc="Update your company directory" link="/admin/team" />
            <QuickAction title="Add Partner" desc="Register a new client or partner" link="/admin/partners" />
          </div>
        </div>

        <div className="bg-slate-900 p-8 rounded-2xl shadow-xl text-white relative overflow-hidden group">
          <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-blue-500 rounded-full blur-3xl opacity-20 group-hover:opacity-30 transition-opacity"></div>
          <div className="relative z-10">
            <h2 className="text-xl font-bold mb-4">Content Management</h2>
            <p className="text-slate-300 text-sm leading-relaxed mb-8">
              Update company details, vision, and mission directly from here.
            </p>
            
            {/* ✅ VERIFIED: Points to /admin/about which now loads AdminCompanyInfo */}
            <Link to="/admin/about">
              <button className="w-full bg-white text-slate-900 py-3.5 rounded-xl font-bold hover:bg-blue-50 transition-colors flex items-center justify-center gap-2">
                Edit "About Us" Page <ArrowRight size={18} />
              </button>
            </Link>

          </div>
        </div>
      </div>
    </div>
  );
};

// Sub-components
const StatCard = ({ title, count, icon: Icon, color, link, loading }: any) => {
  return (
    <Link to={link} className="block group">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative overflow-hidden h-full">
        <div className={`absolute top-0 left-0 w-full h-1 ${color}`}></div>
        <div className="flex justify-between items-start">
          <div>
            <p className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">{title}</p>
            {loading ? <div className="h-8 w-16 bg-slate-100 rounded animate-pulse"></div> : <h3 className="text-4xl font-extrabold text-slate-800">{count}</h3>}
          </div>
          <div className={`p-3 rounded-xl ${color} bg-opacity-10 text-slate-600 group-hover:bg-opacity-100 group-hover:text-white transition-all duration-300`}>
            <Icon size={24} />
          </div>
        </div>
      </div>
    </Link>
  );
};

const QuickAction = ({ title, desc, link }: any) => (
  <Link to={link} className="flex items-center gap-4 p-4 rounded-xl border border-slate-100 hover:border-blue-200 hover:bg-blue-50 hover:shadow-md transition-all group bg-slate-50/50">
    <div className="h-12 w-12 rounded-full bg-white border border-slate-200 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors shadow-sm"><PlusCircle size={22} /></div>
    <div><h4 className="font-bold text-slate-800 text-sm group-hover:text-blue-700 transition-colors">{title}</h4><p className="text-xs text-slate-500">{desc}</p></div>
  </Link>
);

export default Dashboard;