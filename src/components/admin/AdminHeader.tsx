import { useEffect, useState } from "react";
import axios from "axios";
import { Calendar, Bell, Camera, Loader2 } from "lucide-react";

const AdminHeader = () => {
  const [user, setUser] = useState({ id: 0, email: "Admin", role: "Administrator", avatar: "" });
  const [greeting, setGreeting] = useState("");
  const [currentDate, setCurrentDate] = useState("");
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    // 1. Load User from LocalStorage
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      const parsed = JSON.parse(storedUser);
      setUser({
        id: parsed.id,
        email: parsed.email.split('@')[0], 
        role: "Administrator",
        avatar: parsed.avatar || "" 
      });
    }

    // 2. Set Time Greeting
    const hour = new Date().getHours();
    setGreeting(hour < 12 ? "Good Morning" : hour < 18 ? "Good Afternoon" : "Good Evening");

    // 3. Set Date
    setCurrentDate(new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }));
  }, []);

  // 4. Handle Image Upload
  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || !e.target.files[0]) return;
    
    const file = e.target.files[0];
    const formData = new FormData();
    formData.append("avatar", file);
    formData.append("userId", String(user.id));

    setUploading(true);

    try {
      // Ensure your backend is running on port 5000
      const res = await axios.post("http://localhost:5000/api/auth/update-avatar", formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });

      const newAvatarUrl = res.data.avatar;
      
      // Update State
      setUser(prev => ({ ...prev, avatar: newAvatarUrl }));
      
      // Update LocalStorage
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
    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 bg-white p-6 rounded-2xl shadow-sm border border-slate-100 mb-8">
      
      {/* Left: Greeting */}
      <div>
        <div className="flex items-center gap-2 text-slate-400 text-sm font-medium mb-1">
          <Calendar size={16} />
          {currentDate}
        </div>
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 tracking-tight capitalize">
          {greeting}, <span className="text-blue-600">{user.email}</span> 👋
        </h1>
        <p className="text-slate-500 mt-1 text-sm md:text-base">Welcome to your control center.</p>
      </div>

      {/* Right: User Profile & Actions */}
      <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end">
        
        {/* Notification Bell */}
        <div className="p-3 bg-slate-50 rounded-full text-slate-400 hover:text-blue-600 hover:bg-blue-50 cursor-pointer transition">
          <Bell size={20} />
        </div>

        {/* Profile Section */}
        <div className="flex items-center gap-4 pl-4 border-l border-slate-200">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold text-slate-800 capitalize">{user.email}</p>
            <p className="text-xs text-slate-500">{user.role}</p>
          </div>
          
          {/* Avatar with Upload */}
          <div className="relative group cursor-pointer h-12 w-12 md:h-14 md:w-14 shrink-0">
            <div className="h-full w-full rounded-full bg-gradient-to-tr from-blue-600 to-cyan-400 p-[2px] overflow-hidden">
              <img 
                src={user.avatar ? `http://localhost:5000${user.avatar}` : "https://github.com/shadcn.png"} 
                alt="Profile" 
                className={`h-full w-full rounded-full object-cover border-2 border-white ${uploading ? 'opacity-50' : ''}`}
              />
            </div>

            {/* Upload Overlay */}
            <label htmlFor="header-avatar-upload" className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
              {uploading ? <Loader2 className="animate-spin text-white" size={18} /> : <Camera className="text-white" size={18} />}
            </label>
            <input 
              id="header-avatar-upload" 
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
  );
};

export default AdminHeader;